import { useState } from 'react';
import {
  FileText,
  BarChart3,
  BookmarkCheck,
  ShieldCheck,
} from 'lucide-react';
import { useDiscursive } from '../../context/DiscursiveContext';
import { DiscursiveCatalogView } from './DiscursiveCatalogView';
import { DiscursiveEditorWorkspace } from './DiscursiveEditorWorkspace';
import { DiscursiveCorrectionView } from './DiscursiveCorrectionView';
import { DiscursiveAnalyticsView } from './DiscursiveAnalyticsView';
import { DiscursiveRevisionNotebook } from './DiscursiveRevisionNotebook';
import { DiscursiveAdminPanel } from './DiscursiveAdminPanel';

type DiscursiveSubTab =
  | 'catalog'
  | 'editor'
  | 'correction'
  | 'analytics'
  | 'notebook'
  | 'admin';

export function DiscursiveModuleView() {
  const {
    activeAttemptId,
    setActiveAttemptId,
    revisionNotes,
    attempts,
  } = useDiscursive();

  const [subTab, setSubTab] = useState<DiscursiveSubTab>('catalog');

  const handleOpenEditor = (attemptId: string) => {
    setActiveAttemptId(attemptId);
    setSubTab('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCorrection = (attemptId: string) => {
    setActiveAttemptId(attemptId);
    setSubTab('correction');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Sub-navigation bar when not inside focused exam editor */}
      {subTab !== 'editor' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-2 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSubTab('catalog')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                subTab === 'catalog'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-4 h-4 text-amber-500" />
              <span>Provas & Disciplinas</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('analytics')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                subTab === 'analytics'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-amber-500" />
              <span>Desempenho & Histórico ({attempts.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('notebook')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                subTab === 'notebook'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <BookmarkCheck className="w-4 h-4 text-amber-500" />
              <span>Caderno de Revisão ({revisionNotes.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('admin')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                subTab === 'admin'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Administração & PDF</span>
            </button>
          </div>
        </div>
      )}

      {subTab === 'catalog' && (
        <DiscursiveCatalogView onOpenEditor={handleOpenEditor} />
      )}

      {subTab === 'editor' && activeAttemptId && (
        <DiscursiveEditorWorkspace
          attemptId={activeAttemptId}
          onExitToCatalog={() => setSubTab('catalog')}
          onViewCorrection={handleOpenCorrection}
        />
      )}

      {subTab === 'correction' && activeAttemptId && (
        <DiscursiveCorrectionView
          attemptId={activeAttemptId}
          onBackToCatalog={() => setSubTab('catalog')}
          onOpenReadOnlyEditor={handleOpenEditor}
          onOpenRevisionNotebook={() => setSubTab('notebook')}
        />
      )}

      {subTab === 'analytics' && (
        <DiscursiveAnalyticsView
          onOpenEditor={handleOpenEditor}
          onOpenCorrection={handleOpenCorrection}
        />
      )}

      {subTab === 'notebook' && <DiscursiveRevisionNotebook />}

      {subTab === 'admin' && <DiscursiveAdminPanel />}
    </div>
  );
}
