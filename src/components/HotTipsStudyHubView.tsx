import React, { useMemo, useState, useEffect } from 'react';
import {
  Flame,
  BarChart3,
  CalendarClock,
  BookMarked,
  Play,
  Search,
  CheckSquare,
  Square,
  ExternalLink,
  AlertCircle,
  Scale,
  GitBranch,
  Upload,
  Plus,
  Trash2,
  ArrowRight,
  Layers,
  ChevronDown,
  ChevronUp,
  FileText,
} from 'lucide-react';
import { DisciplineType, Question } from '../types/oab';
import { AVAILABLE_EXAMS, getAllQuestions, getExamQuestions } from '../data/examsRegistry';
import { OAB_OFFICIAL_DISTRIBUTION } from '../data/oabOfficialDistributions';
import {
  GAMMA_ORIGINAL_URL,
  HOT_TIPS_DECK,
  HotTipEntry,
  OAB_49_EXAM_SCHEDULE,
  POST_2015_REFORMS,
  PRIORITY_DISCIPLINE_META,
  PriorityTier,
  WEEKLY_3H_STUDY_PLAN,
} from '../data/oabHotTipsData';

interface HotTipsStudyHubViewProps {
  onSelectDiscipline: (discipline: DisciplineType) => void;
  onStartTopicDrill: (title: string, questions: Question[]) => void;
  userAnswers: Record<number, string>;
}

type HubSection = 'dicas' | 'estatisticas' | 'plano49' | 'gamma';
type StatsWindow = 'last5' | 'last10' | 'last20' | 'all46';
type TipsFilter = 'all' | 'focus5' | 'reforms' | 'etica_trib';

interface ImportedGammaCard {
  id: string;
  title: string;
  discipline: string;
  bullets: string[];
  createdAt: string;
}

const STORAGE_PLAN_DONE = 'juris_tantum_49_plan_done_v1';
const STORAGE_REFORMS_DONE = 'juris_tantum_post2015_reforms_done_v1';
const STORAGE_GAMMA_CARDS = 'juris_tantum_gamma_imported_cards_v1';

const PRIORITY_LABEL: Record<PriorityTier, string> = {
  MAXIMA: 'Prioridade Máxima',
  ALTA: 'Prioridade Alta',
  MEDIA: 'Prioridade Média',
  COMPLEMENTAR: 'Complementar',
};

const PRIORITY_STYLE: Record<PriorityTier, string> = {
  MAXIMA: 'bg-amber-50 text-amber-900 border-amber-300',
  ALTA: 'bg-emerald-50 text-emerald-900 border-emerald-300',
  MEDIA: 'bg-sky-50 text-sky-900 border-sky-300',
  COMPLEMENTAR: 'bg-slate-100 text-slate-700 border-slate-300',
};

function normalizeDisciplineName(name: string): DisciplineType {
  if (name === 'Estatuto da Criança e do Adolescente') {
    return 'Estatuto da Criança e do Adolescente (ECA)';
  }
  return name as DisciplineType;
}

function parseGammaMarkdownToCards(rawText: string): ImportedGammaCard[] {
  const clean = rawText.replace(/\r\n/g, '\n').trim();
  if (!clean) return [];

  const lines = clean.split('\n');
  const cards: ImportedGammaCard[] = [];
  let currentTitle = 'Anotações Importadas — Dicas Quentes OAB';
  let currentBullets: string[] = [];

  const flush = () => {
    const trimmedBullets = currentBullets.map((b) => b.trim()).filter(Boolean);
    if (trimmedBullets.length > 0 || currentTitle !== 'Anotações Importadas — Dicas Quentes OAB') {
      cards.push({
        id: `gamma-${Date.now()}-${cards.length}`,
        title: currentTitle,
        discipline: inferDisciplineFromText(`${currentTitle} ${trimmedBullets.join(' ')}`),
        bullets: trimmedBullets.length > 0 ? trimmedBullets : ['Bloco importado sem itens detalhados.'],
        createdAt: new Date().toISOString(),
      });
    }
    currentBullets = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (/^#{1,3}\s+/.test(line)) {
      if (currentBullets.length > 0) flush();
      currentTitle = line.replace(/^#{1,3}\s+/, '').trim();
    } else if (/^(?:[-*•]|\d+[.)])\s+/.test(line)) {
      currentBullets.push(line.replace(/^(?:[-*•]|\d+[.)])\s+/, '').trim());
    } else {
      currentBullets.push(line);
    }
  }
  flush();

  return cards;
}

function inferDisciplineFromText(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('ética') || lower.includes('estatuto da advocacia') || lower.includes('prerrogativa')) return 'Ética Profissional';
  if (lower.includes('processo civil') || lower.includes('cpc') || lower.includes('cumprimento de sentença') || lower.includes('agravo')) return 'Direito Processual Civil';
  if (lower.includes('processo do trabalho') || lower.includes('recurso ordinário') || lower.includes('depósito recursal')) return 'Direito Processual do Trabalho';
  if (lower.includes('trabalho') || lower.includes('clt') || lower.includes('teletrabalho')) return 'Direito do Trabalho';
  if (lower.includes('processo penal') || lower.includes('cpp') || lower.includes('anpp') || lower.includes('preventiva')) return 'Direito Processual Penal';
  if (lower.includes('penal') || lower.includes('estelionato') || lower.includes('roubo') || lower.includes('crime')) return 'Direito Penal';
  if (lower.includes('tribut') || lower.includes('ctn') || lower.includes('icms') || lower.includes('iptu')) return 'Direito Tributário';
  if (lower.includes('constituc') || lower.includes('adi') || lower.includes('adpf')) return 'Direito Constitucional';
  if (lower.includes('administrat') || lower.includes('licitaç') || lower.includes('improbidade')) return 'Direito Administrativo';
  if (lower.includes('civil') || lower.includes('contrato') || lower.includes('sucess')) return 'Direito Civil';
  return 'Geral / Multidisciplinar';
}

export function HotTipsStudyHubView({
  onSelectDiscipline,
  onStartTopicDrill,
  userAnswers,
}: HotTipsStudyHubViewProps) {
  const [section, setSection] = useState<HubSection>('dicas');
  const [tipsFilter, setTipsFilter] = useState<TipsFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedMindMaps, setExpandedMindMaps] = useState<Record<string, boolean>>({
    'tip-cpc-cumprimento': true,
  });

  const [statsWindow, setStatsWindow] = useState<StatsWindow>('all46');
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | PriorityTier>('ALL');

  const [completedPlanIds, setCompletedPlanIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PLAN_DONE);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [completedReformsIds, setCompletedReformsIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REFORMS_DONE);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [importedGammaCards, setImportedGammaCards] = useState<ImportedGammaCard[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_GAMMA_CARDS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [gammaPasteText, setGammaPasteText] = useState('');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PLAN_DONE, JSON.stringify(completedPlanIds));
    } catch {}
  }, [completedPlanIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REFORMS_DONE, JSON.stringify(completedReformsIds));
    } catch {}
  }, [completedReformsIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GAMMA_CARDS, JSON.stringify(importedGammaCards));
    } catch {}
  }, [importedGammaCards]);

  const allBankQuestions = useMemo(() => getAllQuestions(), []);

  // Build dynamic exam statistics from the real registry
  const statsData = useMemo(() => {
    const windowCount =
      statsWindow === 'last5'
        ? 5
        : statsWindow === 'last10'
        ? 10
        : statsWindow === 'last20'
        ? 20
        : AVAILABLE_EXAMS.length;

    const selectedExams = AVAILABLE_EXAMS.slice(0, windowCount);
    const questionsSlice = selectedExams.flatMap((exam) => getExamQuestions(exam.id));
    const totalQuestionsInWindow = questionsSlice.length;

    const countsByDiscipline: Record<string, number> = {};
    const answeredByDiscipline: Record<string, { answered: number; correct: number }> = {};

    for (const q of questionsSlice) {
      const norm = normalizeDisciplineName(q.discipline);
      countsByDiscipline[norm] = (countsByDiscipline[norm] || 0) + 1;

      const userAns = userAnswers[q.id];
      if (userAns) {
        if (!answeredByDiscipline[norm]) {
          answeredByDiscipline[norm] = { answered: 0, correct: 0 };
        }
        answeredByDiscipline[norm].answered += 1;
        if (userAns === q.correctOption) {
          answeredByDiscipline[norm].correct += 1;
        }
      }
    }

    const officialWeights = new Map<string, number>();
    for (const item of OAB_OFFICIAL_DISTRIBUTION) {
      officialWeights.set(item.discipline, item.questionCount);
    }

    const rows = Object.entries(countsByDiscipline)
      .map(([discipline, count]) => {
        const meta = PRIORITY_DISCIPLINE_META[discipline] || {
          priority: 'COMPLEMENTAR' as PriorityTier,
          difficulty: 'Média' as const,
          topTopics: ['Temas gerais do edital'],
          keyArticles: 'Legislação vigente',
          trendNote: 'Disciplina regular do Exame Unificado.',
        };
        const perf = answeredByDiscipline[discipline] || { answered: 0, correct: 0 };
        const pct = totalQuestionsInWindow > 0 ? (count / totalQuestionsInWindow) * 100 : 0;
        const officialCount = officialWeights.get(discipline) ?? 2;

        return {
          discipline: discipline as DisciplineType,
          count,
          percentage: pct,
          officialCount,
          priority: meta.priority,
          difficulty: meta.difficulty,
          topTopics: meta.topTopics,
          keyArticles: meta.keyArticles,
          trendNote: meta.trendNote,
          userAnswered: perf.answered,
          userCorrect: perf.correct,
        };
      })
      .sort((a, b) => b.count - a.count || a.discipline.localeCompare(b.discipline));

    return {
      examCount: selectedExams.length,
      totalQuestionsInWindow,
      rows,
    };
  }, [statsWindow, userAnswers]);

  const filteredStatsRows = useMemo(() => {
    if (priorityFilter === 'ALL') return statsData.rows;
    return statsData.rows.filter((r) => r.priority === priorityFilter);
  }, [statsData.rows, priorityFilter]);

  const filteredTips = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return HOT_TIPS_DECK.filter((tip) => {
      if (tipsFilter === 'focus5' && !tip.focusTarget) return false;
      if (tipsFilter === 'reforms' && !tip.post2015Update) return false;
      if (
        tipsFilter === 'etica_trib' &&
        tip.discipline !== 'Ética Profissional' &&
        tip.discipline !== 'Direito Tributário'
      ) {
        return false;
      }
      if (!query) return true;
      return (
        tip.title.toLowerCase().includes(query) ||
        tip.discipline.toLowerCase().includes(query) ||
        tip.subtitle.toLowerCase().includes(query) ||
        tip.legalBasis.toLowerCase().includes(query) ||
        tip.fgvTrap.toLowerCase().includes(query) ||
        tip.hotInsights.some((h) => h.toLowerCase().includes(query))
      );
    });
  }, [tipsFilter, searchQuery]);

  // Launch a real FGV question drill matching a Hot Tip or Reform
  const launchKeywordDrill = (
    title: string,
    discipline: DisciplineType,
    keywords: string[],
    limit = 15
  ) => {
    const normTarget = normalizeDisciplineName(discipline);
    const pool = allBankQuestions.filter((q) => normalizeDisciplineName(q.discipline) === normTarget);
    const lowerKeywords = keywords.map((k) => k.toLowerCase());

    const matched = pool.filter((q) => {
      const hay = `${q.topic} ${q.statement} ${q.legalBasis} ${q.commentary}`.toLowerCase();
      return lowerKeywords.some((kw) => hay.includes(kw));
    });

    const finalSet = (matched.length >= 5 ? matched : pool).slice(0, limit);
    if (finalSet.length > 0) {
      onStartTopicDrill(title, finalSet);
    } else {
      onSelectDiscipline(discipline);
    }
  };

  // Launch mixed 25-question drill covering the 5 critical areas
  const launchCritical5MixedDrill = () => {
    const targetDisciplines: DisciplineType[] = [
      'Direito Processual Civil',
      'Direito do Trabalho',
      'Direito Processual do Trabalho',
      'Direito Penal',
      'Direito Processual Penal',
    ];
    const recentExamsQuestions = AVAILABLE_EXAMS.slice(0, 12).flatMap((e) => getExamQuestions(e.id));
    const curated: Question[] = [];

    for (const disc of targetDisciplines) {
      const byDisc = recentExamsQuestions.filter((q) => q.discipline === disc).slice(0, 5);
      curated.push(...byDisc);
    }

    if (curated.length > 0) {
      onStartTopicDrill('Simulado Focado — 5 Disciplinas Críticas (25Q Recentes FGV)', curated);
    }
  };

  const handleImportGammaText = () => {
    const parsed = parseGammaMarkdownToCards(gammaPasteText);
    if (parsed.length === 0) {
      setImportFeedback('Cole ao menos um título ou tópico de texto antes de importar.');
      return;
    }
    setImportedGammaCards((prev) => [...parsed, ...prev]);
    setGammaPasteText('');
    setImportFeedback(`${parsed.length} bloco(s) de estudo adicionados ao seu caderno local.`);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseGammaMarkdownToCards(content);
      if (parsed.length > 0) {
        setImportedGammaCards((prev) => [...parsed, ...prev]);
        setImportFeedback(`Arquivo "${file.name}" importado (${parsed.length} blocos).`);
      } else {
        setImportFeedback('Não foi possível extrair tópicos do arquivo selecionado.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const completedPlanCount = WEEKLY_3H_STUDY_PLAN.filter((b) => completedPlanIds[b.id]).length;
  const completedReformsCount = POST_2015_REFORMS.filter((r) => completedReformsIds[r.id]).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Top Strategic Workspace Header */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Flame className="w-4 h-4 text-amber-600" />
              <span>Central Estratégica OAB/FGV</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-600 tabular-nums">
                {AVAILABLE_EXAMS.length} Provas / {allBankQuestions.length.toLocaleString('pt-BR')} Questões Reais
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Dicas Quentes, Raio-X Estatístico & Plano 49º Exame
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Estudo dirigido integrado ao banco real da FGV: revise pegadinhas recorrentes, mapas mentais, atualizações legislativas pós-2015 e treine imediatamente com questões oficiais do tema.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={launchCritical5MixedDrill}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Treino Misto das 5 Críticas (25Q)</span>
            </button>
            <a
              href={GAMMA_ORIGINAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              <span>Abrir Link Original no Gamma</span>
            </a>
          </div>
        </div>

        {/* Section Switcher Bar */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSection('dicas')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              section === 'dicas'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Dicas Quentes & Mapas</span>
          </button>

          <button
            type="button"
            onClick={() => setSection('estatisticas')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              section === 'estatisticas'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Raio-X Estatístico ({AVAILABLE_EXAMS.length} Provas)</span>
          </button>

          <button
            type="button"
            onClick={() => setSection('plano49')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              section === 'plano49'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <CalendarClock className="w-4 h-4" />
            <span>Plano 49º Exame (3h/dia)</span>
          </button>

          <button
            type="button"
            onClick={() => setSection('gamma')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              section === 'gamma'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            <span>Importar Notas do Gamma</span>
            {importedGammaCards.length > 0 && (
              <span className="font-mono text-[11px] opacity-90 tabular-nums">
                ({importedGammaCards.length})
              </span>
            )}
          </button>
        </div>
      </section>

      {/* SECTION 1: DICAS QUENTES & MAPAS MENTAIS */}
      {section === 'dicas' && (
        <section className="space-y-5">
          {/* Filter & Search Toolbar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Todos os Guias' },
                  { id: 'focus5', label: '5 Disciplinas Críticas' },
                  { id: 'reforms', label: 'Reformas Pós-2015' },
                  { id: 'etica_trib', label: 'Ética & Tributário (2ª Fase)' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTipsFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    tipsFilter === f.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar artigo, tema ou pegadinha..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>
          </div>

          {filteredTips.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">
                Nenhuma dica encontrada para "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setTipsFilter('all');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
              >
                Limpar Filtros
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredTips.map((tip: HotTipEntry) => {
                const isMindMapOpen = Boolean(expandedMindMaps[tip.id]);
                return (
                  <article
                    key={tip.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5"
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wide">
                          <span className="text-amber-800">{tip.discipline}</span>
                          <span className="text-slate-300">•</span>
                          <span className={`px-2 py-0.5 rounded-md border ${PRIORITY_STYLE[tip.priority]}`}>
                            {PRIORITY_LABEL[tip.priority]}
                          </span>
                          {tip.post2015Update && (
                            <span className="px-2 py-0.5 rounded-md border border-indigo-200 bg-indigo-50 text-indigo-800">
                              Atualização Pós-2015
                            </span>
                          )}
                        </div>
                        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                          {tip.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600">{tip.subtitle}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          launchKeywordDrill(
                            `Dicas Quentes: ${tip.title}`,
                            tip.discipline,
                            tip.searchKeywords,
                            15
                          )
                        }
                        className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Praticar Questões do Tema</span>
                      </button>
                    </div>

                    {/* Legal Basis & FGV Trap Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                          <Scale className="w-3.5 h-3.5 text-amber-700" />
                          <span>Base Legal Essencial</span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                          {tip.legalBasis}
                        </p>
                      </div>

                      <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
                        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-rose-800 mb-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-700" />
                          <span>Pegadinha Clássica da FGV</span>
                        </div>
                        <p className="text-xs sm:text-sm text-rose-950 leading-relaxed">
                          {tip.fgvTrap}
                        </p>
                      </div>
                    </div>

                    {/* Comparative Table if present */}
                    {tip.comparison && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 rounded-xl border border-slate-200 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
                        <div className="p-4 bg-white">
                          <div className="text-xs font-extrabold text-slate-900 mb-1">
                            {tip.comparison.leftLabel}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {tip.comparison.leftText}
                          </p>
                        </div>
                        <div className="p-4 bg-slate-50/60">
                          <div className="text-xs font-extrabold text-slate-900 mb-1">
                            {tip.comparison.rightLabel}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {tip.comparison.rightText}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Bullet Highlights */}
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                        Pontos de Ouro para Memorização
                      </h3>
                      <ul className="space-y-2">
                        {tip.hotInsights.map((insight, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                          >
                            <span className="font-mono text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5 mt-0.5 shrink-0 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{insight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Collapsible Hierarchical Mind Map */}
                    <div className="border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMindMaps((prev) => ({ ...prev, [tip.id]: !prev[tip.id] }))
                        }
                        className="flex items-center justify-between w-full text-left py-1.5 text-xs font-extrabold text-slate-800 hover:text-amber-800 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <GitBranch className="w-4 h-4 text-amber-700" />
                          <span>Mapa Mental Sintético — {tip.mindMap.root}</span>
                        </span>
                        {isMindMapOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500" />
                        )}
                      </button>

                      {isMindMapOpen && (
                        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-800 space-y-3">
                          <div className="font-bold text-slate-950">{tip.mindMap.root}</div>
                          <div className="space-y-2.5 pl-2">
                            {tip.mindMap.branches.map((branch, bIdx) => (
                              <div key={bIdx} className="space-y-1">
                                <div className="font-bold text-amber-900">
                                  {bIdx === tip.mindMap.branches.length - 1 ? '└── ' : '├── '}
                                  {branch.label}
                                </div>
                                <div className="pl-5 space-y-0.5 text-slate-600">
                                  {branch.children.map((leaf, lIdx) => (
                                    <div key={lIdx}>
                                      {lIdx === branch.children.length - 1 ? '└── ' : '├── '}
                                      {leaf}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* SECTION 2: RAIO-X ESTATÍSTICO REAL DAS PROVAS DO ACERVO */}
      {section === 'estatisticas' && (
        <section className="space-y-5">
          {/* Controls & Summary Metrics */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Contagem Efetiva por Disciplina no Acervo Real da Plataforma
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Números calculados dinamicamente sobre as questões oficiais cadastradas (sem percentuais inventados). Observe que Financeiro, Previdenciário e Eleitoral passaram a integrar o edital a partir do 38º Exame.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0">
                {(
                  [
                    { id: 'last5', label: 'Últimas 5 Provas' },
                    { id: 'last10', label: 'Últimas 10 Provas' },
                    { id: 'last20', label: 'Últimas 20 Provas' },
                    { id: 'all46', label: `Todas as ${AVAILABLE_EXAMS.length} Provas` },
                  ] as const
                ).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setStatsWindow(w.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      statsWindow === w.id
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">Provas Analisadas</div>
                <div className="text-xl font-extrabold text-slate-900 font-mono tabular-nums mt-0.5">
                  {statsData.examCount}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">Questões Contabilizadas</div>
                <div className="text-xl font-extrabold text-slate-900 font-mono tabular-nums mt-0.5">
                  {statsData.totalQuestionsInWindow.toLocaleString('pt-BR')}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">Nota de Corte 1ª Fase</div>
                <div className="text-xl font-extrabold text-amber-800 font-mono tabular-nums mt-0.5">
                  40 / 80 (50%)
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">Disciplinas do Edital</div>
                <div className="text-xl font-extrabold text-slate-900 font-mono tabular-nums mt-0.5">
                  {statsData.rows.length}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-xs font-bold text-slate-500 mr-1">Filtrar Prioridade:</span>
              {(['ALL', 'MAXIMA', 'ALTA', 'MEDIA', 'COMPLEMENTAR'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setPriorityFilter(tier)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    priorityFilter === tier
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {tier === 'ALL' ? 'Todas' : PRIORITY_LABEL[tier]}
                </button>
              ))}
            </div>
          </div>

          {/* Incidence Data Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                    <th className="py-3 px-4">Disciplina & Assuntos Recorrentes</th>
                    <th className="py-3 px-3 text-right">Questões</th>
                    <th className="py-3 px-3 text-right">Participação</th>
                    <th className="py-3 px-3 text-right">Edital Atual</th>
                    <th className="py-3 px-3">Prioridade</th>
                    <th className="py-3 px-4 text-right">Treino</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {filteredStatsRows.map((row) => (
                    <tr key={row.discipline} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 max-w-md">
                        <div className="font-bold text-slate-900">{row.discipline}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          <strong className="text-slate-700">Temas:</strong> {row.topTopics.slice(0, 3).join(' · ')}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 font-mono">
                          {row.keyArticles}
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {row.count}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                        {row.percentage.toFixed(1)}%
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                        {row.officialCount} Q
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md border text-[11px] font-bold ${PRIORITY_STYLE[row.priority]}`}
                        >
                          {PRIORITY_LABEL[row.priority]}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectDiscipline(row.discipline)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Praticar</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 3: PLANO PERSONALIZADO 49º EXAME (3H/DIA + PÓS-2015 + TRIBUTÁRIO) */}
      {section === 'plano49' && (
        <section className="space-y-6">
          {/* Exam Target Summary Banner */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                  Planejamento Estratégico Individual
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  Rota para o {OAB_49_EXAM_SCHEDULE.targetExam}
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Foco em superar a marca anterior ({OAB_49_EXAM_SCHEDULE.previousScore}) fechando as lacunas legislativas pós-2015 nas 5 áreas críticas e construindo base simultânea para a 2ª Fase.
                </p>
              </div>
              <button
                type="button"
                onClick={launchCritical5MixedDrill}
                className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Iniciar Bateria das 5 Críticas (25Q)</span>
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mt-4">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">Edital Previsto</div>
                <div className="text-sm font-extrabold text-slate-900 font-mono tabular-nums mt-0.5">
                  {OAB_49_EXAM_SCHEDULE.editalDate}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">1ª Fase Objetiva</div>
                <div className="text-sm font-extrabold text-amber-800 font-mono tabular-nums mt-0.5">
                  {OAB_49_EXAM_SCHEDULE.firstPhaseDate}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">2ª Fase Prática</div>
                <div className="text-sm font-extrabold text-slate-900 font-mono tabular-nums mt-0.5">
                  {OAB_49_EXAM_SCHEDULE.secondPhaseDate}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">Área 2ª Fase</div>
                <div className="text-sm font-extrabold text-emerald-800 mt-0.5">
                  {OAB_49_EXAM_SCHEDULE.secondPhaseArea}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-500">Carga Diária</div>
                <div className="text-sm font-extrabold text-slate-900 font-mono tabular-nums mt-0.5">
                  {OAB_49_EXAM_SCHEDULE.dailyHours}
                </div>
              </div>
            </div>
          </div>

          {/* Weekly 3h Routine Checklist */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Ciclo Semanal Noturno (19h às 22h — 21h/semana)
                </h3>
                <p className="text-xs text-slate-600">
                  Divisão sugerida por bloco de 3h: 90 min de teoria & lei seca + 60 min de questões FGV comentadas + 30 min de revisão ativa/fichamento.
                </p>
              </div>
              <div className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg tabular-nums self-start sm:self-auto">
                Concluídos: {completedPlanCount} / {WEEKLY_3H_STUDY_PLAN.length}
              </div>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {WEEKLY_3H_STUDY_PLAN.map((block) => {
                const done = Boolean(completedPlanIds[block.id]);
                return (
                  <div
                    key={block.id}
                    className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      done ? 'bg-emerald-50/40' : 'bg-white hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setCompletedPlanIds((prev) => ({ ...prev, [block.id]: !prev[block.id] }))
                        }
                        aria-label={`Marcar ${block.dayLabel} como concluído`}
                        className="mt-0.5 text-slate-600 hover:text-emerald-700 cursor-pointer shrink-0"
                      >
                        {done ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400" />
                        )}
                      </button>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-extrabold text-slate-900">{block.dayLabel}</span>
                          <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                            {block.slotLabel}
                          </span>
                          <span className="font-bold text-amber-800">{block.discipline}</span>
                          {block.isSecondPhaseBridge && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-bold">
                              Ponte 2ª Fase
                            </span>
                          )}
                        </div>
                        <div className={`text-sm font-bold mt-0.5 ${done ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                          {block.topic}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{block.legalFocus}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectDiscipline(block.discipline)}
                      className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-900 hover:text-white text-slate-800 text-xs font-bold transition-colors cursor-pointer shrink-0"
                    >
                      <span>Treinar Matéria</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Post-2015 Legislative Updates Checklist */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Radar de Atualização Legislativa Pós-2015 (Essencial para Formados em 2015)
                </h3>
                <p className="text-xs text-slate-600">
                  Principais rupturas normativas posteriores à graduação em 2015 cobradas recorrentemente pela banca FGV.
                </p>
              </div>
              <div className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg tabular-nums self-start sm:self-auto">
                Dominados: {completedReformsCount} / {POST_2015_REFORMS.length}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {POST_2015_REFORMS.map((ref) => {
                const done = Boolean(completedReformsIds[ref.id]);
                return (
                  <div
                    key={ref.id}
                    className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                      done ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-extrabold uppercase tracking-wide text-amber-800">
                            {ref.discipline} · {ref.lawLabel}
                          </div>
                          <h4 className="text-sm font-extrabold text-slate-900 mt-0.5">
                            {ref.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setCompletedReformsIds((prev) => ({ ...prev, [ref.id]: !prev[ref.id] }))
                          }
                          aria-label={`Marcar ${ref.title} como revisado`}
                          className="text-slate-500 hover:text-emerald-700 cursor-pointer shrink-0"
                        >
                          {done ? (
                            <CheckSquare className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <Square className="w-5 h-5" />
                          )}
                        </button>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed">{ref.whatChanged}</p>
                      <p className="text-xs text-rose-900 bg-rose-50/70 border border-rose-200 rounded-lg p-2.5 leading-relaxed">
                        <strong>Foco FGV:</strong> {ref.fgvAlert}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        launchKeywordDrill(
                          `Revisão Pós-2015: ${ref.discipline}`,
                          ref.discipline,
                          ref.searchKeywords,
                          12
                        )
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Resolver Questões Sobre Esta Reforma</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: IMPORTAR NOTAS / GAMMA MARKDOWN */}
      {section === 'gamma' && (
        <section className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Importar Cartões do Documento Gamma (Markdown ou Texto)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
                  Como documentos do Gamma carregam o texto dinamicamente no navegador do usuário, você pode exportar seu material no Gamma em <strong>Markdown (.md)</strong> ou copiar os tópicos de lá e colar abaixo para transformá-los em cartões pesquisáveis no Juris Tantum.
                </p>
              </div>
              <a
                href={GAMMA_ORIGINAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 shrink-0 whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir Gamma</span>
              </a>
            </div>

            <textarea
              value={gammaPasteText}
              onChange={(e) => setGammaPasteText(e.target.value)}
              rows={6}
              placeholder={`Exemplo de colagem:\n## Ética Profissional — Prerrogativas\n- Inviolabilidade do escritório exige mandado específico e representante da OAB.\n- Honorários na falta de contrato: 1/3 no início, 1/3 até a sentença e 1/3 ao final.\n\n## Direito Tributário — Anterioridade\n- IPI respeita apenas a anterioridade nonagesimal (90 dias).`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleImportGammaText}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Converter em Cartões de Estudo</span>
                </button>

                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Carregar .md / .txt</span>
                  <input
                    type="file"
                    accept=".md,.txt,text/markdown,text/plain"
                    onChange={handleFileImport}
                    className="hidden"
                  />
                </label>
              </div>

              {importFeedback && (
                <span className="text-xs font-semibold text-emerald-800">{importFeedback}</span>
              )}
            </div>
          </div>

          {importedGammaCards.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
              <FileText className="w-8 h-8 text-slate-400 mx-auto" />
              <div className="text-sm font-bold text-slate-800">
                Nenhum cartão pessoal importado do Gamma ainda
              </div>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Os guias nativos da aba "Dicas Quentes & Mapas" já estão prontos para estudo. Quando quiser trazer anotações do seu Gamma, cole ou envie o arquivo `.md` acima.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {importedGammaCards.map((card) => (
                <div
                  key={card.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wide text-amber-800 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5" />
                          <span>{card.discipline}</span>
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          {card.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setImportedGammaCards((prev) => prev.filter((c) => c.id !== card.id))
                        }
                        title="Remover cartão"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                      {card.bullets.map((b, i) => (
                        <li key={i} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {card.discipline !== 'Geral / Multidisciplinar' && (
                    <button
                      type="button"
                      onClick={() => onSelectDiscipline(card.discipline as DisciplineType)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Praticar {card.discipline}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
