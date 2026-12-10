import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BookmarkPlus,
  ChevronLeft,
  Scale,
  FileCheck2,
  RefreshCw,
  Loader2,
  BookOpenCheck,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { useDiscursive } from '../../context/DiscursiveContext';
import {
  DiscursiveErrorCategory,
  DiscursiveTargetCorrection,
} from '../../types/discursive';
import { formatDurationCompact } from '../../services/discursiveService';

interface DiscursiveCorrectionViewProps {
  attemptId: string;
  onBackToCatalog: () => void;
  onOpenReadOnlyEditor: (attemptId: string) => void;
  onOpenRevisionNotebook: () => void;
}

const ERROR_CATEGORY_LABELS: Record<DiscursiveErrorCategory, string> = {
  peca_inadequada: 'Identificação Inadequada da Peça',
  falta_base_legal: 'Ausência de Base Legal / Súmula',
  argumentacao_incompleta: 'Argumentação Jurídica Incompleta',
  erro_pedidos: 'Erro ou Omissão nos Pedidos',
  estrutura_formal: 'Estrutura Formal / Endereçamento',
  atencao_geral: 'Revisão Geral & Pontos de Atenção',
};

export function DiscursiveCorrectionView({
  attemptId,
  onBackToCatalog,
  onOpenReadOnlyEditor,
  onOpenRevisionNotebook,
}: DiscursiveCorrectionViewProps) {
  const {
    attempts,
    getBundleById,
    getAnswersForAttempt,
    getCorrectionByAttemptId,
    retryAiCorrection,
    saveRevisionNote,
    isGrading,
    gradingError,
  } = useDiscursive();

  const attempt = attempts.find((a) => a.id === attemptId);
  const bundle = attempt ? getBundleById(attempt.examId) : undefined;
  const correction = getCorrectionByAttemptId(attemptId);
  const answers = getAnswersForAttempt(attemptId);

  const [selectedTargetIdx, setSelectedTargetIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'correction' | 'mirror'>('correction');
  const [savingTarget, setSavingTarget] = useState<DiscursiveTargetCorrection | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<DiscursiveErrorCategory>('falta_base_legal');
  const [personalNoteInput, setPersonalNoteInput] = useState<string>('');
  const [savedFeedbackMsg, setSavedFeedbackMsg] = useState<string | null>(null);

  if (!attempt || !bundle) {
    return (
      <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center">
        <p className="text-sm text-slate-600">Tentativa não encontrada.</p>
        <button
          type="button"
          onClick={onBackToCatalog}
          className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
        >
          Voltar ao Catálogo
        </button>
      </div>
    );
  }

  // If submitted but not yet corrected (e.g. transient API failure)
  if (!correction) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 max-w-2xl mx-auto text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="font-serif text-xl font-bold text-slate-900">
          Prova Entregue — Aguardando Correção por IA
        </h2>
        <p className="text-sm text-slate-600">
          Suas respostas foram salvas e bloqueadas com segurança. {gradingError || 'Clique abaixo para gerar o relatório analítico de correção.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Voltar ao Catálogo
          </button>
          <button
            type="button"
            disabled={isGrading}
            onClick={() => void retryAiCorrection(attempt.id)}
            className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"
          >
            {isGrading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            <span>{isGrading ? 'Processando Correção...' : 'Gerar Correção Analítica'}</span>
          </button>
        </div>
      </div>
    );
  }

  const evaluations = correction.evaluations || [];
  const activeEval = evaluations[selectedTargetIdx] || evaluations[0];
  const studentAnswerObj = activeEval
    ? answers.find((a) => a.targetId === activeEval.targetId)
    : undefined;
  const answerKeyObj = activeEval
    ? bundle.answerKeys.find((k) => k.targetId === activeEval.targetId)
    : undefined;

  const isOfficialMirror = correction.criteriaSource === 'official_fgv_mirror';

  const handleOpenSaveToNotebook = (targetEval: DiscursiveTargetCorrection) => {
    setSavingTarget(targetEval);
    if (targetEval.targetType === 'piece' && targetEval.identifiedPieceCorrect === false) {
      setSelectedCategory('peca_inadequada');
    } else if (targetEval.missingLegalFoundations.length > 0) {
      setSelectedCategory('falta_base_legal');
    } else if (targetEval.legalErrors.length > 0) {
      setSelectedCategory('argumentacao_incompleta');
    } else {
      setSelectedCategory('atencao_geral');
    }
    setPersonalNoteInput('');
  };

  const handleConfirmSaveNote = async () => {
    if (!savingTarget) return;
    const ans = answers.find((a) => a.targetId === savingTarget.targetId);
    const key = bundle.answerKeys.find((k) => k.targetId === savingTarget.targetId);

    const feedbackParts: string[] = [];
    if (savingTarget.legalErrors.length > 0) {
      feedbackParts.push(`Erros jurídicos: ${savingTarget.legalErrors.join('; ')}`);
    }
    if (savingTarget.missingLegalFoundations.length > 0) {
      feedbackParts.push(`Fundamentos ausentes: ${savingTarget.missingLegalFoundations.join('; ')}`);
    }
    if (savingTarget.improvementSuggestions.length > 0) {
      feedbackParts.push(`Sugestões: ${savingTarget.improvementSuggestions.join('; ')}`);
    }

    await saveRevisionNote({
      examId: bundle.exam.id,
      examTitle: bundle.exam.title,
      discipline: bundle.exam.discipline,
      targetType: savingTarget.targetType,
      targetId: savingTarget.targetId,
      targetLabel: savingTarget.label,
      errorCategory: selectedCategory,
      studentExcerpt: ans?.content?.slice(0, 8000) || '[Resposta em branco]',
      legalFoundations: key?.legalFoundations || savingTarget.missingLegalFoundations || [],
      aiFeedbackSummary:
        feedbackParts.join('\n') || savingTarget.positivePoints.join('; ') || correction.overallSummary,
      modelAnswer: key?.modelAnswer || savingTarget.commentedModelAnswer,
      personalNotes: personalNoteInput,
    });

    setSavingTarget(null);
    setSavedFeedbackMsg('Item salvo no Caderno de Revisão Discursivo.');
    setTimeout(() => setSavedFeedbackMsg(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Navigation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Voltar para Provas Discursivas</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenReadOnlyEditor(attempt.id)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
          >
            Ver Caderno de Respostas (Somente Leitura)
          </button>
          <button
            type="button"
            onClick={onOpenRevisionNotebook}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <BookOpenCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Abrir Caderno de Revisão</span>
          </button>
        </div>
      </div>

      {/* Criteria Source Banner (Explicit Integrity Disclosure) */}
      <div
        className={`rounded-2xl border p-4 flex items-start gap-3 text-xs leading-relaxed ${
          isOfficialMirror
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
            : 'bg-amber-50 border-amber-200 text-amber-950'
        }`}
      >
        {isOfficialMirror ? (
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
        ) : (
          <Sparkles className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div>
          <div className="font-extrabold uppercase tracking-wider text-[11px]">
            {isOfficialMirror
              ? 'Critério de Correção: Espelho Oficial FGV'
              : 'Critério de Correção: Estimativa Pedagógica Baseada em Critérios Configurados'}
          </div>
          <p className="mt-0.5 opacity-90">{correction.disclaimer}</p>
        </div>
      </div>

      {savedFeedbackMsg && (
        <div className="bg-emerald-600 text-white rounded-xl px-4 py-2.5 text-xs font-bold flex items-center justify-between">
          <span>{savedFeedbackMsg}</span>
          <button
            type="button"
            onClick={onOpenRevisionNotebook}
            className="underline cursor-pointer"
          >
            Ver no Caderno
          </button>
        </div>
      )}

      {/* Hero Score Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-2">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              {bundle.exam.discipline} · {bundle.exam.title}
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-4xl sm:text-5xl font-black text-slate-900 tabular-nums">
                {correction.totalAwardedScore.toFixed(2).replace('.', ',')}
              </span>
              <span className="font-mono text-lg font-bold text-slate-400 tabular-nums">
                / {correction.totalMaxScore.toFixed(2).replace('.', ',')} pts
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider border ${
                  correction.isApproved
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border-rose-200'
                }`}
              >
                {correction.isApproved ? 'Aprovado na 2ª Fase (>= 60%)' : 'Abaixo da Nota de Corte (< 60%)'}
              </span>
              <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                Tempo gasto: {formatDurationCompact(attempt.timeSpentSeconds)}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Peça Profissional
                </div>
                <div className="font-mono text-lg font-black text-slate-900 tabular-nums mt-0.5">
                  {correction.pieceAwardedScore.toFixed(2).replace('.', ',')} pts
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Questões Discursivas
                </div>
                <div className="font-mono text-lg font-black text-slate-900 tabular-nums mt-0.5">
                  {correction.questionsAwardedScore.toFixed(2).replace('.', ',')} pts
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 col-span-2 sm:col-span-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Avaliador IA
                </div>
                <div className="font-mono text-xs font-bold text-slate-700 mt-1 truncate">
                  {correction.modelUsed}
                </div>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Parecer Geral da Banca: </strong>
              {correction.overallSummary}
            </div>
          </div>
        </div>
      </div>

      {/* Mode Switch + Item Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {evaluations.map((ev, idx) => (
            <button
              key={ev.targetId}
              type="button"
              onClick={() => setSelectedTargetIdx(idx)}
              className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-all ${
                idx === selectedTargetIdx
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{ev.targetType === 'piece' ? 'Peça Profissional' : ev.label.split(' — ')[0]}</span>
              <span className="font-mono text-[11px] opacity-85 tabular-nums">
                {ev.awardedScore.toFixed(2)}/{ev.maxScore.toFixed(2)}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setViewMode('correction')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer ${
              viewMode === 'correction' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
            }`}
          >
            Correção por Critérios
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mirror')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer ${
              viewMode === 'mirror' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
            }`}
          >
            {isOfficialMirror ? 'Espelho Oficial' : 'Padrão Comentado'}
          </button>
        </div>
      </div>

      {/* Active Target Details */}
      {activeEval && (
        <div className="space-y-5">
          {/* Action header */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-slate-900">{activeEval.label}</h3>
              {activeEval.targetType === 'piece' && (
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-bold border ${
                      activeEval.identifiedPieceCorrect
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border-rose-200'
                    }`}
                  >
                    {activeEval.identifiedPieceCorrect ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5" />
                    )}
                    <span>
                      Identificação da Peça:{' '}
                      {activeEval.identifiedPieceCorrect ? 'Adequada' : 'Inadequada / Incompleta'}
                    </span>
                  </span>
                  <span className="text-slate-600">
                    Informada: <strong>{attempt.identifiedPieceName || '(Não informada)'}</strong> · Esperada:{' '}
                    <strong>{activeEval.expectedPieceName}</strong>
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleOpenSaveToNotebook(activeEval)}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BookmarkPlus className="w-4 h-4" />
              <span>Salvar no Caderno de Revisão</span>
            </button>
          </div>

          {viewMode === 'correction' ? (
            <>
              {/* Criteria Grading Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-amber-700" />
                    <span>Pontuação Item a Item (Conforme Critérios)</span>
                  </span>
                  <span className="font-mono text-xs font-extrabold text-slate-900 tabular-nums">
                    Total: {activeEval.awardedScore.toFixed(2)} / {activeEval.maxScore.toFixed(2)}
                  </span>
                </div>
                <div className="divide-y divide-slate-100">
                  {activeEval.criterionEvaluations.map((crit) => (
                    <div key={crit.criterionId} className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                      <div className="md:col-span-8 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                            {crit.itemCode}
                          </span>
                          <span className="text-xs font-bold text-slate-900">{crit.description}</span>
                        </div>
                        <div className="text-[11px] font-semibold text-amber-800">
                          Base esperada: {crit.expectedLegalBasis}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                          {crit.justification}
                        </p>
                      </div>
                      <div className="md:col-span-4 flex md:flex-col items-center md:items-end justify-between gap-2">
                        <span className="font-mono text-sm font-black text-slate-900 tabular-nums">
                          {crit.awardedPoints.toFixed(2)} / {crit.maxPoints.toFixed(2)}
                        </span>
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            crit.metStatus === 'atendido'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : crit.metStatus === 'parcial'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-rose-50 text-rose-800 border-rose-200'
                          }`}
                        >
                          {crit.metStatus === 'atendido'
                            ? 'Atendido'
                            : crit.metStatus === 'parcial'
                            ? 'Parcial'
                            : 'Não atendido'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Qualitative Analysis 2x2 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    Pontos Positivos Identificados
                  </div>
                  {activeEval.positivePoints.length === 0 ? (
                    <p className="text-xs text-slate-400">Nenhum ponto positivo registrado.</p>
                  ) : (
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                      {activeEval.positivePoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-rose-700">
                    Erros Jurídicos / Imprecisões
                  </div>
                  {activeEval.legalErrors.length === 0 ? (
                    <p className="text-xs text-slate-500">Nenhum erro jurídico grave apontado.</p>
                  ) : (
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                      {activeEval.legalErrors.map((err, i) => (
                        <li key={i}>{err}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                    Fundamentos Legais / Súmulas Faltantes
                  </div>
                  {activeEval.missingLegalFoundations.length === 0 ? (
                    <p className="text-xs text-slate-500">Todos os fundamentos principais foram citados.</p>
                  ) : (
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                      {activeEval.missingLegalFoundations.map((fn, i) => (
                        <li key={i}>{fn}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    Sugestões de Melhoria Técnica
                  </div>
                  {activeEval.improvementSuggestions.length === 0 ? (
                    <p className="text-xs text-slate-400">Sem observações adicionais.</p>
                  ) : (
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                      {activeEval.improvementSuggestions.map((sug, i) => (
                        <li key={i}>{sug}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* Side-by-side Student Answer vs Official/Configured Mirror */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600 pb-2 border-b border-slate-100">
                  Sua Resposta Enviada
                </div>
                <div className="font-serif text-sm text-slate-800 whitespace-pre-line leading-relaxed max-h-[540px] overflow-y-auto">
                  {studentAnswerObj?.content?.trim() || '[Resposta deixada em branco]'}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-amber-200 p-5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-amber-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                    <Scale className="w-4 h-4" />
                    <span>{isOfficialMirror ? 'Espelho Oficial FGV' : 'Padrão de Resposta Comentado'}</span>
                  </span>
                </div>
                {answerKeyObj?.legalFoundations && answerKeyObj.legalFoundations.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
                    <strong>Fundamentos essenciais: </strong>
                    {answerKeyObj.legalFoundations.join(' · ')}
                  </div>
                )}
                <div className="font-serif text-sm text-slate-800 whitespace-pre-line leading-relaxed max-h-[500px] overflow-y-auto">
                  {answerKeyObj?.modelAnswer || activeEval.commentedModelAnswer}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Save to Caderno de Revisão Modal */}
      {savingTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 shadow-2xl space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Salvar no Caderno de Revisão Discursivo
            </h3>
            <p className="text-xs text-slate-600">
              Item selecionado: <strong className="text-slate-900">{savingTarget.label}</strong>
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Categoria Principal do Erro / Ponto de Atenção
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as DiscursiveErrorCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 bg-white"
              >
                {(Object.keys(ERROR_CATEGORY_LABELS) as DiscursiveErrorCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {ERROR_CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Anotações Pessoais de Revisão (Opcional)
              </label>
              <textarea
                rows={4}
                value={personalNoteInput}
                onChange={(e) => setPersonalNoteInput(e.target.value)}
                placeholder="Ex.: Lembrar de citar expressamente o Art. 6º da Lei 12.016/2009 e requerer a ciência da Procuradoria..."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:border-amber-600 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setSavingTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmSaveNote()}
                className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Salvar no Caderno
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
