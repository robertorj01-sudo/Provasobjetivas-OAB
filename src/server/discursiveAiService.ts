import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  AiCorrection,
  CorrectionCriteriaSource,
  CorrectionCriterion,
  CriterionEvaluation,
  DiscursiveDiscipline,
  DiscursiveExamBundle,
  DiscursiveQuestion,
  DiscursiveTargetCorrection,
  DISCURSIVE_DISCIPLINES,
  OfficialAnswerKey,
  ProfessionalPiece,
  StudentDiscursiveAnswer,
} from '../types/discursive';

const GEMINI_DISCURSIVE_MODEL = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY não configurada no servidor. Configure a variável de ambiente para utilizar a correção e importação por IA.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function roundTwo(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export interface GradeDiscursiveRequest {
  attemptId: string;
  userId: string;
  bundle: DiscursiveExamBundle;
  identifiedPieceName: string;
  includePiece: boolean;
  selectedQuestionNumbers: number[];
  answers: StudentDiscursiveAnswer[];
}

interface GeminiGradingTargetOutput {
  targetType: 'piece' | 'question';
  targetId: string;
  identifiedPieceCorrect?: boolean;
  positivePoints: string[];
  legalErrors: string[];
  missingLegalFoundations: string[];
  improvementSuggestions: string[];
  commentedModelAnswer: string;
  criterionEvaluations: Array<{
    criterionId: string;
    awardedPoints: number;
    metStatus: 'atendido' | 'parcial' | 'nao_atendido';
    justification: string;
  }>;
}

interface GeminiGradingRawOutput {
  overallSummary: string;
  evaluations: GeminiGradingTargetOutput[];
}

export async function gradeDiscursiveAttemptWithGemini(
  req: GradeDiscursiveRequest
): Promise<AiCorrection> {
  const ai = getGeminiClient();
  const { bundle, identifiedPieceName, includePiece, selectedQuestionNumbers, answers } = req;
  const { exam, piece, questions, answerKeys, criteria } = bundle;

  const activeQuestions = questions
    .filter((q) => selectedQuestionNumbers.includes(q.questionNumber))
    .sort((a, b) => a.questionNumber - b.questionNumber);

  const criteriaSource: CorrectionCriteriaSource = exam.hasOfficialMirror
    ? 'official_fgv_mirror'
    : 'pedagogical_rubric_estimate';

  const disclaimer = exam.hasOfficialMirror
    ? 'Correção analítica baseada estritamente nos itens do Espelho Oficial FGV configurado para esta prova.'
    : 'Estimativa Pedagógica Baseada em Critérios Configurados: esta avaliação utiliza a rubrica autoral da plataforma Juris Tantum e não substitui correção oficial da banca FGV.';

  const findAnswer = (targetType: 'piece' | 'question', targetId: string): StudentDiscursiveAnswer | undefined =>
    answers.find((a) => a.targetType === targetType && a.targetId === targetId);

  const findAnswerKey = (targetType: 'piece' | 'question', targetId: string): OfficialAnswerKey | undefined =>
    answerKeys.find((k) => k.targetType === targetType && k.targetId === targetId);

  const findCriteria = (targetType: 'piece' | 'question', targetId: string): CorrectionCriterion[] =>
    criteria
      .filter((c) => c.targetType === targetType && c.targetId === targetId)
      .sort((a, b) => a.orderIndex - b.orderIndex);

  const evaluationPayloads: Array<{
    targetType: 'piece' | 'question';
    targetId: string;
    label: string;
    maxScore: number;
    statement: string;
    expectedPieceName?: string;
    acceptablePieceNames?: string[];
    studentIdentifiedPiece?: string;
    studentAnswer: string;
    answerKey?: OfficialAnswerKey;
    criteriaList: CorrectionCriterion[];
  }> = [];

  if (includePiece) {
    const pieceAns = findAnswer('piece', piece.id);
    evaluationPayloads.push({
      targetType: 'piece',
      targetId: piece.id,
      label: `Peça Profissional — ${piece.title}`,
      maxScore: piece.maxScore,
      statement: piece.statement,
      expectedPieceName: piece.expectedPieceName,
      acceptablePieceNames: piece.acceptablePieceNames,
      studentIdentifiedPiece: identifiedPieceName || pieceAns?.identifiedPieceName || '',
      studentAnswer: pieceAns?.content?.trim() || '',
      answerKey: findAnswerKey('piece', piece.id),
      criteriaList: findCriteria('piece', piece.id),
    });
  }

  for (const q of activeQuestions) {
    const qAns = findAnswer('question', q.id);
    evaluationPayloads.push({
      targetType: 'question',
      targetId: q.id,
      label: `Questão ${q.questionNumber} — ${q.topic}`,
      maxScore: q.maxScore,
      statement: q.statement,
      studentAnswer: qAns?.content?.trim() || '',
      answerKey: findAnswerKey('question', q.id),
      criteriaList: findCriteria('question', q.id),
    });
  }

  if (evaluationPayloads.length === 0) {
    throw new Error('Nenhum item discursivo selecionado para correção.');
  }

  const prompt = `Você é um examinador sênior rigoroso da 2ª Fase do Exame da Ordem dos Advogados do Brasil (OAB), especialista em ${exam.discipline}.

INSTRUÇÕES CRÍTICAS DE CONFIABILIDADE E PRECISÃO:
1. Avalie EXCLUSIVAMENTE com base no padrão de resposta e nos critérios de correção fornecidos abaixo.
2. NÃO invente dispositivos legais, súmulas ou critérios que não constem do espelho/padrão ou da resposta do examinando.
3. Se a resposta do estudante estiver em branco ou muito insuficiente, atribua nota 0 nos critérios não atendidos e justifique objetivamente.
4. Para a Peça Profissional, verifique se o nome da peça identificado pelo candidato corresponde à peça esperada (${piece.expectedPieceName}) ou sinônimos aceitos. Na OAB 2ª Fase, peça incabível zera ou compromete severamente a avaliação da peça conforme o critério correspondente.
5. Para cada critério listado pelo respectivo "criterionId", atribua um "awardedPoints" estritamente entre 0 e o "maxPoints" daquele critério, preferencialmente escolhendo um dos "scoreSteps" informados.
6. Escreva todos os feedbacks em português jurídico claro, técnico, objetivo e construtivo.

CONTEXTO DA PROVA:
- Prova: ${exam.title}
- Disciplina: ${exam.discipline}
- Origem dos critérios: ${criteriaSource === 'official_fgv_mirror' ? 'Espelho Oficial FGV' : 'Rubrica Pedagógica Configurada'}

ITENS PARA AVALIAÇÃO:
${JSON.stringify(
  evaluationPayloads.map((item) => ({
    targetType: item.targetType,
    targetId: item.targetId,
    label: item.label,
    maxScore: item.maxScore,
    statement: item.statement,
    expectedPieceName: item.expectedPieceName,
    acceptablePieceNames: item.acceptablePieceNames,
    studentIdentifiedPiece: item.studentIdentifiedPiece,
    studentAnswer: item.studentAnswer || '[RESPOSTA EM BRANCO]',
    modelAnswer: item.answerKey?.modelAnswer || '',
    legalFoundations: item.answerKey?.legalFoundations || [],
    criteria: item.criteriaList.map((c) => ({
      criterionId: c.id,
      itemCode: c.itemCode,
      description: c.description,
      legalBasis: c.legalBasis,
      maxPoints: c.maxPoints,
      scoreSteps: c.scoreSteps,
    })),
  })),
  null,
  2
)}`;

  const response = await ai.models.generateContent({
    model: GEMINI_DISCURSIVE_MODEL,
    contents: prompt,
    config: {
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MEDIUM,
      },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallSummary: { type: Type.STRING },
          evaluations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                targetType: { type: Type.STRING, enum: ['piece', 'question'] },
                targetId: { type: Type.STRING },
                identifiedPieceCorrect: { type: Type.BOOLEAN },
                positivePoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                legalErrors: { type: Type.ARRAY, items: { type: Type.STRING } },
                missingLegalFoundations: { type: Type.ARRAY, items: { type: Type.STRING } },
                improvementSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                commentedModelAnswer: { type: Type.STRING },
                criterionEvaluations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      criterionId: { type: Type.STRING },
                      awardedPoints: { type: Type.NUMBER },
                      metStatus: { type: Type.STRING, enum: ['atendido', 'parcial', 'nao_atendido'] },
                      justification: { type: Type.STRING },
                    },
                    required: ['criterionId', 'awardedPoints', 'metStatus', 'justification'],
                  },
                },
              },
              required: [
                'targetType',
                'targetId',
                'positivePoints',
                'legalErrors',
                'missingLegalFoundations',
                'improvementSuggestions',
                'commentedModelAnswer',
                'criterionEvaluations',
              ],
            },
          },
        },
        required: ['overallSummary', 'evaluations'],
      },
    },
  });

  const rawText = response.text;
  if (!rawText) {
    throw new Error('O serviço de correção não retornou conteúdo estruturado.');
  }

  const parsed = JSON.parse(rawText) as GeminiGradingRawOutput;

  // Reconstruct and mathematically normalize evaluations against exact criteria metadata
  let pieceAwardedScore = 0;
  let questionsAwardedScore = 0;
  let totalMaxScore = 0;

  const normalizedEvaluations: DiscursiveTargetCorrection[] = evaluationPayloads.map((target) => {
    totalMaxScore = roundTwo(totalMaxScore + target.maxScore);
    const aiTarget = parsed.evaluations.find((e) => e.targetId === target.targetId);
    const hasStudentContent = Boolean(target.studentAnswer && target.studentAnswer.length > 0);

    const criterionEvaluations: CriterionEvaluation[] = target.criteriaList.map((crit) => {
      const aiCrit = aiTarget?.criterionEvaluations?.find((c) => c.criterionId === crit.id);
      const awardedPoints = hasStudentContent
        ? roundTwo(clamp(Number(aiCrit?.awardedPoints ?? 0), 0, crit.maxPoints))
        : 0;
      const metStatus: CriterionEvaluation['metStatus'] =
        awardedPoints >= crit.maxPoints - 0.001
          ? 'atendido'
          : awardedPoints > 0
          ? 'parcial'
          : 'nao_atendido';

      return {
        criterionId: crit.id,
        itemCode: crit.itemCode,
        description: crit.description,
        expectedLegalBasis: crit.legalBasis,
        maxPoints: crit.maxPoints,
        awardedPoints,
        metStatus,
        justification:
          aiCrit?.justification ||
          (hasStudentContent ? 'Avaliado conforme o padrão de resposta.' : 'Questão não respondida pelo examinando.'),
      };
    });

    const awardedScore = roundTwo(
      clamp(
        criterionEvaluations.reduce((acc, item) => acc + item.awardedPoints, 0),
        0,
        target.maxScore
      )
    );

    if (target.targetType === 'piece') {
      pieceAwardedScore = awardedScore;
    } else {
      questionsAwardedScore = roundTwo(questionsAwardedScore + awardedScore);
    }

    return {
      targetType: target.targetType,
      targetId: target.targetId,
      label: target.label,
      maxScore: target.maxScore,
      awardedScore,
      ...(target.targetType === 'piece'
        ? {
            identifiedPieceCorrect: Boolean(aiTarget?.identifiedPieceCorrect),
            expectedPieceName: target.expectedPieceName,
          }
        : {}),
      positivePoints: Array.isArray(aiTarget?.positivePoints) ? aiTarget.positivePoints.slice(0, 8) : [],
      legalErrors: Array.isArray(aiTarget?.legalErrors) ? aiTarget.legalErrors.slice(0, 8) : [],
      missingLegalFoundations: Array.isArray(aiTarget?.missingLegalFoundations)
        ? aiTarget.missingLegalFoundations.slice(0, 10)
        : [],
      improvementSuggestions: Array.isArray(aiTarget?.improvementSuggestions)
        ? aiTarget.improvementSuggestions.slice(0, 8)
        : [],
      commentedModelAnswer:
        aiTarget?.commentedModelAnswer || target.answerKey?.modelAnswer || 'Padrão de resposta indisponível.',
      criterionEvaluations,
    };
  });

  const totalAwardedScore = roundTwo(pieceAwardedScore + questionsAwardedScore);
  const passingRatio = exam.maxScore > 0 ? exam.passingScore / exam.maxScore : 0.6;
  const isApproved = totalAwardedScore >= roundTwo(totalMaxScore * passingRatio);

  return {
    id: `corr-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    attemptId: req.attemptId,
    userId: req.userId,
    examId: exam.id,
    discipline: exam.discipline,
    criteriaSource,
    disclaimer,
    totalMaxScore,
    totalAwardedScore,
    pieceAwardedScore,
    questionsAwardedScore,
    isApproved,
    overallSummary: parsed.overallSummary || 'Correção concluída com análise por critérios.',
    evaluations: normalizedEvaluations,
    modelUsed: GEMINI_DISCURSIVE_MODEL,
    createdAt: new Date().toISOString(),
  };
}

export interface DocumentImportInput {
  fileName: string;
  mimeType: string;
  base64Data?: string;
  textContent?: string;
  disciplineHint?: DiscursiveDiscipline;
  originType?: 'fgv_oficial' | 'simulado_inedito';
}

interface GeminiParsedBundle {
  edition: number;
  title: string;
  discipline: DiscursiveDiscipline;
  year: number;
  banca: string;
  description: string;
  piece: {
    title: string;
    statement: string;
    expectedPieceName: string;
    acceptablePieceNames: string[];
    guidelines: string[];
    modelAnswer: string;
    legalFoundations: string[];
    criteria: Array<{
      itemCode: string;
      description: string;
      legalBasis: string;
      maxPoints: number;
    }>;
  };
  questions: Array<{
    questionNumber: number;
    topic: string;
    statement: string;
    legalBasisSummary: string;
    modelAnswer: string;
    legalFoundations: string[];
    criteria: Array<{
      itemCode: string;
      description: string;
      legalBasis: string;
      maxPoints: number;
    }>;
  }>;
}

export async function parseDiscursiveDocumentWithGemini(
  input: DocumentImportInput
): Promise<DiscursiveExamBundle> {
  const ai = getGeminiClient();
  const originType = input.originType || 'fgv_oficial';
  const nowIso = new Date().toISOString();

  const prompt = `Você é um extrator especialista em provas da 2ª Fase do Exame da OAB (FGV).
Analise o documento enviado (${input.fileName}) e extraia estruturadamente:
- Metadados da prova (edição numérica, título, disciplina exata dentre [${DISCURSIVE_DISCIPLINES.join(', ')}], ano, banca, descrição).
- A Peça Prático-Profissional (título, enunciado completo, nome esperado da peça, sinônimos aceitáveis, diretrizes, padrão de resposta e critérios de correção somando 5.00 pontos).
- As Questões Discursivas numeradas de 1 a 4 (formato atual, 1.25 ponto cada) ou de 1 a 5 (exames anteriores como 2010.2, 1.00 ponto cada) com tópico, enunciado completo, resumo de base legal, padrão de resposta, lista de fundamentos legais e critérios de correção.

REGRAS OBRIGATÓRIAS:
1. Não invente dados ausentes como se fossem oficiais; preserve fielmente os enunciados e espelhos contidos no documento.
2. Caso o documento contenha apenas os enunciados e não inclua espelho oficial de pontuação, gere critérios pedagógicos compatíveis e coerentes com os artigos do ordenamento brasileiro aplicáveis, mantendo a soma exata de 5.00 para a peça e 5.00 distribuídos igualmente entre as questões (1.25 para 4 questões ou 1.00 para 5 questões).
3. A disciplina DEVE ser exatamente uma das sete oficiais: ${DISCURSIVE_DISCIPLINES.join(', ')}.
${input.disciplineHint ? `4. Dica de disciplina informada pelo administrador: ${input.disciplineHint}.` : ''}`;

  const contents =
    input.mimeType === 'application/pdf' && input.base64Data
      ? [
          {
            inlineData: {
              data: input.base64Data,
              mimeType: 'application/pdf',
            },
          },
          { text: prompt },
        ]
      : `${prompt}\n\nCONTEÚDO DO DOCUMENTO:\n${input.textContent || ''}`;

  const response = await ai.models.generateContent({
    model: GEMINI_DISCURSIVE_MODEL,
    contents,
    config: {
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.HIGH,
      },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          edition: { type: Type.INTEGER },
          title: { type: Type.STRING },
          discipline: {
            type: Type.STRING,
            enum: [...DISCURSIVE_DISCIPLINES],
          },
          year: { type: Type.INTEGER },
          banca: { type: Type.STRING },
          description: { type: Type.STRING },
          piece: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              statement: { type: Type.STRING },
              expectedPieceName: { type: Type.STRING },
              acceptablePieceNames: { type: Type.ARRAY, items: { type: Type.STRING } },
              guidelines: { type: Type.ARRAY, items: { type: Type.STRING } },
              modelAnswer: { type: Type.STRING },
              legalFoundations: { type: Type.ARRAY, items: { type: Type.STRING } },
              criteria: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    itemCode: { type: Type.STRING },
                    description: { type: Type.STRING },
                    legalBasis: { type: Type.STRING },
                    maxPoints: { type: Type.NUMBER },
                  },
                  required: ['itemCode', 'description', 'legalBasis', 'maxPoints'],
                },
              },
            },
            required: [
              'title',
              'statement',
              'expectedPieceName',
              'acceptablePieceNames',
              'guidelines',
              'modelAnswer',
              'legalFoundations',
              'criteria',
            ],
          },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                questionNumber: { type: Type.INTEGER },
                topic: { type: Type.STRING },
                statement: { type: Type.STRING },
                legalBasisSummary: { type: Type.STRING },
                modelAnswer: { type: Type.STRING },
                legalFoundations: { type: Type.ARRAY, items: { type: Type.STRING } },
                criteria: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      itemCode: { type: Type.STRING },
                      description: { type: Type.STRING },
                      legalBasis: { type: Type.STRING },
                      maxPoints: { type: Type.NUMBER },
                    },
                    required: ['itemCode', 'description', 'legalBasis', 'maxPoints'],
                  },
                },
              },
              required: [
                'questionNumber',
                'topic',
                'statement',
                'legalBasisSummary',
                'modelAnswer',
                'legalFoundations',
                'criteria',
              ],
            },
          },
        },
        required: ['edition', 'title', 'discipline', 'year', 'banca', 'description', 'piece', 'questions'],
      },
    },
  });

  const rawText = response.text;
  if (!rawText) {
    throw new Error('Não foi possível extrair os dados da prova a partir do documento.');
  }

  const parsed = JSON.parse(rawText) as GeminiParsedBundle;
  const slugDisc = (parsed.discipline || input.disciplineHint || 'Direito Civil')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 12);
  const examId = `imported-2f-${slugDisc}-${Date.now().toString(36)}`;
  const pieceId = `${examId}-piece`;

  const piece: ProfessionalPiece = {
    id: pieceId,
    examId,
    discipline: parsed.discipline,
    title: parsed.piece.title || 'Peça Prático-Profissional',
    statement: parsed.piece.statement,
    expectedPieceName: parsed.piece.expectedPieceName,
    acceptablePieceNames: parsed.piece.acceptablePieceNames || [],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: parsed.piece.guidelines || [],
    updatedAt: nowIso,
  };

  const parsedQuestions = (parsed.questions || []).slice(0, 5);
  const perQuestionScore = parsedQuestions.length === 5 ? 1 : 1.25;

  const questions: DiscursiveQuestion[] = parsedQuestions.map((q, idx) => ({
    id: `${examId}-q${idx + 1}`,
    examId,
    discipline: parsed.discipline,
    questionNumber: (Math.min(5, Math.max(1, q.questionNumber || idx + 1)) as 1 | 2 | 3 | 4 | 5),
    topic: q.topic || `Questão ${idx + 1}`,
    statement: q.statement,
    maxScore: perQuestionScore,
    recommendedMaxLines: 30,
    legalBasisSummary: q.legalBasisSummary || '',
    updatedAt: nowIso,
  }));

  const answerKeys: OfficialAnswerKey[] = [
    {
      id: `${pieceId}-key`,
      examId,
      targetType: 'piece',
      targetId: pieceId,
      isOfficialFgv: originType === 'fgv_oficial',
      expectedPiece: parsed.piece.expectedPieceName,
      modelAnswer: parsed.piece.modelAnswer || '',
      legalFoundations: parsed.piece.legalFoundations || [],
      officialDocumentRef: input.fileName,
      updatedAt: nowIso,
    },
    ...parsedQuestions.map((q, idx) => {
      const targetId = `${examId}-q${idx + 1}`;
      return {
        id: `${targetId}-key`,
        examId,
        targetType: 'question' as const,
        targetId,
        isOfficialFgv: originType === 'fgv_oficial',
        modelAnswer: q.modelAnswer || '',
        legalFoundations: q.legalFoundations || [],
        officialDocumentRef: input.fileName,
        updatedAt: nowIso,
      };
    }),
  ];

  const criteria: CorrectionCriterion[] = [
    ...(parsed.piece.criteria || []).map((c, idx) => ({
      id: `${pieceId}-crit-${idx + 1}`,
      examId,
      targetType: 'piece' as const,
      targetId: pieceId,
      orderIndex: idx + 1,
      itemCode: c.itemCode || `0${idx + 1}`,
      description: c.description,
      legalBasis: c.legalBasis || '',
      maxPoints: roundTwo(Math.max(0.1, Number(c.maxPoints) || 0.5)),
      scoreSteps: [0, roundTwo(Math.max(0.1, Number(c.maxPoints) || 0.5))],
    })),
    ...parsedQuestions.flatMap((q, qIdx) => {
      const targetId = `${examId}-q${qIdx + 1}`;
      return (q.criteria || []).map((c, cIdx) => ({
        id: `${targetId}-crit-${cIdx + 1}`,
        examId,
        targetType: 'question' as const,
        targetId,
        orderIndex: cIdx + 1,
        itemCode: c.itemCode || `Item ${String.fromCharCode(65 + cIdx)}`,
        description: c.description,
        legalBasis: c.legalBasis || '',
        maxPoints: roundTwo(Math.max(0.1, Number(c.maxPoints) || perQuestionScore / 2)),
        scoreSteps: [0, roundTwo(Math.max(0.1, Number(c.maxPoints) || perQuestionScore / 2))],
      }));
    }),
  ];

  return {
    exam: {
      id: examId,
      edition: Number(parsed.edition) || 40,
      title: parsed.title || `Prova Importada — ${parsed.discipline}`,
      discipline: parsed.discipline,
      year: Number(parsed.year) || new Date().getFullYear(),
      originType,
      banca: parsed.banca || (originType === 'fgv_oficial' ? 'FGV' : 'Juris Tantum'),
      durationMinutes: 300,
      maxScore: 10,
      passingScore: 6,
      published: false, // Admin reviews before publishing
      hasOfficialMirror: originType === 'fgv_oficial',
      allowMirrorBeforeCompletion: false,
      description: parsed.description || `Documento importado de ${input.fileName}.`,
      officialDocumentName: input.fileName,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    piece,
    questions,
    answerKeys,
    criteria,
  };
}
