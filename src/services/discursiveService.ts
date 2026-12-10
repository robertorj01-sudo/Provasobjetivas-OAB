import { DISCURSIVE_BANK } from '../data/discursiveBank';
import {
  AiCorrection,
  DiscursiveDiscipline,
  DiscursiveExamBundle,
  DiscursiveRevisionItem,
  StudentDiscursiveAnswer,
  StudentDiscursiveAttempt,
} from '../types/discursive';

const STORAGE_KEYS = {
  customBundles: 'jt_2f_custom_bundles_v1',
  attempts: 'jt_2f_attempts_v1',
  answers: 'jt_2f_answers_v1',
  corrections: 'jt_2f_corrections_v1',
  revisionNotes: 'jt_2f_revision_notes_v1',
} as const;

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getSeededAndLocalBundles(): DiscursiveExamBundle[] {
  const custom = readLocal<DiscursiveExamBundle[]>(STORAGE_KEYS.customBundles, []);
  const map = new Map<string, DiscursiveExamBundle>();
  for (const b of DISCURSIVE_BANK) {
    map.set(b.exam.id, b);
  }
  for (const b of custom) {
    map.set(b.exam.id, b);
  }
  return Array.from(map.values());
}

export function saveCustomBundleLocal(bundle: DiscursiveExamBundle): void {
  const custom = readLocal<DiscursiveExamBundle[]>(STORAGE_KEYS.customBundles, []);
  const filtered = custom.filter((b) => b.exam.id !== bundle.exam.id);
  writeLocal(STORAGE_KEYS.customBundles, [bundle, ...filtered]);
}

export function deleteCustomBundleLocal(examId: string): void {
  const custom = readLocal<DiscursiveExamBundle[]>(STORAGE_KEYS.customBundles, []);
  writeLocal(
    STORAGE_KEYS.customBundles,
    custom.filter((b) => b.exam.id !== examId)
  );
}

export function getLocalWorkspaceState(): {
  attempts: StudentDiscursiveAttempt[];
  answers: StudentDiscursiveAnswer[];
  corrections: AiCorrection[];
  revisionNotes: DiscursiveRevisionItem[];
} {
  return {
    attempts: readLocal<StudentDiscursiveAttempt[]>(STORAGE_KEYS.attempts, []),
    answers: readLocal<StudentDiscursiveAnswer[]>(STORAGE_KEYS.answers, []),
    corrections: readLocal<AiCorrection[]>(STORAGE_KEYS.corrections, []),
    revisionNotes: readLocal<DiscursiveRevisionItem[]>(STORAGE_KEYS.revisionNotes, []),
  };
}

export function saveAttemptsLocal(attempts: StudentDiscursiveAttempt[]): void {
  writeLocal(STORAGE_KEYS.attempts, attempts);
}

export function saveAnswersLocal(answers: StudentDiscursiveAnswer[]): void {
  writeLocal(STORAGE_KEYS.answers, answers);
}

export function saveCorrectionsLocal(corrections: AiCorrection[]): void {
  writeLocal(STORAGE_KEYS.corrections, corrections);
}

export function saveRevisionNotesLocal(notes: DiscursiveRevisionItem[]): void {
  writeLocal(STORAGE_KEYS.revisionNotes, notes);
}

export async function requestAiDiscursiveCorrection(payload: {
  attemptId: string;
  userId: string;
  bundle: DiscursiveExamBundle;
  identifiedPieceName: string;
  includePiece: boolean;
  selectedQuestionNumbers: number[];
  answers: StudentDiscursiveAnswer[];
}): Promise<AiCorrection> {
  const res = await fetch('/api/discursive/correct', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as { success?: boolean; correction?: AiCorrection; error?: string };
  if (!res.ok || !data.success || !data.correction) {
    throw new Error(data.error || 'Falha ao solicitar correção por IA.');
  }
  return data.correction;
}

export async function requestDocumentImport(payload: {
  fileName: string;
  mimeType: string;
  base64Data?: string;
  textContent?: string;
  disciplineHint?: DiscursiveDiscipline;
  originType?: 'fgv_oficial' | 'simulado_inedito';
}): Promise<DiscursiveExamBundle> {
  const res = await fetch('/api/discursive/import-document', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as { success?: boolean; bundle?: DiscursiveExamBundle; error?: string };
  if (!res.ok || !data.success || !data.bundle) {
    throw new Error(data.error || 'Falha ao importar documento da 2ª Fase.');
  }
  return data.bundle;
}

export function computeLineCount(text: string): number {
  if (!text) return 0;
  // Count hard line breaks + estimated visual wrapping at 85 chars per line (FGV 30/150 line sheets)
  const paragraphs = text.split(/\r?\n/);
  let lines = 0;
  for (const p of paragraphs) {
    lines += Math.max(1, Math.ceil(p.length / 85));
  }
  return lines;
}

export function formatDurationCompact(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
}
