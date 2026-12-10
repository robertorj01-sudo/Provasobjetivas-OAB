import React, { useState, useMemo } from 'react';
import {
  Plus,
  Upload,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Loader2,
  Save,
  X,
} from 'lucide-react';
import { useDiscursive } from '../../context/DiscursiveContext';
import { useCommunity } from '../../context/CommunityContext';
import {
  CorrectionCriterion,
  DISCURSIVE_DISCIPLINES,
  DiscursiveDiscipline,
  DiscursiveExamBundle,
} from '../../types/discursive';
import { requestDocumentImport } from '../../services/discursiveService';

function createBlankBundle(): DiscursiveExamBundle {
  const now = new Date().toISOString();
  const examId = `custom-2f-${Date.now().toString(36)}`;
  const pieceId = `${examId}-piece`;

  return {
    exam: {
      id: examId,
      edition: 41,
      title: 'Nova Prova Discursiva — 2ª Fase OAB',
      discipline: 'Direito Civil',
      year: new Date().getFullYear(),
      originType: 'simulado_inedito',
      banca: 'Juris Tantum',
      durationMinutes: 300,
      maxScore: 10,
      passingScore: 6,
      published: false,
      hasOfficialMirror: false,
      allowMirrorBeforeCompletion: false,
      description: 'Prova discursiva personalizada com 1 peça profissional e 4 questões.',
      createdAt: now,
      updatedAt: now,
    },
    piece: {
      id: pieceId,
      examId,
      discipline: 'Direito Civil',
      title: 'Peça Prático-Profissional',
      statement: 'Descreva aqui o caso concreto completo da peça prático-profissional...',
      expectedPieceName: 'Petição Inicial',
      acceptablePieceNames: [],
      maxScore: 5,
      recommendedMaxLines: 150,
      guidelines: ['Endereçamento correto', 'Qualificação das partes', 'Fundamentação e pedidos'],
      updatedAt: now,
    },
    questions: [1, 2, 3, 4].map((num) => ({
      id: `${examId}-q${num}`,
      examId,
      discipline: 'Direito Civil',
      questionNumber: num as 1 | 2 | 3 | 4 | 5,
      topic: `Tema da Questão ${num}`,
      statement: `Enunciado da Questão ${num} com itens A e B...`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: '',
      updatedAt: now,
    })),
    answerKeys: [
      {
        id: `${pieceId}-key`,
        examId,
        targetType: 'piece',
        targetId: pieceId,
        isOfficialFgv: false,
        expectedPiece: 'Petição Inicial',
        modelAnswer: 'Padrão de resposta da peça...',
        legalFoundations: [],
        updatedAt: now,
      },
      ...[1, 2, 3, 4].map((num) => ({
        id: `${examId}-q${num}-key`,
        examId,
        targetType: 'question' as const,
        targetId: `${examId}-q${num}`,
        isOfficialFgv: false,
        modelAnswer: `Padrão de resposta da Questão ${num}...`,
        legalFoundations: [],
        updatedAt: now,
      })),
    ],
    criteria: [
      {
        id: `${pieceId}-crit-1`,
        examId,
        targetType: 'piece',
        targetId: pieceId,
        orderIndex: 1,
        itemCode: '01',
        description: 'Endereçamento, identificação da peça e qualificação das partes',
        legalBasis: 'Art. 319 CPC',
        maxPoints: 1.0,
        scoreSteps: [0, 0.5, 1.0],
      },
      {
        id: `${pieceId}-crit-2`,
        examId,
        targetType: 'piece',
        targetId: pieceId,
        orderIndex: 2,
        itemCode: '02',
        description: 'Fundamentação jurídica completa e pedidos finais',
        legalBasis: 'Código Civil / CPC',
        maxPoints: 4.0,
        scoreSteps: [0, 2.0, 4.0],
      },
      ...[1, 2, 3, 4].flatMap((num) => [
        {
          id: `${examId}-q${num}-crit-a`,
          examId,
          targetType: 'question' as const,
          targetId: `${examId}-q${num}`,
          orderIndex: 1,
          itemCode: 'Item A',
          description: `Resposta fundamentada ao item A da Questão ${num}`,
          legalBasis: 'Legislação aplicável',
          maxPoints: 0.65,
          scoreSteps: [0, 0.35, 0.65],
        },
        {
          id: `${examId}-q${num}-crit-b`,
          examId,
          targetType: 'question' as const,
          targetId: `${examId}-q${num}`,
          orderIndex: 2,
          itemCode: 'Item B',
          description: `Resposta fundamentada ao item B da Questão ${num}`,
          legalBasis: 'Legislação aplicável',
          maxPoints: 0.6,
          scoreSteps: [0, 0.3, 0.6],
        },
      ]),
    ],
  };
}

export function DiscursiveAdminPanel() {
  const { isAuthenticated, authUser } = useCommunity();
  const { bundles, attempts, isAdmin, saveAdminBundle, deleteAdminBundle } = useDiscursive();

  const [editingBundle, setEditingBundle] = useState<DiscursiveExamBundle | null>(null);
  const [importDisciplineHint, setImportDisciplineHint] = useState<DiscursiveDiscipline>('Direito Civil');
  const [importOrigin, setImportOrigin] = useState<'fgv_oficial' | 'simulado_inedito'>('fgv_oficial');
  const [isImporting, setIsImporting] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const adminStats = useMemo(() => {
    const publishedCount = bundles.filter((b) => b.exam.published).length;
    const fgvCount = bundles.filter((b) => b.exam.originType === 'fgv_oficial').length;
    return {
      totalBundles: bundles.length,
      publishedCount,
      fgvCount,
      totalAttempts: attempts.length,
    };
  }, [bundles, attempts]);

  const canModifyCloud = isAuthenticated && isAdmin;
  const canUseSandbox = !isAuthenticated || isAdmin;

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setIsImporting(true);
    setStatusMessage(null);
    try {
      const lower = file.name.toLowerCase();
      let bundle: DiscursiveExamBundle;

      if (lower.endsWith('.pdf')) {
        const base64Data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onerror = () => reject(new Error('Erro ao ler o arquivo PDF.'));
          reader.onload = () => {
            const res = String(reader.result || '');
            const commaIdx = res.indexOf(',');
            resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
          };
          reader.readAsDataURL(file);
        });
        bundle = await requestDocumentImport({
          fileName: file.name,
          mimeType: 'application/pdf',
          base64Data,
          disciplineHint: importDisciplineHint,
          originType: importOrigin,
        });
      } else {
        const textContent = await file.text();
        bundle = await requestDocumentImport({
          fileName: file.name,
          mimeType: lower.endsWith('.json') ? 'application/json' : 'text/plain',
          textContent,
          disciplineHint: importDisciplineHint,
          originType: importOrigin,
        });
      }

      setEditingBundle(bundle);
      setStatusMessage({
        type: 'ok',
        text: `Documento "${file.name}" extraído como rascunho! Revise os enunciados, espelhos e critérios abaixo antes de publicar.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Falha na importação do documento.',
      });
    } finally {
      setIsImporting(false);
    }
  };

  const handleTogglePublish = async (bundle: DiscursiveExamBundle) => {
    setIsSaving(true);
    setStatusMessage(null);
    try {
      await saveAdminBundle({
        ...bundle,
        exam: { ...bundle.exam, published: !bundle.exam.published },
      });
      setStatusMessage({
        type: 'ok',
        text: bundle.exam.published ? 'Prova despublicada (movida para rascunho).' : 'Prova publicada no catálogo!',
      });
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Erro ao atualizar publicação.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveEditedBundle = async () => {
    if (!editingBundle) return;
    setIsSaving(true);
    setStatusMessage(null);
    try {
      await saveAdminBundle(editingBundle);
      setEditingBundle(null);
      setStatusMessage({
        type: 'ok',
        text: canModifyCloud
          ? 'Prova salva e sincronizada com o banco de dados Firestore.'
          : 'Prova salva no ambiente local (entre com conta administrativa para sincronizar na nuvem).',
      });
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Erro ao salvar prova.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const pieceCriteriaSum = editingBundle
    ? editingBundle.criteria
        .filter((c) => c.targetType === 'piece')
        .reduce((acc, c) => acc + Number(c.maxPoints || 0), 0)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header & RBAC Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Administração — Banco de Provas Discursivas (2ª Fase)</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Gestão de Provas, Peças, Espelhos & Importação de PDFs
            </h2>
          </div>

          {canUseSandbox && (
            <button
              type="button"
              onClick={() => setEditingBundle(createBlankBundle())}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-amber-400" />
              <span>Criar Nova Prova</span>
            </button>
          )}
        </div>

        {/* Access Notice */}
        {isAuthenticated && !isAdmin ? (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
            <div>
              <strong>Acesso Somente Leitura ({authUser?.email}):</strong> Apenas administradores autorizados podem criar, editar, importar ou publicar provas no Firestore.
            </div>
          </div>
        ) : !isAuthenticated ? (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Modo Visitante / Teste Local:</strong> Alterações e importações feitas agora serão salvas localmente no navegador. Para publicar no banco oficial na nuvem, faça login com a conta administrativa autorizada.
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              <strong>Sessão Administrativa Verificada ({authUser?.email}):</strong> Publicações e edições são persistidas diretamente nas coleções protegidas do Firestore.
            </span>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Total Provas</div>
            <div className="font-mono text-xl font-black text-slate-900 tabular-nums mt-0.5">
              {adminStats.totalBundles}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Publicadas</div>
            <div className="font-mono text-xl font-black text-emerald-700 tabular-nums mt-0.5">
              {adminStats.publishedCount}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Provas FGV</div>
            <div className="font-mono text-xl font-black text-amber-700 tabular-nums mt-0.5">
              {adminStats.fgvCount}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Tentativas</div>
            <div className="font-mono text-xl font-black text-slate-900 tabular-nums mt-0.5">
              {adminStats.totalAttempts}
            </div>
          </div>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`rounded-2xl p-4 border text-xs font-bold flex items-center justify-between gap-3 ${
            statusMessage.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <span>{statusMessage.text}</span>
          <button type="button" onClick={() => setStatusMessage(null)} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Document Importer (PDF / JSON / TXT / MD) */}
      {canUseSandbox && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Upload className="w-4 h-4 text-amber-700" />
                <span>Importar Prova Anterior / Caderno da FGV (PDF, JSON, TXT ou MD)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                A IA extrai enunciados, peça esperada, questões e critérios para revisão obrigatória em rascunho antes da publicação.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Disciplina (Dica para Extração)
              </label>
              <select
                value={importDisciplineHint}
                onChange={(e) => setImportDisciplineHint(e.target.value as DiscursiveDiscipline)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50"
              >
                {DISCURSIVE_DISCIPLINES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Origem do Documento
              </label>
              <select
                value={importOrigin}
                onChange={(e) =>
                  setImportOrigin(e.target.value as 'fgv_oficial' | 'simulado_inedito')
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50"
              >
                <option value="fgv_oficial">Prova Oficial FGV (com Espelho Oficial)</option>
                <option value="simulado_inedito">Simulado Inédito / Material Autoral</option>
              </select>
            </div>

            <label className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors">
              {isImporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span>{isImporting ? 'Extraindo Documento...' : 'Selecionar Arquivo (PDF / TXT / JSON)'}</span>
              <input
                type="file"
                accept=".pdf,.txt,.md,.json,application/pdf,application/json,text/plain"
                disabled={isImporting}
                onChange={(e) => void handleFileImport(e)}
                className="hidden"
              />
            </label>
          </div>
        </div>
      )}

      {/* Pre-Publish Review & Edit Form Modal/Card */}
      {editingBundle && (
        <div className="bg-white rounded-3xl border-2 border-amber-500 p-6 sm:p-7 space-y-5 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                Editor Estrutural (Revisar Antes de Publicar)
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-900">
                {editingBundle.exam.title}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingBundle(null)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => void handleSaveEditedBundle()}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>Salvar Prova Completa</span>
              </button>
            </div>
          </div>

          {/* Exam Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Título da Prova</label>
              <input
                type="text"
                value={editingBundle.exam.title}
                onChange={(e) =>
                  setEditingBundle({
                    ...editingBundle,
                    exam: { ...editingBundle.exam, title: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Disciplina</label>
              <select
                value={editingBundle.exam.discipline}
                onChange={(e) => {
                  const disc = e.target.value as DiscursiveDiscipline;
                  setEditingBundle({
                    ...editingBundle,
                    exam: { ...editingBundle.exam, discipline: disc },
                    piece: { ...editingBundle.piece, discipline: disc },
                    questions: editingBundle.questions.map((q) => ({ ...q, discipline: disc })),
                  });
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
              >
                {DISCURSIVE_DISCIPLINES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Edição / Duração (min)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={editingBundle.exam.edition}
                  onChange={(e) =>
                    setEditingBundle({
                      ...editingBundle,
                      exam: { ...editingBundle.exam, edition: Number(e.target.value) || 1 },
                    })
                  }
                  className="w-1/2 px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-mono font-bold"
                />
                <input
                  type="number"
                  value={editingBundle.exam.durationMinutes}
                  onChange={(e) =>
                    setEditingBundle({
                      ...editingBundle,
                      exam: { ...editingBundle.exam, durationMinutes: Number(e.target.value) || 300 },
                    })
                  }
                  className="w-1/2 px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-mono font-bold"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editingBundle.exam.published}
                onChange={(e) =>
                  setEditingBundle({
                    ...editingBundle,
                    exam: { ...editingBundle.exam, published: e.target.checked },
                  })
                }
              />
              <span>Publicada no catálogo</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editingBundle.exam.hasOfficialMirror}
                onChange={(e) =>
                  setEditingBundle({
                    ...editingBundle,
                    exam: {
                      ...editingBundle.exam,
                      hasOfficialMirror: e.target.checked,
                      originType: e.target.checked ? 'fgv_oficial' : 'simulado_inedito',
                    },
                  })
                }
              />
              <span>Contém Espelho Oficial FGV</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editingBundle.exam.allowMirrorBeforeCompletion}
                onChange={(e) =>
                  setEditingBundle({
                    ...editingBundle,
                    exam: { ...editingBundle.exam, allowMirrorBeforeCompletion: e.target.checked },
                  })
                }
              />
              <span>Liberar consulta ao espelho antes do envio</span>
            </label>
          </div>

          {/* Piece Editor */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                Peça Profissional (5,00 pts)
              </span>
              <span
                className={`text-xs font-mono font-bold tabular-nums ${
                  Math.abs(pieceCriteriaSum - 5) < 0.05 ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                Soma critérios peça: {pieceCriteriaSum.toFixed(2)} / 5,00
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Título da Peça</label>
                <input
                  type="text"
                  value={editingBundle.piece.title}
                  onChange={(e) =>
                    setEditingBundle({
                      ...editingBundle,
                      piece: { ...editingBundle.piece, title: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Peça Cabível Esperada</label>
                <input
                  type="text"
                  value={editingBundle.piece.expectedPieceName}
                  onChange={(e) =>
                    setEditingBundle({
                      ...editingBundle,
                      piece: { ...editingBundle.piece, expectedPieceName: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Enunciado da Peça</label>
              <textarea
                rows={4}
                value={editingBundle.piece.statement}
                onChange={(e) =>
                  setEditingBundle({
                    ...editingBundle,
                    piece: { ...editingBundle.piece, statement: e.target.value },
                  })
                }
                className="w-full p-3 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>

            {/* Piece Criteria quick editor */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-slate-600">Critérios da Peça</div>
              {editingBundle.criteria
                .filter((c) => c.targetType === 'piece')
                .map((crit) => (
                  <div key={crit.id} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      value={crit.itemCode}
                      onChange={(e) => {
                        const updated = editingBundle.criteria.map((c) =>
                          c.id === crit.id ? { ...c, itemCode: e.target.value } : c
                        );
                        setEditingBundle({ ...editingBundle, criteria: updated });
                      }}
                      className="col-span-2 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono"
                    />
                    <input
                      type="text"
                      value={crit.description}
                      onChange={(e) => {
                        const updated = editingBundle.criteria.map((c) =>
                          c.id === crit.id ? { ...c, description: e.target.value } : c
                        );
                        setEditingBundle({ ...editingBundle, criteria: updated });
                      }}
                      className="col-span-6 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                    />
                    <input
                      type="text"
                      value={crit.legalBasis}
                      onChange={(e) => {
                        const updated = editingBundle.criteria.map((c) =>
                          c.id === crit.id ? { ...c, legalBasis: e.target.value } : c
                        );
                        setEditingBundle({ ...editingBundle, criteria: updated });
                      }}
                      className="col-span-2 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                    />
                    <input
                      type="number"
                      step="0.05"
                      value={crit.maxPoints}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        const updated: CorrectionCriterion[] = editingBundle.criteria.map((c) =>
                          c.id === crit.id ? { ...c, maxPoints: val, scoreSteps: [0, val] } : c
                        );
                        setEditingBundle({ ...editingBundle, criteria: updated });
                      }}
                      className="col-span-2 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-bold"
                    />
                  </div>
                ))}
            </div>
          </div>

          {/* 4 Questions Summary Editor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {editingBundle.questions.map((q) => (
              <div key={q.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-xs font-extrabold text-slate-800">
                  Questão {q.questionNumber} ({q.maxScore.toFixed(2).replace('.', ',')} pts)
                </div>
                <input
                  type="text"
                  value={q.topic}
                  onChange={(e) =>
                    setEditingBundle({
                      ...editingBundle,
                      questions: editingBundle.questions.map((item) =>
                        item.id === q.id ? { ...item, topic: e.target.value } : item
                      ),
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
                />
                <textarea
                  rows={3}
                  value={q.statement}
                  onChange={(e) =>
                    setEditingBundle({
                      ...editingBundle,
                      questions: editingBundle.questions.map((item) =>
                        item.id === q.id ? { ...item, statement: e.target.value } : item
                      ),
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-xs"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Existing Exams List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
            Provas Discursivas Cadastradas ({bundles.length})
          </span>
        </div>
        <div className="divide-y divide-slate-100">
          {bundles.map((b) => (
            <div key={b.exam.id} className="p-4 sm:px-5 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="text-amber-800 uppercase">{b.exam.discipline}</span>
                  <span className="text-slate-300">·</span>
                  <span className="font-mono text-slate-500">{b.exam.edition}º Exame ({b.exam.year})</span>
                  <span className="text-slate-300">·</span>
                  <span className={b.exam.published ? 'text-emerald-700' : 'text-rose-600'}>
                    {b.exam.published ? 'Publicada' : 'Rascunho'}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 truncate">{b.exam.title}</div>
              </div>

              {canUseSandbox && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => void handleTogglePublish(b)}
                    title={b.exam.published ? 'Ocultar prova' : 'Publicar prova'}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                  >
                    {b.exam.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{b.exam.published ? 'Ocultar' : 'Publicar'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingBundle(b)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteAdminBundle(b.exam.id)}
                    title="Remover prova"
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
