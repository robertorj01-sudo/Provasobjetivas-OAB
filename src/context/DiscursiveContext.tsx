import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useCommunity } from '../context/CommunityContext';
import {
  AiCorrection,
  DiscursiveDiscipline,
  DiscursiveErrorCategory,
  DiscursiveExamBundle,
  DiscursivePracticeMode,
  DiscursiveRevisionItem,
  StudentDiscursiveAnswer,
  StudentDiscursiveAttempt,
} from '../types/discursive';
import {
  computeLineCount,
  deleteCustomBundleLocal,
  getLocalWorkspaceState,
  getSeededAndLocalBundles,
  requestAiDiscursiveCorrection,
  saveAnswersLocal,
  saveAttemptsLocal,
  saveCorrectionsLocal,
  saveCustomBundleLocal,
  saveRevisionNotesLocal,
} from '../services/discursiveService';
import {
  checkIsDiscursiveAdmin,
  createAttemptInFirestore,
  deleteDiscursiveBundleFromFirestore,
  deleteDiscursiveRevisionNoteFromFirestore,
  loadDiscursiveBundlesFromFirestore,
  loadStudentDiscursiveWorkspaceFromFirestore,
  saveAiCorrectionInFirestore,
  saveAnswerInFirestore,
  saveDiscursiveBundleToFirestore,
  saveDiscursiveRevisionNoteInFirestore,
  updateAttemptInFirestore,
} from '../services/discursiveFirestoreService';

interface StartAttemptOptions {
  customDurationMinutes?: number;
  includePiece?: boolean;
  selectedQuestionNumbers?: number[];
}

interface DiscursiveContextValue {
  bundles: DiscursiveExamBundle[];
  attempts: StudentDiscursiveAttempt[];
  answers: StudentDiscursiveAnswer[];
  corrections: AiCorrection[];
  revisionNotes: DiscursiveRevisionItem[];
  activeAttemptId: string | null;
  activeCorrectionId: string | null;
  isAdmin: boolean;
  isLoading: boolean;
  isGrading: boolean;
  gradingError: string | null;
  clearGradingError: () => void;
  setActiveAttemptId: (id: string | null) => void;
  setActiveCorrectionId: (id: string | null) => void;
  startAttempt: (
    bundle: DiscursiveExamBundle,
    mode: DiscursivePracticeMode,
    options?: StartAttemptOptions
  ) => Promise<StudentDiscursiveAttempt>;
  resumeAttempt: (attemptId: string) => void;
  saveDraftAnswer: (
    attemptId: string,
    targetType: 'piece' | 'question',
    targetId: string,
    content: string,
    extra?: { questionNumber?: number; identifiedPieceName?: string }
  ) => Promise<void>;
  updateAttemptMeta: (
    attemptId: string,
    patch: {
      timeRemainingSeconds?: number;
      timeSpentSeconds?: number;
      identifiedPieceName?: string;
    }
  ) => Promise<void>;
  submitAndCorrectAttempt: (
    attemptId: string,
    timeRemainingSeconds: number,
    timeSpentSeconds: number
  ) => Promise<AiCorrection | null>;
  retryAiCorrection: (attemptId: string) => Promise<AiCorrection | null>;
  saveRevisionNote: (params: {
    examId: string;
    examTitle: string;
    discipline: DiscursiveDiscipline;
    targetType: 'piece' | 'question';
    targetId: string;
    targetLabel: string;
    errorCategory: DiscursiveErrorCategory;
    studentExcerpt: string;
    legalFoundations: string[];
    aiFeedbackSummary: string;
    modelAnswer: string;
    personalNotes: string;
  }) => Promise<DiscursiveRevisionItem>;
  updateRevisionNote: (
    noteId: string,
    patch: Partial<Pick<DiscursiveRevisionItem, 'personalNotes' | 'errorCategory' | 'reviewed'>>
  ) => Promise<void>;
  deleteRevisionNote: (noteId: string) => Promise<void>;
  saveAdminBundle: (bundle: DiscursiveExamBundle) => Promise<void>;
  deleteAdminBundle: (examId: string) => Promise<void>;
  getBundleById: (examId: string) => DiscursiveExamBundle | undefined;
  getAnswersForAttempt: (attemptId: string) => StudentDiscursiveAnswer[];
  getCorrectionByAttemptId: (attemptId: string) => AiCorrection | undefined;
}

const DiscursiveContext = createContext<DiscursiveContextValue | null>(null);

export function DiscursiveProvider({ children }: { children: React.ReactNode }) {
  const { authUser, isAuthenticated } = useCommunity();

  const [bundles, setBundles] = useState<DiscursiveExamBundle[]>(() => getSeededAndLocalBundles());
  const [attempts, setAttempts] = useState<StudentDiscursiveAttempt[]>(
    () => getLocalWorkspaceState().attempts
  );
  const [answers, setAnswers] = useState<StudentDiscursiveAnswer[]>(
    () => getLocalWorkspaceState().answers
  );
  const [corrections, setCorrections] = useState<AiCorrection[]>(
    () => getLocalWorkspaceState().corrections
  );
  const [revisionNotes, setRevisionNotes] = useState<DiscursiveRevisionItem[]>(
    () => getLocalWorkspaceState().revisionNotes
  );

  const [activeAttemptId, setActiveAttemptId] = useState<string | null>(null);
  const [activeCorrectionId, setActiveCorrectionId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGrading, setIsGrading] = useState(false);
  const [gradingError, setGradingError] = useState<string | null>(null);

  // Sync admin status & remote Firestore workspace when authenticated
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      if (!authUser || !isAuthenticated) {
        setIsAdmin(false);
        setBundles(getSeededAndLocalBundles());
        return;
      }

      setIsLoading(true);
      try {
        const adminStatus = await checkIsDiscursiveAdmin(authUser);
        if (cancelled) return;
        setIsAdmin(adminStatus);

        const [remoteBundles, remoteWorkspace] = await Promise.all([
          loadDiscursiveBundlesFromFirestore(adminStatus),
          loadStudentDiscursiveWorkspaceFromFirestore(authUser.uid),
        ]);
        if (cancelled) return;

        // Merge curated + local + remote Firestore bundles (remote overrides on same ID)
        const bundleMap = new Map<string, DiscursiveExamBundle>();
        for (const b of getSeededAndLocalBundles()) {
          bundleMap.set(b.exam.id, b);
        }
        for (const rb of remoteBundles) {
          bundleMap.set(rb.exam.id, rb);
        }
        setBundles(Array.from(bundleMap.values()));

        // Merge local guest items created before sign-in with remote items
        if (remoteWorkspace.attempts.length > 0) {
          setAttempts((prev) => {
            const map = new Map<string, StudentDiscursiveAttempt>();
            prev.forEach((a) => map.set(a.id, a));
            remoteWorkspace.attempts.forEach((a) => map.set(a.id, a));
            const merged = Array.from(map.values()).sort(
              (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            );
            saveAttemptsLocal(merged);
            return merged;
          });
        }
        if (remoteWorkspace.answers.length > 0) {
          setAnswers((prev) => {
            const map = new Map<string, StudentDiscursiveAnswer>();
            prev.forEach((a) => map.set(a.id, a));
            remoteWorkspace.answers.forEach((a) => map.set(a.id, a));
            const merged = Array.from(map.values());
            saveAnswersLocal(merged);
            return merged;
          });
        }
        if (remoteWorkspace.corrections.length > 0) {
          setCorrections((prev) => {
            const map = new Map<string, AiCorrection>();
            prev.forEach((c) => map.set(c.id, c));
            remoteWorkspace.corrections.forEach((c) => map.set(c.id, c));
            const merged = Array.from(map.values());
            saveCorrectionsLocal(merged);
            return merged;
          });
        }
        if (remoteWorkspace.revisionNotes.length > 0) {
          setRevisionNotes((prev) => {
            const map = new Map<string, DiscursiveRevisionItem>();
            prev.forEach((n) => map.set(n.id, n));
            remoteWorkspace.revisionNotes.forEach((n) => map.set(n.id, n));
            const merged = Array.from(map.values()).sort(
              (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            );
            saveRevisionNotesLocal(merged);
            return merged;
          });
        }
      } catch (err) {
        console.error('Erro ao sincronizar módulo discursivo:', err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authUser, isAuthenticated]);

  const getBundleById = useCallback(
    (examId: string) => bundles.find((b) => b.exam.id === examId),
    [bundles]
  );

  const getAnswersForAttempt = useCallback(
    (attemptId: string) => answers.filter((a) => a.attemptId === attemptId),
    [answers]
  );

  const getCorrectionByAttemptId = useCallback(
    (attemptId: string) => corrections.find((c) => c.attemptId === attemptId),
    [corrections]
  );

  const startAttempt = useCallback(
    async (
      bundle: DiscursiveExamBundle,
      mode: DiscursivePracticeMode,
      options?: StartAttemptOptions
    ): Promise<StudentDiscursiveAttempt> => {
      const nowIso = new Date().toISOString();
      const userId = authUser?.uid || 'guest-local';
      const includePiece =
        options?.includePiece !== undefined
          ? options.includePiece
          : mode !== 'questions_only';
      const defaultQuestions =
        mode === 'piece_only' ? [] : bundle.questions.map((q) => q.questionNumber);
      const selectedQuestionNumbers = options?.selectedQuestionNumbers ?? defaultQuestions;
      const durationMinutes =
        options?.customDurationMinutes ||
        (mode === 'piece_only'
          ? 150
          : mode === 'questions_only'
          ? Math.max(30, selectedQuestionNumbers.length * 40)
          : bundle.exam.durationMinutes || 300);

      const durationSeconds = durationMinutes * 60;
      const attempt: StudentDiscursiveAttempt = {
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        userId,
        examId: bundle.exam.id,
        examTitle: bundle.exam.title,
        discipline: bundle.exam.discipline,
        practiceMode: mode,
        selectedQuestionNumbers,
        includePiece,
        status: 'in_progress',
        configuredDurationSeconds: durationSeconds,
        timeRemainingSeconds: durationSeconds,
        timeSpentSeconds: 0,
        identifiedPieceName: '',
        startedAt: nowIso,
        updatedAt: nowIso,
      };

      setAttempts((prev) => {
        const next = [attempt, ...prev];
        saveAttemptsLocal(next);
        return next;
      });
      setActiveAttemptId(attempt.id);
      setActiveCorrectionId(null);

      if (authUser && isAuthenticated) {
        try {
          await createAttemptInFirestore(attempt);
        } catch (err) {
          console.error('Erro ao registrar tentativa no Firestore:', err);
        }
      }

      return attempt;
    },
    [authUser, isAuthenticated]
  );

  const resumeAttempt = useCallback((attemptId: string) => {
    const found = attempts.find((a) => a.id === attemptId);
    setActiveAttemptId(attemptId);
    if (found?.correctionId) {
      setActiveCorrectionId(found.correctionId);
    } else {
      setActiveCorrectionId(null);
    }
  }, [attempts]);

  const saveDraftAnswer = useCallback(
    async (
      attemptId: string,
      targetType: 'piece' | 'question',
      targetId: string,
      content: string,
      extra?: { questionNumber?: number; identifiedPieceName?: string }
    ) => {
      const attempt = attempts.find((a) => a.id === attemptId);
      if (!attempt || attempt.status !== 'in_progress') return;

      const userId = authUser?.uid || attempt.userId || 'guest-local';
      const answerId = `${attemptId}_${targetType}_${targetId}`;
      const nowIso = new Date().toISOString();

      const answerObj: StudentDiscursiveAnswer = {
        id: answerId,
        attemptId,
        userId,
        examId: attempt.examId,
        targetType,
        targetId,
        questionNumber: extra?.questionNumber,
        identifiedPieceName: extra?.identifiedPieceName,
        content,
        characterCount: content.length,
        lineCount: computeLineCount(content),
        updatedAt: nowIso,
      };

      setAnswers((prev) => {
        const idx = prev.findIndex((a) => a.id === answerId);
        const next =
          idx >= 0
            ? prev.map((a, i) => (i === idx ? answerObj : a))
            : [...prev, answerObj];
        saveAnswersLocal(next);
        return next;
      });

      if (authUser && isAuthenticated) {
        try {
          await saveAnswerInFirestore(answerObj);
        } catch (err) {
          console.error('Erro ao salvar resposta no Firestore:', err);
        }
      }
    },
    [attempts, authUser, isAuthenticated]
  );

  const updateAttemptMeta = useCallback(
    async (
      attemptId: string,
      patch: {
        timeRemainingSeconds?: number;
        timeSpentSeconds?: number;
        identifiedPieceName?: string;
      }
    ) => {
      let updatedAttempt: StudentDiscursiveAttempt | null = null;
      const nowIso = new Date().toISOString();

      setAttempts((prev) => {
        const next = prev.map((a) => {
          if (a.id !== attemptId || a.status !== 'in_progress') return a;
          updatedAttempt = {
            ...a,
            ...patch,
            updatedAt: nowIso,
          };
          return updatedAttempt;
        });
        saveAttemptsLocal(next);
        return next;
      });

      if (updatedAttempt && authUser && isAuthenticated) {
        try {
          await updateAttemptInFirestore(updatedAttempt);
        } catch (err) {
          console.error('Erro ao atualizar metadados da tentativa:', err);
        }
      }
    },
    [authUser, isAuthenticated]
  );

  const runCorrectionPipeline = useCallback(
    async (attempt: StudentDiscursiveAttempt, currentAnswers: StudentDiscursiveAnswer[]): Promise<AiCorrection | null> => {
      const bundle = getBundleById(attempt.examId);
      if (!bundle) {
        setGradingError('Caderno de prova não encontrado para correção.');
        return null;
      }

      setIsGrading(true);
      setGradingError(null);
      try {
        const correction = await requestAiDiscursiveCorrection({
          attemptId: attempt.id,
          userId: authUser?.uid || attempt.userId || 'guest-local',
          bundle,
          identifiedPieceName: attempt.identifiedPieceName,
          includePiece: attempt.includePiece,
          selectedQuestionNumbers: attempt.selectedQuestionNumbers,
          answers: currentAnswers,
        });

        setCorrections((prev) => {
          const next = [correction, ...prev.filter((c) => c.attemptId !== attempt.id)];
          saveCorrectionsLocal(next);
          return next;
        });

        const correctedAttempt: StudentDiscursiveAttempt = {
          ...attempt,
          status: 'corrected',
          totalScore: correction.totalAwardedScore,
          pieceScore: correction.pieceAwardedScore,
          questionsScore: correction.questionsAwardedScore,
          isApproved: correction.isApproved,
          correctionId: correction.id,
          updatedAt: new Date().toISOString(),
        };

        setAttempts((prev) => {
          const next = prev.map((a) => (a.id === attempt.id ? correctedAttempt : a));
          saveAttemptsLocal(next);
          return next;
        });
        setActiveCorrectionId(correction.id);

        if (authUser && isAuthenticated) {
          await saveAiCorrectionInFirestore({
            ...correction,
            userId: authUser.uid,
          });
          await updateAttemptInFirestore({
            ...correctedAttempt,
            userId: authUser.uid,
          });
        }

        return correction;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Erro ao executar correção por IA.';
        setGradingError(msg);
        return null;
      } finally {
        setIsGrading(false);
      }
    },
    [authUser, getBundleById, isAuthenticated]
  );

  const submitAndCorrectAttempt = useCallback(
    async (
      attemptId: string,
      timeRemainingSeconds: number,
      timeSpentSeconds: number
    ): Promise<AiCorrection | null> => {
      const targetAttempt = attempts.find((a) => a.id === attemptId);
      if (!targetAttempt) return null;

      const attemptAnswers = answers.filter((a) => a.attemptId === attemptId);
      const nowIso = new Date().toISOString();

      // Ensure all draft answers are synced BEFORE locking attempt status in Firestore
      if (authUser && isAuthenticated) {
        for (const ans of attemptAnswers) {
          await saveAnswerInFirestore({ ...ans, userId: authUser.uid });
        }
      }

      const submittedAttempt: StudentDiscursiveAttempt = {
        ...targetAttempt,
        status: 'submitted',
        timeRemainingSeconds,
        timeSpentSeconds,
        submittedAt: nowIso,
        updatedAt: nowIso,
      };

      setAttempts((prev) => {
        const next = prev.map((a) => (a.id === attemptId ? submittedAttempt : a));
        saveAttemptsLocal(next);
        return next;
      });

      if (authUser && isAuthenticated) {
        try {
          await updateAttemptInFirestore({ ...submittedAttempt, userId: authUser.uid });
        } catch (err) {
          console.error('Erro ao submeter tentativa no Firestore:', err);
        }
      }

      return runCorrectionPipeline(submittedAttempt, attemptAnswers);
    },
    [answers, attempts, authUser, isAuthenticated, runCorrectionPipeline]
  );

  const retryAiCorrection = useCallback(
    async (attemptId: string): Promise<AiCorrection | null> => {
      const targetAttempt = attempts.find((a) => a.id === attemptId);
      if (!targetAttempt) return null;
      const attemptAnswers = answers.filter((a) => a.attemptId === attemptId);
      return runCorrectionPipeline(targetAttempt, attemptAnswers);
    },
    [answers, attempts, runCorrectionPipeline]
  );

  const saveRevisionNote = useCallback(
    async (params: {
      examId: string;
      examTitle: string;
      discipline: DiscursiveDiscipline;
      targetType: 'piece' | 'question';
      targetId: string;
      targetLabel: string;
      errorCategory: DiscursiveErrorCategory;
      studentExcerpt: string;
      legalFoundations: string[];
      aiFeedbackSummary: string;
      modelAnswer: string;
      personalNotes: string;
    }): Promise<DiscursiveRevisionItem> => {
      const nowIso = new Date().toISOString();
      const note: DiscursiveRevisionItem = {
        id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        userId: authUser?.uid || 'guest-local',
        ...params,
        reviewed: false,
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      setRevisionNotes((prev) => {
        const next = [note, ...prev];
        saveRevisionNotesLocal(next);
        return next;
      });

      if (authUser && isAuthenticated) {
        try {
          await saveDiscursiveRevisionNoteInFirestore(note);
        } catch (err) {
          console.error('Erro ao salvar anotação discursiva no Firestore:', err);
        }
      }

      return note;
    },
    [authUser, isAuthenticated]
  );

  const updateRevisionNote = useCallback(
    async (
      noteId: string,
      patch: Partial<Pick<DiscursiveRevisionItem, 'personalNotes' | 'errorCategory' | 'reviewed'>>
    ) => {
      let updated: DiscursiveRevisionItem | null = null;
      const nowIso = new Date().toISOString();

      setRevisionNotes((prev) => {
        const next = prev.map((n) => {
          if (n.id !== noteId) return n;
          updated = { ...n, ...patch, updatedAt: nowIso };
          return updated;
        });
        saveRevisionNotesLocal(next);
        return next;
      });

      if (updated && authUser && isAuthenticated) {
        try {
          await saveDiscursiveRevisionNoteInFirestore(updated);
        } catch (err) {
          console.error('Erro ao atualizar anotação discursiva:', err);
        }
      }
    },
    [authUser, isAuthenticated]
  );

  const deleteRevisionNote = useCallback(
    async (noteId: string) => {
      setRevisionNotes((prev) => {
        const next = prev.filter((n) => n.id !== noteId);
        saveRevisionNotesLocal(next);
        return next;
      });

      if (authUser && isAuthenticated) {
        try {
          await deleteDiscursiveRevisionNoteFromFirestore(noteId);
        } catch (err) {
          console.error('Erro ao remover anotação discursiva:', err);
        }
      }
    },
    [authUser, isAuthenticated]
  );

  const saveAdminBundle = useCallback(
    async (bundle: DiscursiveExamBundle) => {
      const normalized: DiscursiveExamBundle = {
        ...bundle,
        exam: {
          ...bundle.exam,
          updatedAt: new Date().toISOString(),
        },
      };
      saveCustomBundleLocal(normalized);
      setBundles((prev) => {
        const filtered = prev.filter((b) => b.exam.id !== normalized.exam.id);
        return [normalized, ...filtered];
      });

      if (authUser && isAuthenticated && isAdmin) {
        await saveDiscursiveBundleToFirestore(normalized);
      }
    },
    [authUser, isAdmin, isAuthenticated]
  );

  const deleteAdminBundle = useCallback(
    async (examId: string) => {
      deleteCustomBundleLocal(examId);
      setBundles((prev) => prev.filter((b) => b.exam.id !== examId));
      if (authUser && isAuthenticated && isAdmin) {
        await deleteDiscursiveBundleFromFirestore(examId);
      }
    },
    [authUser, isAdmin, isAuthenticated]
  );

  return (
    <DiscursiveContext.Provider
      value={{
        bundles,
        attempts,
        answers,
        corrections,
        revisionNotes,
        activeAttemptId,
        activeCorrectionId,
        isAdmin,
        isLoading,
        isGrading,
        gradingError,
        clearGradingError: () => setGradingError(null),
        setActiveAttemptId,
        setActiveCorrectionId,
        startAttempt,
        resumeAttempt,
        saveDraftAnswer,
        updateAttemptMeta,
        submitAndCorrectAttempt,
        retryAiCorrection,
        saveRevisionNote,
        updateRevisionNote,
        deleteRevisionNote,
        saveAdminBundle,
        deleteAdminBundle,
        getBundleById,
        getAnswersForAttempt,
        getCorrectionByAttemptId,
      }}
    >
      {children}
    </DiscursiveContext.Provider>
  );
}

export function useDiscursive(): DiscursiveContextValue {
  const ctx = useContext(DiscursiveContext);
  if (!ctx) {
    throw new Error('useDiscursive deve ser usado dentro de DiscursiveProvider.');
  }
  return ctx;
}
