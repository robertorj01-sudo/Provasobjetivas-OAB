import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Clock,
  Save,
  Trash2,
  Send,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Lock,
  Pause,
  Play,
  Bold,
  List,
  Heading2,
  FilePlus2,
  Eye,
  Loader2,
} from 'lucide-react';
import { useDiscursive } from '../../context/DiscursiveContext';
import { computeLineCount, formatDurationCompact } from '../../services/discursiveService';

interface DiscursiveEditorWorkspaceProps {
  attemptId: string;
  onExitToCatalog: () => void;
  onViewCorrection: (attemptId: string) => void;
}

type ActiveTargetKey = 'piece' | `q-${number}`;

export function DiscursiveEditorWorkspace({
  attemptId,
  onExitToCatalog,
  onViewCorrection,
}: DiscursiveEditorWorkspaceProps) {
  const {
    attempts,
    getBundleById,
    getAnswersForAttempt,
    saveDraftAnswer,
    updateAttemptMeta,
    submitAndCorrectAttempt,
    isGrading,
    gradingError,
    clearGradingError,
  } = useDiscursive();

  const attempt = attempts.find((a) => a.id === attemptId);
  const bundle = attempt ? getBundleById(attempt.examId) : undefined;
  const savedAnswers = getAnswersForAttempt(attemptId);

  const tabs = useMemo(() => {
    const list: Array<{
      key: ActiveTargetKey;
      label: string;
      shortLabel: string;
      targetType: 'piece' | 'question';
      targetId: string;
      questionNumber?: number;
      maxLines: number;
      maxScore: number;
    }> = [];

    if (!attempt || !bundle) return list;
    if (attempt.includePiece) {
      list.push({
        key: 'piece',
        label: 'Peça Profissional',
        shortLabel: 'Peça',
        targetType: 'piece',
        targetId: bundle.piece.id,
        maxLines: bundle.piece.recommendedMaxLines,
        maxScore: bundle.piece.maxScore,
      });
    }
    for (const qNum of [...attempt.selectedQuestionNumbers].sort((a, b) => a - b)) {
      const q = bundle.questions.find((item) => item.questionNumber === qNum);
      if (q) {
        list.push({
          key: `q-${q.questionNumber}`,
          label: `Questão ${q.questionNumber}`,
          shortLabel: `Q${q.questionNumber}`,
          targetType: 'question',
          targetId: q.id,
          questionNumber: q.questionNumber,
          maxLines: q.recommendedMaxLines,
          maxScore: q.maxScore,
        });
      }
    }
    return list;
  }, [attempt, bundle]);

  const [activeKey, setActiveKey] = useState<ActiveTargetKey>(() =>
    attempt?.includePiece ? 'piece' : (`q-${attempt?.selectedQuestionNumbers?.[0] || 1}` as ActiveTargetKey)
  );
  const [draftMap, setDraftMap] = useState<Record<string, string>>({});
  const [identifiedPiece, setIdentifiedPiece] = useState<string>(attempt?.identifiedPieceName || '');
  const [timeRemaining, setTimeRemaining] = useState<number>(attempt?.timeRemainingSeconds ?? 18000);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [saveState, setSaveState] = useState<'saved' | 'saving'>('saved');
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  const [showMirrorPreview, setShowMirrorPreview] = useState<boolean>(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const lastSavedRef = useRef<Record<string, string>>({});

  // Sync local draft buffers when attempt or saved answers load
  useEffect(() => {
    if (!attempt) return;
    setIdentifiedPiece(attempt.identifiedPieceName || '');
    setTimeRemaining(attempt.timeRemainingSeconds);
  }, [attempt?.id]);

  useEffect(() => {
    const next: Record<string, string> = {};
    for (const ans of savedAnswers) {
      next[ans.targetId] = ans.content;
    }
    setDraftMap((prev) => ({ ...next, ...prev }));
    lastSavedRef.current = next;
  }, [attemptId, savedAnswers.length]);

  const isLocked = attempt ? attempt.status !== 'in_progress' : true;
  const activeTabInfo = tabs.find((t) => t.key === activeKey) || tabs[0];
  const currentContent = activeTabInfo ? draftMap[activeTabInfo.targetId] ?? '' : '';

  // Countdown timer when in_progress and not paused
  useEffect(() => {
    if (!attempt || isLocked || isPaused) return;
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Auto-submit on timeout
          void handleConfirmSubmit(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [attempt?.id, isLocked, isPaused]);

  // Periodic timer sync every 20s
  useEffect(() => {
    if (!attempt || isLocked) return;
    const interval = setInterval(() => {
      const spent = Math.max(0, attempt.configuredDurationSeconds - timeRemaining);
      void updateAttemptMeta(attempt.id, {
        timeRemainingSeconds: timeRemaining,
        timeSpentSeconds: spent,
        identifiedPieceName: identifiedPiece,
      });
    }, 20000);
    return () => clearInterval(interval);
  }, [attempt?.id, isLocked, timeRemaining, identifiedPiece]);

  // Debounced autosave of current text & piece identification
  useEffect(() => {
    if (!attempt || isLocked || !activeTabInfo) return;
    const targetId = activeTabInfo.targetId;
    if (lastSavedRef.current[targetId] === currentContent) return;

    setSaveState('saving');
    const timer = setTimeout(() => {
      void saveDraftAnswer(attempt.id, activeTabInfo.targetType, targetId, currentContent, {
        questionNumber: activeTabInfo.questionNumber,
        identifiedPieceName: activeTabInfo.targetType === 'piece' ? identifiedPiece : undefined,
      }).then(() => {
        lastSavedRef.current[targetId] = currentContent;
        setSaveState('saved');
      });
    }, 700);

    return () => clearTimeout(timer);
  }, [attempt?.id, isLocked, activeTabInfo?.targetId, currentContent, identifiedPiece]);

  // Flush timer on beforeunload
  useEffect(() => {
    if (!attempt || isLocked) return;
    const onBeforeUnload = () => {
      const spent = Math.max(0, attempt.configuredDurationSeconds - timeRemaining);
      void updateAttemptMeta(attempt.id, {
        timeRemainingSeconds: timeRemaining,
        timeSpentSeconds: spent,
        identifiedPieceName: identifiedPiece,
      });
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [attempt?.id, isLocked, timeRemaining, identifiedPiece]);

  if (!attempt || !bundle || !activeTabInfo) {
    return (
      <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center">
        <p className="text-sm text-slate-600">Simulado não encontrado.</p>
        <button
          type="button"
          onClick={onExitToCatalog}
          className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
        >
          Voltar ao Catálogo
        </button>
      </div>
    );
  }

  const handleTextChange = (val: string) => {
    if (isLocked) return;
    setDraftMap((prev) => ({
      ...prev,
      [activeTabInfo.targetId]: val,
    }));
  };

  const insertFormattingToken = (token: string) => {
    if (isLocked) return;
    const el = textareaRef.current;
    if (!el) {
      handleTextChange(`${currentContent}${currentContent ? '\n' : ''}${token}`);
      return;
    }
    const start = el.selectionStart ?? currentContent.length;
    const end = el.selectionEnd ?? currentContent.length;
    const selected = currentContent.slice(start, end);
    let inserted = token;
    if (token === '**') {
      inserted = selected ? `**${selected}**` : '**[termo em destaque]**';
    } else if (token === 'STRUCTURE') {
      inserted = `AO JUÍZO DA ___ VARA ... DA COMARCA DE ...\n\n\n[QUALIFICAÇÃO COMPLETA DAS PARTES]\n\nI. DOS FATOS\n\n\nII. DO CABIMENTO E DA TEMPESTIVIDADE\n\n\nIII. DO DIREITO E FUNDAMENTAÇÃO JURÍDICA\n\n\nIV. DOS PEDIDOS\n\n\nNestes termos,\nPede deferimento.\nLocal, data.\nAdvogado(a) / OAB nº ...`;
    }
    const next = currentContent.slice(0, start) + inserted + currentContent.slice(end);
    handleTextChange(next);
    setTimeout(() => {
      el.focus();
      const pos = start + inserted.length;
      el.setSelectionRange(pos, pos);
    }, 0);
  };

  const handleSaveAndContinueLater = async () => {
    if (!isLocked) {
      await saveDraftAnswer(attempt.id, activeTabInfo.targetType, activeTabInfo.targetId, currentContent, {
        questionNumber: activeTabInfo.questionNumber,
        identifiedPieceName: activeTabInfo.targetType === 'piece' ? identifiedPiece : undefined,
      });
      const spent = Math.max(0, attempt.configuredDurationSeconds - timeRemaining);
      await updateAttemptMeta(attempt.id, {
        timeRemainingSeconds: timeRemaining,
        timeSpentSeconds: spent,
        identifiedPieceName: identifiedPiece,
      });
    }
    onExitToCatalog();
  };

  const handleClearCurrent = async () => {
    if (isLocked) return;
    handleTextChange('');
    await saveDraftAnswer(attempt.id, activeTabInfo.targetType, activeTabInfo.targetId, '', {
      questionNumber: activeTabInfo.questionNumber,
      identifiedPieceName: activeTabInfo.targetType === 'piece' ? identifiedPiece : undefined,
    });
  };

  const handleConfirmSubmit = async (overrideRemaining?: number) => {
    setIsSubmitModalOpen(false);
    const rem = overrideRemaining !== undefined ? overrideRemaining : timeRemaining;
    const spent = Math.max(0, attempt.configuredDurationSeconds - rem);

    // Save current buffer immediately before finalizing
    await saveDraftAnswer(attempt.id, activeTabInfo.targetType, activeTabInfo.targetId, currentContent, {
      questionNumber: activeTabInfo.questionNumber,
      identifiedPieceName: activeTabInfo.targetType === 'piece' ? identifiedPiece : undefined,
    });
    await updateAttemptMeta(attempt.id, {
      timeRemainingSeconds: rem,
      timeSpentSeconds: spent,
      identifiedPieceName: identifiedPiece,
    });

    const corr = await submitAndCorrectAttempt(attempt.id, rem, spent);
    if (corr) {
      onViewCorrection(attempt.id);
    }
  };

  const currentQuestionObj =
    activeTabInfo.targetType === 'question'
      ? bundle.questions.find((q) => q.id === activeTabInfo.targetId)
      : undefined;

  const activeAnswerKey = bundle.answerKeys.find(
    (k) => k.targetType === activeTabInfo.targetType && k.targetId === activeTabInfo.targetId
  );

  const canRevealMirror =
    bundle.exam.allowMirrorBeforeCompletion || attempt.status !== 'in_progress';

  const currentChars = currentContent.length;
  const currentLines = computeLineCount(currentContent);
  const isLowTime = timeRemaining <= 1800 && !isLocked;

  const activeIdx = tabs.findIndex((t) => t.key === activeTabInfo.key);

  return (
    <div className="space-y-4">
      {/* Top Exam Control Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => void handleSaveAndContinueLater()}
            className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{isLocked ? 'Voltar' : 'Salvar e Continuar Depois'}</span>
          </button>
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 truncate">
              {bundle.exam.discipline} · {bundle.exam.originType === 'fgv_oficial' ? 'FGV Oficial' : 'Simulado Inédito'}
            </div>
            <h2 className="font-serif text-sm sm:text-base font-bold text-slate-900 truncate">
              {bundle.exam.title}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Autosave status */}
          <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
            <Save className={`w-3.5 h-3.5 ${saveState === 'saving' ? 'text-amber-600 animate-pulse' : 'text-emerald-600'}`} />
            <span>{isLocked ? 'Modo Leitura (Enviada)' : saveState === 'saving' ? 'Salvando...' : 'Salvo automaticamente'}</span>
          </span>

          {/* Countdown Timer */}
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border font-mono text-xs sm:text-sm font-bold tabular-nums ${
              isLocked
                ? 'bg-slate-100 border-slate-200 text-slate-600'
                : isLowTime
                ? 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse'
                : isPaused
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-slate-900 border-slate-900 text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{formatDurationCompact(timeRemaining)}</span>
            {!isLocked && (
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                title={isPaused ? 'Retomar cronômetro' : 'Pausar cronômetro'}
                className="p-0.5 rounded hover:bg-white/15 cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
              </button>
            )}
          </div>

          {/* Submit / View Correction */}
          {!isLocked ? (
            <button
              type="button"
              disabled={isGrading}
              onClick={() => setIsSubmitModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {isGrading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>{isGrading ? 'Corrigindo com IA...' : 'Finalizar e Corrigir'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onViewCorrection(attempt.id)}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Ver Relatório de Correção</span>
            </button>
          )}
        </div>
      </div>

      {/* Low-time alert banner */}
      {isLowTime && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-xs font-bold text-rose-800">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            Atenção: restam menos de 30 minutos para o encerramento automático do simulado! Revise sua peça e respostas.
          </span>
        </div>
      )}

      {/* AI Grading error alert if failed after submit */}
      {gradingError && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-rose-800">
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{gradingError}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                clearGradingError();
                void onViewCorrection(attempt.id);
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-700 text-white font-bold cursor-pointer"
            >
              Ir para Revisão / Tentar Novamente
            </button>
          </div>
        </div>
      )}

      {/* Stepper Navigation Across Piece & Q1-Q4 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 flex flex-wrap items-center gap-1.5">
        {tabs.map((tab) => {
          const textVal = draftMap[tab.targetId] ?? '';
          const filled = textVal.trim().length > 0;
          const active = tab.key === activeTabInfo.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveKey(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-xs'
                  : filled
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {filled ? (
                <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-emerald-400' : 'text-emerald-600'}`} />
              ) : (
                <FileText className="w-3.5 h-3.5 opacity-60" />
              )}
              <span>{tab.label}</span>
              <span className="font-mono text-[10px] opacity-75 tabular-nums">
                ({tab.maxScore.toFixed(2)})
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace: Statement (Left) + Digital Answer Sheet (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Statement & Mirror Gate */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                {activeTabInfo.targetType === 'piece'
                  ? `Peça Profissional · Até ${activeTabInfo.maxLines} linhas`
                  : `Questão ${activeTabInfo.questionNumber} · Até ${activeTabInfo.maxLines} linhas`}
              </span>
              <span className="text-xs font-mono font-bold text-slate-700 tabular-nums">
                Valor: {activeTabInfo.maxScore.toFixed(2)} pts
              </span>
            </div>

            <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 leading-snug">
              {activeTabInfo.targetType === 'piece'
                ? bundle.piece.title
                : currentQuestionObj?.topic}
            </h3>

            <div className="font-serif text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {activeTabInfo.targetType === 'piece'
                ? bundle.piece.statement
                : currentQuestionObj?.statement}
            </div>
          </div>

          {/* Espelho / Padrão de Resposta Accordion (Locked until completion unless allowed) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
                {!canRevealMirror && <Lock className="w-4 h-4 text-slate-400" />}
                <span>
                  {bundle.exam.hasOfficialMirror
                    ? 'Espelho Oficial FGV'
                    : 'Padrão de Resposta Configurado'}
                </span>
              </div>
              {canRevealMirror ? (
                <button
                  type="button"
                  onClick={() => setShowMirrorPreview((s) => !s)}
                  className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
                >
                  {showMirrorPreview ? 'Ocultar Padrão' : 'Consultar Padrão'}
                </button>
              ) : (
                <span className="text-[11px] font-semibold text-slate-500">
                  Disponível após entrega da prova
                </span>
              )}
            </div>

            {canRevealMirror && showMirrorPreview && activeAnswerKey && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-700 leading-relaxed">
                {activeAnswerKey.expectedPiece && (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 font-bold text-amber-950">
                    Peça cabível: {activeAnswerKey.expectedPiece}
                  </div>
                )}
                <div className="whitespace-pre-line font-sans">{activeAnswerKey.modelAnswer}</div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Digital Legal Editor */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
          {isLocked && (
            <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-2 text-xs font-bold text-slate-700">
              <Lock className="w-4 h-4 text-slate-500" />
              <span>
                Prova finalizada e bloqueada para edição. Você pode consultar suas respostas e acessar a correção completa.
              </span>
            </div>
          )}

          {/* Piece Identification Input (Only on Peça Profissional) */}
          {activeTabInfo.targetType === 'piece' && (
            <div>
              <label
                htmlFor="identified-piece-input"
                className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Identificação da Peça Processual / Profissional Cabível
              </label>
              <input
                id="identified-piece-input"
                type="text"
                disabled={isLocked}
                value={identifiedPiece}
                onChange={(e) => setIdentifiedPiece(e.target.value)}
                placeholder="Ex.: Mandado de Segurança Individual com Pedido Liminar, Apelação Criminal, Reclamação Trabalhista..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white focus:border-amber-600 focus:outline-none text-sm font-semibold text-slate-900 disabled:opacity-70"
              />
            </div>
          )}

          {/* Formatting Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                disabled={isLocked}
                onClick={() => insertFormattingToken('**')}
                title="Destacar expressão jurídica"
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <Bold className="w-3.5 h-3.5" />
                <span>Destaque</span>
              </button>
              <button
                type="button"
                disabled={isLocked}
                onClick={() => insertFormattingToken('\nI. DO TÓPICO JURÍDICO\n')}
                title="Inserir título de seção"
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <Heading2 className="w-3.5 h-3.5" />
                <span>Seção</span>
              </button>
              <button
                type="button"
                disabled={isLocked}
                onClick={() => insertFormattingToken('\n• ')}
                title="Inserir tópico em lista"
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <List className="w-3.5 h-3.5" />
                <span>Item</span>
              </button>
              {activeTabInfo.targetType === 'piece' && (
                <button
                  type="button"
                  disabled={isLocked}
                  onClick={() => insertFormattingToken('STRUCTURE')}
                  title="Inserir esqueleto formal da peça jurídica"
                  className="px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 disabled:opacity-40 text-xs font-bold text-amber-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <FilePlus2 className="w-3.5 h-3.5" />
                  <span>Modelo Estrutural da Peça</span>
                </button>
              )}
            </div>

            {!isLocked && (
              <button
                type="button"
                onClick={() => void handleClearCurrent()}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-rose-700 hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Limpar Resposta</span>
              </button>
            )}
          </div>

          {/* Textarea Answer Box */}
          <div>
            <textarea
              ref={textareaRef}
              disabled={isLocked}
              value={currentContent}
              onChange={(e) => handleTextChange(e.target.value)}
              rows={activeTabInfo.targetType === 'piece' ? 22 : 12}
              placeholder={
                activeTabInfo.targetType === 'piece'
                  ? 'Redija sua peça profissional completa: Endereçamento, Qualificação das Partes, Fatos, Cabimento/Tempestividade, Fundamentação Jurídica (com artigos de lei e súmulas), Pedidos e Fechamento...'
                  : 'Responda objetivamente aos itens A e B indicando os fundamentos jurídicos e dispositivos legais pertinentes...'
              }
              className="w-full p-4 rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white focus:border-amber-600 focus:outline-none text-sm leading-relaxed text-slate-900 font-serif resize-y disabled:opacity-85"
            />
          </div>

          {/* Footer Counters & Next/Prev Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-4 text-xs font-mono font-bold tabular-nums">
              <span
                className={
                  currentLines > activeTabInfo.maxLines
                    ? 'text-rose-700'
                    : 'text-slate-700'
                }
              >
                Linhas estimadas: {currentLines} / {activeTabInfo.maxLines}
              </span>
              <span className="text-slate-500">Caracteres: {currentChars}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => activeIdx > 0 && setActiveKey(tabs[activeIdx - 1].key)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                disabled={activeIdx >= tabs.length - 1}
                onClick={() =>
                  activeIdx < tabs.length - 1 && setActiveKey(tabs[activeIdx + 1].key)
                }
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-xs font-bold text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Próxima</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Finish & Submit Confirmation Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Finalizar e Enviar Prova Discursiva?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Após o envio, a edição das respostas será bloqueada (modo leitura) e sua prova será corrigida por IA com base nos critérios configurados para{' '}
              <strong className="text-slate-900">{bundle.exam.discipline}</strong>.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1 text-xs">
              {tabs.map((tab) => {
                const len = (draftMap[tab.targetId] ?? '').trim().length;
                return (
                  <div key={tab.key} className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{tab.label}</span>
                    <span className={`font-mono font-bold ${len > 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {len > 0 ? 'Preenchida' : 'Em branco'}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Voltar e Revisar
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmSubmit()}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Confirmar Entrega e Corrigir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
