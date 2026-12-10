import { useState, useMemo } from 'react';
import {
  Scale,
  FileText,
  Clock,
  Play,
  SlidersHorizontal,
  ShieldCheck,
  Sparkles,
  Filter,
  RotateCcw,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  DISCURSIVE_DISCIPLINES,
  DiscursiveDiscipline,
  DiscursiveExamBundle,
  DiscursiveOriginType,
  DiscursivePracticeMode,
  StudentDiscursiveAttempt,
} from '../../types/discursive';
import { useDiscursive } from '../../context/DiscursiveContext';
import { formatDurationCompact } from '../../services/discursiveService';

interface DiscursiveCatalogViewProps {
  onOpenEditor: (attemptId: string) => void;
}

export function DiscursiveCatalogView({ onOpenEditor }: DiscursiveCatalogViewProps) {
  const { bundles, attempts, startAttempt, resumeAttempt, isAdmin } = useDiscursive();

  const [selectedDiscipline, setSelectedDiscipline] = useState<'all' | DiscursiveDiscipline>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<'all' | DiscursiveOriginType>('all');
  const [editionFilter, setEditionFilter] = useState<string>('all');
  const [customModalBundle, setCustomModalBundle] = useState<DiscursiveExamBundle | null>(null);
  const [customDuration, setCustomDuration] = useState<number>(300);
  const [customIncludePiece, setCustomIncludePiece] = useState<boolean>(true);
  const [customQuestions, setCustomQuestions] = useState<number[]>([1, 2, 3, 4]);

  const visibleBundles = useMemo(() => {
    return bundles.filter((b) => {
      if (!b.exam.published && !isAdmin) return false;
      if (selectedDiscipline !== 'all' && b.exam.discipline !== selectedDiscipline) return false;
      if (selectedOrigin !== 'all' && b.exam.originType !== selectedOrigin) return false;
      if (editionFilter !== 'all' && String(b.exam.edition) !== editionFilter) return false;
      return true;
    });
  }, [bundles, isAdmin, selectedDiscipline, selectedOrigin, editionFilter]);

  const availableEditions = useMemo(() => {
    const nums = Array.from(new Set(bundles.map((b) => b.exam.edition))).sort((a, b) => b - a);
    return nums;
  }, [bundles]);

  const inProgressAttempts = useMemo(
    () => attempts.filter((a) => a.status === 'in_progress'),
    [attempts]
  );

  const handleLaunchMode = async (
    bundle: DiscursiveExamBundle,
    mode: DiscursivePracticeMode
  ) => {
    const attempt = await startAttempt(bundle, mode);
    onOpenEditor(attempt.id);
  };

  const handleLaunchCustom = async () => {
    if (!customModalBundle) return;
    if (!customIncludePiece && customQuestions.length === 0) return;
    const attempt = await startAttempt(customModalBundle, 'custom_simulado', {
      customDurationMinutes: customDuration,
      includePiece: customIncludePiece,
      selectedQuestionNumbers: customQuestions,
    });
    setCustomModalBundle(null);
    onOpenEditor(attempt.id);
  };

  const handleResume = (attempt: StudentDiscursiveAttempt) => {
    resumeAttempt(attempt.id);
    onOpenEditor(attempt.id);
  };

  return (
    <div className="space-y-8">
      {/* Header / Context Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700 mb-2">
              2ª Fase do Exame de Ordem Unificado · Prática Jurídica & Correção Analítica
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Provas Discursivas & Peças Profissionais
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Resolva provas oficiais da FGV e simulados inéditos completos (1 Peça Profissional de 5,00 pontos + 4 ou 5 Questões Discursivas totalizando 5,00 pontos) ou importe provas em PDF na aba Administração.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Áreas</div>
              <div className="text-xl font-black font-mono text-slate-900 tabular-nums mt-0.5">7</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Nota Máx.</div>
              <div className="text-xl font-black font-mono text-slate-900 tabular-nums mt-0.5">10,00</div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">Aprovação</div>
              <div className="text-xl font-black font-mono text-amber-900 tabular-nums mt-0.5">6,00</div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Active Drafts if any */}
      {inProgressAttempts.length > 0 && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2 text-amber-950 font-extrabold text-sm">
              <RotateCcw className="w-4 h-4 text-amber-700" />
              <span>Simulados em Andamento (Salvos Automaticamente)</span>
            </div>
            <span className="text-xs font-mono font-bold text-amber-800 tabular-nums">
              {inProgressAttempts.length} rascunho(s)
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {inProgressAttempts.slice(0, 4).map((att) => (
              <div
                key={att.id}
                className="bg-white border border-amber-200 rounded-xl p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    {att.discipline}
                  </div>
                  <div className="text-sm font-bold text-slate-900 truncate">{att.examTitle}</div>
                  <div className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                    Restante: {formatDurationCompact(att.timeRemainingSeconds)} ·{' '}
                    {att.includePiece ? 'Peça + ' : ''}
                    {att.selectedQuestionNumbers.length} Q
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleResume(att)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shrink-0 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Retomar</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7 Official Disciplines Grid */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
            <Scale className="w-4 h-4 text-amber-700" />
            <span>Seleção por Área da 2ª Fase (7 Disciplinas Oficiais)</span>
          </h2>
          {selectedDiscipline !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedDiscipline('all')}
              className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
            >
              Mostrar todas as áreas
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedDiscipline('all')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              selectedDiscipline === 'all'
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wider opacity-75">Todas</div>
            <div className="text-sm font-extrabold mt-0.5 tabular-nums">{bundles.length} provas</div>
          </button>
          {DISCURSIVE_DISCIPLINES.map((disc) => {
            const count = bundles.filter(
              (b) => b.exam.discipline === disc && (b.exam.published || isAdmin)
            ).length;
            const active = selectedDiscipline === disc;
            return (
              <button
                key={disc}
                type="button"
                onClick={() => setSelectedDiscipline(disc)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className="text-[11px] font-bold leading-snug line-clamp-2">
                  {disc.replace('Direito ', 'Dir. ')}
                </div>
                <div className={`text-[11px] font-mono tabular-nums mt-1 ${active ? 'text-amber-100' : 'text-slate-500'}`}>
                  {count} {count === 1 ? 'prova' : 'provas'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters Row */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Origem:</span>
          </div>
          {(['all', 'fgv_oficial', 'simulado_inedito'] as const).map((orig) => (
            <button
              key={orig}
              type="button"
              onClick={() => setSelectedOrigin(orig)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                selectedOrigin === orig
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {orig === 'all'
                ? 'Todas'
                : orig === 'fgv_oficial'
                ? 'Provas Oficiais FGV'
                : 'Simulados Inéditos'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="edition-filter" className="text-xs font-bold text-slate-600">
            Exame / Edição:
          </label>
          <select
            id="edition-filter"
            value={editionFilter}
            onChange={(e) => setEditionFilter(e.target.value)}
            className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-slate-800"
          >
            <option value="all">Todas as edições</option>
            {availableEditions.map((ed) => (
              <option key={ed} value={String(ed)}>
                {ed}ª Edição / Exame
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Exams List */}
      {visibleBundles.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">
            Nenhuma prova discursiva encontrada com estes filtros
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
            Altere os filtros acima ou importe provas anteriores da FGV em PDF através do painel Administrativo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {visibleBundles.map((bundle) => {
            const isFgv = bundle.exam.originType === 'fgv_oficial';
            return (
              <div
                key={bundle.exam.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 text-slate-800 border border-slate-200">
                      {bundle.exam.discipline}
                    </span>
                    <div className="flex items-center gap-2 text-[11px] font-bold">
                      {isFgv ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          FGV Oficial · {bundle.exam.edition}º Exame
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                          <Sparkles className="w-3.5 h-3.5" />
                          Simulado Inédito · Critério Pedagógico
                        </span>
                      )}
                      {!bundle.exam.published && (
                        <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                          Rascunho Admin
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">
                      {bundle.exam.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {bundle.exam.description}
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Estrutura da Prova
                    </div>
                    <div className="text-xs font-semibold text-slate-800">
                      1 Peça Profissional ({bundle.piece.maxScore.toFixed(2).replace('.', ',')} pts) + {bundle.questions.length} Questões Discursivas (
                      {(bundle.questions[0]?.maxScore ?? 1.25).toFixed(2).replace('.', ',')} pt{(bundle.questions[0]?.maxScore ?? 1.25) === 1 ? '' : 's'} cada)
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {Math.round(bundle.exam.durationMinutes / 60)}h ({bundle.exam.durationMinutes} min)
                      </span>
                      <span>·</span>
                      <span>Corte: {bundle.exam.passingScore.toFixed(2).replace('.', ',')} pts</span>
                    </div>
                  </div>
                </div>

                {/* Action Modes */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => void handleLaunchMode(bundle, 'full_exam')}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-amber-400" />
                    <span>
                      Resolver Prova Completa (Peça + {bundle.questions.length} Questões · {Math.round(bundle.exam.durationMinutes / 60)}h)
                    </span>
                  </button>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => void handleLaunchMode(bundle, 'piece_only')}
                      className="py-2 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200 text-[11px] font-bold transition-colors cursor-pointer text-center"
                    >
                      Só a Peça ({bundle.piece.maxScore.toFixed(2).replace('.', ',')})
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleLaunchMode(bundle, 'questions_only')}
                      className="py-2 px-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-[11px] font-bold transition-colors cursor-pointer text-center"
                    >
                      Só Questões (Q1-Q{bundle.questions.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomModalBundle(bundle);
                        setCustomDuration(bundle.exam.durationMinutes || 300);
                        setCustomIncludePiece(true);
                        setCustomQuestions(bundle.questions.map((q) => q.questionNumber));
                      }}
                      className="py-2 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-[11px] font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3 h-3" />
                      <span>Personalizar</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Custom Simulado Modal */}
      {customModalBundle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                  Simulado Personalizado — 2ª Fase
                </div>
                <h3 className="font-serif text-lg font-bold text-slate-900 mt-0.5">
                  {customModalBundle.exam.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCustomModalBundle(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Duração do Cronômetro Regressivo (em minutos)
                </label>
                <div className="flex items-center gap-2">
                  {[60, 120, 180, 300].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setCustomDuration(mins)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono border cursor-pointer ${
                        customDuration === mins
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {mins / 60}h ({mins}m)
                    </button>
                  ))}
                  <input
                    type="number"
                    min={15}
                    max={600}
                    value={customDuration}
                    onChange={(e) => setCustomDuration(Math.max(15, Math.min(600, Number(e.target.value) || 60)))}
                    className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-700 mb-2">
                  Itens Incluídos no Simulado
                </div>
                <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={customIncludePiece}
                    onChange={(e) => setCustomIncludePiece(e.target.checked)}
                    className="rounded border-slate-300 text-amber-600"
                  />
                  <span className="text-xs font-bold text-slate-900">
                    Peça Prático-Profissional (5,00 pts)
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-2">
                  {customModalBundle.questions.map((q) => {
                    const checked = customQuestions.includes(q.questionNumber);
                    return (
                      <label
                        key={q.id}
                        className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-white cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setCustomQuestions((prev) => [...prev, q.questionNumber].sort());
                            } else {
                              setCustomQuestions((prev) => prev.filter((n) => n !== q.questionNumber));
                            }
                          }}
                          className="rounded border-slate-300 text-amber-600"
                        />
                        <span className="text-xs font-semibold text-slate-800 truncate">
                          Questão {q.questionNumber} ({q.maxScore.toFixed(2).replace('.', ',')})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCustomModalBundle(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={!customIncludePiece && customQuestions.length === 0}
                onClick={() => void handleLaunchCustom()}
                className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white text-xs font-extrabold cursor-pointer"
              >
                Iniciar Simulado Personalizado
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
