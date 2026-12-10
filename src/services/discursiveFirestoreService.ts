import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { User as FirebaseUser } from 'firebase/auth';
import { db } from '../firebase';
import {
  AiCorrection,
  CorrectionCriterion,
  DiscursiveExam,
  DiscursiveExamBundle,
  DiscursiveQuestion,
  DiscursiveRevisionItem,
  OfficialAnswerKey,
  ProfessionalPiece,
  StudentDiscursiveAnswer,
  StudentDiscursiveAttempt,
} from '../types/discursive';
import { OperationType, handleFirestoreError } from '../utils/firestoreError';
import { BLUEPRINT_LIMITS, sanitizeId, truncateText } from '../utils/firestorePayload';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'robertorj01@gmail.com';

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export async function checkIsDiscursiveAdmin(fbUser: FirebaseUser | null): Promise<boolean> {
  if (!fbUser || !fbUser.emailVerified) return false;
  if (fbUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', fbUser.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function loadDiscursiveBundlesFromFirestore(
  includeUnpublished: boolean
): Promise<DiscursiveExamBundle[]> {
  try {
    const examsQuery = includeUnpublished
      ? query(collection(db, 'discursive_exams'))
      : query(collection(db, 'discursive_exams'), where('published', '==', true));

    const [examsSnap, piecesSnap, questionsSnap, keysSnap, criteriaSnap] = await Promise.all([
      getDocs(examsQuery),
      getDocs(collection(db, 'professional_pieces')),
      getDocs(collection(db, 'discursive_questions')),
      getDocs(collection(db, 'official_answer_keys')),
      getDocs(collection(db, 'correction_criteria')),
    ]);

    const exams: DiscursiveExam[] = examsSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: data.id || d.id,
        edition: Number(data.edition) || 1,
        title: String(data.title || ''),
        discipline: data.discipline,
        year: Number(data.year) || 2025,
        originType: data.originType === 'fgv_oficial' ? 'fgv_oficial' : 'simulado_inedito',
        banca: String(data.banca || 'FGV'),
        durationMinutes: Number(data.durationMinutes) || 300,
        maxScore: Number(data.maxScore) || 10,
        passingScore: Number(data.passingScore) || 6,
        published: Boolean(data.published),
        hasOfficialMirror: Boolean(data.hasOfficialMirror),
        allowMirrorBeforeCompletion: Boolean(data.allowMirrorBeforeCompletion),
        description: String(data.description || ''),
        officialDocumentName: data.officialDocumentName ? String(data.officialDocumentName) : undefined,
        createdAt: timestampToIso(data.createdAt),
        updatedAt: timestampToIso(data.updatedAt),
      };
    });

    const piecesByExam = new Map<string, ProfessionalPiece>();
    piecesSnap.docs.forEach((d) => {
      const data = d.data();
      const piece: ProfessionalPiece = {
        id: data.id || d.id,
        examId: String(data.examId),
        discipline: data.discipline,
        title: String(data.title || ''),
        statement: String(data.statement || ''),
        expectedPieceName: String(data.expectedPieceName || ''),
        acceptablePieceNames: Array.isArray(data.acceptablePieceNames) ? data.acceptablePieceNames : [],
        maxScore: Number(data.maxScore) || 5,
        recommendedMaxLines: Number(data.recommendedMaxLines) || 150,
        guidelines: Array.isArray(data.guidelines) ? data.guidelines : [],
        updatedAt: timestampToIso(data.updatedAt),
      };
      piecesByExam.set(piece.examId, piece);
    });

    const questionsByExam = new Map<string, DiscursiveQuestion[]>();
    questionsSnap.docs.forEach((d) => {
      const data = d.data();
      const q: DiscursiveQuestion = {
        id: data.id || d.id,
        examId: String(data.examId),
        discipline: data.discipline,
        questionNumber: (Number(data.questionNumber) || 1) as 1 | 2 | 3 | 4 | 5,
        topic: String(data.topic || ''),
        statement: String(data.statement || ''),
        maxScore: Number(data.maxScore) || 1.25,
        recommendedMaxLines: Number(data.recommendedMaxLines) || 30,
        legalBasisSummary: String(data.legalBasisSummary || ''),
        updatedAt: timestampToIso(data.updatedAt),
      };
      const arr = questionsByExam.get(q.examId) || [];
      arr.push(q);
      questionsByExam.set(q.examId, arr);
    });

    const keysByExam = new Map<string, OfficialAnswerKey[]>();
    keysSnap.docs.forEach((d) => {
      const data = d.data();
      const key: OfficialAnswerKey = {
        id: data.id || d.id,
        examId: String(data.examId),
        targetType: data.targetType === 'piece' ? 'piece' : 'question',
        targetId: String(data.targetId),
        isOfficialFgv: Boolean(data.isOfficialFgv),
        expectedPiece: data.expectedPiece ? String(data.expectedPiece) : undefined,
        modelAnswer: String(data.modelAnswer || ''),
        legalFoundations: Array.isArray(data.legalFoundations) ? data.legalFoundations : [],
        preliminaryNotes: data.preliminaryNotes ? String(data.preliminaryNotes) : undefined,
        officialDocumentRef: data.officialDocumentRef ? String(data.officialDocumentRef) : undefined,
        updatedAt: timestampToIso(data.updatedAt),
      };
      const arr = keysByExam.get(key.examId) || [];
      arr.push(key);
      keysByExam.set(key.examId, arr);
    });

    const criteriaByExam = new Map<string, CorrectionCriterion[]>();
    criteriaSnap.docs.forEach((d) => {
      const data = d.data();
      const crit: CorrectionCriterion = {
        id: data.id || d.id,
        examId: String(data.examId),
        targetType: data.targetType === 'piece' ? 'piece' : 'question',
        targetId: String(data.targetId),
        orderIndex: Number(data.orderIndex) || 1,
        itemCode: String(data.itemCode || '01'),
        description: String(data.description || ''),
        legalBasis: String(data.legalBasis || ''),
        maxPoints: Number(data.maxPoints) || 0.5,
        scoreSteps: Array.isArray(data.scoreSteps) ? data.scoreSteps.map(Number) : [0, 0.5],
      };
      const arr = criteriaByExam.get(crit.examId) || [];
      arr.push(crit);
      criteriaByExam.set(crit.examId, arr);
    });

    const bundles: DiscursiveExamBundle[] = [];
    for (const exam of exams) {
      const piece = piecesByExam.get(exam.id);
      if (!piece) continue;
      bundles.push({
        exam,
        piece,
        questions: (questionsByExam.get(exam.id) || []).sort((a, b) => a.questionNumber - b.questionNumber),
        answerKeys: keysByExam.get(exam.id) || [],
        criteria: (criteriaByExam.get(exam.id) || []).sort((a, b) => a.orderIndex - b.orderIndex),
      });
    }
    return bundles;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'discursive_exams');
    return [];
  }
}

export async function saveDiscursiveBundleToFirestore(bundle: DiscursiveExamBundle): Promise<void> {
  const examId = sanitizeId(bundle.exam.id);
  try {
    const batch = writeBatch(db);
    const examRef = doc(db, 'discursive_exams', examId);
    const existingExam = await getDoc(examRef);

    const examPayload: Record<string, unknown> = {
      id: examId,
      edition: Math.max(1, Math.min(999, Math.trunc(bundle.exam.edition || 1))),
      title: truncateText(bundle.exam.title, BLUEPRINT_LIMITS.discursiveTitleMax),
      discipline: bundle.exam.discipline,
      year: Math.max(2000, Math.min(2100, Math.trunc(bundle.exam.year || 2025))),
      originType: bundle.exam.originType,
      banca: truncateText(bundle.exam.banca, 80) || 'FGV',
      durationMinutes: Math.max(10, Math.min(600, Math.trunc(bundle.exam.durationMinutes || 300))),
      maxScore: Number(bundle.exam.maxScore) || 10,
      passingScore: Number(bundle.exam.passingScore) || 6,
      published: Boolean(bundle.exam.published),
      hasOfficialMirror: Boolean(bundle.exam.hasOfficialMirror),
      allowMirrorBeforeCompletion: Boolean(bundle.exam.allowMirrorBeforeCompletion),
      description: truncateText(bundle.exam.description, 2000),
      createdAt: existingExam.exists() ? existingExam.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (bundle.exam.officialDocumentName) {
      examPayload.officialDocumentName = truncateText(bundle.exam.officialDocumentName, 240);
    }
    batch.set(examRef, examPayload);

    const pieceId = sanitizeId(bundle.piece.id);
    batch.set(doc(db, 'professional_pieces', pieceId), {
      id: pieceId,
      examId,
      discipline: bundle.exam.discipline,
      title: truncateText(bundle.piece.title, 240),
      statement: truncateText(bundle.piece.statement, BLUEPRINT_LIMITS.discursiveStatementMax),
      expectedPieceName: truncateText(bundle.piece.expectedPieceName, 200),
      acceptablePieceNames: (bundle.piece.acceptablePieceNames || []).slice(0, 20),
      maxScore: Number(bundle.piece.maxScore) || 5,
      recommendedMaxLines: Math.max(10, Math.min(400, Math.trunc(bundle.piece.recommendedMaxLines || 150))),
      guidelines: (bundle.piece.guidelines || []).slice(0, 30),
      updatedAt: serverTimestamp(),
    });

    for (const q of bundle.questions.slice(0, 5)) {
      const qId = sanitizeId(q.id);
      batch.set(doc(db, 'discursive_questions', qId), {
        id: qId,
        examId,
        discipline: bundle.exam.discipline,
        questionNumber: Math.max(1, Math.min(5, Math.trunc(q.questionNumber))),
        topic: truncateText(q.topic, 200),
        statement: truncateText(q.statement, 15000),
        maxScore: Number(q.maxScore) || 1.25,
        recommendedMaxLines: Math.max(5, Math.min(150, Math.trunc(q.recommendedMaxLines || 30))),
        legalBasisSummary: truncateText(q.legalBasisSummary, 2000),
        updatedAt: serverTimestamp(),
      });
    }

    for (const key of bundle.answerKeys) {
      const keyId = sanitizeId(key.id);
      const keyPayload: Record<string, unknown> = {
        id: keyId,
        examId,
        targetType: key.targetType,
        targetId: sanitizeId(key.targetId),
        isOfficialFgv: Boolean(key.isOfficialFgv),
        modelAnswer: truncateText(key.modelAnswer, BLUEPRINT_LIMITS.discursiveModelAnswerMax),
        legalFoundations: (key.legalFoundations || []).slice(0, 40),
        updatedAt: serverTimestamp(),
      };
      if (key.expectedPiece) {
        keyPayload.expectedPiece = truncateText(key.expectedPiece, 200);
      }
      if (key.preliminaryNotes) {
        keyPayload.preliminaryNotes = truncateText(key.preliminaryNotes, 4000);
      }
      if (key.officialDocumentRef) {
        keyPayload.officialDocumentRef = truncateText(key.officialDocumentRef, 240);
      }
      batch.set(doc(db, 'official_answer_keys', keyId), keyPayload);
    }

    for (const crit of bundle.criteria) {
      const critId = sanitizeId(crit.id);
      batch.set(doc(db, 'correction_criteria', critId), {
        id: critId,
        examId,
        targetType: crit.targetType,
        targetId: sanitizeId(crit.targetId),
        orderIndex: Math.max(0, Math.trunc(crit.orderIndex)),
        itemCode: truncateText(crit.itemCode, 40),
        description: truncateText(crit.description, 1000),
        legalBasis: truncateText(crit.legalBasis, 400),
        maxPoints: Number(crit.maxPoints) || 0.5,
        scoreSteps: (crit.scoreSteps?.length ? crit.scoreSteps : [0, Number(crit.maxPoints) || 0.5]).slice(0, 20),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `discursive_exams/${examId}`);
  }
}

export async function deleteDiscursiveBundleFromFirestore(examId: string): Promise<void> {
  const safeExamId = sanitizeId(examId);
  try {
    const [pieces, questions, keys, criteria] = await Promise.all([
      getDocs(query(collection(db, 'professional_pieces'), where('examId', '==', safeExamId))),
      getDocs(query(collection(db, 'discursive_questions'), where('examId', '==', safeExamId))),
      getDocs(query(collection(db, 'official_answer_keys'), where('examId', '==', safeExamId))),
      getDocs(query(collection(db, 'correction_criteria'), where('examId', '==', safeExamId))),
    ]);

    const batch = writeBatch(db);
    pieces.docs.forEach((d) => batch.delete(d.ref));
    questions.docs.forEach((d) => batch.delete(d.ref));
    keys.docs.forEach((d) => batch.delete(d.ref));
    criteria.docs.forEach((d) => batch.delete(d.ref));
    batch.delete(doc(db, 'discursive_exams', safeExamId));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `discursive_exams/${safeExamId}`);
  }
}

export async function createAttemptInFirestore(
  attempt: StudentDiscursiveAttempt
): Promise<void> {
  const attemptId = sanitizeId(attempt.id);
  try {
    await setDoc(doc(db, 'student_discursive_attempts', attemptId), {
      id: attemptId,
      userId: attempt.userId,
      examId: sanitizeId(attempt.examId),
      examTitle: truncateText(attempt.examTitle, BLUEPRINT_LIMITS.discursiveTitleMax),
      discipline: attempt.discipline,
      practiceMode: attempt.practiceMode,
      selectedQuestionNumbers: attempt.selectedQuestionNumbers.slice(0, 5),
      includePiece: Boolean(attempt.includePiece),
      status: 'in_progress',
      configuredDurationSeconds: Math.max(60, Math.min(36000, Math.trunc(attempt.configuredDurationSeconds))),
      timeRemainingSeconds: Math.max(0, Math.trunc(attempt.timeRemainingSeconds)),
      timeSpentSeconds: Math.max(0, Math.trunc(attempt.timeSpentSeconds)),
      identifiedPieceName: truncateText(attempt.identifiedPieceName || '', 200),
      startedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `student_discursive_attempts/${attemptId}`);
  }
}

export async function updateAttemptInFirestore(
  attempt: StudentDiscursiveAttempt
): Promise<void> {
  const attemptId = sanitizeId(attempt.id);
  try {
    const ref = doc(db, 'student_discursive_attempts', attemptId);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await createAttemptInFirestore(attempt);
      if (attempt.status === 'in_progress') return;
    }

    const updatePayload: Record<string, unknown> = {
      status: attempt.status,
      timeRemainingSeconds: Math.max(0, Math.trunc(attempt.timeRemainingSeconds)),
      timeSpentSeconds: Math.max(0, Math.trunc(attempt.timeSpentSeconds)),
      identifiedPieceName: truncateText(attempt.identifiedPieceName || '', 200),
      updatedAt: serverTimestamp(),
    };

    if (typeof attempt.totalScore === 'number') {
      updatePayload.totalScore = attempt.totalScore;
    }
    if (typeof attempt.pieceScore === 'number') {
      updatePayload.pieceScore = attempt.pieceScore;
    }
    if (typeof attempt.questionsScore === 'number') {
      updatePayload.questionsScore = attempt.questionsScore;
    }
    if (typeof attempt.isApproved === 'boolean') {
      updatePayload.isApproved = attempt.isApproved;
    }
    if (attempt.correctionId) {
      updatePayload.correctionId = sanitizeId(attempt.correctionId);
    }
    if (attempt.status !== 'in_progress') {
      updatePayload.submittedAt = serverTimestamp();
    }

    await updateDoc(ref, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `student_discursive_attempts/${attemptId}`);
  }
}

export async function saveAnswerInFirestore(
  answer: StudentDiscursiveAnswer
): Promise<void> {
  const answerId = sanitizeId(answer.id);
  try {
    const ref = doc(db, 'student_discursive_answers', answerId);
    const snap = await getDoc(ref);
    const payload: Record<string, unknown> = {
      id: answerId,
      attemptId: sanitizeId(answer.attemptId),
      userId: answer.userId,
      examId: sanitizeId(answer.examId),
      targetType: answer.targetType,
      targetId: sanitizeId(answer.targetId),
      content: truncateText(answer.content, BLUEPRINT_LIMITS.discursiveAnswerMax),
      characterCount: Math.max(0, Math.min(40000, Math.trunc(answer.characterCount))),
      lineCount: Math.max(0, Math.min(2000, Math.trunc(answer.lineCount))),
      updatedAt: serverTimestamp(),
    };
    if (typeof answer.questionNumber === 'number') {
      payload.questionNumber = answer.questionNumber;
    }
    if (answer.identifiedPieceName) {
      payload.identifiedPieceName = truncateText(answer.identifiedPieceName, 200);
    }

    if (!snap.exists()) {
      await setDoc(ref, payload);
    } else {
      await updateDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `student_discursive_answers/${answerId}`);
  }
}

export async function saveAiCorrectionInFirestore(correction: AiCorrection): Promise<void> {
  const corrId = sanitizeId(correction.id);
  try {
    await setDoc(doc(db, 'ai_corrections', corrId), {
      id: corrId,
      attemptId: sanitizeId(correction.attemptId),
      userId: correction.userId,
      examId: sanitizeId(correction.examId),
      discipline: correction.discipline,
      criteriaSource: correction.criteriaSource,
      disclaimer: truncateText(correction.disclaimer, 1000),
      totalMaxScore: correction.totalMaxScore,
      totalAwardedScore: correction.totalAwardedScore,
      pieceAwardedScore: correction.pieceAwardedScore,
      questionsAwardedScore: correction.questionsAwardedScore,
      isApproved: Boolean(correction.isApproved),
      overallSummary: truncateText(correction.overallSummary, BLUEPRINT_LIMITS.discursiveSummaryMax),
      evaluations: correction.evaluations,
      modelUsed: truncateText(correction.modelUsed, 80),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `ai_corrections/${corrId}`);
  }
}

export async function loadStudentDiscursiveWorkspaceFromFirestore(userId: string): Promise<{
  attempts: StudentDiscursiveAttempt[];
  answers: StudentDiscursiveAnswer[];
  corrections: AiCorrection[];
  revisionNotes: DiscursiveRevisionItem[];
}> {
  try {
    const [attSnap, ansSnap, corrSnap, revSnap] = await Promise.all([
      getDocs(query(collection(db, 'student_discursive_attempts'), where('userId', '==', userId))),
      getDocs(query(collection(db, 'student_discursive_answers'), where('userId', '==', userId))),
      getDocs(query(collection(db, 'ai_corrections'), where('userId', '==', userId))),
      getDocs(query(collection(db, 'discursive_revision_notes'), where('userId', '==', userId))),
    ]);

    const attempts: StudentDiscursiveAttempt[] = attSnap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: data.id || d.id,
          userId: String(data.userId),
          examId: String(data.examId),
          examTitle: String(data.examTitle || ''),
          discipline: data.discipline,
          practiceMode: data.practiceMode,
          selectedQuestionNumbers: Array.isArray(data.selectedQuestionNumbers)
            ? data.selectedQuestionNumbers.map(Number)
            : [],
          includePiece: Boolean(data.includePiece),
          status: data.status,
          configuredDurationSeconds: Number(data.configuredDurationSeconds) || 18000,
          timeRemainingSeconds: Number(data.timeRemainingSeconds) || 0,
          timeSpentSeconds: Number(data.timeSpentSeconds) || 0,
          identifiedPieceName: String(data.identifiedPieceName || ''),
          totalScore: typeof data.totalScore === 'number' ? data.totalScore : undefined,
          pieceScore: typeof data.pieceScore === 'number' ? data.pieceScore : undefined,
          questionsScore: typeof data.questionsScore === 'number' ? data.questionsScore : undefined,
          isApproved: typeof data.isApproved === 'boolean' ? data.isApproved : undefined,
          correctionId: data.correctionId ? String(data.correctionId) : undefined,
          startedAt: timestampToIso(data.startedAt),
          updatedAt: timestampToIso(data.updatedAt),
          submittedAt: data.submittedAt ? timestampToIso(data.submittedAt) : undefined,
        };
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    const answers: StudentDiscursiveAnswer[] = ansSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: data.id || d.id,
        attemptId: String(data.attemptId),
        userId: String(data.userId),
        examId: String(data.examId),
        targetType: data.targetType === 'piece' ? 'piece' : 'question',
        targetId: String(data.targetId),
        questionNumber: typeof data.questionNumber === 'number' ? data.questionNumber : undefined,
        identifiedPieceName: data.identifiedPieceName ? String(data.identifiedPieceName) : undefined,
        content: String(data.content || ''),
        characterCount: Number(data.characterCount) || 0,
        lineCount: Number(data.lineCount) || 0,
        updatedAt: timestampToIso(data.updatedAt),
      };
    });

    const corrections: AiCorrection[] = corrSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: data.id || d.id,
        attemptId: String(data.attemptId),
        userId: String(data.userId),
        examId: String(data.examId),
        discipline: data.discipline,
        criteriaSource: data.criteriaSource,
        disclaimer: String(data.disclaimer || ''),
        totalMaxScore: Number(data.totalMaxScore) || 10,
        totalAwardedScore: Number(data.totalAwardedScore) || 0,
        pieceAwardedScore: Number(data.pieceAwardedScore) || 0,
        questionsAwardedScore: Number(data.questionsAwardedScore) || 0,
        isApproved: Boolean(data.isApproved),
        overallSummary: String(data.overallSummary || ''),
        evaluations: Array.isArray(data.evaluations) ? data.evaluations : [],
        modelUsed: String(data.modelUsed || 'gemini-4-hydrogen'),
        createdAt: timestampToIso(data.createdAt),
      };
    });

    const revisionNotes: DiscursiveRevisionItem[] = revSnap.docs
      .map((d): DiscursiveRevisionItem => {
        const data = d.data();
        return {
          id: String(data.id || d.id),
          userId: String(data.userId),
          examId: String(data.examId),
          examTitle: String(data.examTitle || ''),
          discipline: data.discipline,
          targetType: (data.targetType === 'piece' ? 'piece' : 'question') as 'piece' | 'question',
          targetId: String(data.targetId),
          targetLabel: String(data.targetLabel || ''),
          errorCategory: data.errorCategory,
          studentExcerpt: String(data.studentExcerpt || ''),
          legalFoundations: Array.isArray(data.legalFoundations) ? data.legalFoundations : [],
          aiFeedbackSummary: String(data.aiFeedbackSummary || ''),
          modelAnswer: String(data.modelAnswer || ''),
          personalNotes: String(data.personalNotes || ''),
          reviewed: Boolean(data.reviewed),
          createdAt: timestampToIso(data.createdAt),
          updatedAt: timestampToIso(data.updatedAt),
        };
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    return { attempts, answers, corrections, revisionNotes };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'student_discursive_attempts');
    return { attempts: [], answers: [], corrections: [], revisionNotes: [] };
  }
}

export async function saveDiscursiveRevisionNoteInFirestore(
  note: DiscursiveRevisionItem
): Promise<void> {
  const noteId = sanitizeId(note.id);
  try {
    const ref = doc(db, 'discursive_revision_notes', noteId);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        id: noteId,
        userId: note.userId,
        examId: sanitizeId(note.examId),
        examTitle: truncateText(note.examTitle, BLUEPRINT_LIMITS.discursiveTitleMax),
        discipline: note.discipline,
        targetType: note.targetType,
        targetId: sanitizeId(note.targetId),
        targetLabel: truncateText(note.targetLabel, 160),
        errorCategory: note.errorCategory,
        studentExcerpt: truncateText(note.studentExcerpt, 8000),
        legalFoundations: (note.legalFoundations || []).slice(0, 40),
        aiFeedbackSummary: truncateText(note.aiFeedbackSummary, BLUEPRINT_LIMITS.discursiveSummaryMax),
        modelAnswer: truncateText(note.modelAnswer, 15000),
        personalNotes: truncateText(note.personalNotes, BLUEPRINT_LIMITS.discursiveNotesMax),
        reviewed: Boolean(note.reviewed),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        errorCategory: note.errorCategory,
        personalNotes: truncateText(note.personalNotes, BLUEPRINT_LIMITS.discursiveNotesMax),
        reviewed: Boolean(note.reviewed),
        aiFeedbackSummary: truncateText(note.aiFeedbackSummary, BLUEPRINT_LIMITS.discursiveSummaryMax),
        studentExcerpt: truncateText(note.studentExcerpt, 8000),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `discursive_revision_notes/${noteId}`);
  }
}

export async function deleteDiscursiveRevisionNoteFromFirestore(noteId: string): Promise<void> {
  const safeId = sanitizeId(noteId);
  try {
    await deleteDoc(doc(db, 'discursive_revision_notes', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `discursive_revision_notes/${safeId}`);
  }
}
