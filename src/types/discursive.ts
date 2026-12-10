export type DiscursiveDiscipline =
  | 'Direito Administrativo'
  | 'Direito Civil'
  | 'Direito Constitucional'
  | 'Direito Empresarial'
  | 'Direito Penal'
  | 'Direito do Trabalho'
  | 'Direito Tributário';

export const DISCURSIVE_DISCIPLINES: readonly DiscursiveDiscipline[] = [
  'Direito Administrativo',
  'Direito Civil',
  'Direito Constitucional',
  'Direito Empresarial',
  'Direito Penal',
  'Direito do Trabalho',
  'Direito Tributário',
] as const;

export type DiscursiveOriginType = 'fgv_oficial' | 'simulado_inedito';

export type DiscursivePracticeMode =
  | 'full_exam'
  | 'piece_only'
  | 'questions_only'
  | 'custom_simulado';

export type DiscursiveAttemptStatus = 'in_progress' | 'submitted' | 'corrected';

export type CorrectionCriteriaSource = 'official_fgv_mirror' | 'pedagogical_rubric_estimate';

export type DiscursiveErrorCategory =
  | 'peca_inadequada'
  | 'falta_base_legal'
  | 'argumentacao_incompleta'
  | 'erro_pedidos'
  | 'estrutura_formal'
  | 'atencao_geral';

export interface DiscursiveExam {
  id: string;
  edition: number;
  title: string;
  discipline: DiscursiveDiscipline;
  year: number;
  originType: DiscursiveOriginType;
  banca: string;
  durationMinutes: number; // default 300 (5h)
  maxScore: number; // default 10.0
  passingScore: number; // default 6.0
  published: boolean;
  hasOfficialMirror: boolean;
  allowMirrorBeforeCompletion: boolean;
  description: string;
  officialDocumentName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProfessionalPiece {
  id: string;
  examId: string;
  discipline: DiscursiveDiscipline;
  title: string;
  statement: string;
  expectedPieceName: string;
  acceptablePieceNames: string[];
  maxScore: number; // default 5.0
  recommendedMaxLines: number; // default 150
  guidelines: string[];
  updatedAt: string;
}

export interface DiscursiveQuestion {
  id: string;
  examId: string;
  discipline: DiscursiveDiscipline;
  questionNumber: 1 | 2 | 3 | 4 | 5;
  topic: string;
  statement: string;
  maxScore: number; // 1.25 (4 questions) or 1.00 (5 questions)
  recommendedMaxLines: number; // default 30
  legalBasisSummary: string;
  updatedAt: string;
}

export interface OfficialAnswerKey {
  id: string;
  examId: string;
  targetType: 'piece' | 'question';
  targetId: string; // pieceId or questionId
  isOfficialFgv: boolean;
  expectedPiece?: string;
  modelAnswer: string;
  legalFoundations: string[];
  preliminaryNotes?: string;
  officialDocumentRef?: string;
  updatedAt: string;
}

export interface CorrectionCriterion {
  id: string;
  examId: string;
  targetType: 'piece' | 'question';
  targetId: string;
  orderIndex: number;
  itemCode: string; // e.g., "01", "A)", "Item 1"
  description: string;
  legalBasis: string;
  maxPoints: number;
  scoreSteps: number[]; // e.g., [0, 0.25, 0.5]
}

export interface DiscursiveExamBundle {
  exam: DiscursiveExam;
  piece: ProfessionalPiece;
  questions: DiscursiveQuestion[];
  answerKeys: OfficialAnswerKey[];
  criteria: CorrectionCriterion[];
}

export interface StudentDiscursiveAttempt {
  id: string;
  userId: string;
  examId: string;
  examTitle: string;
  discipline: DiscursiveDiscipline;
  practiceMode: DiscursivePracticeMode;
  selectedQuestionNumbers: number[]; // e.g. [1,2,3,4] or subset for custom
  includePiece: boolean;
  status: DiscursiveAttemptStatus;
  configuredDurationSeconds: number;
  timeRemainingSeconds: number;
  timeSpentSeconds: number;
  identifiedPieceName: string;
  totalScore?: number;
  pieceScore?: number;
  questionsScore?: number;
  isApproved?: boolean;
  correctionId?: string;
  startedAt: string;
  updatedAt: string;
  submittedAt?: string;
}

export interface StudentDiscursiveAnswer {
  id: string;
  attemptId: string;
  userId: string;
  examId: string;
  targetType: 'piece' | 'question';
  targetId: string;
  questionNumber?: number;
  identifiedPieceName?: string;
  content: string;
  characterCount: number;
  lineCount: number;
  updatedAt: string;
}

export interface CriterionEvaluation {
  criterionId: string;
  itemCode: string;
  description: string;
  expectedLegalBasis: string;
  maxPoints: number;
  awardedPoints: number;
  metStatus: 'atendido' | 'parcial' | 'nao_atendido';
  justification: string;
}

export interface DiscursiveTargetCorrection {
  targetType: 'piece' | 'question';
  targetId: string;
  label: string;
  maxScore: number;
  awardedScore: number;
  identifiedPieceCorrect?: boolean;
  expectedPieceName?: string;
  positivePoints: string[];
  legalErrors: string[];
  missingLegalFoundations: string[];
  improvementSuggestions: string[];
  commentedModelAnswer: string;
  criterionEvaluations: CriterionEvaluation[];
}

export interface AiCorrection {
  id: string;
  attemptId: string;
  userId: string;
  examId: string;
  discipline: DiscursiveDiscipline;
  criteriaSource: CorrectionCriteriaSource;
  disclaimer: string;
  totalMaxScore: number;
  totalAwardedScore: number;
  pieceAwardedScore: number;
  questionsAwardedScore: number;
  isApproved: boolean;
  overallSummary: string;
  evaluations: DiscursiveTargetCorrection[];
  modelUsed: string;
  createdAt: string;
}

export interface DiscursiveRevisionItem {
  id: string;
  userId: string;
  examId: string;
  examTitle: string;
  discipline: DiscursiveDiscipline;
  targetType: 'piece' | 'question';
  targetId: string;
  targetLabel: string;
  errorCategory: DiscursiveErrorCategory;
  studentExcerpt: string;
  legalFoundations: string[];
  aiFeedbackSummary: string;
  modelAnswer: string;
  personalNotes: string;
  reviewed: boolean;
  createdAt: string;
  updatedAt: string;
}
