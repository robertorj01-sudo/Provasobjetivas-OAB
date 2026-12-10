import {
  CorrectionCriterion,
  DiscursiveDiscipline,
  DiscursiveExamBundle,
  DiscursiveQuestion,
  OfficialAnswerKey,
  ProfessionalPiece,
} from '../types/discursive';
import { tributario2010_2Bundle } from './discursive/tributario2010_2';

const SEED_TIMESTAMP = '2025-01-15T12:00:00.000Z';

function makePieceCriteria(
  examId: string,
  pieceId: string,
  items: Array<{ code: string; desc: string; basis: string; max: number }>
): CorrectionCriterion[] {
  return items.map((item, idx) => ({
    id: `${pieceId}-crit-${idx + 1}`,
    examId,
    targetType: 'piece',
    targetId: pieceId,
    orderIndex: idx + 1,
    itemCode: item.code,
    description: item.desc,
    legalBasis: item.basis,
    maxPoints: item.max,
    scoreSteps: item.max >= 1
      ? [0, Number((item.max / 2).toFixed(2)), item.max]
      : [0, item.max],
  }));
}

function makeQuestionCriteria(
  examId: string,
  questionId: string,
  itemA: { desc: string; basis: string; max: number },
  itemB: { desc: string; basis: string; max: number }
): CorrectionCriterion[] {
  return [
    {
      id: `${questionId}-crit-a`,
      examId,
      targetType: 'question',
      targetId: questionId,
      orderIndex: 1,
      itemCode: 'Item A',
      description: itemA.desc,
      legalBasis: itemA.basis,
      maxPoints: itemA.max,
      scoreSteps: [0, Number((itemA.max * 0.5).toFixed(2)), itemA.max],
    },
    {
      id: `${questionId}-crit-b`,
      examId,
      targetType: 'question',
      targetId: questionId,
      orderIndex: 2,
      itemCode: 'Item B',
      description: itemB.desc,
      legalBasis: itemB.basis,
      maxPoints: itemB.max,
      scoreSteps: [0, Number((itemB.max * 0.5).toFixed(2)), itemB.max],
    },
  ];
}

// =============================================================================
// 1. DIREITO ADMINISTRATIVO
// =============================================================================
const admExamId = 'simulado-2f-adm-01';
const admPieceId = `${admExamId}-piece`;
const admBundle: DiscursiveExamBundle = {
  exam: {
    id: admExamId,
    edition: 1,
    title: 'Simulado Inédito I — 2ª Fase Direito Administrativo',
    discipline: 'Direito Administrativo',
    year: 2025,
    originType: 'simulado_inedito',
    banca: 'Juris Tantum (Padrão FGV)',
    durationMinutes: 300,
    maxScore: 10,
    passingScore: 6,
    published: true,
    hasOfficialMirror: false,
    allowMirrorBeforeCompletion: false,
    description:
      'Simulado inédito completo no padrão da 2ª Fase OAB em Direito Administrativo: Mandado de Segurança contra demissão sumária de servidora estável e 4 questões discursivas sobre responsabilidade civil, licitações (Lei 14.133/2021), desapropriação e poder de polícia.',
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  piece: {
    id: admPieceId,
    examId: admExamId,
    discipline: 'Direito Administrativo',
    title: 'Peça Prático-Profissional — Demissão de Servidora Estável sem PAD',
    statement: `Helena, servidora pública estadual ocupante de cargo efetivo de Analista Técnico na Secretaria Estadual de Fazenda do Estado Alfa há sete anos, tendo adquirido estabilidade constitucional após aprovação em estágio probatório, foi surpreendida, há 15 dias, pela publicação no Diário Oficial de ato assinado pelo Secretário Estadual de Administração aplicando-lhe a penalidade de demissão sob a alegação de suposta inassiduidade habitual.

O ato administrativo foi editado diretamente pela autoridade administrativa com base apenas em relatório interno de chefia imediata, sem a prévia instauração de Processo Administrativo Disciplinar (PAD), sem citação, sem oportunidade de defesa técnica ou produção de provas. Helena possui certidão funcional oficial, expedida pelo próprio setor de recursos humanos do órgão, atestando integralmente sua vida funcional e confirmando expressamente a inexistência de qualquer procedimento disciplinar instaurado antes do decreto demissionário.

Diante da perda abrupta de sua remuneração alimentar e da ilegalidade manifesta do ato praticado há 15 dias, Helena procura você, na qualidade de advogado(a), buscando a medida judicial mais célere e adequada para suspender imediatamente os efeitos do ato e obter sua reintegração definitiva ao cargo público, sem necessidade de dilação probatória.

Redija a peça profissional cabível, observando todos os requisitos formais, processuais e materiais aplicáveis.`,
    expectedPieceName: 'Mandado de Segurança Individual com Pedido de Medida Liminar',
    acceptablePieceNames: [
      'Mandado de Segurança',
      'Mandado de Segurança Individual',
      'Mandado de Segurança com Pedido Liminar',
    ],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: [
      'Endereçamento ao Juízo da Vara da Fazenda Pública da Comarca da Capital do Estado Alfa.',
      'Qualificação da impetrante (Helena), indicação da autoridade coatora (Secretário Estadual de Administração) e da pessoa jurídica interessada (Estado Alfa) — Art. 6º da Lei nº 12.016/2009.',
      'Demonstração do cabimento e da tempestividade (prazo decadencial de 120 dias — Art. 23 da Lei nº 12.016/2009) e da prova pré-constituída.',
      'Fundamentação constitucional e legal: nulidade da demissão de servidor estável sem PAD com contraditório e ampla defesa (Art. 5º, LV, e Art. 41, § 1º, II, CF/88).',
      'Pedido de medida liminar (Art. 7º, III, Lei nº 12.016/2009) e pedidos finais completos (notificação, ciência à Procuradoria, oitiva do MP e concessão da segurança).',
    ],
    updatedAt: SEED_TIMESTAMP,
  },
  questions: [
    {
      id: `${admExamId}-q1`,
      examId: admExamId,
      discipline: 'Direito Administrativo',
      questionNumber: 1,
      topic: 'Responsabilidade Civil do Estado e Direito de Regresso',
      statement: `Durante operação rotineira de patrulhamento ostensivo, viatura oficial do Estado Beta, conduzida por policial militar em serviço que avançou sinal vermelho em cruzamento sem justificativa emergencial nem sirenes ligadas, colidiu violentamente contra o veículo particular de Marcos, causando-lhe perda total e lesões corporais.

A) O Estado Beta responde civilmente pelos danos causados a Marcos independentemente da comprovação de culpa do motorista policial? Justifique com base na Constituição Federal. (Valor: 0,65)
B) Caso o Estado Beta seja condenado a indenizar Marcos, poderá cobrar o valor desembolsado diretamente do policial militar condutor? Em caso positivo, sob qual modalidade de responsabilidade? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 37, § 6º, da Constituição Federal (Teoria do Risco Administrativo e Ação Regressiva).',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${admExamId}-q2`,
      examId: admExamId,
      discipline: 'Direito Administrativo',
      questionNumber: 2,
      topic: 'Licitações e Contratação Direta (Lei nº 14.133/2021)',
      statement: `O Município Gama pretende contratar serviços comuns de engenharia no valor estimado de R$ 95.000,00 para reparo emergencial no telhado de escola municipal danificado por tempestade, porém a assessoria jurídica alertou sobre a necessidade de formalização do processo mesmo em contratação direta.

A) É juridicamente possível a contratação direta por dispensa de licitação em razão do valor ou da emergência? Fundamente nos termos da Lei nº 14.133/2021. (Valor: 0,65)
B) A contratação direta dispensa a instrução documental prévia ou exige procedimento formal específico? Indique os elementos obrigatórios exigidos pela lei. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 72 e Art. 75, incisos I e VIII, da Lei nº 14.133/2021.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${admExamId}-q3`,
      examId: admExamId,
      discipline: 'Direito Administrativo',
      questionNumber: 3,
      topic: 'Intervenção do Estado na Propriedade: Desapropriação',
      statement: `O Estado Delta editou decreto declarando de utilidade pública o imóvel urbano pertencente a João para construção de hospital público. Diante da recusa de João quanto ao valor ofertado administrativamente, o Estado ajuizou ação de desapropriação alegando urgência e requereu imissão provisória na posse.

A) Quais são os requisitos legais para que o Estado Delta obtenha a imissão provisória na posse antes da sentença final? (Valor: 0,65)
B) Se João discordar exclusivamente do valor da indenização fixado na avaliação prévia, poderá discutir a própria existência da utilidade pública no bojo da contestação da ação de desapropriação? Justifique. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 15 e Art. 20 do Decreto-Lei nº 3.365/1941; Art. 5º, XXIV, CF/88.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${admExamId}-q4`,
      examId: admExamId,
      discipline: 'Direito Administrativo',
      questionNumber: 4,
      topic: 'Poder de Polícia e Autoexecutoriedade',
      statement: `Fiscais sanitários do Município Ômega constataram a comercialização de alimentos vencidos e deteriorados em supermercado local, determinando de imediato a interdição cautelar da seção de perecíveis, a inutilização das mercadorias impróprias e a lavratura de auto de infração com multa pecuniária de R$ 20.000,00.

A) A interdição imediata e a inutilização das mercadorias sem autorização judicial prévia são legítimas à luz dos atributos do poder de polícia? Fundamente. (Valor: 0,65)
B) Caso o supermercado não pague voluntariamente a multa administrativa após o devido processo legal, poderá o Município apreender bens do estabelecimento por conta própria para satisfazer o crédito? Explique. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 78 do CTN; atributos da autoexecutoriedade e exigibilidade do poder de polícia; Lei nº 6.830/1980.',
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  answerKeys: [
    {
      id: `${admPieceId}-key`,
      examId: admExamId,
      targetType: 'piece',
      targetId: admPieceId,
      isOfficialFgv: false,
      expectedPiece: 'Mandado de Segurança Individual com Pedido de Medida Liminar',
      modelAnswer: `ESTRUTURA COMPLETA ESPERADA:

1. Endereçamento: Ao Juízo da ___ Vara da Fazenda Pública da Comarca da Capital do Estado Alfa (competência territorial e funcional em razão da autoridade estadual coatora).
2. Qualificação e Legitimidade: Helena (impetrante), indicando como autoridade coatora o Secretário Estadual de Administração e como pessoa jurídica interessada o Estado Alfa (Art. 6º, caput, da Lei nº 12.016/2009).
3. Cabimento e Tempestividade: Ação constitucional prevista no Art. 5º, LXIX, da CF/88 e disciplinada pela Lei nº 12.016/2009. Prova pré-constituída representada pela publicação no Diário Oficial e pela certidão do RH atestando ausência de PAD. Prazo decadencial de 120 dias plenamente observado (ato praticado há 15 dias — Art. 23 da Lei nº 12.016/2009).
4. Mérito — Violação a Direito Líquido e Certo: Servidora estável nos termos do Art. 41, caput, da CF/88 somente pode perder o cargo em virtude de sentença judicial transitada em julgado, mediante processo administrativo em que lhe seja assegurada ampla defesa, ou avaliação periódica (Art. 41, § 1º, I a III, CF/88). A demissão sumária sem PAD viola frontalmente o Art. 5º, LV, da CF/88 e o princípio do devido processo legal (Art. 5º, LIV, CF/88).
5. Medida Liminar (Art. 7º, III, Lei nº 12.016/2009): Demonstração cumulativa do fundamento relevante (flagrante inconstitucionalidade da demissão sem PAD) e do risco de ineficácia da medida / perigo de dano (supressão da verba alimentar da servidora).
6. Pedidos: (a) deferimento da medida liminar para suspender o ato demissionário e determinar a imediata reintegração ao cargo e restabelecimento da remuneração; (b) notificação da autoridade coatora para prestar informações em 10 dias (Art. 7º, I, Lei 12.016/09); (c) ciência do feito ao órgão de representação judicial do Estado Alfa (Art. 7º, II); (d) oitiva do Ministério Público no prazo de 10 dias (Art. 12); (e) concessão definitiva da segurança para anular o ato de demissão; (f) condenação em custas, sem honorários advocatícios (Art. 25 da Lei 12.016/09 e Súmula 512/STF e 105/STJ); (g) atribuição de valor à causa.`,
      legalFoundations: [
        'Art. 5º, LXIX, LIV e LV, CF/88',
        'Art. 41, caput e § 1º, II, CF/88',
        'Art. 6º, Art. 7º, I, II e III, Art. 12, Art. 23 e Art. 25 da Lei nº 12.016/2009',
        'Súmula 512 do STF e Súmula 105 do STJ',
      ],
      preliminaryNotes: 'A ausência de dilação probatória decorre da certidão funcional oficial emitida pela própria Administração.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${admExamId}-q1-key`,
      examId: admExamId,
      targetType: 'question',
      targetId: `${admExamId}-q1`,
      isOfficialFgv: false,
      modelAnswer: `A) Sim. Nos termos do Art. 37, § 6º, da Constituição Federal, as pessoas jurídicas de direito público respondem objetivamente pelos danos que seus agentes, nessa qualidade, causarem a terceiros. Adota-se a teoria do risco administrativo, bastando a comprovação da conduta do agente público no exercício da função, do dano e do nexo de causalidade, sendo dispensável demonstrar culpa ou dolo do Estado ou do motorista perante a vítima.

B) Sim. A parte final do Art. 37, § 6º, da CF/88 assegura o direito de regresso da Administração contra o responsável nos casos de dolo ou culpa. Diferentemente da responsabilidade estatal perante o particular, a responsabilidade do agente público perante o Estado em ação regressiva é subjetiva, exigindo comprovação de dolo ou culpa (imprudência/negligência ao avançar o sinal vermelho sem justificativa).`,
      legalFoundations: ['Art. 37, § 6º, CF/88'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${admExamId}-q2-key`,
      examId: admExamId,
      targetType: 'question',
      targetId: `${admExamId}-q2`,
      isOfficialFgv: false,
      modelAnswer: `A) Sim. A contratação direta por dispensa de licitação é juridicamente possível tanto pelo critério do valor — uma vez que o Art. 75, inciso I, da Lei nº 14.133/2021 autoriza a dispensa para obras e serviços de engenharia inferiores ao limite legal (R$ 100.000,00 originários, atualizados anualmente por decreto) — quanto pela hipótese de emergência ou calamidade pública prevista no Art. 75, inciso VIII, da Lei nº 14.133/2021, para parcelas de obras e serviços concluídas no prazo máximo de 1 ano.

B) Não dispensa procedimento formal. O Art. 72 da Lei nº 14.133/2021 exige que o processo de contratação direta seja instruído com documento de formalização de demanda (e, se for o caso, estudo técnico preliminar/termo de referência), estimativa de despesa, parecer jurídico e técnico, demonstração da compatibilidade orçamentária, comprovação de habilitação/qualificação do contratado, razão da escolha do contratado, justificativa de preço e autorização da autoridade competente.`,
      legalFoundations: ['Art. 72 e Art. 75, I e VIII, da Lei nº 14.133/2021'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${admExamId}-q3-key`,
      examId: admExamId,
      targetType: 'question',
      targetId: `${admExamId}-q3`,
      isOfficialFgv: false,
      modelAnswer: `A) Conforme o Art. 15, caput e § 1º, do Decreto-Lei nº 3.365/1941, a imissão provisória na posse exige cumulativamente: (i) alegação de urgência pelo expropriante no processo (dentro do prazo de 120 dias da alegação para requerê-la, nos termos do § 2º) e (ii) depósito prévio da quantia arbitrada segundo os critérios legais previstos no Art. 15, § 1º (ou avaliada judicialmente).

B) Não. Nos termos do Art. 20 do Decreto-Lei nº 3.365/1941, a contestação na ação de desapropriação somente poderá versar sobre vício do processo judicial ou impugnação do preço; qualquer outra questão, inclusive a discussão quanto à efetiva ocorrência de utilidade pública ou eventual desvio de finalidade, deve ser decidida por ação direta autônoma.`,
      legalFoundations: ['Art. 15, §§ 1º e 2º, e Art. 20 do Decreto-Lei nº 3.365/1941', 'Art. 5º, XXIV, CF/88'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${admExamId}-q4-key`,
      examId: admExamId,
      targetType: 'question',
      targetId: `${admExamId}-q4`,
      isOfficialFgv: false,
      modelAnswer: `A) Sim. A interdição cautelar da seção e a inutilização de produtos deteriorados impróprios ao consumo encontram amparo no poder de polícia sanitário (Art. 78 do CTN) e decorrem diretamente do atributo da autoexecutoriedade, que autoriza a Administração a executar materialmente medidas urgentes de proteção à saúde pública independentemente de prévia autorização judicial.

B) Não. Embora o poder de polícia goze de imperatividade e exigibilidade (possibilidade de impor sanção e cobrar administrativamente), a cobrança forçada de multas pecuniárias não goza de autoexecutoriedade patrimonial. Não havendo pagamento voluntário, o Município deve inscrever o débito em dívida ativa e promover a execução fiscal judicial (Lei nº 6.830/1980), não podendo apreender bens diretamente para quitação.`,
      legalFoundations: ['Art. 78 do CTN', 'Lei nº 6.830/1980 (Lei de Execução Fiscal)'],
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  criteria: [
    ...makePieceCriteria(admExamId, admPieceId, [
      { code: '01', desc: 'Endereçamento correto ao Juízo da Vara da Fazenda Pública do Estado Alfa.', basis: 'Art. 5º, LXIX, CF/88 e organização judiciária', max: 0.25 },
      { code: '02', desc: 'Indicação correta da peça (Mandado de Segurança Individual), qualificação da impetrante, da autoridade coatora e da pessoa jurídica interessada (Estado Alfa).', basis: 'Art. 6º da Lei nº 12.016/2009', max: 0.75 },
      { code: '03', desc: 'Demonstração do cabimento, da prova pré-constituída e do prazo decadencial de 120 dias.', basis: 'Art. 1º e Art. 23 da Lei nº 12.016/2009', max: 0.50 },
      { code: '04', desc: 'Tese principal: nulidade da demissão de servidora estável sem instauração de PAD com contraditório e ampla defesa.', basis: 'Art. 5º, LV e Art. 41, § 1º, II, da CF/88', max: 1.50 },
      { code: '05', desc: 'Fundamentação da medida liminar (relevância do fundamento e risco de ineficácia da medida / natureza alimentar).', basis: 'Art. 7º, III, da Lei nº 12.016/2009', max: 0.75 },
      { code: '06', desc: 'Pedidos completos: liminar para reintegração, notificação da autoridade coatora, ciência ao Estado Alfa, oitiva do MP, concessão definitiva, custas sem honorários e valor da causa.', basis: 'Art. 7º, I e II, Art. 12 e Art. 25 da Lei nº 12.016/2009; Súmula 512/STF', max: 1.00 },
      { code: '07', desc: 'Fechamento formal adequado (local, data, assinatura OAB sem identificação pessoal).', basis: 'Requisitos formais CPC/Lei 12.016', max: 0.25 },
    ]),
    ...makeQuestionCriteria(
      admExamId,
      `${admExamId}-q1`,
      { desc: 'Afirmar a responsabilidade civil objetiva do Estado pelo risco administrativo, dispensando culpa perante Marcos.', basis: 'Art. 37, § 6º, primeira parte, CF/88', max: 0.65 },
      { desc: 'Afirmar o cabimento de ação regressiva contra o policial militar sob modalidade subjetiva (mediante prova de dolo ou culpa).', basis: 'Art. 37, § 6º, parte final, CF/88', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      admExamId,
      `${admExamId}-q2`,
      { desc: 'Justificar o cabimento da dispensa de licitação pelo valor e/ou emergência.', basis: 'Art. 75, I e VIII, da Lei nº 14.133/2021', max: 0.65 },
      { desc: 'Explicar a obrigatoriedade de instrução formal prévia e indicar os requisitos do processo de contratação direta.', basis: 'Art. 72 da Lei nº 14.133/2021', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      admExamId,
      `${admExamId}-q3`,
      { desc: 'Indicar os requisitos cumulativos da imissão provisória na posse: alegação de urgência (em até 120 dias) e depósito prévio.', basis: 'Art. 15, §§ 1º e 2º, do Decreto-Lei nº 3.365/1941', max: 0.65 },
      { desc: 'Esclarecer que a contestação limita-se a vícios processuais e impugnação do preço, exigindo ação direta para discutir utilidade pública.', basis: 'Art. 20 do Decreto-Lei nº 3.365/1941', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      admExamId,
      `${admExamId}-q4`,
      { desc: 'Confirmar a legitimidade da interdição e inutilização com base na autoexecutoriedade do poder de polícia.', basis: 'Art. 78 do CTN e atributo da autoexecutoriedade', max: 0.65 },
      { desc: 'Explicar que a multa pecuniária não admite apreensão administrativa direta de bens, exigindo inscrição em dívida ativa e execução fiscal.', basis: 'Lei nº 6.830/1980 e limites da autoexecutoriedade', max: 0.60 }
    ),
  ],
};

// =============================================================================
// 2. DIREITO CIVIL
// =============================================================================
const civExamId = 'simulado-2f-civ-01';
const civPieceId = `${civExamId}-piece`;
const civBundle: DiscursiveExamBundle = {
  exam: {
    id: civExamId,
    edition: 1,
    title: 'Simulado Inédito I — 2ª Fase Direito Civil',
    discipline: 'Direito Civil',
    year: 2025,
    originType: 'simulado_inedito',
    banca: 'Juris Tantum (Padrão FGV)',
    durationMinutes: 300,
    maxScore: 10,
    passingScore: 6,
    published: true,
    hasOfficialMirror: false,
    allowMirrorBeforeCompletion: false,
    description:
      'Simulado inédito completo de Direito Civil e Processo Civil: Petição Inicial com pedido de resolução contratual e restituição integral por atraso na obra, além de 4 questões sobre vícios redibitórios, responsabilidade civil dos pais, sucessão do cônjuge e onerosidade excessiva.',
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  piece: {
    id: civPieceId,
    examId: civExamId,
    discipline: 'Direito Civil',
    title: 'Peça Prático-Profissional — Atraso Injustificado na Entrega de Imóvel na Planta',
    statement: `Lucas firmou com a Incorporadora Horizonte Ltda., em março de 2021, contrato particular de promessa de compra e venda de unidade residencial na planta pelo preço total de R$ 400.000,00, tendo quitado regularmente todas as parcelas devidas até o momento no montante de R$ 180.000,00. O contrato previa entrega das chaves para dezembro de 2023, com cláusula expressa de tolerância de 180 dias corridos (findando em junho de 2024).

Contudo, já decorridos mais de seis meses após o término do prazo de tolerância sem emissão do "habite-se" e com a obra visivelmente paralisada, Lucas não tem mais interesse em receber o imóvel e notificou extrajudicialmente a incorporadora pleiteando o desfazimento do contrato e a devolução integral dos valores pagos. A empresa recusou-se, alegando retenção contratual de 30% a título de multa rescisória em seu favor. Ademais, Lucas necessita urgentemente suspender a cobrança das parcelas vincendas cujo boleto continua sendo emitido mensalmente pela construtora e com ameaça de negativação cadastral.

Na qualidade de advogado(a) de Lucas, elabore a peça processual cabível pelo rito comum para resguardar integralmente seus interesses patrimoniais e morais.`,
    expectedPieceName: 'Ação de Resolução Contratual c/c Restituição de Quantias Pagas e Indenização por Perdas e Danos com Pedido de Tutela de Urgência',
    acceptablePieceNames: [
      'Ação de Resolução Contratual',
      'Ação de Rescisão Contratual',
      'Petição Inicial de Resolução Contratual',
      'Ação Declaratória de Resolução Contratual',
    ],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: [
      'Endereçamento ao Juízo da Vara Cível competente (Art. 319, I, CPC e Art. 101, I, CDC — domicílio do consumidor).',
      'Qualificação completa das partes e demonstração da relação de consumo (Arts. 2º e 3º do CDC).',
      'Fundamentação: inadimplemento absoluto da incorporadora após ultrapassado o prazo de tolerância de 180 dias (Art. 43-A da Lei 4.591/64 e Art. 475 CC).',
      'Direito à restituição imediata e integral das parcelas pagas sem retenção, por culpa exclusiva do promitente vendedor (Súmula 543 do STJ), além de perdas e danos / lucros cessantes.',
      'Pedido de tutela provisória de urgência (Art. 300 CPC) para suspensão da cobrança das parcelas vincendas e abstenção de negativação.',
      'Requerimentos do Art. 319 CPC (opção pela audiência de conciliação/mediação, provas, custas, honorários do Art. 85 CPC e valor da causa).',
    ],
    updatedAt: SEED_TIMESTAMP,
  },
  questions: [
    {
      id: `${civExamId}-q1`,
      examId: civExamId,
      discipline: 'Direito Civil',
      questionNumber: 1,
      topic: 'Vícios Redibitórios e Prazos Decadenciais',
      statement: `Ricardo adquiriu de um particular (relação puramente civil) um veículo usado em 10/01/2024. Dois meses depois, ao levar o automóvel à oficina para revisão, o mecânico constatou grave fissura oculta no bloco do motor que já existia antes da venda e que só pôde ser conhecida após desmontagem técnica. Cinco dias após o laudo mecânico, Ricardo notificou o vendedor e, 25 dias depois da descoberta, ingressou em juízo pedindo o abatimento proporcional do preço.

A) O prazo aplicável à pretensão de abatimento do preço é prescricional ou decadencial? Qual o seu termo inicial tratando-se de vício oculto de bem móvel? (Valor: 0,65)
B) Ricardo ajuizou a demanda tempestivamente? Justifique com base no Código Civil. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 441, Art. 442 e Art. 445, caput e § 1º, do Código Civil.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${civExamId}-q2`,
      examId: civExamId,
      discipline: 'Direito Civil',
      questionNumber: 2,
      topic: 'Responsabilidade Civil por Fato de Terceiro (Pais por Filhos Menores)',
      statement: `Pedro, menor impúbere de 10 anos de idade que vive sob a autoridade e companhia de seus pais, arremessou intencionalmente uma pedra do apartamento da família contra o veículo estacionado de Beatriz, causando prejuízo de R$ 8.000,00. Os pais alegam em defesa que sempre educaram o filho adequadamente e não tiveram culpa alguma no episódio.

A) Os pais de Pedro podem se eximir do dever de indenizar comprovando ausência de culpa na vigilância ou educação do menor? Justifique nos termos do Código Civil. (Valor: 0,65)
B) Em que hipótese excepcional o patrimônio do próprio menor Pedro responderá pelo pagamento da indenização? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 932, inciso I, Art. 933 e Art. 928 do Código Civil.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${civExamId}-q3`,
      examId: civExamId,
      discipline: 'Direito Civil',
      questionNumber: 3,
      topic: 'Direito das Sucessões — Vocação Hereditária do Cônjuge',
      statement: `Matheus faleceu sem deixar testamento, deixando sua esposa Carla, com quem era casado sob o regime da comunhão parcial de bens, e dois filhos comuns. Ao tempo do óbito, o acervo patrimonial compreendia um apartamento adquirido onerosamente durante o casamento (avaliado em R$ 600.000,00) e um terreno rural que Matheus herdara exclusivamente de seu pai antes do matrimônio (avaliado em R$ 400.000,00).

A) Quanto ao apartamento adquirido na constância do casamento, Carla tem direito à meação ou à herança em concorrência com os filhos? Fundamente. (Valor: 0,65)
B) Quanto ao terreno rural herdado antes do casamento (bem particular), Carla concorrerá como herdeira com os filhos? Qual será a sua cota hereditária? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 1.658, Art. 1.829, inciso I, e Art. 1.832 do Código Civil.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${civExamId}-q4`,
      examId: civExamId,
      discipline: 'Direito Civil',
      questionNumber: 4,
      topic: 'Extinção dos Contratos por Onerosidade Excessiva',
      statement: `Uma empresa fornecedora de insumos agrícolas celebrou contrato de execução continuada com uma cooperativa rural. Após um evento climático extremo imprevisível que devastou a logística nacional, o cumprimento da entrega tornou-se excessivamente oneroso para a fornecedora, gerando extrema vantagem desproporcional para a cooperativa compradora.

A) Quais são os requisitos cumulativos exigidos pelo Código Civil para que o devedor pleiteie judicialmente a resolução do contrato por onerosidade excessiva? (Valor: 0,65)
B) A cooperativa ré poderá evitar a resolução contratual mesmo diante da procedência dos fatos? De que maneira? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 478 e Art. 479 do Código Civil.',
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  answerKeys: [
    {
      id: `${civPieceId}-key`,
      examId: civExamId,
      targetType: 'piece',
      targetId: civPieceId,
      isOfficialFgv: false,
      expectedPiece: 'Ação de Resolução Contratual c/c Restituição de Quantias Pagas e Indenização por Perdas e Danos com Pedido de Tutela de Urgência',
      modelAnswer: `ESTRUTURA COMPLETA ESPERADA:

1. Endereçamento: Ao Juízo da ___ Vara Cível da Comarca do domicílio do autor/consumidor (Art. 101, I, do CDC e Art. 319, I, CPC).
2. Partes: Lucas (autor) x Incorporadora Horizonte Ltda. (ré), qualificação completa nos termos do Art. 319, II, CPC.
3. Relação de Consumo e Inadimplemento: Aplicação do CDC (Arts. 2º e 3º). Validade da tolerância de até 180 dias (Art. 43-A da Lei nº 4.591/1964), porém, ultrapassado tal prazo em junho de 2024 sem entrega do imóvel, configura-se inadimplemento absoluto imputável exclusivamente à incorporadora, facultando ao comprador exigir a resolução contratual com perdas e danos (Art. 475 do Código Civil e Art. 35, III, do CDC).
4. Restituição Integral e Nulidade da Retenção de 30%: Na hipótese de resolução de contrato de promessa de compra e venda por culpa exclusiva da construtora/incorporadora, a restituição das parcelas pagas deve ser imediata e integral, em parcela única, devidamente corrigida, sendo nula a cláusula de retenção (Súmula 543 do STJ e Art. 51, I e IV, do CDC). Cabimento de indenização por lucros cessantes (aluguéis pelo período de atraso injustificado após o prazo de tolerância).
5. Tutela Provisória de Urgência (Art. 300 CPC): Probabilidade do direito (contrato, comprovantes de pagamento e atraso vencido) e perigo de dano (emissão de boletos vincendos e risco iminente de negativação indevida). Requerimento para suspender a exigibilidade das parcelas vincendas e determinar que a ré se abstenha de inscrever o nome do autor em cadastros de inadimplentes.
6. Pedidos Finais: (a) concessão da tutela de urgência; (b) citação da ré e manifestação quanto à audiência de conciliação/mediação (Art. 319, VII e Art. 334 CPC); (c) declaração de resolução do contrato por culpa exclusiva da ré; (d) condenação à restituição integral de R$ 180.000,00 em parcela única com correção monetária e juros; (e) condenação em perdas e danos/lucros cessantes; (f) inversão do ônus da prova (Art. 6º, VIII, CDC); (g) custas e honorários advocatícios (Art. 85 CPC); (h) valor da causa correspondente ao proveito econômico pretendido (Art. 292 CPC).`,
      legalFoundations: [
        'Art. 300, Art. 319, Art. 334 e Art. 85 do CPC/2015',
        'Art. 475, Art. 389 e Art. 402 do Código Civil',
        'Art. 43-A da Lei nº 4.591/1964',
        'Arts. 2º, 3º, 6º VIII, 35 III e 51 do CDC',
        'Súmula 543 do STJ',
      ],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${civExamId}-q1-key`,
      examId: civExamId,
      targetType: 'question',
      targetId: `${civExamId}-q1`,
      isOfficialFgv: false,
      modelAnswer: `A) Trata-se de prazo decadencial (direito potestativo de rejeitar a coisa — ação redibitória — ou pedir abatimento do preço — ação estimatória/quanti minoris, Art. 442 CC). Tratando-se de vício oculto que por sua natureza só pôde ser conhecido mais tarde, o prazo conta-se a partir do momento em que o adquirente dele tiver ciência, respeitado o limite máximo de 180 dias para bens móveis previsto no Art. 445, § 1º, do Código Civil.

B) Sim, a ação foi ajuizada tempestivamente. Como o bem móvel apresentou vício oculto descoberto dentro de 180 dias (2 meses após a compra), o adquirente possui o prazo decadencial de 30 dias contados da efetiva ciência (laudo mecânico) para propor a ação estimatória (Art. 445, caput e § 1º, CC). Como ingressou 25 dias após a descoberta, observou o prazo legal de 30 dias.`,
      legalFoundations: ['Art. 441, Art. 442 e Art. 445, caput e § 1º, do Código Civil'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${civExamId}-q2-key`,
      examId: civExamId,
      targetType: 'question',
      targetId: `${civExamId}-q2`,
      isOfficialFgv: false,
      modelAnswer: `A) Não. Nos termos do Art. 932, inciso I, combinado com o Art. 933 do Código Civil, os pais respondem objetivamente pelos atos praticados pelos filhos menores que estiverem sob sua autoridade e em sua companhia, ainda que não haja culpa de sua parte (não sendo admitida a excludente de ausência de culpa in vigilando).

B) Conforme o Art. 928 do Código Civil, o incapaz responderá pelos prejuízos que causar de forma subsidiária e equitativa apenas se as pessoas por ele responsáveis não tiverem obrigação de fazê-lo ou não dispuserem de meios suficientes, devendo a indenização ser fixada de modo que não prive do necessário o incapaz nem as pessoas que dele dependem (parágrafo único).`,
      legalFoundations: ['Art. 932, I, Art. 933 e Art. 928, caput e parágrafo único, do Código Civil'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${civExamId}-q3-key`,
      examId: civExamId,
      targetType: 'question',
      targetId: `${civExamId}-q3`,
      isOfficialFgv: false,
      modelAnswer: `A) Quanto ao apartamento adquirido onerosamente durante o casamento sob o regime da comunhão parcial, Carla tem direito à meação (50% = R$ 300.000,00) por força do regime de bens (Art. 1.658 do CC), não concorrendo como herdeira sobre os bens comuns com os descendentes (Art. 1.829, I, CC). Os outros 50% (R$ 300.000,00) serão partilhados exclusivamente entre os dois filhos.

B) Sim. Conforme interpretação consolidada do Art. 1.829, inciso I, do Código Civil, no regime da comunhão parcial de bens, o cônjuge sobrevivente concorre com os descendentes exclusivamente quanto aos bens particulares do falecido. Como há dois filhos comuns e Carla é ascendente destes, a herança referente ao terreno rural (R$ 400.000,00) será dividida em partes iguais por cabeça, cabendo 1/3 a Carla e 1/3 a cada filho (Art. 1.832 CC, sem necessidade de reserva da quarta parte por haver apenas 2 filhos).`,
      legalFoundations: ['Art. 1.658, Art. 1.829, I, e Art. 1.832 do Código Civil'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${civExamId}-q4-key`,
      examId: civExamId,
      targetType: 'question',
      targetId: `${civExamId}-q4`,
      isOfficialFgv: false,
      modelAnswer: `A) Conforme o Art. 478 do Código Civil, exigem-se cumulativamente: (i) contrato de execução continuada ou diferida; (ii) prestação de uma das partes que se torne excessivamente onerosa; (iii) extrema vantagem para a outra parte; e (iv) decorrência de acontecimentos extraordinários e imprevisíveis.

B) Sim. Nos termos do Art. 479 do Código Civil, a resolução poderá ser evitada caso a ré (cooperativa) ofereça modificar equitativamente as condições do contrato, restabelecendo o equilíbrio econômico-financeiro da prestação.`,
      legalFoundations: ['Art. 478 e Art. 479 do Código Civil'],
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  criteria: [
    ...makePieceCriteria(civExamId, civPieceId, [
      { code: '01', desc: 'Endereçamento ao Juízo da Vara Cível do domicílio do consumidor.', basis: 'Art. 319, I, CPC e Art. 101, I, CDC', max: 0.25 },
      { code: '02', desc: 'Identificação da peça (Resolução Contratual c/c Restituição e Indenização com Tutela de Urgência) e qualificação das partes.', basis: 'Art. 319, II, CPC', max: 0.75 },
      { code: '03', desc: 'Fundamentação da relação de consumo e do inadimplemento absoluto após vencida a cláusula de tolerância de 180 dias.', basis: 'Art. 43-A Lei 4.591/64 e Art. 475 CC', max: 1.00 },
      { code: '04', desc: 'Direito à restituição integral em parcela única sem retenção (nulidade da cláusula de 30%) + lucros cessantes pelo atraso.', basis: 'Súmula 543/STJ e Art. 51 CDC', max: 1.25 },
      { code: '05', desc: 'Demonstração dos requisitos da tutela provisória de urgência para suspender cobranças vincendas e vedar negativação.', basis: 'Art. 300 do CPC/2015', max: 0.75 },
      { code: '06', desc: 'Pedidos completos (liminar, citação, audiência de conciliação, resolução, condenações, custas, honorários e valor da causa).', basis: 'Arts. 85, 292, 319 e 334 do CPC', max: 0.75 },
      { code: '07', desc: 'Fechamento formal adequado sem identificação pessoal.', basis: 'Requisitos formais da petição', max: 0.25 },
    ]),
    ...makeQuestionCriteria(
      civExamId,
      `${civExamId}-q1`,
      { desc: 'Classificar o prazo como decadencial e indicar o termo inicial da efetiva ciência do vício oculto (limite de 180 dias).', basis: 'Art. 442 e Art. 445, § 1º, CC', max: 0.65 },
      { desc: 'Concluir pela tempestividade pois ajuizada em 25 dias (dentro do prazo de 30 dias para bem móvel).', basis: 'Art. 445, caput e § 1º, CC', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      civExamId,
      `${civExamId}-q2`,
      { desc: 'Negar a excludente, afirmando a responsabilidade objetiva dos pais pelos atos dos filhos menores sob sua companhia.', basis: 'Art. 932, I e Art. 933 CC', max: 0.65 },
      { desc: 'Apontar a responsabilidade subsidiária e equitativa do incapaz quando os responsáveis não puderem ou não tiverem meios suficientes.', basis: 'Art. 928, caput e parágrafo único, CC', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      civExamId,
      `${civExamId}-q3`,
      { desc: 'Explicar que quanto ao bem comum Carla tem meação (50%), sem concorrer como herdeira sobre ele.', basis: 'Art. 1.658 e Art. 1.829, I, CC', max: 0.65 },
      { desc: 'Esclarecer que Carla concorre como herdeira exclusivamente sobre o bem particular, recebendo 1/3 em igualdade com os dois filhos.', basis: 'Art. 1.829, I e Art. 1.832 CC', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      civExamId,
      `${civExamId}-q4`,
      { desc: 'Listar os requisitos cumulativos: contrato continuado/diferido, onerosidade excessiva, extrema vantagem e evento extraordinário/imprevisível.', basis: 'Art. 478 do Código Civil', max: 0.65 },
      { desc: 'Explicar que a ré pode evitar a resolução oferecendo a modificação equitativa das condições do contrato.', basis: 'Art. 479 do Código Civil', max: 0.60 }
    ),
  ],
};

// =============================================================================
// 3. DIREITO CONSTITUCIONAL
// =============================================================================
const conExamId = 'simulado-2f-con-01';
const conPieceId = `${conExamId}-piece`;
const conBundle: DiscursiveExamBundle = {
  exam: {
    id: conExamId,
    edition: 1,
    title: 'Simulado Inédito I — 2ª Fase Direito Constitucional',
    discipline: 'Direito Constitucional',
    year: 2025,
    originType: 'simulado_inedito',
    banca: 'Juris Tantum (Padrão FGV)',
    durationMinutes: 300,
    maxScore: 10,
    passingScore: 6,
    published: true,
    hasOfficialMirror: false,
    allowMirrorBeforeCompletion: false,
    description:
      'Simulado inédito completo de Direito Constitucional: Ação Direta de Inconstitucionalidade (ADI) contra lei estadual que usurpa competência da União e cria atribuições ao Executivo por iniciativa parlamentar, além de 4 questões sobre reserva de plenário, mínimo existencial, poderes de CPI e medidas provisórias.',
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  piece: {
    id: conPieceId,
    examId: conExamId,
    discipline: 'Direito Constitucional',
    title: 'Peça Prático-Profissional — Controle Concentrado contra Lei Estadual Inconstitucional',
    statement: `A Assembleia Legislativa do Estado Sigma aprovou, por projeto de iniciativa de um Deputado Estadual e após derrubada de veto do Governador, a Lei Estadual nº 9.999/2024, que instituiu novas regras regionais de habilitação de condutores, dispensando exame toxicológico para motoristas profissionais domiciliados no Estado e criando obrigações diretas de fiscalização para a Secretaria Estadual de Segurança Pública.

A lei entrou em vigor na data de sua publicação e já está gerando grande insegurança jurídica e autuações conflitantes nas rodovias estaduais. Preocupado com a violação frontal à Constituição da República, o Conselho Federal da Ordem dos Advogados do Brasil (CFOAB) procura você, como advogado(a), para ajuizar a medida judicial de controle concentrado de constitucionalidade mais adequada junto ao Tribunal competente, visando à suspensão imediata da norma e à declaração definitiva de sua invalidade.`,
    expectedPieceName: 'Ação Direta de Inconstitucionalidade (ADI) com Pedido de Medida Cautelar',
    acceptablePieceNames: [
      'Ação Direta de Inconstitucionalidade',
      'ADI com Medida Cautelar',
      'Petição Inicial de Ação Direta de Inconstitucionalidade',
    ],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: [
      'Endereçamento ao Ministro Presidente do Supremo Tribunal Federal (Art. 102, I, "a", CF/88).',
      'Legitimidade ativa universal do Conselho Federal da OAB, dispensada pertinência temática (Art. 103, VII, CF/88).',
      'Inconstitucionalidade formal orgânica: invasão de competência privativa da União para legislar sobre trânsito e transporte (Art. 22, XI, CF/88).',
      'Inconstitucionalidade formal subjetiva (vício de iniciativa): projeto parlamentar criando atribuições a órgão do Poder Executivo estadual (Art. 61, § 1º, II, "e", aplicado por simetria nos termos do Art. 25, CF/88).',
      'Medida Cautelar (Art. 10 da Lei nº 9.868/1999): fumus boni iuris e periculum in mora.',
      'Pedidos finais: medida cautelar, solicitação de informações (Assembleia Legislativa e Governador), oitiva do AGU e do PGR (Art. 103, §§ 1º e 3º, CF/88 e Art. 8º Lei 9.868/99) e procedência do pedido.',
    ],
    updatedAt: SEED_TIMESTAMP,
  },
  questions: [
    {
      id: `${conExamId}-q1`,
      examId: conExamId,
      discipline: 'Direito Constitucional',
      questionNumber: 1,
      topic: 'Controle Difuso de Constitucionalidade e Reserva de Plenário',
      statement: `Em recurso de apelação, determinada Turma Cível de Tribunal de Justiça estadual, formada por apenas três desembargadores, afastou a incidência de lei federal vigente sob o fundamento de incompatibilidade material com a Constituição Federal, sem que houvesse precedente prévio do STF ou do órgão especial do próprio Tribunal sobre a matéria.

A) A decisão proferida pela Turma Cível viola norma constitucional expressa? Qual instrumento processual constitucional específico permite levar a questão diretamente ao STF? (Valor: 0,65)
B) A mesma exigência aplica-se caso o órgão fracionário julgue a norma compatível com a Constituição (constitucional) ou aplique interpretação conforme sem declarar inconstitucionalidade? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 97 e Art. 103-A, § 3º, da CF/88; Súmula Vinculante 10 do STF.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${conExamId}-q2`,
      examId: conExamId,
      discipline: 'Direito Constitucional',
      questionNumber: 2,
      topic: 'Direitos Sociais, Mínimo Existencial e Reserva do Possível',
      statement: `Um cidadão hipossuficiente portador de doença grave ajuizou ação pleiteando do Estado o fornecimento de medicamento de alto custo indispensável à preservação de sua vida e registrado na ANVISA. Em contestação, o ente federativo invocou exclusivamente a cláusula da "reserva do possível" e limitações orçamentárias genéricas para negar o tratamento.

A) O argumento genérico da reserva do possível pode prevalecer sobre o núcleo essencial do direito à vida e à saúde? Explique o conceito de mínimo existencial. (Valor: 0,65)
B) A obrigação estatal de fornecimento de saúde impõe responsabilidade solidária entre União, Estados e Municípios? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 6º, Art. 23, II, e Art. 196 da Constituição Federal; Tema 793 do STF.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${conExamId}-q3`,
      examId: conExamId,
      discipline: 'Direito Constitucional',
      questionNumber: 3,
      topic: 'Comissões Parlamentares de Inquérito (CPI)',
      statement: `Uma Comissão Parlamentar de Inquérito instaurada no Senado Federal deliberou, por decisão fundamentada da maioria de seus membros, determinar: (i) a quebra do sigilo bancário e fiscal de um investigado; e (ii) a decretação de prisão preventiva do mesmo investigado para garantia da instrução parlamentar.

A) A CPI possui competência constitucional para decretar diretamente a quebra do sigilo bancário e fiscal? Fundamente. (Valor: 0,65)
B) A CPI pode decretar a prisão preventiva do investigado? E quanto à prisão em flagrante delito durante os trabalhos da comissão? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 58, § 3º, e Art. 5º, LXI, da Constituição Federal.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${conExamId}-q4`,
      examId: conExamId,
      discipline: 'Direito Constitucional',
      questionNumber: 4,
      topic: 'Processo Legislativo — Medidas Provisórias',
      statement: `Diante do aumento expressivo de crimes cibernéticos, o Presidente da República editou Medida Provisória criando um novo tipo penal incriminador e fixando prazos processuais penais mais rígidos para o respectivo julgamento.

A) A medida provisória é constitucionalmente válida sob o aspecto material? Justifique com base nas vedações expressas da Constituição Federal. (Valor: 0,65)
B) Caso o Congresso Nacional converta posteriormente essa Medida Provisória em lei formal sem alterações, o vício de inconstitucionalidade originário resta convalidado? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 62, § 1º, inciso I, alínea "b", da Constituição Federal.',
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  answerKeys: [
    {
      id: `${conPieceId}-key`,
      examId: conExamId,
      targetType: 'piece',
      targetId: conPieceId,
      isOfficialFgv: false,
      expectedPiece: 'Ação Direta de Inconstitucionalidade (ADI) com Pedido de Medida Cautelar',
      modelAnswer: `ESTRUTURA COMPLETA ESPERADA:

1. Endereçamento: Ao Excelentíssimo Senhor Ministro Presidente do Supremo Tribunal Federal (Art. 102, I, "a", CF/88).
2. Legitimidade Ativa e Objeto: Conselho Federal da Ordem dos Advogados do Brasil (Art. 103, VII, CF/88), legitimado universal que dispensa demonstração de pertinência temática. Objeto: Lei Estadual nº 9.999/2024 (ato normativo estadual em face da CF/88).
3. Inconstitucionalidade Formal Orgânica: Violação ao Art. 22, XI, da CF/88, pois compete privativamente à União legislar sobre trânsito e transporte, não havendo lei complementar autorizando os Estados a disporem sobre questões específicas (Art. 22, parágrafo único, CF/88).
4. Inconstitucionalidade Formal Subjetiva (Vício de Iniciativa): Violação ao Art. 61, § 1º, II, "e", c/c Art. 25 da CF/88 (princípio da simetria e separação de poderes — Art. 2º CF/88), pois parlamentar estadual não pode iniciar projeto de lei que crie atribuições a órgãos da Administração Pública Estadual, nem a derrubada de veto convalida o vício de iniciativa.
5. Medida Cautelar (Art. 10 da Lei nº 9.868/1999 e Art. 102, I, "p", CF/88): Fumus boni iuris (violação direta às regras de competência e iniciativa) e periculum in mora (insegurança jurídica nas rodovias estaduais e risco à segurança viária).
6. Pedidos: (a) deferimento da medida cautelar para suspender a eficácia da Lei Estadual nº 9.999/2024; (b) solicitação de informações à Assembleia Legislativa e ao Governador do Estado Sigma (Art. 6º Lei 9.868/99); (c) citação/oitiva do Advogado-Geral da União e vista ao Procurador-Geral da República (Art. 103, §§ 1º e 3º, CF/88 e Art. 8º Lei 9.868/99); (d) procedência para declarar a inconstitucionalidade formal integral da lei.`,
      legalFoundations: [
        'Art. 102, I, "a" e "p", Art. 103, VII, §§ 1º e 3º, CF/88',
        'Art. 22, XI, Art. 25, Art. 2º e Art. 61, § 1º, II, "e", CF/88',
        'Arts. 3º, 6º, 8º e 10 da Lei nº 9.868/1999',
      ],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${conExamId}-q1-key`,
      examId: conExamId,
      targetType: 'question',
      targetId: `${conExamId}-q1`,
      isOfficialFgv: false,
      modelAnswer: `A) Sim. Viola a cláusula de reserva de plenário prevista no Art. 97 da CF/88 e consolidada na Súmula Vinculante 10 do STF ("Viola a cláusula de reserva de plenário a decisão de órgão fracionário de tribunal que, embora não declare expressamente a inconstitucionalidade de lei ou ato normativo do poder público, afasta sua incidência, no todo ou em parte"). O instrumento específico cabível diretamente ao STF contra o descumprimento de Súmula Vinculante é a Reclamação Constitucional (Art. 103-A, § 3º, CF/88).

B) Não. A reserva de plenário (Art. 97 CF/88) só é exigida para declarar a inconstitucionalidade ou afastar a incidência da norma, não se aplicando quando o órgão fracionário declara a constitucionalidade da lei ou realiza mera interpretação conforme sem afastar sua validade.`,
      legalFoundations: ['Art. 97 e Art. 103-A, § 3º, da CF/88', 'Súmula Vinculante 10 do STF'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${conExamId}-q2-key`,
      examId: conExamId,
      targetType: 'question',
      targetId: `${conExamId}-q2`,
      isOfficialFgv: false,
      modelAnswer: `A) Não. O direito à saúde e à vida (Art. 6º e Art. 196 CF/88) compõe o mínimo existencial — núcleo irredutível de condições materiais indispensáveis a uma existência digna. Segundo a jurisprudência do STF, alegações genéricas de reserva do possível não podem ser opostas pelo Estado para frustrar a efetivação do mínimo existencial sem prova objetiva e cabal de absoluta incapacidade financeira.

B) Sim. Nos termos do Art. 23, II, e Art. 196 da CF/88 (e Tema 793 de Repercussão Geral do STF), a responsabilidade dos entes federativos pelo dever de prestar assistência à saúde é solidária, podendo qualquer deles figurar no polo passivo, sem prejuízo de direcionamento administrativo/ressarcimento entre os entes conforme repartição de competências do SUS.`,
      legalFoundations: ['Art. 6º, Art. 23, II, e Art. 196 da CF/88', 'Tema 793 STF'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${conExamId}-q3-key`,
      examId: conExamId,
      targetType: 'question',
      targetId: `${conExamId}-q3`,
      isOfficialFgv: false,
      modelAnswer: `A) Sim. O Art. 58, § 3º, da CF/88 confere às CPIs poderes de investigação próprios das autoridades judiciais, o que abrange, segundo entendimento pacífico do STF, a competência para decretar diretamente a quebra de sigilo bancário, fiscal e de dados telefônicos (registros de chamadas), desde que por decisão fundamentada e pertinente ao objeto investigado.

B) Não pode decretar prisão preventiva. A decretação de prisão cautelar (preventiva ou temporária) sujeita-se à cláusula constitucional de reserva de jurisdição (Art. 5º, LXI, CF/88), somente podendo ser determinada por autoridade judiciária competente. Contudo, a CPI pode efetuar prisão em flagrante delito (como no caso de falso testemunho durante depoimento perante a comissão).`,
      legalFoundations: ['Art. 58, § 3º, e Art. 5º, LXI, da CF/88'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${conExamId}-q4-key`,
      examId: conExamId,
      targetType: 'question',
      targetId: `${conExamId}-q4`,
      isOfficialFgv: false,
      modelAnswer: `A) Não é válida. O Art. 62, § 1º, inciso I, alínea "b", da Constituição Federal veda expressamente a edição de medidas provisórias sobre matéria relativa a direito penal, processual penal e processual civil.

B) Não. Segundo entendimento consolidado do Supremo Tribunal Federal, a posterior conversão em lei pelo Congresso Nacional não convalida o vício formal/material originário de medida provisória editada sobre matéria constitucionalmente vedada pelo Art. 62, § 1º, CF/88.`,
      legalFoundations: ['Art. 62, § 1º, I, "b", da Constituição Federal'],
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  criteria: [
    ...makePieceCriteria(conExamId, conPieceId, [
      { code: '01', desc: 'Endereçamento correto ao Ministro Presidente do Supremo Tribunal Federal.', basis: 'Art. 102, I, "a", CF/88', max: 0.25 },
      { code: '02', desc: 'Identificação da peça (ADI com Medida Cautelar) e legitimidade ativa universal do CFOAB.', basis: 'Art. 103, VII, CF/88', max: 0.75 },
      { code: '03', desc: 'Inconstitucionalidade formal orgânica: usurpação da competência privativa da União para legislar sobre trânsito e transporte.', basis: 'Art. 22, XI, da CF/88', max: 1.25 },
      { code: '04', desc: 'Inconstitucionalidade formal subjetiva: vício de iniciativa parlamentar ao criar atribuições a órgão do Executivo estadual.', basis: 'Art. 61, § 1º, II, "e" c/c Art. 25 CF/88', max: 1.00 },
      { code: '05', desc: 'Fundamentação da medida cautelar (fumus boni iuris e periculum in mora).', basis: 'Art. 10 da Lei nº 9.868/1999', max: 0.75 },
      { code: '06', desc: 'Pedidos completos (cautelar, informações à AL e Governador, oitiva AGU e PGR, declaração de inconstitucionalidade) e fechamento.', basis: 'Art. 103, §§ 1º e 3º CF/88; Lei 9.868/99', max: 1.00 },
    ]),
    ...makeQuestionCriteria(
      conExamId,
      `${conExamId}-q1`,
      { desc: 'Identificar violação à cláusula de reserva de plenário e indicar a Reclamação Constitucional ao STF.', basis: 'Art. 97, Art. 103-A § 3º CF/88 e SV 10', max: 0.65 },
      { desc: 'Explicar que a reserva de plenário não se aplica quando o órgão fracionário declara a constitucionalidade ou faz interpretação conforme.', basis: 'Art. 97 CF/88', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      conExamId,
      `${conExamId}-q2`,
      { desc: 'Afastar a reserva do possível genérica diante do mínimo existencial vinculado ao direito à saúde e à vida.', basis: 'Art. 6º e Art. 196 CF/88', max: 0.65 },
      { desc: 'Afirmar a responsabilidade solidária entre União, Estados e Municípios na prestação de saúde.', basis: 'Art. 23, II e Art. 196 CF/88; Tema 793/STF', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      conExamId,
      `${conExamId}-q3`,
      { desc: 'Confirmar a competência da CPI para quebrar diretamente sigilo bancário e fiscal por decisão fundamentada.', basis: 'Art. 58, § 3º, CF/88', max: 0.65 },
      { desc: 'Negar poder para prisão preventiva (reserva de jurisdição), ressalvando a possibilidade de prisão em flagrante.', basis: 'Art. 5º, LXI, CF/88', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      conExamId,
      `${conExamId}-q4`,
      { desc: 'Apontar a inconstitucionalidade material pela vedação expressa de MP sobre direito penal e processual penal.', basis: 'Art. 62, § 1º, I, "b", CF/88', max: 0.65 },
      { desc: 'Esclarecer que a conversão posterior em lei pelo Congresso não convalida o vício originário da MP.', basis: 'Jurisprudência STF / Art. 62 CF/88', max: 0.60 }
    ),
  ],
};

// =============================================================================
// 4. DIREITO EMPRESARIAL
// =============================================================================
const empExamId = 'simulado-2f-emp-01';
const empPieceId = `${empExamId}-piece`;
const empBundle: DiscursiveExamBundle = {
  exam: {
    id: empExamId,
    edition: 1,
    title: 'Simulado Inédito I — 2ª Fase Direito Empresarial',
    discipline: 'Direito Empresarial',
    year: 2025,
    originType: 'simulado_inedito',
    banca: 'Juris Tantum (Padrão FGV)',
    durationMinutes: 300,
    maxScore: 10,
    passingScore: 6,
    published: true,
    hasOfficialMirror: false,
    allowMirrorBeforeCompletion: false,
    description:
      'Simulado inédito completo de Direito Empresarial: Ação de Dissolução Parcial de Sociedade Limitada c/c Apuração de Haveres e 4 questões sobre recuperação judicial, títulos de crédito, desconsideração da personalidade jurídica e propriedade industrial.',
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  piece: {
    id: empPieceId,
    examId: empExamId,
    discipline: 'Direito Empresarial',
    title: 'Peça Prático-Profissional — Retirada Imotivada de Sócio e Apuração de Haveres',
    statement: `Marina é sócia minoritária detentora de 25% do capital social da sociedade empresária Beta Tecnologia Ltda., constituída por prazo indeterminado e cujo contrato social é omisso quanto ao critério específico de apuração de haveres. Diante da quebra definitiva da affectio societatis e de divergências graves quanto à gestão conduzida pelos sócios majoritários Carlos e Eduardo, Marina notificou extrajudicialmente a sociedade e os demais sócios, com comprovante inequívoco de recebimento em 02/08/2024, manifestando sua intenção irrevogável de se retirar da sociedade nos termos do Art. 1.029 do Código Civil.

Transcorrido integralmente o prazo legal de sessenta dias sem qualquer oposição judicial dos sócios remanescentes nem convocação para alteração contratual e pagamento de seus haveres, Carlos e Eduardo passaram a impedir o acesso de Marina às instalações e aos livros contábeis da empresa, recusando-se a liquidar suas quotas.

Na qualidade de advogado(a) de Marina, elabore a petição inicial da ação judicial cabível para formalizar sua retirada societária e obter o pagamento de seus haveres.`,
    expectedPieceName: 'Ação de Dissolução Parcial de Sociedade c/c Apuração de Haveres',
    acceptablePieceNames: [
      'Ação de Dissolução Parcial de Sociedade Limitada',
      'Ação de Dissolução Parcial de Sociedade',
      'Ação de Resolução da Sociedade em Relação a um Sócio c/c Apuração de Haveres',
    ],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: [
      'Endereçamento ao Juízo da Vara Cível / Empresarial da Comarca da sede da sociedade (Art. 53, III, "a", CPC).',
      'Legitimidade ativa do sócio retirante (Art. 600, III, CPC) e polo passivo composto pelos demais sócios e pela sociedade (Art. 601 CPC).',
      'Fundamentação material: direito de retirada imotivada na sociedade por prazo indeterminado mediante notificação prévia com 60 dias de antecedência (Art. 1.029 CC).',
      'Fixação da data-base da resolução após o transcurso do 60º dia a contar do recebimento da notificação (Art. 605, II, CPC).',
      'Apuração de haveres pelo critério patrimonial (balanço de determinação a valor de saída na data da resolução — Art. 606 CPC e Art. 1.031 CC) com pagamento em dinheiro em até 90 dias após a liquidação (Art. 1.031, § 2º, CC).',
    ],
    updatedAt: SEED_TIMESTAMP,
  },
  questions: [
    {
      id: `${empExamId}-q1`,
      examId: empExamId,
      discipline: 'Direito Empresarial',
      questionNumber: 1,
      topic: 'Recuperação Judicial — Créditos Fiduciários e Bens Essenciais',
      statement: `Uma indústria gráfica obteve o deferimento do processamento de sua recuperação judicial. Um banco credor titular de alienação fiduciária sobre duas impressoras industriais essenciais ao parque produtivo da devedora pretende retomar imediatamente os bens alegando que seu crédito não se submete ao plano de recuperação.

A) O crédito garantido por alienação fiduciária submete-se aos efeitos da recuperação judicial? Justifique nos termos da Lei nº 11.101/2005. (Valor: 0,65)
B) O banco poderá retirar imediatamente as impressoras durante o prazo de suspensão (stay period)? Fundamente. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 49, § 3º, e Art. 6º, § 4º, da Lei nº 11.101/2005.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${empExamId}-q2`,
      examId: empExamId,
      discipline: 'Direito Empresarial',
      questionNumber: 2,
      topic: 'Títulos de Crédito — Endosso Póstumo / Tardio',
      statement: `Lucas emitiu nota promissória em favor de Fernanda com vencimento em 10/03/2024. O título foi regularmente protestado por falta de pagamento em 15/03/2024. Posteriormente, em 20/04/2024, Fernanda transferiu o título a Tiago mediante assinatura no verso acompanhada da expressão "pague-se a Tiago".

A) A transferência realizada após o protesto produz efeitos de endosso cambial próprio ou de cessão civil de crédito? Justifique. (Valor: 0,65)
B) Diante dessa classificação, Lucas poderá opor a Tiago as defesas pessoais que possuía contra Fernanda? Explique. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 920 do Código Civil e Art. 20 da Lei Uniforme de Genebra (Decreto 57.663/66).',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${empExamId}-q3`,
      examId: empExamId,
      discipline: 'Direito Empresarial',
      questionNumber: 3,
      topic: 'Desconsideração da Personalidade Jurídica',
      statement: `Em execução civil entre duas sociedades empresárias, o credor constatou que a sociedade devedora encerrou irregularmente suas atividades sem deixar bens penhoráveis. Ao investigar a contabilidade, apurou-se que o sócio administrador pagava despesas pessoais diretamente com recursos da conta bancária da empresa de forma reiterada, sem escrituração contábil regular.

A) A mera inexistência de bens penhoráveis ou encerramento irregular basta, por si só, para a desconsideração da personalidade jurídica no Código Civil (Teoria Maior)? Justifique. (Valor: 0,65)
B) O pagamento habitual de obrigações pessoais do sócio pela sociedade caracteriza qual hipótese legal autorizadora da desconsideração nos termos do Art. 50 do CC? Qual o procedimento processual adequado no CPC? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 50, caput e § 2º, do Código Civil; Arts. 133 a 137 do CPC.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${empExamId}-q4`,
      examId: empExamId,
      discipline: 'Direito Empresarial',
      questionNumber: 4,
      topic: 'Propriedade Industrial — Registro de Marca',
      statement: `A sociedade Alfa Calçados Ltda. depositou pedido de registro de marca nominativa perante o INPI e obteve a concessão do registro válido para o segmento de calçados esportivos em todo o território nacional. Meses depois, descobriu que concorrente utilizava exatamente o mesmo sinal distintivo em calçados idênticos, alegando que já utilizava o nome há dois meses antes do depósito de Alfa, embora nunca tenha solicitado registro.

A) Qual é o sistema de aquisição do direito de propriedade sobre marca no Brasil e qual o prazo de vigência inicial do registro? (Valor: 0,65)
B) O concorrente possui direito de precedência no caso narrado? Justifique à luz da Lei nº 9.279/1996. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 129, caput e § 1º, e Art. 133 da Lei nº 9.279/1996.',
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  answerKeys: [
    {
      id: `${empPieceId}-key`,
      examId: empExamId,
      targetType: 'piece',
      targetId: empPieceId,
      isOfficialFgv: false,
      expectedPiece: 'Ação de Dissolução Parcial de Sociedade c/c Apuração de Haveres',
      modelAnswer: `ESTRUTURA COMPLETA ESPERADA:

1. Endereçamento: Ao Juízo da ___ Vara Cível / Empresarial da Comarca da sede de Beta Tecnologia Ltda. (Art. 53, III, "a", CPC).
2. Partes e Legitimidade: Marina (autora, sócia retirante — Art. 600, III, CPC) em face de Beta Tecnologia Ltda., Carlos e Eduardo (réus, litisconsórcio passivo necessário previsto no Art. 601 CPC).
3. Direito de Retirada e Data-Base: Tratando-se de sociedade limitada contratada por prazo indeterminado, o Art. 1.029 do Código Civil assegura ao sócio o direito potestativo de retirar-se mediante notificação aos demais sócios com antecedência mínima de 60 dias. Conforme o Art. 605, II, do CPC, a data da resolução da sociedade será o sexagésimo dia após o recebimento da notificação extrajudicial (ocorrido em 02/08/2024).
4. Apuração e Pagamento de Haveres: Sendo omisso o contrato social, os haveres devem ser apurados mediante balanço de determinação em liquidação (Art. 606 CPC e Art. 1.031 CC), avaliando bens e direitos pelo valor patrimonial real/de saída na data-base, sendo a cota liquidada paga em dinheiro no prazo de 90 dias contados da liquidação (Art. 1.031, § 2º, CC).
5. Pedidos: (a) citação da sociedade e dos sócios remanescentes para concordar ou contestar em 15 dias (Art. 601 CPC); (b) decretação da resolução parcial da sociedade quanto a Marina, fixando a data-base no 60º dia após 02/08/2024; (c) determinação de arquivamento da alteração contratual na Junta Comercial (Art. 603, § 1º, CPC); (d) nomeação de perito contábil para apuração de haveres pelo critério do balanço de determinação (Art. 606 CPC); (e) condenação ao pagamento dos haveres em dinheiro; (f) custas, honorários advocatícios (Art. 85 CPC) e valor da causa.`,
      legalFoundations: [
        'Arts. 599 a 609 e Art. 53, III, "a", do CPC/2015',
        'Art. 1.029 e Art. 1.031, caput e § 2º, do Código Civil',
      ],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${empExamId}-q1-key`,
      examId: empExamId,
      targetType: 'question',
      targetId: `${empExamId}-q1`,
      isOfficialFgv: false,
      modelAnswer: `A) Não. Nos termos do Art. 49, § 3º, da Lei nº 11.101/2005, tratando-se de credor titular da posição de proprietário fiduciário de bens móveis ou imóveis, seu crédito não se submete aos efeitos da recuperação judicial (crédito extraconcursal/excluído), prevalecendo os direitos de propriedade sobre a coisa e as condições contratuais.

B) Não imediatamente. A parte final do próprio Art. 49, § 3º, da Lei nº 11.101/2005 proíbe, durante o prazo de suspensão de 180 dias (stay period do Art. 6º, § 4º), a venda ou a retirada do estabelecimento do devedor dos bens de capital essenciais a sua atividade empresarial, como é o caso das impressoras industriais.`,
      legalFoundations: ['Art. 49, § 3º, e Art. 6º, § 4º, da Lei nº 11.101/2005'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${empExamId}-q2-key`,
      examId: empExamId,
      targetType: 'question',
      targetId: `${empExamId}-q2`,
      isOfficialFgv: false,
      modelAnswer: `A) Produz efeitos de cessão civil de crédito. Conforme o Art. 920 do Código Civil e o Art. 20 da Lei Uniforme de Genebra (Decreto nº 57.663/1966), o endosso posterior ao protesto por falta de pagamento (ou expiração do prazo para protesto) não produz os efeitos cambiais próprios do endosso, valendo apenas como cessão ordinária de crédito (endosso póstumo/tardio).

B) Sim. Como a transferência operou-se com efeitos de cessão civil de crédito (e não de endosso cambial próprio), não incide o princípio da inoponibilidade das exceções pessoais a terceiros de boa-fé, podendo o devedor Lucas opor a Tiago todas as exceções pessoais que possuía contra a cedente Fernanda (Art. 294 do Código Civil).`,
      legalFoundations: ['Art. 920 e Art. 294 do Código Civil', 'Art. 20 da Lei Uniforme de Genebra (Decreto 57.663/66)'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${empExamId}-q3-key`,
      examId: empExamId,
      targetType: 'question',
      targetId: `${empExamId}-q3`,
      isOfficialFgv: false,
      modelAnswer: `A) Não. O Art. 50, caput e § 7º, do Código Civil adota a Teoria Maior da desconsideração da personalidade jurídica: a mera ausência de bens penhoráveis ou encerramento irregular (sem comprovação de abuso de personalidade) não autoriza, por si só, a desconsideração no âmbito civil/empresarial.

B) Caracteriza confusão patrimonial (Art. 50, § 2º, inciso I, do Código Civil — "cumprimento repetitivo pela sociedade de obrigações do sócio ou do administrador ou vice-versa"), hipótese legal de abuso da personalidade jurídica que autoriza a desconsideração. O procedimento processual adequado é a instauração do Incidente de Desconsideração da Personalidade Jurídica previsto nos Arts. 133 a 137 do CPC.`,
      legalFoundations: ['Art. 50, caput, § 2º, I, e § 7º, do Código Civil', 'Arts. 133 a 137 do CPC'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${empExamId}-q4-key`,
      examId: empExamId,
      targetType: 'question',
      targetId: `${empExamId}-q4`,
      isOfficialFgv: false,
      modelAnswer: `A) O Brasil adota o sistema atributivo de propriedade da marca (Art. 129, caput, da Lei nº 9.279/1996): a propriedade adquire-se pelo registro validamente expedido pelo INPI, que assegura ao titular uso exclusivo em todo o território nacional. O registro vigorará pelo prazo inicial de 10 anos contados da concessão, prorrogável por períodos iguais e sucessivos (Art. 133 da LPI).

B) Não. Nos termos do Art. 129, § 1º, da Lei nº 9.279/1996, o direito de precedência exige que o usuário de boa-fé tenha utilizado marca idêntica ou semelhante no país há pelo menos 6 (seis) meses antes da data do depósito, requisito temporal não preenchido por quem utilizou apenas por dois meses.`,
      legalFoundations: ['Art. 129, caput e § 1º, e Art. 133 da Lei nº 9.279/1996'],
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  criteria: [
    ...makePieceCriteria(empExamId, empPieceId, [
      { code: '01', desc: 'Endereçamento ao Juízo Cível/Empresarial da sede da sociedade.', basis: 'Art. 53, III, "a", CPC', max: 0.25 },
      { code: '02', desc: 'Peça adequada (Dissolução Parcial c/c Apuração de Haveres) e polo passivo completo (sociedade + sócios).', basis: 'Arts. 600, III e 601 CPC', max: 0.75 },
      { code: '03', desc: 'Fundamentação do direito de retirada imotivada na sociedade por prazo indeterminado com aviso prévio de 60 dias.', basis: 'Art. 1.029 do Código Civil', max: 1.00 },
      { code: '04', desc: 'Indicação correta da data-base da resolução (60º dia após recebimento da notificação).', basis: 'Art. 605, II, do CPC', max: 0.75 },
      { code: '05', desc: 'Critério legal de apuração de haveres (balanço de determinação patrimonial) e prazo de pagamento em dinheiro (90 dias).', basis: 'Art. 606 CPC e Art. 1.031, § 2º, CC', max: 1.25 },
      { code: '06', desc: 'Pedidos completos, provas, custas, honorários, valor da causa e fechamento formal.', basis: 'Arts. 603, 85 e 319 CPC', max: 1.00 },
    ]),
    ...makeQuestionCriteria(
      empExamId,
      `${empExamId}-q1`,
      { desc: 'Explicar que o crédito com garantia fiduciária não se submete aos efeitos da recuperação judicial.', basis: 'Art. 49, § 3º, Lei 11.101/2005', max: 0.65 },
      { desc: 'Impedir a retirada imediata durante o stay period por se tratar de bens de capital essenciais à atividade.', basis: 'Art. 49, § 3º, parte final, e Art. 6º, § 4º, Lei 11.101/2005', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      empExamId,
      `${empExamId}-q2`,
      { desc: 'Qualificar a transferência pós-protesto como endosso póstumo com efeitos de cessão civil de crédito.', basis: 'Art. 920 CC e Art. 20 LUG', max: 0.65 },
      { desc: 'Admitir a oposição de exceções pessoais do devedor contra o cessionário por ausência de autonomia cambial.', basis: 'Art. 294 do Código Civil', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      empExamId,
      `${empExamId}-q3`,
      { desc: 'Afirmar a adoção da Teoria Maior e a insuficiência da mera falta de bens para desconsideração.', basis: 'Art. 50, § 7º, Código Civil', max: 0.65 },
      { desc: 'Identificar confusão patrimonial e apontar o Incidente de Desconsideração da Personalidade Jurídica.', basis: 'Art. 50, § 2º, I, CC e Arts. 133-137 CPC', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      empExamId,
      `${empExamId}-q4`,
      { desc: 'Indicar o sistema atributivo pelo registro no INPI e o prazo de 10 anos prorrogável.', basis: 'Arts. 129 e 133 da Lei 9.279/1996', max: 0.65 },
      { desc: 'Negar o direito de precedência pois o uso anterior foi inferior a 6 meses antes do depósito.', basis: 'Art. 129, § 1º, Lei 9.279/1996', max: 0.60 }
    ),
  ],
};

// =============================================================================
// 5. DIREITO PENAL
// =============================================================================
const penExamId = 'simulado-2f-pen-01';
const penPieceId = `${penExamId}-piece`;
const penBundle: DiscursiveExamBundle = {
  exam: {
    id: penExamId,
    edition: 1,
    title: 'Simulado Inédito I — 2ª Fase Direito Penal',
    discipline: 'Direito Penal',
    year: 2025,
    originType: 'simulado_inedito',
    banca: 'Juris Tantum (Padrão FGV)',
    durationMinutes: 300,
    maxScore: 10,
    passingScore: 6,
    published: true,
    hasOfficialMirror: false,
    allowMirrorBeforeCompletion: false,
    description:
      'Simulado inédito completo de Direito Penal e Processo Penal: Recurso de Apelação Criminal (Interposição e Razões) envolvendo desclassificação de roubo para furto, nulidade na instrução e revisão da dosimetria da pena, além de 4 questões sobre insignificância, erro de tipo, estelionato e prisão em flagrante.',
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  piece: {
    id: penPieceId,
    examId: penExamId,
    discipline: 'Direito Penal',
    title: 'Peça Prático-Profissional — Condenação por Roubo sem Violência ou Grave Ameaça',
    statement: `Marcos foi denunciado e condenado em primeira instância pela 2ª Vara Criminal da Comarca da Capital pela prática do crime de roubo simples consumado (Art. 157, caput, do Código Penal), à pena definitiva de 5 anos de reclusão em regime inicial semiaberto e 20 dias-multa.

Segundo consta dos autos e foi expressamente reconhecido na sentença, Marcos caminhava em via pública quando puxou rapidamente a bolsa que estava pendurada no ombro da vítima Cláudia — sem proferir ameaças, sem empregar agressão física nem causar qualquer lesão corporal à ofendida — saindo em corrida, sendo detido por populares trinta metros adiante antes mesmo de perder o objeto de vista.

Na dosimetria da pena, o magistrado elevou a pena-base acima do mínimo legal em razão de "maus antecedentes", invocando uma única condenação definitiva anterior cuja pena fora integralmente extinta pelo cumprimento há 8 anos. Ademais, constata-se nos autos que, durante a audiência de instrução, o interrogatório de Marcos foi realizado antes da oitiva das testemunhas de acusação, apesar do protesto expresso da defesa em audiência.

Intimado pessoalmente da sentença condenatória ontem, terça-feira, você, na qualidade de advogado(a) constituído(a) de Marcos, deve redigir a peça recursal cabível (incluindo petição de interposição e razões), apresentando todas as teses preliminares e de mérito favoráveis ao réu.`,
    expectedPieceName: 'Recurso de Apelação Criminal (Interposição e Razões)',
    acceptablePieceNames: [
      'Apelação Criminal',
      'Apelação',
      'Recurso de Apelação',
    ],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: [
      'Estrutura bifásica obrigatória: Petição de Interposição ao Juiz de Direito da 2ª Vara Criminal + Razões de Apelação ao Tribunal de Justiça do Estado.',
      'Fundamento legal de cabimento e tempestividade: Art. 593, inciso I, do CPP e prazo de 5 dias (Art. 593, caput, c/c Art. 798 CPP).',
      'Tese preliminar de nulidade: inversão da ordem legal da instrução com interrogatório antes das testemunhas, violando o Art. 400 do CPP e a ampla defesa (Art. 5º, LV, CF/88) com prejuízo demonstrado e protesto tempestivo.',
      'Tese principal de mérito: desclassificação do crime de roubo (Art. 157 CP) para furto (Art. 155 CP), diante da ausência de violência ou grave ameaça à pessoa no mero arrebatamento sem agressão.',
      'Tese subsidiária de tentativa (Art. 14, II, CP) — se discutida ausência de posse tranquila — ou análise subsidiária de dosimetria: afastamento dos maus antecedentes (Art. 64, I CP — prazo depurador de 5 anos? Atenção: STF entende que para maus antecedentes não opera automaticamente o prazo de 5 anos, mas pode-se requerer redução para o mínimo legal/regime aberto Art. 33, § 2º, "c", CP caso desclassificado para furto, cuja pena mínima é de 1 ano, comportando substituição por restritiva de direitos Art. 44 CP e regime aberto!).',
      'Pedidos ordenados: preliminarmente anulação do processo desde a instrução; subsidiariamente desclassificação para furto com fixação da pena no mínimo legal, regime aberto e substituição do Art. 44 CP.',
    ],
    updatedAt: SEED_TIMESTAMP,
  },
  questions: [
    {
      id: `${penExamId}-q1`,
      examId: penExamId,
      discipline: 'Direito Penal',
      questionNumber: 1,
      topic: 'Princípio da Insignificância e Tipicidade Material',
      statement: `Lucas, primário e sem antecedentes, subtraiu duas barras de chocolate avaliadas em R$ 18,00 de um grande hipermercado, sem violência, ameaça ou rompimento de obstáculo, sendo os bens integralmente restituídos à loja no mesmo instante.

A) Quais são os quatro vetores objetivos exigidos pelo STF para o reconhecimento do princípio da insignificância? (Valor: 0,65)
B) Sob a ótica da teoria do delito, o reconhecimento da insignificância exclui a tipicidade, a ilicitude ou a culpabilidade? Qual o fundamento legal da absolvição? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 386, inciso III, do CPP; vetores objetivos do STF para bagatela.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${penExamId}-q2`,
      examId: penExamId,
      discipline: 'Direito Penal',
      questionNumber: 2,
      topic: 'Erro de Tipo Essencial vs. Erro de Proibição',
      statement: `Ao sair de uma sala de reuniões lotada, Caio pegou por engano o notebook de seu colega Daniel — exatamente da mesma marca, cor e modelo do seu — acreditando sinceramente tratar-se do próprio equipamento que deixara sobre a mesa, levando-o para casa.

A) Qual instituto da teoria do erro penal incidiu na conduta de Caio: erro de tipo essencial ou erro de proibição? Justifique. (Valor: 0,65)
B) Qual a consequência jurídica para Caio no tocante ao crime de furto, considerando tratar-se de erro evitável ou inevitável? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 20, caput, do Código Penal (erro sobre elemento constitutivo do tipo legal de crime).',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${penExamId}-q3`,
      examId: penExamId,
      discipline: 'Direito Penal',
      questionNumber: 3,
      topic: 'Ação Penal no Crime de Estelionato (Lei nº 13.964/2019)',
      statement: `Em novembro de 2019 (antes da entrada em vigor da Lei nº 13.964/2019), Roberto praticou estelionato em desfavor de vítima maior e capaz de 35 anos de idade, sendo oferecida denúncia pelo Ministério Público sem que a vítima jamais tivesse manifestado representação. Em 2024, com o processo em curso aguardando sentença, a defesa requereu a intimação da vítima ou extinção do feito.

A) Qual passou a ser a regra da natureza da ação penal no estelionato após o Pacote Anticrime e quais são suas exceções legais? (Valor: 0,65)
B) A alteração legislativa retroage para alcançar processos já em curso instaurados antes de sua vigência sem sentença transitada em julgado? Fundamente. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 171, § 5º, do Código Penal e Art. 5º, XL, da CF/88.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${penExamId}-q4`,
      examId: penExamId,
      discipline: 'Direito Penal',
      questionNumber: 4,
      topic: 'Prisão em Flagrante e Audiência de Custódia',
      statement: `João foi preso em flagrante pela prática de furto simples (pena de 1 a 4 anos). Na audiência de custódia realizada em 24 horas, o Ministério Público opinou expressamente pela concessão de liberdade provisória com medidas cautelares diversas da prisão, porém o juiz, de ofício e sem qualquer requerimento acusatório, converteu o flagrante em prisão preventiva.

A) A decisão judicial de converter a prisão em flagrante em preventiva de ofício, sem requerimento do Ministério Público ou representação policial, é válida? Justifique com base no CPP. (Valor: 0,65)
B) Qual é o prazo legal para realização da audiência de custódia após o recebimento do auto de prisão em flagrante e o que ocorre caso não seja realizada no prazo sem motivação idônea? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 310, caput e §§ 3º e 4º, e Art. 311 do CPP.',
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  answerKeys: [
    {
      id: `${penPieceId}-key`,
      examId: penExamId,
      targetType: 'piece',
      targetId: penPieceId,
      isOfficialFgv: false,
      expectedPiece: 'Recurso de Apelação Criminal (Interposição e Razões)',
      modelAnswer: `ESTRUTURA COMPLETA ESPERADA:

1. Petição de Interposição: Endereçada ao Juízo de Direito da 2ª Vara Criminal da Comarca da Capital, requerendo o recebimento da Apelação com fundamento no Art. 593, I, do CPP (prazo de 5 dias — tempestiva), juntada das razões e remessa ao Tribunal de Justiça.
2. Razões de Apelação: Endereçadas ao Egrégio Tribunal de Justiça do Estado.
3. Tese Preliminar — Nulidade Processual: Inversão da ordem dos atos instrutórios, pois o Art. 400 do CPP estabelece o interrogatório do acusado como último ato da instrução após a oitiva das testemunhas de acusação e defesa. Havendo protesto tempestivo em audiência e evidente prejuízo à autodefesa (violação ao contraditório e ampla defesa — Art. 5º, LV, CF/88), impõe-se a anulação do processo desde a audiência (Art. 564, IV, CPP).
4. Mérito — Desclassificação de Roubo (Art. 157 CP) para Furto (Art. 155 CP): A subtração mediante mero arrebatamento ("puxão") da bolsa sem emprego de violência contra a pessoa ou grave ameaça configura furto e não roubo, pois ausente elemento normativo essencial do tipo do Art. 157 CP.
5. Subsidiariamente — Dosimetria, Regime e Substituição: Com a desclassificação para furto simples (reclusão de 1 a 4 anos), ou mesmo na readequação da pena, afastar a valoração negativa baseada em condenação extinta há 8 anos (observando a razoabilidade na segunda/primeira fase e a prescrição quinquenal para fins de reincidência no Art. 64, I CP), fixando pena-base no mínimo legal, regime inicial aberto (Art. 33, § 2º, "c", CP) e substituição da pena privativa de liberdade por restritiva de direitos (Art. 44 CP) caso aplicada pena até 4 anos por furto sem violência.
6. Pedidos: Conhecimento e provimento do recurso para: (a) preliminarmente, decretar a nulidade absoluta da instrução a partir do interrogatório; (b) no mérito, desclassificar a conduta para o crime de furto (Art. 155, caput, CP), adequando a pena ao mínimo legal, com fixação do regime aberto e substituição por pena restritiva de direitos; (c) subsidiariamente, reduzir a pena-base e abrandar o regime.`,
      legalFoundations: [
        'Art. 593, inciso I, Art. 400 e Art. 564, IV, do CPP',
        'Art. 155, caput, Art. 157, caput, Art. 33, § 2º, "c", Art. 44 e Art. 64, I, do CP',
        'Art. 5º, LV, da CF/88',
      ],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${penExamId}-q1-key`,
      examId: penExamId,
      targetType: 'question',
      targetId: `${penExamId}-q1`,
      isOfficialFgv: false,
      modelAnswer: `A) Os quatro vetores objetivos exigidos pelo STF são: (1) mínima ofensividade da conduta do agente; (2) nenhuma periculosidade social da ação; (3) reduzidíssimo grau de reprovabilidade do comportamento; e (4) inexpressividade da lesão jurídica provocada.

B) Exclui a tipicidade material da conduta (por consequência, afasta o próprio fato típico). O fundamento processual para a absolvição é o Art. 386, inciso III, do CPP ("não constituir o fato infração penal").`,
      legalFoundations: ['Art. 386, III, do CPP; jurisprudência consolidada do STF'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${penExamId}-q2-key`,
      examId: penExamId,
      targetType: 'question',
      targetId: `${penExamId}-q2`,
      isOfficialFgv: false,
      modelAnswer: `A) Incidiu erro de tipo essencial (Art. 20, caput, do Código Penal), pois Caio se equivocou sobre um elemento constitutivo do tipo penal do furto ("coisa alheia móvel"), supondo que o bem lhe pertencia (falsa percepção da realidade fática, e não desconhecimento da ilicitude da norma).

B) O erro de tipo essencial sempre exclui o dolo (Art. 20, caput, 1ª parte, CP), podendo subsistir punição por crime culposo apenas se o erro for vencível/evitável e houver expressa previsão legal da modalidade culposa (2ª parte). Como o crime de furto não admite modalidade culposa no ordenamento brasileiro, o fato é atípico tanto no erro inevitável quanto no evitável, devendo Caio ser absolvido.`,
      legalFoundations: ['Art. 20, caput, e Art. 155 do Código Penal'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${penExamId}-q3-key`,
      examId: penExamId,
      targetType: 'question',
      targetId: `${penExamId}-q3`,
      isOfficialFgv: false,
      modelAnswer: `A) Com o Art. 171, § 5º, do Código Penal (incluído pela Lei nº 13.964/2019), o estelionato passou a ser, em regra, de ação penal pública condicionada à representação da vítima. Excetua-se e permanece pública incondicionada apenas se a vítima for: (i) a Administração Pública direta ou indireta; (ii) criança ou adolescente; (iii) pessoa com deficiência mental; ou (iv) maior de 70 anos ou incapaz.

B) Sim, por se tratar de norma penal mista com conteúdo material mais benéfico ao réu (permite extinção da punibilidade por decadência), devendo retroagir nos termos do Art. 5º, XL, da CF/88. Conforme entendimento do STF/STJ, em processos em curso sem sentença transitada em julgado, impõe-se a intimação da vítima para manifestar interesse na representação no prazo legal de 30 dias, sob pena de decadência.`,
      legalFoundations: ['Art. 171, § 5º, do CP', 'Art. 5º, XL, da CF/88'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${penExamId}-q4-key`,
      examId: penExamId,
      targetType: 'question',
      targetId: `${penExamId}-q4`,
      isOfficialFgv: false,
      modelAnswer: `A) Não é válida. Os Arts. 310, II, e 311 do CPP (com redação da Lei nº 13.964/2019) vedam expressamente a decretação da prisão preventiva de ofício pelo magistrado, inclusive por ocasião da conversão do flagrante em audiência de custódia, exigindo prévio requerimento do Ministério Público, do querelante, do assistente ou representação da autoridade policial (sistema acusatório — Art. 3º-A do CPP).

B) A audiência de custódia deve ser realizada no prazo máximo de até 24 horas após a realização da prisão (Art. 310, caput, CPP). Transcorrido o prazo de 24 horas após o recebimento do auto sem realização injustificada, a prisão torna-se ilegal e deverá ser relaxada pela autoridade competente (Art. 310, § 4º, CPP).`,
      legalFoundations: ['Art. 310, caput, II e § 4º, e Art. 311 do CPP'],
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  criteria: [
    ...makePieceCriteria(penExamId, penPieceId, [
      { code: '01', desc: 'Estrutura bifásica: Petição de Interposição ao Juiz da 2ª Vara Criminal e Razões ao Tribunal de Justiça.', basis: 'Art. 593, I, e Art. 600 do CPP', max: 0.75 },
      { code: '02', desc: 'Tempestividade (5 dias) e fundamentação do cabimento.', basis: 'Art. 593, I, e Art. 798 do CPP', max: 0.50 },
      { code: '03', desc: 'Tese preliminar de nulidade pela inversão da ordem da instrução (interrogatório antes das testemunhas).', basis: 'Art. 400 e Art. 564, IV, CPP; Art. 5º, LV, CF', max: 1.00 },
      { code: '04', desc: 'Tese principal de mérito: desclassificação de roubo para furto por ausência de violência ou grave ameaça.', basis: 'Art. 155 e Art. 157 do Código Penal', max: 1.25 },
      { code: '05', desc: 'Teses subsidiárias sobre dosimetria (redução de pena-base, regime aberto e substituição por restritiva de direitos).', basis: 'Arts. 33, § 2º, "c", 44 e 59 do CP', max: 0.75 },
      { code: '06', desc: 'Pedidos ordenados (nulidade, desclassificação, readequação de pena/regime) e fechamento sem identificação.', basis: 'Art. 386 e Art. 593 CPP', max: 0.75 },
    ]),
    ...makeQuestionCriteria(
      penExamId,
      `${penExamId}-q1`,
      { desc: 'Listar os 4 vetores objetivos do STF para aplicação da insignificância.', basis: 'Jurisprudência STF', max: 0.65 },
      { desc: 'Esclarecer que exclui a tipicidade material e indicar absolvição pelo Art. 386, III, CPP.', basis: 'Art. 386, III, CPP', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      penExamId,
      `${penExamId}-q2`,
      { desc: 'Identificar erro de tipo essencial por falsa percepção sobre elemento do tipo ("coisa alheia").', basis: 'Art. 20, caput, CP', max: 0.65 },
      { desc: 'Explicar que exclui o dolo e que não há punição culposa por inexistir furto culposo.', basis: 'Art. 20, caput, e Art. 155 CP', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      penExamId,
      `${penExamId}-q3`,
      { desc: 'Indicar a regra da ação pública condicionada à representação e as exceções do Art. 171, § 5º, CP.', basis: 'Art. 171, § 5º, CP', max: 0.65 },
      { desc: 'Explicar a retroatividade benéfica aos processos sem trânsito em julgado, intimando a vítima para representar.', basis: 'Art. 5º, XL, CF/88', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      penExamId,
      `${penExamId}-q4`,
      { desc: 'Apontar a ilegalidade da conversão da prisão em preventiva de ofício pelo juiz sem requerimento.', basis: 'Arts. 310, II e 311 CPP', max: 0.65 },
      { desc: 'Indicar o prazo de 24 horas para audiência de custódia e o consequente relaxamento se descumprido injustificadamente.', basis: 'Art. 310, caput e § 4º, CPP', max: 0.60 }
    ),
  ],
};

// =============================================================================
// 6. DIREITO DO TRABALHO
// =============================================================================
const traExamId = 'simulado-2f-tra-01';
const traPieceId = `${traExamId}-piece`;
const traBundle: DiscursiveExamBundle = {
  exam: {
    id: traExamId,
    edition: 1,
    title: 'Simulado Inédito I — 2ª Fase Direito do Trabalho',
    discipline: 'Direito do Trabalho',
    year: 2025,
    originType: 'simulado_inedito',
    banca: 'Juris Tantum (Padrão FGV)',
    durationMinutes: 300,
    maxScore: 10,
    passingScore: 6,
    published: true,
    hasOfficialMirror: false,
    allowMirrorBeforeCompletion: false,
    description:
      'Simulado inédito completo de Direito e Processo do Trabalho: Reclamação Trabalhista (rito ordinário) sobre estabilidade da gestante, horas extras e insalubridade com pedidos líquidos (Art. 840, § 1º, CLT), e 4 questões sobre justa causa, equiparação salarial, terceirização e prazos recursais.',
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  piece: {
    id: traPieceId,
    examId: traExamId,
    discipline: 'Direito do Trabalho',
    title: 'Peça Prático-Profissional — Dispensa de Empregada Gestante, Horas Extras e Insalubridade',
    statement: `Camila trabalhou como auxiliar de laboratório para a empresa BioAnálises Clínicas Ltda., na cidade de Campinas/SP, de 10/02/2022 a 15/10/2024, quando foi dispensada imotivadamente sem justa causa, com salário mensal contratual de R$ 2.500,00. Ocorre que, na data da dispensa (no curso do aviso-prévio indenizado), Camila encontrava-se grávida de 6 semanas, fato que comprovou por exame laboratorial apresentado ao empregador em novembro de 2024, tendo a empresa recusado sua reintegração sob a alegação de que desconhecia a gravidez na data do comunicado demissional.

Durante todo o pacto laboral, Camila cumpria jornada das 08h00 às 18h30 de segunda a sexta-feira, com apenas 30 minutos de intervalo para refeição e descanso, sem qualquer acordo de compensação de jornada ou banco de horas, jamais recebendo pagamento pelas horas extraordinárias prestadas ou pela supressão parcial do intervalo intrajornada. Além disso, manipulava diariamente resíduos biológicos contaminados em contato com materiais infectocontagiosos sem que a empregadora jamais fornecesse Equipamentos de Proteção Individual (EPIs), nunca tendo percebido adicional de insalubridade. Camila encontra-se atualmente desempregada e sem recursos financeiros.

Como advogado(a) contratado(a) por Camila, redija a peça processual cabível pelo rito ordinário em defesa integral de seus direitos trabalhistas (considere desnecessário realizar cálculos numéricos exatos, devendo apenas indicar a exigência legal de liquidação/indicação de valores nos pedidos).`,
    expectedPieceName: 'Reclamação Trabalhista pelo Rito Ordinário com Pedido de Tutela de Urgência',
    acceptablePieceNames: [
      'Reclamação Trabalhista',
      'Reclamação Trabalhista com Pedido Liminar',
      'Petição Inicial Trabalhista',
    ],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: [
      'Endereçamento ao Juízo da Vara do Trabalho de Campinas/SP (Art. 651 CLT — local da prestação de serviços).',
      'Qualificação da reclamante e da reclamada nos termos do Art. 840, § 1º, da CLT.',
      'Estabilidade provisória da gestante: direito garantido desde a confirmação da gravidez até 5 meses após o parto (Art. 10, II, "b", ADCT), inclusive durante o aviso-prévio indenizado (Art. 391-A CLT) e independentemente do desconhecimento do empregador (Súmula 244, I, TST). Pedido de reintegração ou indenização substitutiva (Súmula 244, II, TST) e tutela de urgência (Art. 300 CPC).',
      'Horas extras além da 8ª diária e 44ª semanal (Art. 7º, XIII, CF/88 e Art. 59 CLT) + adicional de 50% (Art. 7º, XVI, CF/88) e reflexos; intervalo intrajornada suprimido com pagamento apenas do período suprimido (30 min) com acréscimo de 50% e natureza indenizatória (Art. 71, § 4º, CLT após Reforma Trabalhista).',
      'Adicional de insalubridade em grau médio (20%) ou máximo conforme norma regulamentadora sem fornecimento de EPIs, incidente sobre o salário mínimo (Arts. 189, 192 e 195 CLT; Súmula 80 TST) + reflexos.',
      'Justiça gratuita (Art. 790, § 3º, CLT), honorários advocatícios sucumbenciais (Art. 791-A CLT) e indicação de pedido certo, determinado e com valor indicado (Art. 840, § 1º, CLT).',
    ],
    updatedAt: SEED_TIMESTAMP,
  },
  questions: [
    {
      id: `${traExamId}-q1`,
      examId: traExamId,
      discipline: 'Direito do Trabalho',
      questionNumber: 1,
      topic: 'Justa Causa e Limites do Poder Disciplinar',
      statement: `Um empregado faltou injustificadamente ao trabalho por um único dia. O empregador aplicou-lhe advertência escrita por essa falta e, trinta dias depois, sem que ocorresse qualquer nova falta funcional, decidiu demitir o mesmo empregado por justa causa invocando exatamente aquele dia de ausência já punido anteriormente.

A) A demissão por justa causa aplicada nessas condições é juridicamente válida? Indique dois requisitos/princípios do poder disciplinar violados no caso. (Valor: 0,65)
B) Caso o empregador pretenda configurar justa causa por abandono de emprego, qual é o prazo presumido pela jurisprudência consolidada do TST de ausência injustificada e o que é exigido além do decurso do tempo? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 482, alíneas "e" e "i", da CLT; Súmula 32 do TST; princípios do non bis in idem e imediatidade.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${traExamId}-q2`,
      examId: traExamId,
      discipline: 'Direito do Trabalho',
      questionNumber: 2,
      topic: 'Equiparação Salarial (Art. 461 CLT pós-Reforma)',
      statement: `Paulo exerce a função de analista financeiro na filial de Belo Horizonte da empresa Alfa S/A há 3 anos e percebe salário de R$ 4.000,00. João, contratado pela mesma empresa há 6 anos, mas exercendo a mesma função idêntica de analista financeiro na filial de São Paulo há apenas 2 anos, percebe salário de R$ 6.000,00. Paulo postula equiparação salarial com João.

A) À luz da redação atual do Art. 461 da CLT, Paulo faz jus à equiparação salarial com João atuando em cidades e filiais distintas? Justifique. (Valor: 0,65)
B) Ainda que trabalhassem no mesmo estabelecimento, o tempo de serviço total de João na empresa (6 anos vs. 3 anos de Paulo) impediria a equiparação salarial caso a diferença na função fosse inferior a 2 anos? Fundamente com base no Art. 461, § 1º, da CLT. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 461, caput e § 1º, da CLT (Lei nº 13.467/2017).',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${traExamId}-q3`,
      examId: traExamId,
      discipline: 'Direito do Trabalho',
      questionNumber: 3,
      topic: 'Terceirização e Responsabilidade da Tomadora de Serviços',
      statement: `Uma rede de supermercados celebrou contrato de prestação de serviços com empresa especializada de logística para terceirizar integralmente a reposição de mercadorias e o atendimento nos caixas (atividades-fim do supermercado). Meses depois, os empregados terceirizados não receberam seus salários e verbas rescisórias da prestadora.

A) A terceirização de atividade-fim é lícita no ordenamento jurídico brasileiro? Qual o dispositivo legal aplicável? (Valor: 0,65)
B) O supermercado (tomador dos serviços) responde pelos débitos trabalhistas inadimplidos pela empresa prestadora? Sob qual modalidade (solidária ou subsidiária)? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 4º-A e Art. 5º-A, § 5º, da Lei nº 6.019/1974; Súmula 331, IV, do TST.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${traExamId}-q4`,
      examId: traExamId,
      discipline: 'Direito do Trabalho',
      questionNumber: 4,
      topic: 'Prazos Processuais e Depósito Recursal Trabalhista',
      statement: `Um empregador pessoa jurídica foi condenado em sentença na Vara do Trabalho, publicada no Diário Eletrônico em uma sexta-feira útil (sem feriados na semana seguinte). Ao mesmo tempo, o reclamante teve seus pedidos parcialmente julgados improcedentes e pretende recorrer, sendo beneficiário da justiça gratuita.

A) Qual é o prazo legal para interposição do Recurso Ordinário e como ocorre sua contagem (dias corridos ou úteis) no processo do trabalho? (Valor: 0,65)
B) Caso o reclamante deseje recorrer, estará obrigado a recolher custas e depósito recursal? E uma entidade filantrópica ou beneficiário da justiça gratuita empregador precisaria recolher depósito recursal? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 775, Art. 895, I, e Art. 899, § 10, da CLT.',
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  answerKeys: [
    {
      id: `${traPieceId}-key`,
      examId: traExamId,
      targetType: 'piece',
      targetId: traPieceId,
      isOfficialFgv: false,
      expectedPiece: 'Reclamação Trabalhista pelo Rito Ordinário com Pedido de Tutela de Urgência',
      modelAnswer: `ESTRUTURA COMPLETA ESPERADA:

1. Endereçamento: Ao Juízo da ___ Vara do Trabalho de Campinas/SP (Art. 651 CLT — local da prestação de serviços).
2. Qualificação das Partes: Camila (reclamante) e BioAnálises Clínicas Ltda. (reclamada), nos termos do Art. 840, § 1º, da CLT.
3. Justiça Gratuita: Requerimento nos termos do Art. 790, §§ 3º e 4º, da CLT (autora atualmente desempregada e sem recursos).
4. Mérito — Estabilidade Provisória da Gestante: Direito assegurado desde a confirmação da gravidez até cinco meses após o parto (Art. 10, II, "b", ADCT). A concepção no curso do aviso-prévio, mesmo indenizado, garante a estabilidade (Art. 391-A da CLT), sendo irrelevante o desconhecimento do estado gravídico pelo empregador na data da dispensa (Súmula 244, I, do TST). Requerer tutela de urgência (Art. 300 CPC c/c Art. 769 CLT) para reintegração imediata ao emprego ou, alternativamente/sucessivamente, indenização substitutiva (Súmula 244, II, TST).
5. Horas Extras e Intervalo Intrajornada: Jornada das 08h às 18h30 com 30 min de intervalo totaliza 10 horas diárias e 50 horas semanais, ultrapassando o limite constitucional de 8h diárias e 44h semanais (Art. 7º, XIII, CF/88 e Art. 58/59 CLT), devendo ser pagas as horas excedentes com adicional mínimo de 50% (Art. 7º, XVI, CF/88) e reflexos em DSR, aviso-prévio, férias + 1/3, 13º salário e FGTS + 40%. Quanto ao intervalo intrajornada parcialmente suprimido (30 min faltantes), devido o pagamento apenas do período suprimido com acréscimo de 50%, com natureza indenizatória (Art. 71, § 4º, CLT).
6. Adicional de Insalubridade: Manipulação de resíduos biológicos infectocontagiosos sem fornecimento de EPIs enseja o adicional de insalubridade (Arts. 189 e 192 CLT; Súmula 80 TST), com requerimento de perícia técnica obrigatória (Art. 195, § 2º, CLT) e reflexos.
7. Pedidos Certos, Determinados e com Indicação de Valores (Art. 840, § 1º, CLT): Reintegração/indenização substitutiva + tutela de urgência; horas extras e reflexos; intervalo suprimido; adicional de insalubridade e reflexos; justiça gratuita; honorários advocatícios sucumbenciais (Art. 791-A CLT — 5% a 15%); notificação da reclamada; provas (pericial, documental e testemunhal); valor da causa.`,
      legalFoundations: [
        'Art. 10, II, "b", do ADCT',
        'Arts. 59, 71 § 4º, 189, 192, 195 § 2º, 391-A, 651, 790 § 3º, 791-A e 840 § 1º da CLT',
        'Art. 7º, XIII e XVI, da CF/88',
        'Súmulas 80 e 244, I e II, do TST',
      ],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${traExamId}-q1-key`,
      examId: traExamId,
      targetType: 'question',
      targetId: `${traExamId}-q1`,
      isOfficialFgv: false,
      modelAnswer: `A) Não é válida. Foram violados os princípios da vedação à dupla punição (non bis in idem) — pois a mesma falta já havia sido punida por advertência escrita —, o princípio da imediatidade (ao esperar 30 dias injustificadamente para aplicar nova pena) e a proporcionalidade/razoabilidade (demitir por uma única falta isolada).

B) A jurisprudência consolidada na Súmula 32 do TST presume o abandono de emprego se o trabalhador não retornar ao serviço no prazo de 30 dias após a cessação do benefício previdenciário ou ausência injustificada contínua. Contudo, além do critério objetivo (30 dias de falta injustificada), exige-se o elemento subjetivo (animus abandonandi — intenção deliberada de abandonar o posto de trabalho).`,
      legalFoundations: ['Art. 482, "e" e "i", da CLT', 'Súmula 32 do TST'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${traExamId}-q2-key`,
      examId: traExamId,
      targetType: 'question',
      targetId: `${traExamId}-q2`,
      isOfficialFgv: false,
      modelAnswer: `A) Não. Com a redação dada pela Reforma Trabalhista (Lei nº 13.467/2017), o Art. 461, caput, da CLT passou a exigir expressamente que o trabalho de igual valor seja prestado ao mesmo empregador e no mesmo estabelecimento empresarial. Como Paulo e João trabalham em estabelecimentos distintos (Belo Horizonte e São Paulo), não cabe equiparação salarial.

B) Mesmo que trabalhassem no mesmo estabelecimento e a diferença na função fosse inferior a 2 anos, a equiparação restaria impedida pelo segundo requisito temporal do Art. 461, § 1º, da CLT: a diferença de tempo de serviço para o mesmo empregador (na empresa) não pode ser superior a 4 anos. Como não há diferença superior a 4 anos entre 6 e 3 anos (diferença é de 3 anos), esse requisito estaria cumprido — logo, não impediria! (Avalia-se a compreensão exata dos dois limites cumulativos: <= 4 anos na empresa e <= 2 anos na função).`,
      legalFoundations: ['Art. 461, caput e § 1º, da CLT'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${traExamId}-q3-key`,
      examId: traExamId,
      targetType: 'question',
      targetId: `${traExamId}-q3`,
      isOfficialFgv: false,
      modelAnswer: `A) Sim. Nos termos do Art. 4º-A da Lei nº 6.019/1974 (com redação dada pela Lei nº 13.467/2017 e validada pelo STF na ADPF 324 e Tema 725), é lícita a terceirização de quaisquer atividades da contratante, inclusive de sua atividade principal (atividade-fim).

B) Sim. Nos termos do Art. 5º-A, § 5º, da Lei nº 6.019/1974 (e Súmula 331, IV, do TST), a empresa contratante/tomadora é subsidiariamente responsável pelas obrigações trabalhistas referentes ao período em que ocorrer a prestação de serviços.`,
      legalFoundations: ['Art. 4º-A e Art. 5º-A, § 5º, da Lei nº 6.019/1974', 'Súmula 331, IV, do TST'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${traExamId}-q4-key`,
      examId: traExamId,
      targetType: 'question',
      targetId: `${traExamId}-q4`,
      isOfficialFgv: false,
      modelAnswer: `A) O prazo do Recurso Ordinário é de 8 (oito) dias (Art. 895, I, CLT e Art. 6º da Lei nº 5.584/1970). Conforme o Art. 775 da CLT (após Lei 13.467/2017), os prazos processuais trabalhistas são contados exclusivamente em dias úteis, com exclusão do dia do começo e inclusão do dia do vencimento.

B) O reclamante beneficiário da justiça gratuita é isento do pagamento de custas (Art. 790-A CLT) e, ademais, o empregado não recolhe depósito recursal (exigido apenas como garantia do juízo contra condenação pecuniária patronal — Súmula 161 TST). Além disso, nos termos do Art. 899, § 10, da CLT, são expressamente isentos do depósito recursal os beneficiários da justiça gratuita, as entidades filantrópicas e as empresas em recuperação judicial.`,
      legalFoundations: ['Art. 775, Art. 895, I, Art. 790-A e Art. 899, § 10, da CLT'],
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  criteria: [
    ...makePieceCriteria(traExamId, traPieceId, [
      { code: '01', desc: 'Endereçamento à Vara do Trabalho de Campinas/SP e qualificação conforme Art. 840, § 1º, CLT.', basis: 'Art. 651 e Art. 840, § 1º, CLT', max: 0.50 },
      { code: '02', desc: 'Estabilidade da gestante (concepção no aviso prévio e irrelevância de desconhecimento) + tutela de urgência/indenização substitutiva.', basis: 'Art. 10, II, "b", ADCT; Art. 391-A CLT; Súmula 244 TST', max: 1.50 },
      { code: '03', desc: 'Horas extras (> 8h/44h + 50% + reflexos) e intervalo intrajornada parcialmente suprimido (30 min + 50%, natureza indenizatória).', basis: 'Arts. 59 e 71, § 4º, CLT; Art. 7º, XIII/XVI, CF', max: 1.00 },
      { code: '04', desc: 'Adicional de insalubridade pela ausência de EPIs em agentes biológicos + pedido de perícia e reflexos.', basis: 'Arts. 189, 192 e 195, § 2º, CLT; Súmula 80 TST', max: 0.75 },
      { code: '05', desc: 'Justiça gratuita, honorários sucumbenciais e exigência de pedidos certos, determinados e com indicação de valor.', basis: 'Arts. 790 § 3º, 791-A e 840 § 1º CLT', max: 0.75 },
      { code: '06', desc: 'Pedidos finais ordenados, provas e fechamento formal sem identificação.', basis: 'Art. 840 CLT', max: 0.50 },
    ]),
    ...makeQuestionCriteria(
      traExamId,
      `${traExamId}-q1`,
      { desc: 'Negar validade da justa causa indicando violação ao non bis in idem, imediatidade e proporcionalidade.', basis: 'Princípios do poder disciplinar / Art. 482 CLT', max: 0.65 },
      { desc: 'Indicar o prazo de 30 dias de ausência injustificada (Súmula 32 TST) mais a necessidade do animus abandonandi.', basis: 'Art. 482, "i", CLT e Súmula 32 TST', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      traExamId,
      `${traExamId}-q2`,
      { desc: 'Negar equiparação salarial pois o Art. 461 da CLT exige trabalho no mesmo estabelecimento empresarial.', basis: 'Art. 461, caput, CLT', max: 0.65 },
      { desc: 'Analisar os limites de 4 anos na empresa e 2 anos na função (no caso, 3 anos de diferença na empresa não impediria).', basis: 'Art. 461, § 1º, CLT', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      traExamId,
      `${traExamId}-q3`,
      { desc: 'Confirmar a licitude da terceirização inclusive em atividade-fim conforme Lei 6.019/74.', basis: 'Art. 4º-A da Lei nº 6.019/1974', max: 0.65 },
      { desc: 'Afirmar a responsabilidade subsidiária da empresa tomadora pelos débitos trabalhistas.', basis: 'Art. 5º-A, § 5º, Lei 6.019/74 e Súmula 331, IV, TST', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      traExamId,
      `${traExamId}-q4`,
      { desc: 'Indicar o prazo de 8 dias úteis para Recurso Ordinário.', basis: 'Art. 775 e Art. 895, I, CLT', max: 0.65 },
      { desc: 'Explicar a isenção de custas e depósito recursal para beneficiários da justiça gratuita e entidades filantrópicas.', basis: 'Art. 790-A e Art. 899, § 10, CLT', max: 0.60 }
    ),
  ],
};

// =============================================================================
// 7. DIREITO TRIBUTÁRIO
// =============================================================================
const triExamId = 'simulado-2f-tri-01';
const triPieceId = `${triExamId}-piece`;
const triBundle: DiscursiveExamBundle = {
  exam: {
    id: triExamId,
    edition: 1,
    title: 'Simulado Inédito I — 2ª Fase Direito Tributário',
    discipline: 'Direito Tributário',
    year: 2025,
    originType: 'simulado_inedito',
    banca: 'Juris Tantum (Padrão FGV)',
    durationMinutes: 300,
    maxScore: 10,
    passingScore: 6,
    published: true,
    hasOfficialMirror: false,
    allowMirrorBeforeCompletion: false,
    description:
      'Simulado inédito completo de Direito Tributário: Ação Anulatória de Débito Fiscal com Tutela de Urgência sobre imunidade de instituição de educação sem fins lucrativos e prescrição tributária, além de 4 questões sobre anterioridade, substituição tributária, responsabilidade de sócios e decadência.',
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  piece: {
    id: triPieceId,
    examId: triExamId,
    discipline: 'Direito Tributário',
    title: 'Peça Prático-Profissional — Lançamento de IPTU sobre Instituição Educacional Imune',
    statement: `A Associação Educacional Saber Popular, entidade civil sem fins lucrativos que atende integralmente a todos os requisitos legais do Art. 14 do Código Tributário Nacional (não distribui lucros, aplica integralmente seus recursos no país na manutenção de seus objetivos institucionais e mantém escrituração regular de receitas e despesas), possui imóvel de sua propriedade no Município Beta onde funciona gratuitamente sua escola comunitária de ensino fundamental.

O Município Beta, contudo, lançou e notificou a entidade para pagamento de IPTU relativo aos exercícios de 2018 e 2023, sob o argumento de que a imunidade constitucional não alcançaria imóveis urbanos utilizados em atividade educacional por entidades privadas e que o crédito de 2018, constituído definitivamente em janeiro de 2018 por notificação regular sem impugnação administrativa, ainda seria exigível por não ter havido execução fiscal até a presente data (janeiro de 2025). A entidade já foi inscrita em dívida ativa e necessita obter certidão de regularidade fiscal urgentemente para renovar convênio público.

Considerando a necessidade de eventual produção de prova pericial contábil para demonstrar o cumprimento integral do Art. 14 do CTN (o que afasta a via estreita do mandado de segurança), redija, na qualidade de advogado(a) da Associação, a peça judicial cabível para anular os lançamentos fiscais e suspender imediatamente a exigibilidade do crédito tributário.`,
    expectedPieceName: 'Ação Anulatória de Débito Fiscal com Pedido de Tutela Provisória de Urgência',
    acceptablePieceNames: [
      'Ação Anulatória de Débito Fiscal',
      'Ação Anulatória de Lançamento Tributário',
      'Ação Declaratória de Inexistência de Relação Jurídico-Tributária c/c Anulatória',
    ],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: [
      'Endereçamento ao Juízo da Vara da Fazenda Pública da Comarca do Município Beta (ou Vara Cível competente).',
      'Qualificação da autora (Associação Educacional Saber Popular) e do réu (Município Beta).',
      'Mérito 1 — Imunidade Constitucional das Instituições de Educação sem Fins Lucrativos: Art. 150, VI, "c" e § 4º, da CF/88 c/c Art. 14 do CTN (alcance sobre o patrimônio/IPTU relacionado às finalidades essenciais).',
      'Mérito 2 — Prescrição do Crédito de 2018: transcurso superior a 5 anos desde a constituição definitiva em janeiro de 2018 até janeiro de 2025 sem ajuizamento ou despacho citatório em execução fiscal (Art. 174, caput e parágrafo único, CTN).',
      'Tutela Provisória de Urgência (Art. 300 CPC c/c Art. 151, V, CTN): suspensão da exigibilidade dos créditos para permitir emissão de Certidão Positiva com Efeitos de Negativa (Art. 206 CTN).',
      'Pedidos completos: tutela de urgência, citação do Município, produção de provas (inclusive pericial contábil), procedência para anular os lançamentos de 2018 e 2023 e desconstituir a inscrição em dívida ativa, custas, honorários (Art. 85, § 3º, CPC) e valor da causa.',
    ],
    updatedAt: SEED_TIMESTAMP,
  },
  questions: [
    {
      id: `${triExamId}-q1`,
      examId: triExamId,
      discipline: 'Direito Tributário',
      questionNumber: 1,
      topic: 'Princípios da Anterioridade Anual e Nonagesimal',
      statement: `Em 15 de dezembro de 2024, a União publicou decreto majorando a alíquota do Imposto sobre Produtos Industrializados (IPI) incidente sobre bebidas açucaradas dentro dos limites legais, e publicou, na mesma data, lei ordinária alterando a alíquota do Imposto de Renda (IR) para maior a partir de 1º de janeiro de 2025.

A) A majoração da alíquota do IPI pode ser exigida já em 1º de janeiro de 2025? Qual(is) princípio(s) da anterioridade aplica(m)-se ao IPI? (Valor: 0,65)
B) E quanto à majoração do Imposto de Renda publicada em 15 de dezembro de 2024: sua cobrança é válida já em 1º de janeiro de 2025? Fundamente na Constituição Federal. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 150, III, "b" e "c", e Art. 150, § 1º, da Constituição Federal.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${triExamId}-q2`,
      examId: triExamId,
      discipline: 'Direito Tributário',
      questionNumber: 2,
      topic: 'Substituição Tributária Progressiva e Restituição de ICMS',
      statement: `Uma concessionária de veículos adquiriu automóveis da montadora com retenção antecipada do ICMS pelo regime de substituição tributária "para frente", calculada sobre base de cálculo presumida de R$ 100.000,00 por veículo. Contudo, em razão de promoções comerciais, a concessionária vendeu efetivamente os automóveis ao consumidor final por R$ 85.000,00 cada.

A) A concessionária tem direito constitucional à restituição da diferença do ICMS pago a maior quando a operação real ocorre por valor inferior à base presumida? (Valor: 0,65)
B) A mesma previsão constitucional também autoriza a restituição imediata caso o fato gerador presumido sequer chegue a se realizar? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 150, § 7º, da Constituição Federal; Tema 201 de Repercussão Geral do STF.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${triExamId}-q3`,
      examId: triExamId,
      discipline: 'Direito Tributário',
      questionNumber: 3,
      topic: 'Responsabilidade Tributária de Sócios Administradores',
      statement: `A Fazenda Estadual ajuizou execução fiscal contra uma sociedade limitada pelo não recolhimento de ICMS regularmente declarado pelo contribuinte. Ao não localizar bens penhoráveis da pessoa jurídica, requereu de imediato o redirecionamento da execução fiscal contra o patrimônio pessoal do sócio-gerente, alegando apenas a falta de pagamento do tributo.

A) O mero inadimplemento da obrigação tributária autoriza a responsabilização pessoal do sócio-gerente com base no Art. 135, III, do CTN? Justifique com base na jurisprudência sumulada do STJ. (Valor: 0,65)
B) Em que situação fática relativa ao funcionamento da empresa o STJ presume a prática de infração à lei capaz de autorizar o redirecionamento da execução fiscal ao sócio-gerente? (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 135, inciso III, do CTN; Súmulas 430 e 435 do STJ.',
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${triExamId}-q4`,
      examId: triExamId,
      discipline: 'Direito Tributário',
      questionNumber: 4,
      topic: 'Decadência Tributária nos Tributos Sujeitos a Lançamento por Homologação',
      statement: `Um contribuinte realizou o fato gerador de tributo federal sujeito a lançamento por homologação em março de 2019, porém omitiu-se completamente: não apresentou qualquer declaração e não realizou nenhum pagamento antecipado, sem ocorrência de dolo, fraude ou simulação. Em fevereiro de 2025, o Fisco efetuou o lançamento de ofício integral.

A) Qual é a regra de contagem do prazo decadencial aplicável quando não há pagamento antecipado nem declaração pelo contribuinte: Art. 150, § 4º, ou Art. 173, I, do CTN? (Valor: 0,65)
B) No caso descrito, o lançamento realizado em fevereiro de 2025 foi atingido pela decadência? Demonstre a contagem do prazo. (Valor: 0,60)`,
      maxScore: 1.25,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 150, § 4º, e Art. 173, inciso I, do CTN; Súmula 555 do STJ.',
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  answerKeys: [
    {
      id: `${triPieceId}-key`,
      examId: triExamId,
      targetType: 'piece',
      targetId: triPieceId,
      isOfficialFgv: false,
      expectedPiece: 'Ação Anulatória de Débito Fiscal com Pedido de Tutela Provisória de Urgência',
      modelAnswer: `ESTRUTURA COMPLETA ESPERADA:

1. Endereçamento: Ao Juízo da ___ Vara da Fazenda Pública da Comarca do Município Beta.
2. Qualificação e Cabimento: Associação Educacional Saber Popular (autora) em face do Município Beta (réu), com fundamento no Art. 319 do CPC e Art. 38 da Lei nº 6.830/1980, cabível por demandar dilação probatória (prova pericial contábil).
3. Mérito I — Imunidade Tributária Constitucional: Nos termos do Art. 150, inciso VI, alínea "c", e § 4º, da CF/88, é vedado instituir impostos sobre o patrimônio, renda ou serviços das instituições de educação e de assistência social, sem fins lucrativos, atendidos os requisitos da lei (Art. 14 do CTN). Como a escola cumpre integralmente os incisos I, II e III do Art. 14 CTN e o imóvel é utilizado em suas finalidades essenciais, o lançamento de IPTU é nulo.
4. Mérito II — Prescrição do Crédito de 2018: Conforme Art. 174 do CTN, a ação para a cobrança do crédito tributário prescreve em 5 anos contados da data da sua constituição definitiva (janeiro de 2018), extinguindo o crédito tributário (Art. 156, V, CTN). Sem despacho citatório em execução fiscal até janeiro de 2025, operou-se a prescrição do exercício de 2018.
5. Tutela Provisória de Urgência (Art. 300 CPC e Art. 151, V, CTN): Probabilidade do direito (imunidade e prescrição) e perigo de dano (impossibilidade de obter certidão fiscal para renovar convênio público). Pleitear suspensão da exigibilidade dos créditos (Art. 151, V, CTN) para permitir emissão de Certidão Positiva com Efeitos de Negativa (Art. 206 CTN).
6. Pedidos: (a) tutela de urgência para suspender a exigibilidade e viabilizar a certidão fiscal; (b) citação do Município; (c) produção de provas, inclusive perícia contábil; (d) procedência para anular os lançamentos de IPTU de 2018 e 2023 e cancelar a inscrição em dívida ativa; (e) condenação em custas e honorários advocatícios (Art. 85, § 3º, CPC); (f) valor da causa.`,
      legalFoundations: [
        'Art. 150, VI, "c" e § 4º, da CF/88',
        'Art. 14, Art. 151, V, Art. 156, V, Art. 174 e Art. 206 do CTN',
        'Art. 38 da Lei nº 6.830/1980',
        'Art. 300, Art. 319 e Art. 85, § 3º, do CPC',
      ],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${triExamId}-q1-key`,
      examId: triExamId,
      targetType: 'question',
      targetId: `${triExamId}-q1`,
      isOfficialFgv: false,
      modelAnswer: `A) Não pode ser exigida já em 1º de janeiro de 2025. Embora o IPI seja exceção ao princípio da anterioridade anual (Art. 150, § 1º, CF/88), ele se submete obrigatoriamente à anterioridade nonagesimal ou noventena (Art. 150, III, "c", CF/88), somente podendo ser cobrado após decorridos 90 dias da publicação do decreto (ou seja, em março de 2025).

B) Sim, é válida a cobrança em 1º de janeiro de 2025. O Imposto de Renda (IR) submete-se à anterioridade anual (Art. 150, III, "b", CF/88 — só pode ser cobrado no exercício financeiro seguinte ao da publicação da lei), porém é exceção expressa à anterioridade nonagesimal nos termos do Art. 150, § 1º, da CF/88.`,
      legalFoundations: ['Art. 150, III, "b" e "c", e § 1º, da Constituição Federal'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${triExamId}-q2-key`,
      examId: triExamId,
      targetType: 'question',
      targetId: `${triExamId}-q2`,
      isOfficialFgv: false,
      modelAnswer: `A) Sim. Conforme interpretação conferida pelo Supremo Tribunal Federal ao Art. 150, § 7º, da CF/88 (Tema 201 de Repercussão Geral), é devida a restituição da diferença do ICMS pago a mais no regime de substituição tributária para a frente se a base de cálculo efetiva da operação realizada ao consumidor final for inferior à presumida.

B) Sim. A parte final do próprio Art. 150, § 7º, da CF/88 assegura expressamente a imediata e preferencial restituição da quantia paga caso não se realize o fato gerador presumido.`,
      legalFoundations: ['Art. 150, § 7º, da CF/88', 'Tema 201 de Repercussão Geral do STF'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${triExamId}-q3-key`,
      examId: triExamId,
      targetType: 'question',
      targetId: `${triExamId}-q3`,
      isOfficialFgv: false,
      modelAnswer: `A) Não. Segundo a Súmula 430 do STJ, "o inadimplemento da obrigação tributária pela sociedade não gera, por si só, a responsabilidade solidária do sócio-gerente", sendo indispensável comprovar excesso de poderes ou infração à lei, contrato social ou estatutos conforme o Art. 135, III, do CTN.

B) Na hipótese de dissolução irregular da sociedade sem comunicação aos órgãos competentes, nos termos da Súmula 435 do STJ ("Presume-se dissolvida irregularmente a empresa que deixar de funcionar no seu domicílio fiscal, sem comunicação aos órgãos competentes, legitimando o redirecionamento da execução fiscal para o sócio-gerente").`,
      legalFoundations: ['Art. 135, III, do CTN', 'Súmulas 430 e 435 do STJ'],
      updatedAt: SEED_TIMESTAMP,
    },
    {
      id: `${triExamId}-q4-key`,
      examId: triExamId,
      targetType: 'question',
      targetId: `${triExamId}-q4`,
      isOfficialFgv: false,
      modelAnswer: `A) Aplica-se a regra geral do Art. 173, inciso I, do CTN. Conforme a Súmula 555 do STJ, quando não houver declaração do débito nem pagamento antecipado pelo sujeito passivo, o prazo decadencial de 5 anos para o Fisco constituir o crédito tributário conta-se na forma do Art. 173, I, do CTN (e não do Art. 150, § 4º).

B) Sim, operou-se a decadência. Pelo Art. 173, I, do CTN, o prazo de 5 anos inicia-se no primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido efetuado (01/01/2020), encerrando-se em 31/12/2024. Logo, o lançamento realizado em fevereiro de 2025 ocorreu após a extinção do crédito pela decadência (Art. 156, V, CTN).`,
      legalFoundations: ['Art. 173, I, e Art. 156, V, do CTN', 'Súmula 555 do STJ'],
      updatedAt: SEED_TIMESTAMP,
    },
  ],
  criteria: [
    ...makePieceCriteria(triExamId, triPieceId, [
      { code: '01', desc: 'Endereçamento ao Juízo da Vara da Fazenda Pública do Município Beta e qualificação das partes.', basis: 'Art. 319 CPC', max: 0.50 },
      { code: '02', desc: 'Indicação correta da peça (Ação Anulatória de Débito Fiscal) justificando a necessidade de prova pericial.', basis: 'Art. 38 Lei 6.830/80 e Art. 319 CPC', max: 0.50 },
      { code: '03', desc: 'Tese de imunidade tributária das instituições de educação sem fins lucrativos sobre patrimônio/IPTU.', basis: 'Art. 150, VI, "c" e § 4º CF/88; Art. 14 CTN', max: 1.50 },
      { code: '04', desc: 'Tese de prescrição do crédito de 2018 (mais de 5 anos desde a constituição definitiva).', basis: 'Art. 174 e Art. 156, V, CTN', max: 1.00 },
      { code: '05', desc: 'Pedido de tutela de urgência para suspensão da exigibilidade e expedição de CPEN.', basis: 'Art. 300 CPC; Art. 151, V e Art. 206 CTN', max: 0.75 },
      { code: '06', desc: 'Pedidos finais (citação, perícia contábil, anulação dos lançamentos, custas, honorários) e fechamento.', basis: 'Arts. 85, § 3º, e 319 CPC', max: 0.75 },
    ]),
    ...makeQuestionCriteria(
      triExamId,
      `${triExamId}-q1`,
      { desc: 'Negar a cobrança do IPI em 1º/01/2025 por observância obrigatória à anterioridade nonagesimal (exceção apenas à anual).', basis: 'Art. 150, III, "c" e § 1º CF/88', max: 0.65 },
      { desc: 'Validar a cobrança do IR em 1º/01/2025 por obedecer à anterioridade anual e ser exceção à noventena.', basis: 'Art. 150, III, "b" e § 1º CF/88', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      triExamId,
      `${triExamId}-q2`,
      { desc: 'Confirmar o direito à restituição da diferença do ICMS-ST quando a operação real ocorrer por valor menor que o presumido.', basis: 'Art. 150, § 7º, CF/88 e Tema 201/STF', max: 0.65 },
      { desc: 'Apontar a restituição imediata e preferencial caso o fato gerador presumido não se realize.', basis: 'Art. 150, § 7º, parte final, CF/88', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      triExamId,
      `${triExamId}-q3`,
      { desc: 'Afastar responsabilidade do sócio pelo mero inadimplemento tributário.', basis: 'Art. 135, III, CTN e Súmula 430/STJ', max: 0.65 },
      { desc: 'Indicar a dissolução irregular sem comunicação como hipótese que legitima o redirecionamento.', basis: 'Súmula 435 do STJ', max: 0.60 }
    ),
    ...makeQuestionCriteria(
      triExamId,
      `${triExamId}-q4`,
      { desc: 'Aplicar a regra do Art. 173, I, do CTN na ausência de pagamento antecipado ou declaração.', basis: 'Art. 173, I, CTN e Súmula 555/STJ', max: 0.65 },
      { desc: 'Demonstrar a contagem de 01/01/2020 até 31/12/2024, concluindo pela decadência em fevereiro de 2025.', basis: 'Art. 173, I e Art. 156, V, CTN', max: 0.60 }
    ),
  ],
};

export const DISCURSIVE_BANK: DiscursiveExamBundle[] = [
  tributario2010_2Bundle,
  admBundle,
  civBundle,
  conBundle,
  empBundle,
  penBundle,
  traBundle,
  triBundle,
];

export function getDiscursiveBundlesByDiscipline(
  discipline?: DiscursiveDiscipline
): DiscursiveExamBundle[] {
  if (!discipline) return DISCURSIVE_BANK;
  return DISCURSIVE_BANK.filter((b) => b.exam.discipline === discipline);
}

export function getDiscursiveBundleById(examId: string): DiscursiveExamBundle | undefined {
  return DISCURSIVE_BANK.find((b) => b.exam.id === examId);
}
