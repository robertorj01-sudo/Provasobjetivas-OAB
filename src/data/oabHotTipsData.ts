import { DisciplineType } from '../types/oab';

export type PriorityTier = 'MAXIMA' | 'ALTA' | 'MEDIA' | 'COMPLEMENTAR';

export interface MindMapBranch {
  label: string;
  children: string[];
}

export interface HotTipEntry {
  id: string;
  discipline: DisciplineType;
  priority: PriorityTier;
  title: string;
  subtitle: string;
  legalBasis: string;
  fgvTrap: string;
  comparison?: {
    leftLabel: string;
    leftText: string;
    rightLabel: string;
    rightText: string;
  };
  hotInsights: string[];
  mindMap: {
    root: string;
    branches: MindMapBranch[];
  };
  searchKeywords: string[];
  post2015Update?: boolean;
  focusTarget?: boolean;
}

export interface StudyBlockItem {
  id: string;
  dayLabel: string;
  slotLabel: string;
  discipline: DisciplineType;
  topic: string;
  legalFocus: string;
  isPost2015Reform?: boolean;
  isSecondPhaseBridge?: boolean;
}

export interface Post2015ReformItem {
  id: string;
  discipline: DisciplineType;
  lawLabel: string;
  title: string;
  whatChanged: string;
  fgvAlert: string;
  searchKeywords: string[];
}

export const GAMMA_ORIGINAL_URL =
  'https://gamma.app/docs/Dicas-quentes-para-a-prova-da-OAB-1gchshs7z8o4kv1';

export const OAB_49_EXAM_SCHEDULE = {
  targetExam: '49º Exame de Ordem Unificado',
  editalDate: '22/01/2027',
  firstPhaseDate: '09/05/2027',
  secondPhaseDate: '04/07/2027',
  secondPhaseArea: 'Direito Tributário',
  dailyHours: '3h/dia (19h às 22h)',
  previousScore: '39/80 acertos (Faltou 1 ponto)',
};

export const PRIORITY_DISCIPLINE_META: Record<
  string,
  {
    priority: PriorityTier;
    difficulty: 'Baixa' | 'Média' | 'Alta';
    topTopics: string[];
    keyArticles: string;
    trendNote: string;
  }
> = {
  'Ética Profissional': {
    priority: 'MAXIMA',
    difficulty: 'Média',
    topTopics: ['Prerrogativas do advogado', 'Honorários', 'Publicidade (Prov. 205/2021)', 'Infrações e sanções', 'Incompatibilidades e impedimentos'],
    keyArticles: 'Arts. 7º, 22 a 26, 28 a 30, 34 a 43 do EOAB (Lei 8.906/94); Arts. 39 a 47 do CED',
    trendNote: 'Mantém 8 questões fixas (10% da prova). Maior retorno por hora estudada.',
  },
  'Direito Constitucional': {
    priority: 'MAXIMA',
    difficulty: 'Alta',
    topTopics: ['Controle de constitucionalidade (ADI, ADC, ADPF)', 'Direitos e garantias fundamentais', 'Repartição de competências', 'Processo legislativo e CPIs', 'Ordem social'],
    keyArticles: 'Arts. 5º, 21 a 24, 58 §3º, 59 a 69, 102 e 103 da CF/88; Leis 9.868/99 e 9.882/99',
    trendNote: '6 questões fixas com forte cobrança de jurisprudência recente do STF em casos práticos.',
  },
  'Direito Civil': {
    priority: 'MAXIMA',
    difficulty: 'Alta',
    topTopics: ['Obrigações e contratos em espécie', 'Responsabilidade civil', 'Direitos reais e posse', 'Família e sucessões', 'Prescrição e decadência'],
    keyArticles: 'Arts. 104 a 188, 389 a 408, 927 a 954, 1.228, 1.639 e 1.829 do CC/2002',
    trendNote: '6 questões por prova com situações familiares, contratuais e sucessórias detalhadas.',
  },
  'Direito Processual Civil': {
    priority: 'MAXIMA',
    difficulty: 'Alta',
    topTopics: ['Cumprimento de sentença e execução', 'Tutelas provisórias', 'Recursos (Apelação, Agravo de Instrumento, REsp/RE)', 'Litisconsórcio e intervenção de terceiros', 'Competência e prazos'],
    keyArticles: 'Arts. 133 a 137, 294 a 311, 513 a 538, 994 a 1.044 do CPC/2015',
    trendNote: '6 questões exigindo literalidade do CPC/2015 e teses repetitivas do STJ (taxatividade mitigada).',
  },
  'Direito Penal': {
    priority: 'MAXIMA',
    difficulty: 'Alta',
    topTopics: ['Teoria do crime e excludentes', 'Crimes contra o patrimônio e dignidade sexual', 'Aplicação da pena e prescrição', 'Crimes contra a Administração Pública', 'Legislação penal especial'],
    keyArticles: 'Arts. 13 a 31, 59 a 76, 107 a 119, 155 a 180, 213 a 218-C, 312 a 327 do CP',
    trendNote: '6 questões com foco em Pacote Anticrime (estelionato condicionado, roubo) e Lei 13.718/18.',
  },
  'Direito Processual Penal': {
    priority: 'MAXIMA',
    difficulty: 'Alta',
    topTopics: ['Prisões cautelares e audiência de custódia', 'Acordo de Não Persecução Penal (ANPP)', 'Provas ilícitas e cadeia de custódia', 'Procedimento do Júri', 'Recursos (RESE, Apelação, Revisão)'],
    keyArticles: 'Arts. 28-A, 155 a 158-F, 282 a 326, 406 a 497, 581 e 593 do CPP',
    trendNote: '6 questões concentradas em nulidades, prisões pós-Lei 13.964/19 e recursos penais.',
  },
  'Direito Administrativo': {
    priority: 'ALTA',
    difficulty: 'Média',
    topTopics: ['Nova Lei de Licitações (14.133/21)', 'Improbidade (Lei 14.230/21)', 'Responsabilidade civil do Estado', 'Atos administrativos e poder de polícia', 'Agentes públicos e intervenção na propriedade'],
    keyArticles: 'Art. 37 CF/88; Lei 14.133/21; Lei 8.429/92 (alt. Lei 14.230/21); Lei 9.784/99',
    trendNote: '5 questões com transição definitiva para a Lei 14.133/21 e dolo específico na improbidade.',
  },
  'Direito Tributário': {
    priority: 'ALTA',
    difficulty: 'Média',
    topTopics: ['Limitações constitucionais (Legalidade, Anterioridade, Imunidades)', 'Crédito tributário: suspensão, extinção e exclusão', 'Responsabilidade tributária (sócios e sucessores)', 'Impostos em espécie (ICMS, ISS, IPTU, IR)', 'Ações tributárias e execução fiscal'],
    keyArticles: 'Arts. 145 a 156 CF/88; Arts. 96 a 193 do CTN; Lei 6.830/80 (LEF)',
    trendNote: '5 questões na 1ª fase que servem de alicerce direto para a 2ª Fase em Tributário.',
  },
  'Direito do Trabalho': {
    priority: 'ALTA',
    difficulty: 'Média',
    topTopics: ['Jornada, horas in itinere e teletrabalho', 'Rescisão, justa causa e acordo (art. 484-A)', 'Estabilidades provisórias e férias', 'Dano extrapatrimonial e terceirização', 'Negociado sobre legislado (arts. 611-A/B)'],
    keyArticles: 'Arts. 7º CF/88; Arts. 58 a 75-E, 129 a 145, 442 a 486, 611-A e 611-B da CLT',
    trendNote: '5 questões fortemente apoiadas na Reforma Trabalhista (Lei 13.467/17) e súmulas do TST.',
  },
  'Direito Processual do Trabalho': {
    priority: 'ALTA',
    difficulty: 'Média',
    topTopics: ['Recursos trabalhistas (RO, RR, Agravo de Petição) e depósito recursal', 'Honorários sucumbenciais e justiça gratuita', 'Audiência, revelia e exceção de incompetência', 'Rito sumaríssimo e execução trabalhista', 'Incidente de desconsideração (IDPJ)'],
    keyArticles: 'Arts. 790, 791-A, 800, 844, 852-A a 855-E, 893 a 900 da CLT',
    trendNote: '5 questões muito literais sobre CLT pós-2017 e ADI 5766 (justiça gratuita).',
  },
  'Direito Empresarial': {
    priority: 'ALTA',
    difficulty: 'Alta',
    topTopics: ['Recuperação judicial e falência (Lei 14.112/20)', 'Sociedades limitada e anônima', 'Títulos de crédito (endosso, aval, protesto)', 'Propriedade industrial e nome empresarial', 'Contratos empresariais'],
    keyArticles: 'Arts. 966 a 1.195 do CC; Lei 11.101/05; Lei 6.404/76; Lei 9.279/96',
    trendNote: '5 questões com ênfase crescente em recuperação judicial pós-Lei 14.112/20.',
  },
  'Direito Financeiro': {
    priority: 'MEDIA',
    difficulty: 'Média',
    topTopics: ['Leis orçamentárias (PPA, LDO, LOA)', 'Precatórios e RPV', 'Despesa pública e Lei de Responsabilidade Fiscal', 'Créditos adicionais (suplementar, especial, extraordinário)'],
    keyArticles: 'Arts. 100 e 163 a 169 da CF/88; LC 101/2000 (LRF); Lei 4.320/64',
    trendNote: '2 questões fixas desde o 38º Exame; excelente ponte com Direito Tributário.',
  },
  'Direito Previdenciário': {
    priority: 'MEDIA',
    difficulty: 'Média',
    topTopics: ['Segurados obrigatórios e facultativos', 'Período de graça e carência', 'Benefícios por incapacidade e aposentadorias (EC 103/19)', 'Auxílio-reclusão e pensão por morte'],
    keyArticles: 'Arts. 194 a 201 CF/88; EC 103/19; Lei 8.213/91 (arts. 11 a 26 e 74 a 80)',
    trendNote: '2 questões fixas desde o 38º Exame; leitura direta da Lei 8.213/91 resolve a maior parte.',
  },
  'Direito Eleitoral': {
    priority: 'MEDIA',
    difficulty: 'Média',
    topTopics: ['Inelegibilidades (LC 64/90 e CF art. 14)', 'Condições de elegibilidade e desincompatibilização', 'Propaganda eleitoral e abuso de poder', 'Partidos políticos e federações'],
    keyArticles: 'Arts. 14 a 17 da CF/88; LC 64/90; Lei 9.504/97',
    trendNote: '2 questões fixas desde o 38º Exame; foco em prazos de domicílio, filiação e inelegibilidade reflexa.',
  },
  'Direitos Humanos': {
    priority: 'COMPLEMENTAR',
    difficulty: 'Baixa',
    topTopics: ['Pacto de São José da Costa Rica e Corte IDH', 'Status supralegal vs. constitucional (§3º art. 5º)', 'Sistema global (ONU) e grupos vulneráveis'],
    keyArticles: 'Art. 5º §§2º e 3º CF/88; Decreto 678/92 (CADH); Decreto 4.388/02 (TPI)',
    trendNote: '2 questões por prova; alta previsibilidade com foco no sistema interamericano.',
  },
  'Direito Internacional': {
    priority: 'COMPLEMENTAR',
    difficulty: 'Média',
    topTopics: ['LINDB (elementos de conexão)', 'Extradição, deportação e expulsão (Lei 13.445/17)', 'Imunidade de jurisdição e homologação de sentença estrangeira'],
    keyArticles: 'Arts. 7º a 17 da LINDB; Lei 13.445/17 (Migração); Art. 105 I "i" CF/88',
    trendNote: '2 questões fixas; atenção à diferença entre extradição, expulsão e deportação.',
  },
  'Direito Ambiental': {
    priority: 'COMPLEMENTAR',
    difficulty: 'Baixa',
    topTopics: ['Responsabilidade civil objetiva propter rem', 'APP e Reserva Legal (Código Florestal)', 'SNUC e licenciamento ambiental (EIA/RIMA)'],
    keyArticles: 'Art. 225 CF/88; Lei 12.651/12; Lei 9.985/00; Súmulas 613, 618, 623 e 629 STJ',
    trendNote: '2 questões com alta incidência das súmulas ambientais do STJ.',
  },
  'Estatuto da Criança e do Adolescente (ECA)': {
    priority: 'COMPLEMENTAR',
    difficulty: 'Baixa',
    topTopics: ['Ato infracional e internação (máx. 3 anos)', 'Adoção, guarda e tutela', 'Autorização para viajar e medidas protetivas'],
    keyArticles: 'Arts. 39 a 52, 83 a 85, 112 a 125 do ECA (Lei 8.069/90)',
    trendNote: '2 questões fixas com cobrança literal dos prazos e vedações do ECA.',
  },
  'Direito do Consumidor': {
    priority: 'COMPLEMENTAR',
    difficulty: 'Baixa',
    topTopics: ['Fato vs. Vício do produto/serviço e prazos decadenciais/prescricionais', 'Práticas abusivas e desconsideração da PJ', 'Superendividamento e responsabilidade solidária'],
    keyArticles: 'Arts. 12 a 27, 28, 39, 54-A a 54-G do CDC (Lei 8.078/90)',
    trendNote: '2 questões objetivas; distinguir prazo de vício (art. 26) do fato/acidente (art. 27) garante pontos.',
  },
  'Filosofia do Direito': {
    priority: 'COMPLEMENTAR',
    difficulty: 'Média',
    topTopics: ['Jusnaturalismo, Positivismo (Kelsen, Hart) e Pós-positivismo (Dworkin, Alexy)', 'Justiça em Aristóteles, Kant e Rawls', 'Hermenêutica e teoria da argumentação'],
    keyArticles: 'Interpretação de excertos clássicos (Aristóteles, Kant, Bobbio, Hart, Dworkin, Habermas)',
    trendNote: '2 questões interpretativas baseadas em citações literais no enunciado.',
  },
};

export const HOT_TIPS_DECK: HotTipEntry[] = [
  {
    id: 'tip-cpc-cumprimento',
    discipline: 'Direito Processual Civil',
    priority: 'MAXIMA',
    title: 'Cumprimento de Sentença & Impugnação (CPC/2015)',
    subtitle: 'Multa de 10% + Honorários de 10%, prazo em dias úteis e efeito não suspensivo',
    legalBasis: 'Arts. 219, 513 §2º, 523 §1º e 525 do CPC/2015',
    fgvTrap:
      'A FGV troca "prazo de 15 dias úteis para pagamento voluntário" por "15 dias corridos", ou afirma que a impugnação ao cumprimento de sentença suspende automaticamente a execução.',
    comparison: {
      leftLabel: 'Cumprimento de Sentença (Art. 523/525)',
      leftText:
        'Intimação para pagar em 15 dias úteis. Sem pagamento: multa de 10% + honorários de 10%. Impugnação em 15 dias úteis após o fim do prazo de pagamento, sem garantia prévia do juízo e sem efeito suspensivo automático.',
      rightLabel: 'Execução de Título Extrajudicial (Art. 829/915)',
      rightText:
        'Citação para pagar em 3 dias úteis. Embargos à execução opostos em 15 dias úteis contados da juntada do mandado (independe de penhora), autuados em apartado.',
    },
    hotInsights: [
      'A contagem de todos os prazos processuais civis no CPC/2015 ocorre apenas em dias úteis (Art. 219).',
      'O pagamento parcial no prazo de 15 dias faz a multa de 10% e os honorários de 10% incidirem apenas sobre o saldo restante (Art. 523, §2º).',
      'A impugnação não exige garantia do juízo, mas para obter efeito suspensivo o executado precisa demonstrar relevância, risco de dano grave e garantir o juízo (Art. 525, §6º).',
      'Da decisão que rejeita a impugnação ou extingue parcialmente o cumprimento cabe Agravo de Instrumento (Art. 1.015, parágrafo único).',
    ],
    mindMap: {
      root: 'CUMPRIMENTO DE SENTENÇA DEFINITIVO',
      branches: [
        {
          label: 'Intimação do Devedor (Art. 513 §2º)',
          children: ['Via Diário da Justiça (advogado)', 'Via carta AR (sem advogado/Defensoria)', 'Prazo: 15 dias ÚTEIS para pagar'],
        },
        {
          label: 'Inadimplemento (Art. 523 §1º)',
          children: ['Multa automática de 10%', 'Honorários advocatícios de 10%', 'Mandado de penhora + protesto (Art. 517)'],
        },
        {
          label: 'Impugnação (Art. 525)',
          children: ['Prazo: 15 dias ÚTEIS subsequentes', 'Independe de penhora ou nova intimação', 'Sem efeito suspensivo automático'],
        },
      ],
    },
    searchKeywords: ['cumprimento de sentença', 'impugnação', 'multa de 10%', 'agravo de instrumento', 'tutela'],
    post2015Update: true,
    focusTarget: true,
  },
  {
    id: 'tip-cpc-recursos-tutela',
    discipline: 'Direito Processual Civil',
    priority: 'MAXIMA',
    title: 'Taxatividade Mitigada do Agravo & Estabilização da Tutela',
    subtitle: 'Tema 988 do STJ e procedimento da Tutela Antecipada Antecedente',
    legalBasis: 'Arts. 303, 304 e 1.015 do CPC/2015; Tema 988/STJ',
    fgvTrap:
      'Dizer que o rol do Art. 1.015 é absolutamente taxativo (ignorando a urgência da tese de taxatividade mitigada do STJ) ou confundir estabilização da tutela (Art. 304) com coisa julgada material.',
    comparison: {
      leftLabel: 'Tutela Antecipada Antecedente (Art. 303/304)',
      leftText:
        'Aditamento da inicial em 15 dias (ou prazo maior fixado). Se concedida e o réu não agravar, estabiliza e o processo extingue; cabe ação revisional em 2 anos, mas NÃO faz coisa julgada.',
      rightLabel: 'Tutela Cautelar Antecedente (Art. 305 a 310)',
      rightText:
        'Pedido principal formulado em 30 dias após a efetivação da medida cautelar. NÃO possui regime de estabilização autônoma.',
    },
    hotInsights: [
      'O rol do Art. 1.015 possui taxatividade mitigada pelo STJ (Tema 988): cabe Agravo de Instrumento quando houver urgência decorrente da inutilidade do julgamento da questão na apelação.',
      'Na estabilização da tutela (Art. 304), qualquer parte pode propor ação para rever, reformar ou invalidar no prazo decadencial de 2 anos.',
      'Rejeição de alegação de convenção de arbitragem admite Agravo de Instrumento (Art. 1.015, III), mas decisão sobre incompetência relativa/absoluta entra pela taxatividade mitigada se urgente.',
    ],
    mindMap: {
      root: 'TUTELAS & AGRAVO DE INSTRUMENTO',
      branches: [
        {
          label: 'Tutela de Urgência (Art. 300)',
          children: ['Probabilidade do direito + Perigo de dano', 'Antecipada (satisfativa) vs. Cautelar (assecuratória)', 'Reversibilidade como regra na antecipada'],
        },
        {
          label: 'Agravo de Instrumento (Art. 1.015)',
          children: ['Prazo de 15 dias úteis', 'Rol exemplificativo mitigado (Tema 988 STJ)', 'Cabível em tutelas, mérito parcial e execução'],
        },
      ],
    },
    searchKeywords: ['tutela', 'agravo de instrumento', 'urgência', 'estabiliza', 'competência'],
    post2015Update: true,
    focusTarget: true,
  },
  {
    id: 'tip-trabalho-reforma',
    discipline: 'Direito do Trabalho',
    priority: 'MAXIMA',
    title: 'Reforma Trabalhista: Jornada, Negociado & Rescisão',
    subtitle: 'Fim das horas in itinere, acordo rescisório e limites do Art. 611-B',
    legalBasis: 'Arts. 58 §2º, 59-A, 75-B, 484-A, 611-A e 611-B da CLT (Lei 13.467/17)',
    fgvTrap:
      'A FGV cria cenários pré-2017 com tempo de deslocamento em transporte da empresa ou redução de intervalo intrajornada por norma coletiva, testando se o candidato conhece a CLT atual.',
    comparison: {
      leftLabel: 'Acordo Rescisório (Art. 484-A CLT)',
      leftText:
        'Aviso prévio indenizado pela metade (50%); multa do FGTS pela metade (20%); saque de até 80% do FGTS; SEM direito ao seguro-desemprego.',
      rightLabel: 'Culpa Recíproca (Art. 484 CLT / Súm. 14 TST)',
      rightText:
        '50% do aviso prévio, 50% do 13º salário, 50% das férias proporcionais + 1/3, multa de 20% do FGTS; SEM seguro-desemprego.',
    },
    hotInsights: [
      'Horas in itinere foram extintas: o tempo despendido até a efetiva ocupação do posto de trabalho não é computado na jornada (Art. 58, §2º).',
      'Convenção ou acordo coletivo prevalece sobre a lei no Art. 611-A (ex.: intervalo intrajornada mínimo de 30 min para jornadas > 6h; banco de horas anual), mas NUNCA pode suprimir normas do Art. 611-B (FGTS, 13º, férias, saúde e segurança).',
      'Teletrabalho (Arts. 75-A a 75-F): comparecimento eventual ou habitual às dependências da empresa não descaracteriza o regime de teletrabalho.',
      'Gestante tem estabilidade provisória mesmo na gravidez confirmada no curso do aviso prévio (Art. 391-A CLT) e em contrato por prazo determinado (Súmula 244, III, TST).',
    ],
    mindMap: {
      root: 'REFORMA TRABALHISTA NA FGV',
      branches: [
        {
          label: 'Jornada & Teletrabalho',
          children: ['Sem horas in itinere (Art. 58 §2º)', '12x36 por acordo individual escrito (Art. 59-A)', 'Teletrabalho por produção ou tarefa sem controle'],
        },
        {
          label: 'Negociado vs. Legislado',
          children: ['Art. 611-A: intervalo mín. 30 min e banco anual', 'Art. 611-B: FGTS, 13º e saúde são irredutíveis', 'Ultratividade vedada (Art. 614 §3º)'],
        },
        {
          label: 'Extinção do Contrato',
          children: ['Acordo Art. 484-A: 20% FGTS + saque 80%', 'Sem seguro-desemprego no acordo', 'Fim da homologação sindical obrigatória'],
        },
      ],
    },
    searchKeywords: ['reforma trabalhista', 'teletrabalho', 'acordo', 'aviso prévio', 'jornada', 'estabilidade'],
    post2015Update: true,
    focusTarget: true,
  },
  {
    id: 'tip-proc-trabalho-recursos',
    discipline: 'Direito Processual do Trabalho',
    priority: 'MAXIMA',
    title: 'Justiça Gratuita, Honorários, IDPJ & Recursos na CLT',
    subtitle: 'Impacto da ADI 5766, prazo unificado de 8 dias úteis e Rito Sumaríssimo',
    legalBasis: 'Arts. 775, 790 §3º, 791-A, 800, 844, 855-A e 893 a 900 da CLT; ADI 5766/STF',
    fgvTrap:
      'Cobrar condenação executável de beneficiário da justiça gratuita em honorários sucumbenciais (inconstitucional pela ADI 5766) ou afirmar que o depósito recursal incide igual para ME/EPP e entidades filantrópicas.',
    comparison: {
      leftLabel: 'Depósito Recursal — Redução 50% (Art. 899 §9º)',
      leftText: 'Entidades sem fins lucrativos, empregadores domésticos, MEI, Microempresas (ME) e Empresas de Pequeno Porte (EPP).',
      rightLabel: 'Depósito Recursal — Isenção Total (Art. 899 §10º)',
      rightText: 'Beneficiários da justiça gratuita, entidades filantrópicas e empresas em recuperação judicial.',
    },
    hotInsights: [
      'Todos os prazos na CLT são contados em dias ÚTEIS (Art. 775, CLT), e o prazo padrão dos recursos trabalhistas é de 8 dias úteis (exceto Embargos de Declaração: 5 dias úteis; Recurso Extraordinário: 15 dias).',
      'Beneficiário da justiça gratuita (salário <= 40% do teto RGPS ou prova de insuficiência): pela ADI 5766 do STF, é inconstitucional deduzir honorários sucumbenciais/periciais de créditos obtidos no mesmo ou em outro processo — fica em condição suspensiva por 2 anos.',
      'Exceção de incompetência territorial (Art. 800): apresentada em peça própria no prazo de 5 dias a contar da notificação, antes da audiência, suspendendo o processo.',
      'No Rito Sumaríssimo (até 40 salários mínimos), pedidos devem ser certos e determinados com indicação de valor; não cabe citação por edital e o máximo é de 2 testemunhas por parte.',
    ],
    mindMap: {
      root: 'PROCESSO DO TRABALHO PÓS-2017',
      branches: [
        {
          label: 'Custas, Justiça Gratuita & Honorários',
          children: ['Honorários de 5% a 15% (Art. 791-A)', 'ADI 5766: não desconta de crédito do hipossuficiente', 'Ausência do autor gera custas salvo motivo justo (Art. 844 §2º)'],
        },
        {
          label: 'Recursos (Prazo 8 dias úteis)',
          children: ['RO (8d) / RR (8d) / Agravo Petição (8d)', 'Agravo de Instrumento: destranca recurso (8d)', 'Embargos de Declaração: 5 dias úteis'],
        },
      ],
    },
    searchKeywords: ['recurso ordinário', 'depósito recursal', 'justiça gratuita', 'sumaríssimo', 'incompetência'],
    post2015Update: true,
    focusTarget: true,
  },
  {
    id: 'tip-penal-anticrime',
    discipline: 'Direito Penal',
    priority: 'MAXIMA',
    title: 'Pacote Anticrime, Estelionato & Crimes Sexuais',
    subtitle: 'Representação no estelionato (Art. 171 §5º), roubo majorado e importunação sexual',
    legalBasis: 'Arts. 157 §2º-A/B, 171 §5º, 215-A e 217-A do CP (Leis 13.718/18 e 13.964/19)',
    fgvTrap:
      'Classificar beijo roubado/toque sem violência grave como estupro em vez de importunação sexual (Art. 215-A), ou tratar estelionato simples contra maior de 18 e capaz como ação pública incondicionada.',
    comparison: {
      leftLabel: 'Estupro vs. Importunação Sexual (Art. 213 vs. 215-A)',
      leftText:
        'Importunação sexual (Art. 215-A): praticar ato libidinoso sem anuência e SEM violência ou grave ameaça (pena 1 a 5 anos). Com violência/grave ameaça ou contra <14 anos: Estupro (213) ou Estupro de Vulnerável (217-A).',
      rightLabel: 'Ação Penal no Estelionato (Art. 171 §5º CP)',
      rightText:
        'Regra: Pública CONDICIONADA à representação. Exceções (Incondicionada): contra Administração Pública, criança/adolescente, pessoa com deficiência mental ou maior de 70 anos/incapaz.',
    },
    hotInsights: [
      'Ação penal nos crimes contra a dignidade sexual (Arts. 213 a 218-C): desde a Lei 13.718/18, TODOS são de ação penal pública INCONDICIONADA.',
      'Roubo (Art. 157): emprego de arma branca voltou a majorar a pena (1/3 até metade, Art. 157, §2º, VII); emprego de arma de fogo de uso permitido aumenta de 2/3 (§2º-A, I); uso restrito ou proibido dobra a pena (§2º-B).',
      'Furto com fraude eletrônica (Art. 155, §4º-B): distingue-se do estelionato porque no furto mediante fraude a vítima não entrega o bem voluntariamente — o agente subtrai sem consentimento (ex.: invasão de conta bancária via aplicativo).',
      'Prescrição após Pacote Anticrime: enquanto pender embargos de declaração ou recursos aos Tribunais Superiores inadmissíveis, NÃO corre a prescrição (Art. 116, III, CP).',
    ],
    mindMap: {
      root: 'ATUALIZAÇÕES PENAIS NA FGV',
      branches: [
        {
          label: 'Estelionato & Fraude (Arts. 171 e 155)',
          children: ['Art. 171 §5º: condicionada à representação', 'Incondicionada: Adm. Pública, menor, PCD, >70 anos', 'Furto eletrônico (Art. 155 §4º-B): subtração digital'],
        },
        {
          label: 'Dignidade Sexual (Lei 13.718/18)',
          children: ['Ação sempre pública incondicionada', 'Art. 215-A: importunação (sem violência)', 'Art. 217-A §5º: irrelevante consentimento <14 anos'],
        },
        {
          label: 'Roubo & Prescrição (Lei 13.964/19)',
          children: ['Arma branca: +1/3 a 1/2 | Fogo: +2/3 | Restrita: 2x', 'Art. 116: suspensão nos recursos inadmissíveis'],
        },
      ],
    },
    searchKeywords: ['estelionato', 'roubo', 'estupro', 'importunação', 'prescrição', 'furto'],
    post2015Update: true,
    focusTarget: true,
  },
  {
    id: 'tip-proc-penal-anpp-prisoes',
    discipline: 'Direito Processual Penal',
    priority: 'MAXIMA',
    title: 'ANPP, Prisões Cautelares & Cadeia de Custódia',
    subtitle: 'Requisitos do Art. 28-A, revisão da preventiva a cada 90 dias e nulidades probatórias',
    legalBasis: 'Arts. 28-A, 158-A a 158-F, 310, 311, 312 e 316 parágrafo único do CPP',
    fgvTrap:
      'Afirmar que o juiz pode decretar prisão preventiva de ofício na investigação ou no processo (proibido pela Lei 13.964/19), ou conceder ANPP em crime cometido com violência/grave ameaça ou violência doméstica.',
    comparison: {
      leftLabel: 'ANPP — Acordo de Não Persecução Penal (Art. 28-A CPP)',
      leftText:
        'Não é caso de arquivamento + confissão formal e circunstanciada + infração sem violência/grave ameaça + pena mínima < 4 anos. Vedado em violência doméstica/contra mulher por razão de sexo, reincidente e benefício nos últimos 5 anos.',
      rightLabel: 'Transação Penal (Art. 76 Lei 9.099/95)',
      rightText:
        'Infrações de menor potencial ofensivo (pena máxima <= 2 anos). NÃO exige confissão do fato e cabe antes do oferecimento da denúncia no JECRIM.',
    },
    hotInsights: [
      'O juiz NÃO pode decretar prisão preventiva de ofício em nenhuma fase (nem no inquérito, nem na ação penal — Arts. 282 §2º e 311 CPP); exige requerimento do MP, querelante, assistente ou representação da autoridade policial.',
      'A prisão preventiva deve ser revisada a cada 90 dias pelo órgão emissor, sob pena de se tornar ilegal (Art. 316, parágrafo único), embora o STF entenda que o prazo não gera soltura automática sem reexame.',
      'Audiência de custódia em até 24h da prisão em flagrante (Art. 310 CPP); se o juiz verificar legítima defesa evidente na audiência, concede liberdade provisória sem fiança.',
      'Na revisão criminal (Art. 621 CPP), é vedada a reformatio in pejus e NÃO há prazo decadencial (pode ser ajuizada inclusive após extinção da pena ou morte do condenado).',
    ],
    mindMap: {
      root: 'PROCESSO PENAL PÓS-ANTICRIME',
      branches: [
        {
          label: 'ANPP (Art. 28-A CPP)',
          children: ['Pena mínima < 4 anos (c/ causas aumento/diminuição)', 'Sem violência/grave ameaça + Confissão formal', 'Vedado em Maria da Penha e habitualidade'],
        },
        {
          label: 'Prisões Cautelares',
          children: ['Sem decretação de ofício pelo juiz (Art. 311)', 'Revisão obrigatória a cada 90 dias (Art. 316)', 'Custódia em 24h (Art. 310)'],
        },
        {
          label: 'Cadeia de Custódia & Recursos',
          children: ['Vestígio: reconhecimento a descarte (Arts. 158-A/F)', 'RESE (Art. 581): 5 dias | Apelação (Art. 593): 5 dias'],
        },
      ],
    },
    searchKeywords: ['preventiva', 'flagrante', 'acordo de não persecução', 'custódia', 'recurso em sentido estrito', 'júri'],
    post2015Update: true,
    focusTarget: true,
  },
  {
    id: 'tip-etica-campeao',
    discipline: 'Ética Profissional',
    priority: 'MAXIMA',
    title: 'Ética: Prerrogativas, Publicidade (Prov. 205/21) & Sanções',
    subtitle: 'Os 8 pontos mais previsíveis do Exame: sigilo, incompatibilidade, honorários e TED',
    legalBasis: 'Arts. 7º, 22 a 30 e 34 a 43 do EOAB; Provimento CFOAB 205/2021',
    fgvTrap:
      'Confundir incompatibilidade (proibição total, ex.: juiz, delegado, gerente de banco) com impedimento (proibição parcial contra o ente remunerador, ex.: vereador, procurador público).',
    comparison: {
      leftLabel: 'Incompatibilidade (Art. 28 EOAB)',
      leftText: 'Proibição TOTAL de advogar. Ex.: chefes do Executivo, membros do Judiciário/MP, policiais, auditores fiscais e gerentes/diretores de instituições financeiras.',
      rightLabel: 'Impedimento (Art. 30 EOAB)',
      rightText: 'Proibição PARCIAL. Servidores da Adm. Direta/Indireta não podem advogar contra a Fazenda que os remunera; membros do Legislativo não podem advogar contra/a favor de pessoas jurídicas de direito público.',
    },
    hotInsights: [
      'A inviolabilidade do escritório de advocacia exige mandado judicial específico e pormenorizado, cumprido na presença de representante da OAB; vedada apreensão de documentos de clientes não investigados (Art. 7º, II e §6º).',
      'Publicidade profissional (Provimento 205/2021): permite impulsionamento pago de conteúdo informativo e uso de redes sociais, vedada mercantilização, promessa de resultado ou captação ativa de clientela.',
      'Penas disciplinares: Censura (ex.: assinar peça que não redigiu), Suspensão (ex.: reter autos abusivamente, locupletar-se às custas do cliente — 30 dias a 12 meses, ou até prestar contas/pagar dívida), Exclusão (3 faltas de suspensão ou crime infamante, por 2/3 do Conselho Seccional).',
      'Prescrição da pretensão punitiva da OAB: 5 anos da constatação oficial do fato, ou 3 anos de paralisação do processo disciplinar pendente de despacho/julgamento.',
    ],
    mindMap: {
      root: 'ÉTICA PROFISSIONAL (8 QUESTÕES)',
      branches: [
        {
          label: 'Prerrogativas (Art. 7º)',
          children: ['Sala de Estado-Maior até trânsito em julgado', 'Acesso a autos de inquérito findos/em andamento (Súm. Vinc. 14)', 'Comunicação reservada com cliente preso sem procuração'],
        },
        {
          label: 'Exercício & Incompatibilidades',
          children: ['Incompatibilidade = proibição total (Art. 28)', 'Impedimento = proibição parcial (Art. 30)', 'Estagiário: atos em conjunto ou isolados específicos (Art. 29 RGOAB)'],
        },
        {
          label: 'Honorários & Sanções',
          children: ['Pagamento padrão: 1/3 início, 1/3 decisão, 1/3 final', 'Prescrição cobrança honorários: 5 anos (Art. 25)', 'Exclusão exige quórum de 2/3 do Conselho Seccional'],
        },
      ],
    },
    searchKeywords: ['prerrogativa', 'honorários', 'incompatível', 'impedido', 'censura', 'suspensão', 'publicidade'],
  },
  {
    id: 'tip-tributario-ponte-2fase',
    discipline: 'Direito Tributário',
    priority: 'ALTA',
    title: 'Tributário (Ponte 1ª → 2ª Fase): Princípios, Crédito & Execução',
    subtitle: 'Anterioridades, Súmula 436 STJ, decadência vs. prescrição e ações tributárias',
    legalBasis: 'Arts. 150 CF/88; Arts. 151, 156, 173, 174 e 175 do CTN; Lei 6.830/80',
    fgvTrap:
      'Misturar tributos sujeitos apenas à anterioridade nonagesimal (IPI, contribuições sociais do art. 195 §6º) com aqueles sujeitos apenas à anual (IR, base de cálculo de IPTU/IPVA), ou confundir suspensão (151) com exclusão (175).',
    comparison: {
      leftLabel: 'Suspensão da Exigibilidade (Art. 151 CTN — "MODECOPA")',
      leftText: 'Moratória, Depósito integral, Reclamações/recursos administrativos, Concessão de liminar em MS ou tutela antecipada, Parcelamento.',
      rightLabel: 'Exclusão do Crédito Tributário (Art. 175 CTN)',
      rightText: 'Apenas Isenção e Anistia (dependem de lei específica; não dispensam cumprimento de obrigações acessórias).',
    },
    hotInsights: [
      'Exceções à anterioridade anual e nonagesimal ao mesmo tempo: II, IE, IOF, Imposto Extraordinário de Guerra (IEG) e Empréstimo Compulsório de guerra/calamidade.',
      'Exceção APENAS à anterioridade anual (respeita 90 dias): IPI, Contribuições da Seguridade Social (Art. 195 §6º) e restabelecimento de alíquota de CIDE-combustíveis e ICMS-combustíveis.',
      'Exceção APENAS à nonagesimal (vale no dia 1º de janeiro seguinte): Imposto de Renda e alteração da base de cálculo do IPVA e do IPTU.',
      'Ponte direta para a 2ª Fase em Tributário: antes de lançar, cabe Declaratória ou MS preventivo; após lançamento sem execução, Anulatória ou MS; após Execução Fiscal (LEF), Embargos à Execução (30 dias garantido o juízo) ou Exceção de Pré-Executividade (matéria de ordem pública sem dilação probatória).',
    ],
    mindMap: {
      root: 'DIREITO TRIBUTÁRIO ESTRATÉGICO',
      branches: [
        {
          label: 'Limitações & Imunidades (Art. 150 CF)',
          children: ['Legalidade (exceções: II, IE, IPI, IOF via Decreto)', 'Anterioridade Anual vs. 90 dias', 'Imunidade recíproca abrange autarquias e ECT'],
        },
        {
          label: 'Crédito Tributário (CTN)',
          children: ['Decadência: 5 anos (Art. 173 I vs. 150 §4º)', 'Prescrição: 5 anos da constituição definitiva (Art. 174)', 'Súmula 436 STJ: entrega de DCTF constitui o crédito'],
        },
        {
          label: 'Peças da 2ª Fase na Prática',
          children: ['Sem lançamento -> Declaratória / MS', 'Com lançamento -> Anulatória / Repetição Indébito', 'Com Execução Fiscal -> Embargos (30d) ou EPE'],
        },
      ],
    },
    searchKeywords: ['anterioridade', 'imunidade', 'decadência', 'prescrição', 'crédito tributário', 'execução fiscal', 'iptu'],
  },
];

export const POST_2015_REFORMS: Post2015ReformItem[] = [
  {
    id: 'ref-cpc-2015',
    discipline: 'Direito Processual Civil',
    lawLabel: 'Lei 13.105/2015 (CPC/2015)',
    title: 'Dias úteis, Tutela Estabilizada, IDPJ e Taxatividade Mitigada',
    whatChanged:
      'Substituiu prazos corridos por dias úteis (Art. 219), criou o Incidente de Desconsideração da PJ (Arts. 133-137), unificou a maioria dos prazos recursais em 15 dias úteis (exceto ED em 5 dias) e instituiu a tutela antecedente estabilizável (Art. 304).',
    fgvAlert:
      'Questões sobre contagem de prazo em feriados forenses, ausência de juízo de admissibilidade na 1ª instância na apelação (Art. 1.010 §3º) e rol do Art. 1.015 (Tema 988 STJ).',
    searchKeywords: ['cumprimento', 'apelação', 'agravo', 'desconsideração', 'prazo'],
  },
  {
    id: 'ref-clt-2017',
    discipline: 'Direito do Trabalho',
    lawLabel: 'Lei 13.467/2017 (Reforma Trabalhista)',
    title: 'Fim das horas in itinere, Acordo Rescisório e Negociado sobre Legislado',
    whatChanged:
      'Extinguiu horas in itinere (Art. 58 §2º), criou a rescisão consensual (Art. 484-A), regulou o teletrabalho (Art. 75-B), delimitou o dano extrapatrimonial e detalhou o que pode (Art. 611-A) e não pode (Art. 611-B) ser negociado coletivamente.',
    fgvAlert:
      'Cuidado com o grupo econômico por coordenação (exige interesse integrado e atuação conjunta, Art. 2º §3º) e com o tempo à disposição na empresa para troca de uniforme/higiene.',
    searchKeywords: ['teletrabalho', 'grupo econômico', 'acordo', 'férias', 'jornada'],
  },
  {
    id: 'ref-proc-trab-2017',
    discipline: 'Direito Processual do Trabalho',
    lawLabel: 'Lei 13.467/2017 + ADI 5766/STF',
    title: 'Prazos em dias úteis, Honorários, Justiça Gratuita e Transcendência',
    whatChanged:
      'Prazos passaram a ser em dias úteis (Art. 775), introduziu honorários sucumbenciais de 5% a 15% (Art. 791-A), exigiu indicação de valor na inicial ordinária (Art. 840 §1º) e isentou entidades filantrópicas/recuperação judicial do depósito recursal (Art. 899 §10).',
    fgvAlert:
      'Pela ADI 5766 do STF, é vedado executar ou compensar honorários advocatícios/periciais com créditos trabalhistas de beneficiário da justiça gratuita.',
    searchKeywords: ['honorários', 'justiça gratuita', 'depósito recursal', 'exceção'],
  },
  {
    id: 'ref-penal-2018-2019',
    discipline: 'Direito Penal',
    lawLabel: 'Leis 13.718/2018 e 13.964/2019 (Pacote Anticrime)',
    title: 'Importunação Sexual, Estelionato Condicionado e Progressão de Regime',
    whatChanged:
      'Tornou todos os crimes sexuais de ação pública incondicionada, criou o Art. 215-A (importunação sexual), passou o estelionato para ação condicionada à representação (Art. 171 §5º) e substituiu frações de progressão na LEP por percentuais de 16% a 70%.',
    fgvAlert:
      'A progressão de regime mais severa do Pacote Anticrime não retroage para crimes anteriores a 23/01/2020 (irretroatividade da lex gravior).',
    searchKeywords: ['estelionato', 'importunação', 'roubo', 'progressão', 'pena'],
  },
  {
    id: 'ref-cpp-2019',
    discipline: 'Direito Processual Penal',
    lawLabel: 'Lei 13.964/2019 (Pacote Anticrime no CPP)',
    title: 'ANPP, Vedação à Prisão de Ofício e Cadeia de Custódia',
    whatChanged:
      'Instituiu o Acordo de Não Persecução Penal (Art. 28-A), vedou ao juiz decretar prisão preventiva de ofício (Arts. 282 §2º e 311), impôs revisão da preventiva a cada 90 dias (Art. 316) e positivou a cadeia de custódia (Arts. 158-A a 158-F).',
    fgvAlert:
      'O STJ e o STF consolidaram que o ANPP aplica-se a processos em curso sem trânsito em julgado para fatos anteriores, desde que requeridos na primeira oportunidade.',
    searchKeywords: ['preventiva', 'flagrante', 'audiência de custódia', 'prova'],
  },
];

export const WEEKLY_3H_STUDY_PLAN: StudyBlockItem[] = [
  {
    id: 'plan-mon',
    dayLabel: 'Segunda-feira',
    slotLabel: '19h00 – 22h00 (3h)',
    discipline: 'Direito Processual Civil',
    topic: 'CPC/2015: Tutelas Provisórias, Cumprimento de Sentença e Recursos',
    legalFocus: 'Arts. 294–311, 513–538 e 994–1.044 do CPC/2015 + Tema 988 STJ',
    isPost2015Reform: true,
  },
  {
    id: 'plan-tue',
    dayLabel: 'Terça-feira',
    slotLabel: '19h00 – 22h00 (3h)',
    discipline: 'Direito Penal',
    topic: 'Teoria do Crime, Aplicação da Pena e Pacote Anticrime / Crimes Sexuais',
    legalFocus: 'Arts. 13–31, 59–76, 155–180 e 213–218-C do CP (Leis 13.718/18 e 13.964/19)',
    isPost2015Reform: true,
  },
  {
    id: 'plan-wed',
    dayLabel: 'Quarta-feira',
    slotLabel: '19h00 – 22h00 (3h)',
    discipline: 'Direito do Trabalho',
    topic: 'Reforma Trabalhista: Jornada, Teletrabalho, Negociado e Rescisão',
    legalFocus: 'Arts. 58–75-F, 484-A, 611-A e 611-B da CLT (Lei 13.467/17)',
    isPost2015Reform: true,
  },
  {
    id: 'plan-thu',
    dayLabel: 'Quinta-feira',
    slotLabel: '19h00 – 22h00 (3h)',
    discipline: 'Direito Processual Penal',
    topic: 'Prisões Cautelares, ANPP, Cadeia de Custódia, Júri e Recursos',
    legalFocus: 'Arts. 28-A, 158-A–F, 282–326 e 581–593 do CPP',
    isPost2015Reform: true,
  },
  {
    id: 'plan-fri',
    dayLabel: 'Sexta-feira',
    slotLabel: '19h00 – 22h00 (3h)',
    discipline: 'Direito Processual do Trabalho',
    topic: 'Prazos em Dias Úteis, Justiça Gratuita (ADI 5766), IDPJ e Recursos',
    legalFocus: 'Arts. 775, 790–791-A, 800, 844, 855-A e 893–900 da CLT',
    isPost2015Reform: true,
  },
  {
    id: 'plan-sat',
    dayLabel: 'Sábado',
    slotLabel: 'Bloco Integrado (3h)',
    discipline: 'Direito Tributário',
    topic: 'Ponte 1ª → 2ª Fase Tributário + Manutenção em Ética, Constitucional e Civil',
    legalFocus: 'CF Arts. 150–156 + CTN Arts. 113–193 + Lei 6.830/80 + EOAB Art. 7º',
    isSecondPhaseBridge: true,
  },
  {
    id: 'plan-sun',
    dayLabel: 'Domingo',
    slotLabel: 'Simulado & Revisão (3h)',
    discipline: 'Ética Profissional',
    topic: 'Simulado Cronometrado (40Q/80Q) + Análise do Caderno de Erros FGV',
    legalFocus: 'Revisão espaçada dos erros da semana + leitura dirigida de Lei Seca',
  },
];
