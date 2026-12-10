import { useState, useMemo } from 'react';
import {
  BookmarkCheck,
  Search,
  Trash2,
  CheckCircle2,
  Circle,
  Save,
  BookOpen,
} from 'lucide-react';
import { useDiscursive } from '../../context/DiscursiveContext';
import {
  DISCURSIVE_DISCIPLINES,
  DiscursiveDiscipline,
  DiscursiveErrorCategory,
  DiscursiveRevisionItem,
} from '../../types/discursive';

const ERROR_CATEGORY_LABELS: Record<DiscursiveErrorCategory, string> = {
  peca_inadequada: 'Peça Inadequada',
  falta_base_legal: 'Falta de Base Legal',
  argumentacao_incompleta: 'Argumentação Incompleta',
  erro_pedidos: 'Erro nos Pedidos',
  estrutura_formal: 'Estrutura Formal',
  atencao_geral: 'Atenção Geral',
};

export function DiscursiveRevisionNotebook() {
  const { revisionNotes, updateRevisionNote, deleteRevisionNote } = useDiscursive();

  const [disciplineFilter, setDisciplineFilter] = useState<'all' | DiscursiveDiscipline>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | DiscursiveErrorCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'reviewed'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return revisionNotes.filter((item) => {
      if (disciplineFilter !== 'all' && item.discipline !== disciplineFilter) return false;
      if (categoryFilter !== 'all' && item.errorCategory !== categoryFilter) return false;
      if (statusFilter === 'pending' && item.reviewed) return false;
      if (statusFilter === 'reviewed' && !item.reviewed) return false;
      if (q) {
        const hay = `${item.examTitle} ${item.targetLabel} ${item.aiFeedbackSummary} ${item.personalNotes} ${item.legalFoundations.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [revisionNotes, disciplineFilter, categoryFilter, statusFilter, searchQuery]);

  const handleSavePersonalNote = async (item: DiscursiveRevisionItem) => {
    const text = editingNotes[item.id] ?? item.personalNotes;
    await updateRevisionNote(item.id, { personalNotes: text });
    setSavedNoticeId(item.id);
    setTimeout(() => setSavedNoticeId(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <BookmarkCheck className="w-4 h-4" />
              <span>2ª Fase OAB · Estudo Reverso Discursivo</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Caderno de Revisão — Peças & Questões Discursivas
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono font-bold tabular-nums">
            <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800">
              {revisionNotes.length} salvo(s)
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
              {revisionNotes.filter((n) => n.reviewed).length} revisado(s)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar artigo, súmula ou anotação..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:border-amber-600 focus:outline-none"
            />
          </div>

          <select
            value={disciplineFilter}
            onChange={(e) => setDisciplineFilter(e.target.value as 'all' | DiscursiveDiscipline)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50"
          >
            <option value="all">Todas as Disciplinas (7 áreas)</option>
            {DISCURSIVE_DISCIPLINES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | DiscursiveErrorCategory)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50"
          >
            <option value="all">Todas as Categorias de Erro</option>
            {(Object.keys(ERROR_CATEGORY_LABELS) as DiscursiveErrorCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {ERROR_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'pending' | 'reviewed')}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50"
          >
            <option value="all">Todos os Status</option>
            <option value="pending">Pendentes de Revisão</option>
            <option value="reviewed">Já Revisados</option>
          </select>
        </div>
      </div>

      {/* Revision Cards */}
      {filteredNotes.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">
            Nenhum item discursivo encontrado no caderno
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
            Após concluir e corrigir uma prova da 2ª Fase, clique em "Salvar no Caderno de Revisão" para armazenar peças, teses e fundamentos jurídicos aqui.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotes.map((item) => {
            const draftNote = editingNotes[item.id] ?? item.personalNotes;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200 uppercase tracking-wider">
                        {item.discipline}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                        {ERROR_CATEGORY_LABELS[item.errorCategory]}
                      </span>
                      <span className="font-mono text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                    <h3 className="font-serif text-base font-bold text-slate-900">
                      {item.targetLabel}
                    </h3>
                    <div className="text-xs text-slate-500">{item.examTitle}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void updateRevisionNote(item.id, { reviewed: !item.reviewed })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer ${
                        item.reviewed
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {item.reviewed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      <span>{item.reviewed ? 'Revisado' : 'Marcar Revisado'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void deleteRevisionNote(item.id)}
                      title="Excluir do caderno"
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {item.legalFoundations.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950">
                    <strong>Fundamentos Jurídicos: </strong>
                    {item.legalFoundations.join(' · ')}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Diagnóstico da Correção
                    </div>
                    <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                      {item.aiFeedbackSummary}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Síntese do Padrão / Espelho
                    </div>
                    <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed max-h-44 overflow-y-auto">
                      {item.modelAnswer}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-extrabold text-slate-700">
                      Suas Anotações Pessoais de Estudo
                    </label>
                    {savedNoticeId === item.id && (
                      <span className="text-[11px] font-bold text-emerald-700">
                        Anotação salva!
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <textarea
                      rows={2}
                      value={draftNote}
                      onChange={(e) =>
                        setEditingNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder="Registre artigos-chave, pegadinhas da banca ou lembretes estruturais..."
                      className="flex-1 p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:border-amber-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => void handleSavePersonalNote(item)}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Salvar Nota</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
