import { DiscursiveExamBundle } from '../../types/discursive';

const EXAM_ID = 'fgv-2f-tri-2010-2';
const PIECE_ID = `${EXAM_ID}-piece`;
const TIMESTAMP = '2025-02-20T12:00:00.000Z';

export const tributario2010_2Bundle: DiscursiveExamBundle = {
  exam: {
    id: EXAM_ID,
    edition: 2,
    title: 'II Exame de Ordem Unificado (2010.2) — Direito Tributário',
    discipline: 'Direito Tributário',
    year: 2010,
    originType: 'fgv_oficial',
    banca: 'FGV',
    durationMinutes: 300,
    maxScore: 10,
    passingScore: 6,
    published: true,
    hasOfficialMirror: true,
    allowMirrorBeforeCompletion: false,
    description:
      'Prova prático-profissional oficial do Exame de Ordem Unificado 2010.2 (FGV) em Direito Tributário: Embargos à Execução Fiscal (ITBI na arrematação judicial e não incidência de IPTU sobre imóvel com destinação agrícola/pecuária) + 5 questões discursivas (1,00 pt cada) sobre Consignação em Pagamento (IPTU x ITR), Súmula Vinculante 31 (ISS locação), retroatividade benigna (Art. 106, II, "c", CTN), ISS fixo para advogados e repetição/compensação de COFINS.',
    officialDocumentName: 'Exame de Ordem Unificado 2010.2 — Prova Prático-Profissional de Direito Tributário (FGV)',
    createdAt: TIMESTAMP,
    updatedAt: TIMESTAMP,
  },
  piece: {
    id: PIECE_ID,
    examId: EXAM_ID,
    discipline: 'Direito Tributário',
    title: 'Peça Prático-Profissional — Execução Fiscal de Diferença de ITBI e IPTU sobre Imóvel Rural em Zona Urbana',
    statement: `Em 10/05/2005 LIVINA MARIA ANDRADE arrematou judicialmente um imóvel por R$ 350.000,00 localizado no Município de Rancho Queimado. Recolheu o ITBI, com base no valor arrematado em juízo.

A Sra. LIVINA MARIA ANDRADE é agricultora e utiliza o imóvel para a produção agrícola e pecuária.

O imóvel está dentro da zona urbana definida por lei pelo Município, já que a rua onde se encontra o imóvel é asfaltada e o Município fornece água e sistema de esgoto sanitário.

Em 10/05/2008 recebeu notificação fiscal exigindo diferenças no valor do ITBI pago por ocasião da aquisição judicial do imóvel. O Fisco Municipal entendeu que o tributo deveria ser calculado com base no valor da avaliação judicial realizada no processo de execução no qual ocorreu a arrematação (R$ 380.000,00). A Sra. LIVINA permaneceu inerte e é inscrita em dívida ativa em 10/8/2008.

Em 10/06/2010 foi citada em execução fiscal proposta pelo Município de Rancho Queimado para a cobrança do ITBI e do IPTU dos anos de 2007, 2008 e 2009, os quais nunca foram pagos.

A Sra. LIVINA tem bens penhorados em 10/07/2010 e lhe procura, em 20/07/2010, para a defesa de seus direitos.

Na qualidade de advogado da Sra. LIVINA, elabore a peça processual que melhor atenda o seu direito, especificando seus fundamentos.`,
    expectedPieceName: 'Embargos à Execução Fiscal',
    acceptablePieceNames: [
      'Embargos à Execução',
      'Embargos do Devedor',
      'Embargos à Execução Fiscal com Pedido de Efeito Suspensivo',
    ],
    maxScore: 5,
    recommendedMaxLines: 150,
    guidelines: [
      'Endereçamento ao Juízo da Vara de Execuções Fiscais (ou Vara da Fazenda Pública / Vara Cível) da Comarca do Município de Rancho Queimado, com distribuição por dependência aos autos da Execução Fiscal.',
      'Qualificação da embargante (Livina Maria Andrade) e do embargado (Município de Rancho Queimado).',
      'Cabimento, garantia do juízo pela penhora ocorrida em 10/07/2010 e tempestividade dentro do prazo legal de 30 dias (Art. 16, inciso III e § 1º, da Lei nº 6.830/1980 — LEF).',
      'Mérito I (ITBI): Na arrematação judicial em hasta pública, a base de cálculo do ITBI é o valor efetivamente pago na arrematação (R$ 350.000,00), e não o valor da avaliação judicial (R$ 380.000,00), conforme jurisprudência consolidada do STJ (Art. 38 do CTN).',
      'Mérito II (IPTU): Não incide IPTU, mas sim ITR, sobre imóvel comprovadamente utilizado em exploração extrativa vegetal, agrícola, pecuária ou agroindustrial, ainda que localizado dentro da zona urbana municipal com melhoramentos do Art. 32, § 1º, do CTN (Art. 15 do Decreto-Lei nº 57/1966 e REsp 1.112.646/SP — Tema 174 e Súmula 626 do STJ).',
      'Requerimento de efeito suspensivo aos embargos (Art. 739-A, § 1º, do CPC/1973 / atual Art. 919, § 1º, do CPC/2015, c/c Art. 1º da LEF), intimação da Fazenda Pública Municipal para impugnação em 30 dias (Art. 17 da LEF), produção de provas, procedência para desconstituir os créditos e a penhora, custas e honorários advocatícios.',
    ],
    updatedAt: TIMESTAMP,
  },
  questions: [
    {
      id: `${EXAM_ID}-q1`,
      examId: EXAM_ID,
      discipline: 'Direito Tributário',
      questionNumber: 1,
      topic: 'Ação de Consignação em Pagamento — Bitributação IPTU x ITR',
      statement: `MÁRIO ROBERTO possui terreno limítrofe entre as zonas urbana e rural do município de Pedra Grande. No ano de 2009, ele recebeu o carnê do IPTU, emitido pela Secretaria de Fazenda de Pedra Grande, e também foi surpreendido com a cobrança do ITR sobre a mesma parcela do imóvel.

Como advogado de MÁRIO ROBERTO discorra sobre a ação judicial mais adequada para a defesa de seu interesse. Aponte quem deve figurar no polo passivo da ação e de quem é a competência para o julgamento.`,
      maxScore: 1,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 164, III, do CTN; Art. 109, I, e Arts. 153, VI, e 156, I, da CF/88; Arts. 539 e ss. do CPC/2015 (Arts. 890 e ss. do CPC/1973).',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q2`,
      examId: EXAM_ID,
      discipline: 'Direito Tributário',
      questionNumber: 2,
      topic: 'ISS — Não Incidência sobre Locação de Bens Móveis (Súmula Vinculante 31)',
      statement: `A empresa Vídeo Locadora, estabelecida no Município Y, tem como atividade principal a locação de fitas de vídeo, dvd´s e congêneres, estando tal atividade prevista em item específico da Lista de Serviços anexa à Lei Complementar do Imposto sobre Serviços de Qualquer Natureza, desta Municipalidade. Todavia a empresa, por meio de seu representante legal, entende que a sua atividade estaria fora do campo de incidência do ISS, razão pela qual pretende suspender o seu pagamento. A empresa ainda não foi notificada pelo Fisco e também nunca pagou o tributo.

O entendimento da empresa está correto? Em caso afirmativo, qual(is) demanda(s) a ser(em) proposta (s)? Justifique.`,
      maxScore: 1,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Súmula Vinculante nº 31 do STF; Art. 156, III, da CF/88; Art. 110 do CTN; Lei nº 12.016/2009 e Art. 19, I, CPC/2015.',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q3`,
      examId: EXAM_ID,
      discipline: 'Direito Tributário',
      questionNumber: 3,
      topic: 'Vigência e Aplicação da Legislação Tributária — Retroatividade Benigna da Multa',
      statement: `Determinada Lei Estadual, publicada em 10/01/2010, estabeleceu a redução das alíquotas e das multas aplicáveis, respectivamente, aos fatos jurídicos tributáveis e ilícitos fiscais previstos na legislação do ICMS daquele Estado.

Considerando que certo contribuinte tenha sido autuado pela fiscalização local em 15/12/2009, em razão de falta de pagamento do ICMS relativo aos meses de fevereiro/2009 a novembro/2009, poderia ser aplicada a nova lei aos fatos geradores e infrações fiscais ocorridas em 2009, uma vez que este contribuinte ofereceu impugnação em tempo hábil, estando ainda pendente de julgamento na esfera administrativa? Responda, com base na legislação aplicável à espécie.`,
      maxScore: 1,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 144, caput, e Art. 106, inciso II, alínea "c", do CTN.',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q4`,
      examId: EXAM_ID,
      discipline: 'Direito Tributário',
      questionNumber: 4,
      topic: 'ISS Fixo para Advogados — Recepção do Decreto-Lei nº 406/1968',
      statement: `Lei Municipal n. XYZ, publicada em 20/09/2010, alterou a cobrança do ISS para os advogados. A lei definiu que, a partir de 2011, a base de cálculo dos serviços prestados por advogados será o preço do serviço, qual seja, o valor dos honorários profissionais recebidos.

Com base na situação hipotética, emita parecer acerca da legalidade do diploma legal em questão. Caso entenda pela ilegalidade da cobrança, que medida(s) judicial(ais) um advogado pode propor para suspender a cobrança do tributo?`,
      maxScore: 1,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 9º, §§ 1º e 3º, do Decreto-Lei nº 406/1968; Art. 146, III, "a", da CF/88; Art. 151, IV e V, do CTN; Tema 918/STF.',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q5`,
      examId: EXAM_ID,
      discipline: 'Direito Tributário',
      questionNumber: 5,
      topic: 'Repetição de Indébito e Compensação de COFINS — Prazo e Medidas Cabíveis',
      statement: `Empresa de auditoria externa foi contratada por DELTA S/A e verificou que houve cálculo equivocado e pagamento a maior de COFINS relativo às competências: de abril/2006; julho/2006; abril/2007 e julho/2007.

À vista disso, emita parecer sobre:

I. o prazo para o contribuinte reaver os valores pagos indevidamente na esfera federal.

II. quais as medidas judicial(is) e administrativa(s) para que o contribuinte possa reaver os valores pagos indevidamente? Justifique.`,
      maxScore: 1,
      recommendedMaxLines: 30,
      legalBasisSummary: 'Art. 165, I, Art. 168, I, Art. 170 e Art. 170-A do CTN; Art. 3º da LC nº 118/2005; Art. 74 da Lei nº 9.430/1996; Súmulas 213 e 461 do STJ.',
      updatedAt: TIMESTAMP,
    },
  ],
  answerKeys: [
    {
      id: `${PIECE_ID}-key`,
      examId: EXAM_ID,
      targetType: 'piece',
      targetId: PIECE_ID,
      isOfficialFgv: true,
      expectedPiece: 'Embargos à Execução Fiscal',
      modelAnswer: `ESTRUTURA DO PADRÃO DE RESPOSTA OFICIAL (FGV — Exame 2010.2):

1. Endereçamento e Distribuição: Ao Juízo da ___ Vara de Execuções Fiscais (ou Vara da Fazenda Pública / Vara Cível) da Comarca do Município de Rancho Queimado — distribuição por dependência aos autos da Execução Fiscal nº [...].

2. Qualificação das Partes:
• Embargante: Livina Maria Andrade (agricultora).
• Embargado: Município de Rancho Queimado.

3. Cabimento, Garantia do Juízo e Tempestividade:
• Medida cabível: Embargos à Execução Fiscal, com fundamento no Art. 16 da Lei nº 6.830/1980 (LEF).
• Garantia do juízo: Preenchido o requisito do Art. 16, § 1º, da LEF diante da penhora de bens ocorrida em 10/07/2010.
• Tempestividade: O prazo é de 30 (trinta) dias contados da intimação da penhora (Art. 16, inciso III, da LEF). Como a penhora ocorreu em 10/07/2010 e a embargante procurou advogado em 20/07/2010, os embargos são plenamente tempestivos.

4. Mérito I — Inexigibilidade da Diferença de ITBI (Arrematação Judicial):
• Nos termos do Art. 38 do CTN e da jurisprudência pacífica do Superior Tribunal de Justiça, na aquisição de imóvel por arrematação judicial (hasta pública), a base de cálculo do ITBI é o valor efetivamente alcançado na arrematação (R$ 350.000,00), e não o valor da avaliação judicial (R$ 380.000,00) nem o valor venal arbitrado unilateralmente pelo Fisco para fins de IPTU.
• Como Livina recolheu o ITBI sobre R$ 350.000,00 em 10/05/2005, o crédito foi integralmente extinto pelo pagamento (Art. 156, I, CTN), tornando nula a cobrança complementar lançada em 10/05/2008 e a respectiva inscrição em dívida ativa.

5. Mérito II — Não Incidência de IPTU sobre Imóvel com Destinação Rural (Art. 15 do DL nº 57/1966):
• Embora o imóvel esteja situado em zona urbana definida por lei municipal e dotado de melhoramentos (calçamento, água e esgoto sanitário — Art. 32, § 1º, do CTN), é comprovadamente utilizado por agricultora para produção agrícola e pecuária.
• Segundo o Art. 15 do Decreto-Lei nº 57/1966 (recepcionado como lei complementar e reafirmado pelo STJ no REsp 1.112.646/SP, sob o rito dos recursos repetitivos — Tema 174), o critério determinante para afastar o IPTU e atrair o ITR é a destinação econômica do imóvel: não incide IPTU sobre imóvel que, mesmo localizado em área urbana, seja comprovadamente utilizado em exploração extrativa vegetal, agrícola, pecuária ou agroindustrial.
• Assim, são nulos e inexigíveis os lançamentos de IPTU relativos aos exercícios de 2007, 2008 e 2009.

6. Efeito Suspensivo aos Embargos:
• Requerimento expresso de atribuição de efeito suspensivo aos embargos (com base no Art. 739-A, § 1º, do CPC/1973 à época da prova; atualmente Art. 919, § 1º, do CPC/2015, c/c Art. 1º da LEF, conforme jurisprudência do STJ), diante da garantia do juízo pela penhora, da relevância da fundamentação e do risco de dano grave pela alienação forçada dos bens penhorados.

7. Pedidos Finais:
• Recebimento dos embargos com atribuição de efeito suspensivo e apensamento aos autos da execução fiscal;
• Intimação da Fazenda Pública Municipal embargada para, querendo, apresentar impugnação no prazo de 30 dias (Art. 17 da LEF);
• Produção de todas as provas admitidas em direito, especialmente prova documental e pericial para comprovar a exploração agrícola e pecuária do imóvel;
• Procedência total dos pedidos para declarar a nulidade/inexigibilidade das Certidões de Dívida Ativa relativas à diferença de ITBI e ao IPTU de 2007, 2008 e 2009, extinguindo a execução fiscal e determinando o imediato levantamento da penhora;
• Condenação do Município embargado ao pagamento das custas processuais e honorários advocatícios (Art. 20 do CPC/1973; atualmente Art. 85, § 3º, do CPC/2015);
• Valor da causa e fechamento formal sem identificação do candidato.`,
      legalFoundations: [
        'Art. 16, inciso III e § 1º, e Art. 17 da Lei nº 6.830/1980 (LEF)',
        'Art. 32, § 1º, Art. 38 e Art. 156, I, do CTN',
        'Art. 15 do Decreto-Lei nº 57/1966 e REsp 1.112.646/SP (Tema 174 e Súmula 626 do STJ)',
        'Art. 919, § 1º, e Art. 85, § 3º, do CPC/2015 (equivalentes aos Arts. 739-A, § 1º, e 20 do CPC/1973)',
      ],
      preliminaryNotes:
        'Atualização para o 49º Exame: o STJ editou a Súmula 626 ("A incidência do IPTU sobre imóvel situado em área considerada pela lei local como urbanizável ou de expansão urbana não está condicionada à existência dos melhoramentos elencados no art. 32, § 1º, do CTN") e manteve o entendimento do Tema 174 (DL 57/66) sobre a prevalência da destinação rural. Quanto ao CPC, aplica-se hoje o Art. 919, § 1º, do CPC/2015 para efeito suspensivo nos embargos.',
      officialDocumentRef: 'Exame de Ordem Unificado 2010.2 — Padrão de Resposta FGV',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q1-key`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q1`,
      isOfficialFgv: true,
      modelAnswer: `1. Ação Judicial Mais Adequada:
A ação cabível é a **Ação de Consignação em Pagamento** de crédito tributário, com fundamento no **Art. 164, inciso III, do Código Tributário Nacional (CTN)** (e Arts. 539 e ss. do CPC/2015; à época da prova, Arts. 890 e ss. do CPC/1973). Esse dispositivo autoriza expressamente a consignação quando mais de uma pessoa jurídica de direito público exigir tributo idêntico sobre o mesmo fato gerador — hipótese configurada pela cobrança simultânea de IPTU e ITR sobre a mesma parcela do imóvel limítrofe.

2. Polo Passivo:
Devem figurar no polo passivo, em litisconsórcio passivo necessário, o **Município de Pedra Grande** (credor do IPTU — Art. 156, I, CF/88) e a **União** (credora do ITR — Art. 153, VI, CF/88).

3. Competência para Julgamento:
A competência para processar e julgar a ação é da **Justiça Federal**, por força do **Art. 109, inciso I, da Constituição Federal**, em razão da presença da União no polo passivo da demanda (observada, apenas se aplicável à comarca sem vara federal à luz de regra excepcional, a discussão sobre competência delegada prevista à época para casos específicos, embora a competência constitucional da ação ordinária/consignatória envolvendo a União seja da Justiça Federal).`,
      legalFoundations: [
        'Art. 164, inciso III, do CTN',
        'Art. 109, inciso I, Art. 153, VI, e Art. 156, I, da CF/88',
        'Arts. 539 e seguintes do CPC/2015 (Arts. 890 e seguintes do CPC/1973)',
      ],
      officialDocumentRef: 'Exame de Ordem Unificado 2010.2 — Padrão de Resposta FGV',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q2-key`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q2`,
      isOfficialFgv: true,
      modelAnswer: `1. Entendimento da Empresa:
**Sim, o entendimento da empresa Vídeo Locadora está correto.** Conforme jurisprudência pacificada pelo Supremo Tribunal Federal no RE 116.121 e consolidada na **Súmula Vinculante nº 31 do STF** (*"É inconstitucional a incidência do imposto sobre serviços de qualquer natureza - ISS sobre operações de locação de bens móveis"*), a locação de bens móveis (fitas de vídeo, DVDs e congêneres) dissociada da prestação de serviços configura obrigação de dar, e não obrigação de fazer.

Portanto, a previsão dessa atividade em lista de serviços municipal contraria o conceito constitucional de "serviços de qualquer natureza" (Art. 156, III, da CF/88) e viola o **Art. 110 do CTN**, que proíbe a lei tributária de alterar a definição, o conteúdo e o alcance de institutos, conceitos e formas de direito privado.

2. Demanda(s) Judicial(is) Cabível(is):
Como a empresa ainda não foi notificada pelo Fisco nem recolheu o tributo (inexistindo lançamento constituído ou pagamento a repetir), deve propor ação de natureza preventiva:
• **Ação Declaratória de Inexistência de Relação Jurídico-Tributária** (com pedido de tutela antecipada/provisória de urgência para suspender eventuais autuações, Art. 19, I, CPC/2015 e Art. 151, V, CTN); ou
• **Mandado de Segurança Preventivo** (com pedido de medida liminar, Art. 5º, LXIX, CF/88, Lei nº 12.016/2009 e Art. 151, IV, CTN), uma vez que a questão é exclusivamente de direito e comprovável de plano por prova pré-constituída.`,
      legalFoundations: [
        'Súmula Vinculante nº 31 do STF',
        'Art. 156, inciso III, da CF/88 e Art. 110 do CTN',
        'Art. 151, IV e V, do CTN; Lei nº 12.016/2009 e Art. 19, I, do CPC/2015',
      ],
      officialDocumentRef: 'Exame de Ordem Unificado 2010.2 — Padrão de Resposta FGV',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q3-key`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q3`,
      isOfficialFgv: true,
      modelAnswer: `A lei estadual publicada em 10/01/2010 **aplica-se apenas parcialmente** à situação descrita, havendo distinção legal entre o tributo (alíquota) e a penalidade (multa):

1. Quanto à Redução das Alíquotas (Tributo) — NÃO se aplica:
Nos termos do **Art. 144, caput, do CTN**, o lançamento reporta-se à data da ocorrência do fato gerador da obrigação tributária e rege-se pela lei então vigente, ainda que posteriormente modificada ou revogada. Assim, aos fatos geradores do ICMS ocorridos entre fevereiro/2009 e novembro/2009 aplica-se a alíquota vigente em 2009, não retroagindo a redução de alíquota prevista na lei de 10/01/2010.

2. Quanto à Redução das Multas (Infrações Fiscais) — SIM, aplica-se:
Nos termos do **Art. 106, inciso II, alínea "c", do CTN**, a lei tributária aplica-se a ato ou fato pretérito, tratando-se de ato **não definitivamente julgado**, quando lhe comine **penalidade menos severa** que a prevista na lei vigente ao tempo da sua prática (princípio da retroatividade benigna da lei tributária sancionatória). Como o contribuinte apresentou impugnação tempestiva e o processo administrativo ainda se encontra pendente de julgamento definitivo, deve incidir a nova multa reduzida prevista na lei estadual de 2010.`,
      legalFoundations: [
        'Art. 144, caput, do CTN',
        'Art. 106, inciso II, alínea "c", do CTN',
      ],
      officialDocumentRef: 'Exame de Ordem Unificado 2010.2 — Padrão de Resposta FGV',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q4-key`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q4`,
      isOfficialFgv: true,
      modelAnswer: `1. Legalidade do Diploma Legal (Parecer):
A Lei Municipal nº XYZ é **ilegal** (e inconstitucional por invasão de competência reservada à lei complementar nacional prevista no Art. 146, III, "a", da CF/88). O **Art. 9º, §§ 1º e 3º, do Decreto-Lei nº 406/1968** — recepcionado pela Constituição Federal de 1988 com status material de lei complementar e não revogado pela LC nº 116/2003 — estabelece o regime de tributação fixa do ISS para a prestação de serviços sob a forma de trabalho pessoal do próprio contribuinte (profissionais liberais, como os advogados) e para as sociedades uniprofissionais.

Dessa forma, o Município não pode, por meio de lei municipal ordinária, instituir a cobrança do ISS sobre o preço do serviço (percentual sobre os honorários profissionais recebidos) para advogados ou sociedades de advogados, afastando a sistemática da alíquota fixa prevista na norma geral nacional.

2. Medida(s) Judicial(is) para Suspender a Cobrança:
Antes do início da cobrança no exercício de 2011, o advogado poderá propor:
• **Mandado de Segurança Preventivo com pedido de medida liminar** (Art. 5º, LXIX, CF/88; Lei nº 12.016/2009; Art. 151, IV, CTN), visando à suspensão da exigibilidade do ISS calculado sobre honorários; ou
• **Ação Declaratória de Inexistência de Relação Jurídico-Tributária** (ou Ação Ordinária Declaratória) **com pedido de tutela antecipada / tutela de urgência** (Art. 151, V, CTN; Art. 300 CPC/2015 / Art. 273 CPC/1973), também apta a suspender a exigibilidade do crédito tributário.`,
      legalFoundations: [
        'Art. 9º, §§ 1º e 3º, do Decreto-Lei nº 406/1968',
        'Art. 146, III, "a", da CF/88 e Tema 918 de Repercussão Geral do STF',
        'Art. 151, IV e V, do CTN; Lei nº 12.016/2009',
      ],
      preliminaryNotes:
        'Atualização para o 49º Exame: o STF reafirmou esse entendimento no Tema 918 de Repercussão Geral (RE 940.769/RS), fixando ser inconstitucional lei municipal que estabelece impeditivos ou afasta a tributação fixa do ISS prevista no Art. 9º, §§ 1º e 3º, do DL nº 406/1968 para sociedades de advogados.',
      officialDocumentRef: 'Exame de Ordem Unificado 2010.2 — Padrão de Resposta FGV',
      updatedAt: TIMESTAMP,
    },
    {
      id: `${EXAM_ID}-q5-key`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q5`,
      isOfficialFgv: true,
      modelAnswer: `I. Prazo para Reaver os Valores Pagos Indevidamente na Esfera Federal:
Tratando-se a COFINS de tributo sujeito a lançamento por homologação cujos pagamentos ocorreram em abril/2006, julho/2006, abril/2007 e julho/2007 — ou seja, **após** a entrada em vigor da **Lei Complementar nº 118/2005** (em 09/06/2005) —, o prazo para o contribuinte pleitear a restituição ou compensação do indébito tributário é de **5 (cinco) anos contados da data do pagamento antecipado indevido**, nos termos do **Art. 168, inciso I, do CTN** c/c **Art. 3º da LC nº 118/2005** e Art. 150, § 1º, do CTN.

*(Nota de atualização: no julgamento do RE 566.621/RS em 2011, o STF confirmou em definitivo que o prazo quinquenal do Art. 3º da LC 118/2005 aplica-se integralmente a todas as ações ajuizadas após 09/06/2005, superando a antiga tese dos "5+5" do STJ).*

II. Medidas Administrativas e Judiciais Cabíveis:
• **Esfera Administrativa:** Formulação de Pedido Eletrônico de Restituição ou Declaração de Compensação perante a Secretaria da Receita Federal do Brasil por meio do sistema **PER/DCOMP**, com fundamento no **Art. 74 da Lei nº 9.430/1996** e no **Art. 170 do CTN**, após as retificações acessórias cabíveis (DCTF/DACON).
• **Esfera Judicial:**
  1. **Ação de Repetição de Indébito Tributário** (Art. 165, I, do CTN), visando à condenação da Fazenda Nacional à restituição dos valores pagos a maior (cumulável com opção pela compensação após o trânsito em julgado — Súmula 461 do STJ); ou
  2. **Mandado de Segurança** (com prova pré-constituída dos recolhimentos a maior), para declarar o direito à compensação tributária com débitos próprios administrados pela RFB, conforme **Súmula 213 do STJ**, observando-se que a compensação judicial somente pode ser efetivada após o trânsito em julgado (Art. 170-A do CTN e Súmula 212 do STJ).`,
      legalFoundations: [
        'Art. 150, § 1º, Art. 165, I, Art. 168, I, Art. 170 e Art. 170-A do CTN',
        'Art. 3º da Lei Complementar nº 118/2005 e RE 566.621/RS (STF)',
        'Art. 74 da Lei nº 9.430/1996 (PER/DCOMP)',
        'Súmulas 212, 213 e 461 do STJ',
      ],
      officialDocumentRef: 'Exame de Ordem Unificado 2010.2 — Padrão de Resposta FGV',
      updatedAt: TIMESTAMP,
    },
  ],
  criteria: [
    // Peça Prático-Profissional (soma exata = 5.00 pontos)
    {
      id: `${PIECE_ID}-crit-1`,
      examId: EXAM_ID,
      targetType: 'piece',
      targetId: PIECE_ID,
      orderIndex: 1,
      itemCode: '01',
      description: 'Endereçamento ao Juízo da Vara de Execuções Fiscais / Fazenda Pública da Comarca de Rancho Queimado e qualificação completa das partes (Livina Maria Andrade e Município de Rancho Queimado).',
      legalBasis: 'Art. 16 da Lei nº 6.830/1980 e Art. 282 CPC/73 (Art. 319 CPC/15)',
      maxPoints: 0.50,
      scoreSteps: [0, 0.25, 0.50],
    },
    {
      id: `${PIECE_ID}-crit-2`,
      examId: EXAM_ID,
      targetType: 'piece',
      targetId: PIECE_ID,
      orderIndex: 2,
      itemCode: '02',
      description: 'Identificação correta da peça (Embargos à Execução Fiscal), demonstração da garantia do juízo pela penhora e tempestividade (30 dias da intimação da penhora).',
      legalBasis: 'Art. 16, inciso III e § 1º, da Lei nº 6.830/1980 (LEF)',
      maxPoints: 0.50,
      scoreSteps: [0, 0.25, 0.50],
    },
    {
      id: `${PIECE_ID}-crit-3`,
      examId: EXAM_ID,
      targetType: 'piece',
      targetId: PIECE_ID,
      orderIndex: 3,
      itemCode: '03',
      description: 'Tese de mérito quanto ao ITBI: na arrematação judicial, a base de cálculo é o valor da arrematação (R$ 350.000,00) e não o da avaliação judicial (R$ 380.000,00), sendo inexigível a diferença.',
      legalBasis: 'Art. 38 e Art. 156, I, do CTN; Jurisprudência do STJ',
      maxPoints: 1.50,
      scoreSteps: [0, 0.75, 1.50],
    },
    {
      id: `${PIECE_ID}-crit-4`,
      examId: EXAM_ID,
      targetType: 'piece',
      targetId: PIECE_ID,
      orderIndex: 4,
      itemCode: '04',
      description: 'Tese de mérito quanto ao IPTU (2007–2009): não incidência de IPTU e sujeição ao ITR por ser o imóvel utilizado em exploração agrícola e pecuária, ainda que situado em zona urbana com melhoramentos.',
      legalBasis: 'Art. 15 do Decreto-Lei nº 57/1966 e REsp 1.112.646/SP (Tema 174/STJ)',
      maxPoints: 1.50,
      scoreSteps: [0, 0.75, 1.50],
    },
    {
      id: `${PIECE_ID}-crit-5`,
      examId: EXAM_ID,
      targetType: 'piece',
      targetId: PIECE_ID,
      orderIndex: 5,
      itemCode: '05',
      description: 'Requerimento fundamentado de atribuição de efeito suspensivo aos embargos à execução fiscal.',
      legalBasis: 'Art. 739-A, § 1º, CPC/73 (Art. 919, § 1º, CPC/15) c/c Art. 1º LEF',
      maxPoints: 0.50,
      scoreSteps: [0, 0.25, 0.50],
    },
    {
      id: `${PIECE_ID}-crit-6`,
      examId: EXAM_ID,
      targetType: 'piece',
      targetId: PIECE_ID,
      orderIndex: 6,
      itemCode: '06',
      description: 'Pedidos finais (intimação do Município para impugnação, produção de provas, procedência para desconstituir as CDAs e levantar a penhora, custas e honorários) e fechamento sem identificação.',
      legalBasis: 'Art. 17 da Lei nº 6.830/1980 e Art. 85, § 3º, CPC/15 (Art. 20 CPC/73)',
      maxPoints: 0.50,
      scoreSteps: [0, 0.25, 0.50],
    },

    // Questão 1 (soma = 1.00 ponto)
    {
      id: `${EXAM_ID}-q1-crit-a`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q1`,
      orderIndex: 1,
      itemCode: '01',
      description: 'Identificar a Ação de Consignação em Pagamento com fundamento na exigência simultânea por mais de uma pessoa jurídica de direito público.',
      legalBasis: 'Art. 164, inciso III, do CTN',
      maxPoints: 0.40,
      scoreSteps: [0, 0.20, 0.40],
    },
    {
      id: `${EXAM_ID}-q1-crit-b`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q1`,
      orderIndex: 2,
      itemCode: '02',
      description: 'Apontar o litisconsórcio passivo necessário entre a União (ITR) e o Município de Pedra Grande (IPTU).',
      legalBasis: 'Art. 153, VI, e Art. 156, I, da CF/88',
      maxPoints: 0.30,
      scoreSteps: [0, 0.15, 0.30],
    },
    {
      id: `${EXAM_ID}-q1-crit-c`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q1`,
      orderIndex: 3,
      itemCode: '03',
      description: 'Definir a competência da Justiça Federal em razão da presença da União no polo passivo.',
      legalBasis: 'Art. 109, inciso I, da CF/88',
      maxPoints: 0.30,
      scoreSteps: [0, 0.15, 0.30],
    },

    // Questão 2 (soma = 1.00 ponto)
    {
      id: `${EXAM_ID}-q2-crit-a`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q2`,
      orderIndex: 1,
      itemCode: '01',
      description: 'Confirmar que o entendimento da empresa está correto, indicando a inconstitucionalidade da incidência de ISS sobre locação de bens móveis (obrigação de dar, não de fazer).',
      legalBasis: 'Súmula Vinculante nº 31 do STF; Art. 156, III, CF/88 e Art. 110 CTN',
      maxPoints: 0.60,
      scoreSteps: [0, 0.30, 0.60],
    },
    {
      id: `${EXAM_ID}-q2-crit-b`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q2`,
      orderIndex: 2,
      itemCode: '02',
      description: 'Indicar as demandas preventivas cabíveis (Ação Declaratória de Inexistência de Relação Jurídico-Tributária ou Mandado de Segurança Preventivo), justificando pela ausência de lançamento/pagamento.',
      legalBasis: 'Art. 19, I, CPC/15; Lei nº 12.016/2009; Art. 151, IV e V, CTN',
      maxPoints: 0.40,
      scoreSteps: [0, 0.20, 0.40],
    },

    // Questão 3 (soma = 1.00 ponto)
    {
      id: `${EXAM_ID}-q3-crit-a`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q3`,
      orderIndex: 1,
      itemCode: '01',
      description: 'Esclarecer que a redução das alíquotas NÃO se aplica aos fatos geradores de 2009, pois o lançamento rege-se pela lei vigente à data do fato gerador.',
      legalBasis: 'Art. 144, caput, do CTN',
      maxPoints: 0.50,
      scoreSteps: [0, 0.25, 0.50],
    },
    {
      id: `${EXAM_ID}-q3-crit-b`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q3`,
      orderIndex: 2,
      itemCode: '02',
      description: 'Esclarecer que a redução das multas APLICA-SE retroativamente por tratar-se de ato não definitivamente julgado na esfera administrativa com penalidade menos severa.',
      legalBasis: 'Art. 106, inciso II, alínea "c", do CTN',
      maxPoints: 0.50,
      scoreSteps: [0, 0.25, 0.50],
    },

    // Questão 4 (soma = 1.00 ponto)
    {
      id: `${EXAM_ID}-q4-crit-a`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q4`,
      orderIndex: 1,
      itemCode: '01',
      description: 'Concluir pela ilegalidade/inconstitucionalidade da lei municipal ao tributar advogados sobre o preço do serviço (honorários), violando a tributação fixa assegurada por norma geral nacional.',
      legalBasis: 'Art. 9º, §§ 1º e 3º, do Decreto-Lei nº 406/1968 e Art. 146, III, "a", CF/88',
      maxPoints: 0.60,
      scoreSteps: [0, 0.30, 0.60],
    },
    {
      id: `${EXAM_ID}-q4-crit-b`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q4`,
      orderIndex: 2,
      itemCode: '02',
      description: 'Indicar o Mandado de Segurança Preventivo com pedido liminar ou Ação Declaratória com tutela antecipada para suspender a exigibilidade do tributo.',
      legalBasis: 'Art. 151, IV e V, do CTN; Lei nº 12.016/2009',
      maxPoints: 0.40,
      scoreSteps: [0, 0.20, 0.40],
    },

    // Questão 5 (soma = 1.00 ponto)
    {
      id: `${EXAM_ID}-q5-crit-a`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q5`,
      orderIndex: 1,
      itemCode: 'I',
      description: 'Apontar o prazo de 5 (cinco) anos contados do pagamento antecipado indevido para reaver os valores pagos em 2006 e 2007.',
      legalBasis: 'Art. 168, I, do CTN c/c Art. 3º da LC nº 118/2005',
      maxPoints: 0.40,
      scoreSteps: [0, 0.20, 0.40],
    },
    {
      id: `${EXAM_ID}-q5-crit-b`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q5`,
      orderIndex: 2,
      itemCode: 'II.a',
      description: 'Indicar a medida administrativa cabível: Pedido de Restituição / Declaração de Compensação via PER/DCOMP perante a Receita Federal.',
      legalBasis: 'Art. 74 da Lei nº 9.430/1996 e Art. 170 do CTN',
      maxPoints: 0.30,
      scoreSteps: [0, 0.15, 0.30],
    },
    {
      id: `${EXAM_ID}-q5-crit-c`,
      examId: EXAM_ID,
      targetType: 'question',
      targetId: `${EXAM_ID}-q5`,
      orderIndex: 3,
      itemCode: 'II.b',
      description: 'Indicar a medida judicial cabível: Ação de Repetição de Indébito Tributário e/ou Mandado de Segurança para declarar direito à compensação (após trânsito em julgado).',
      legalBasis: 'Art. 165, I, e Art. 170-A do CTN; Súmulas 213 e 461 do STJ',
      maxPoints: 0.30,
      scoreSteps: [0, 0.15, 0.30],
    },
  ],
};
