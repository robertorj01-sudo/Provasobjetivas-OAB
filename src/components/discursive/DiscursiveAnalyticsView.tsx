import { useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  TrendingUp,
  Award,
  FileText,
  CheckCircle2,
  Eye,
  Play,
  AlertCircle,
} from 'lucide-react';
import { useDiscursive } from '../../context/DiscursiveContext';
import { DISCURSIVE_DISCIPLINES } from '../../types/discursive';
import { formatDurationCompact } from '../../services/discursiveService';

interface DiscursiveAnalyticsViewProps {
  onOpenEditor: (attemptId: string) => void;
  onOpenCorrection: (attemptId: string) => void;
}

export function DiscursiveAnalyticsView({
  onOpenEditor,
  onOpenCorrection,
}: DiscursiveAnalyticsViewProps) {
  const { attempts, corrections, revisionNotes } = useDiscursive();

  const stats = useMemo(() => {
    const correctedAttempts = attempts.filter((a) => a.status === 'corrected');
    const submittedCount = attempts.filter((a) => a.status !== 'in_progress').length;
    const piecesResolved = attempts.filter(
      (a) => a.status !== 'in_progress' && a.includePiece
    ).length;
    const questionsResolved = attempts
      .filter((a) => a.status !== 'in_progress')
      .reduce((acc, a) => acc + a.selectedQuestionNumbers.length, 0);

    // Normalized score out of 10.00
    const normalizedScores = corrections.map((c) =>
      c.totalMaxScore > 0 ? (c.totalAwardedScore / c.totalMaxScore) * 10 : 0
    );
    const avgScore =
      normalizedScores.length > 0
        ? normalizedScores.reduce((a, b) => a + b, 0) / normalizedScores.length
        : 0;
    const bestScore =
      normalizedScores.length > 0 ? Math.max(...normalizedScores) : 0;

    // Evolution over time (chronological)
    const evolutionData = [...corrections]
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      .map((c, idx) => ({
        label: `#${idx + 1}`,
        date: new Date(c.createdAt).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
        }),
        nota: Number(
          (c.totalMaxScore > 0 ? (c.totalAwardedScore / c.totalMaxScore) * 10 : 0).toFixed(2)
        ),
        discipline: c.discipline,
      }));

    // Performance across 7 disciplines
    const disciplineData = DISCURSIVE_DISCIPLINES.map((disc) => {
      const discCorrs = corrections.filter((c) => c.discipline === disc);
      const discAvg =
        discCorrs.length > 0
          ? discCorrs.reduce(
              (acc, c) => acc + (c.totalMaxScore > 0 ? (c.totalAwardedScore / c.totalMaxScore) * 10 : 0),
              0
            ) / discCorrs.length
          : 0;
      return {
        shortName: disc.replace('Direito ', '').replace('do ', ''),
        discipline: disc,
        media: Number(discAvg.toFixed(2)),
        count: discCorrs.length,
      };
    });

    // Top recurring weak criteria
    const weakCriteriaCounts = new Map<string, number>();
    for (const c of corrections) {
      for (const ev of c.evaluations) {
        for (const crit of ev.criterionEvaluations) {
          if (crit.metStatus !== 'atendido') {
            const key = crit.description;
            weakCriteriaCounts.set(key, (weakCriteriaCounts.get(key) || 0) + 1);
          }
        }
      }
    }
    const topWeaknesses = Array.from(weakCriteriaCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      correctedCount: correctedAttempts.length,
      submittedCount,
      piecesResolved,
      questionsResolved,
      avgScore,
      bestScore,
      evolutionData,
      disciplineData,
      topWeaknesses,
    };
  }, [attempts, corrections]);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Provas Concluídas
          </div>
          <div className="font-mono text-2xl font-black text-slate-900 tabular-nums mt-1">
            {stats.submittedCount}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Peças Elaboradas
          </div>
          <div className="font-mono text-2xl font-black text-slate-900 tabular-nums mt-1">
            {stats.piecesResolved}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Questões Resolvidas
          </div>
          <div className="font-mono text-2xl font-black text-slate-900 tabular-nums mt-1">
            {stats.questionsResolved}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Média Geral (/10)
          </div>
          <div className="font-mono text-2xl font-black text-amber-700 tabular-nums mt-1">
            {stats.avgScore.toFixed(2).replace('.', ',')}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 col-span-2 lg:col-span-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Melhor Nota (/10)
          </div>
          <div className="font-mono text-2xl font-black text-emerald-700 tabular-nums mt-1">
            {stats.bestScore.toFixed(2).replace('.', ',')}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-700" />
              <span>Evolução das Notas na 2ª Fase (Escala 0–10)</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-500">Corte: 6,00</span>
          </div>
          {stats.evolutionData.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-xs text-slate-400">
              Conclua e corrija um simulado discursivo para acompanhar sua curva de evolução.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.evolutionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="nota"
                    name="Nota (/10)"
                    stroke="#d97706"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#0f172a' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-700" />
              <span>Desempenho Médio por Área (7 Disciplinas)</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-500">Média /10</span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.disciplineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="shortName" tick={{ fontSize: 10, fill: '#475569' }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="media" name="Média (/10)" fill="#0f172a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Recurring Weaknesses + Revision Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-3">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            <span>Critérios com Maior Incidência de Perda de Pontos</span>
          </h3>
          {stats.topWeaknesses.length === 0 ? (
            <p className="text-xs text-slate-400">
              Os pontos de atenção recorrentes aparecerão aqui após suas primeiras correções.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {stats.topWeaknesses.map(([desc, count], i) => (
                <div key={i} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <span className="text-slate-700 font-medium">{desc}</span>
                  <span className="font-mono font-bold text-rose-700 shrink-0 tabular-nums">
                    {count}x
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              Caderno de Revisão Discursivo
            </div>
            <div className="font-mono text-3xl font-black text-slate-900 tabular-nums mt-2">
              {revisionNotes.length}
            </div>
            <p className="text-xs text-slate-600 mt-1">
              peças e questões registradas para revisão ativa, com{' '}
              <strong>{revisionNotes.filter((n) => n.reviewed).length}</strong> já revisada(s).
            </p>
          </div>
        </div>
      </div>

      {/* Attempt History Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-600" />
            <span>Histórico Completo de Resoluções e Correções</span>
          </h3>
          <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
            {attempts.length} registro(s)
          </span>
        </div>

        {attempts.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-400">
            Você ainda não iniciou nenhum simulado discursivo da 2ª Fase.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {attempts.map((att) => (
              <div
                key={att.id}
                className="p-4 sm:px-5 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/70"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="text-amber-800 uppercase tracking-wider">
                      {att.discipline}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-500 font-mono tabular-nums">
                      {new Date(att.updatedAt).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-500 font-mono tabular-nums">
                      Tempo: {formatDurationCompact(att.timeSpentSeconds)}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 truncate mt-0.5">
                    {att.examTitle}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {att.status === 'corrected' && typeof att.totalScore === 'number' ? (
                    <span
                      className={`font-mono text-xs font-black px-2.5 py-1 rounded-lg border tabular-nums ${
                        att.isApproved
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border-rose-200'
                      }`}
                    >
                      {att.totalScore.toFixed(2).replace('.', ',')} pts
                    </span>
                  ) : att.status === 'submitted' ? (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                      Pendente Correção
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                      Em andamento
                    </span>
                  )}

                  {att.status === 'in_progress' ? (
                    <button
                      type="button"
                      onClick={() => onOpenEditor(att.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Retomar</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenEditor(att.id)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                      >
                        Leitura
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenCorrection(att.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {att.status === 'corrected' ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                        <span>{att.status === 'corrected' ? 'Correção' : 'Corrigir'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
