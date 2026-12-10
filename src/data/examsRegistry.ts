import { Question } from '../types/oab';
import { FULL_MOCK_EXAM_80 } from './mockExam80';
import { EXAM_47_FULL_QUESTIONS } from './exam47/exam47_full';
import { EXAM_46_FULL_QUESTIONS } from './exam46/exam46_full';
import { EXAM_45_FULL_QUESTIONS } from './exam45/exam45_full';
import { EXAM_44_FULL_QUESTIONS } from './exam44/exam44_full';
import { EXAM_43_FULL_QUESTIONS } from './exam43/exam43_full';
import { EXAM_42_FULL_QUESTIONS } from './exam42/exam42_full';
import { EXAM_40_FULL_QUESTIONS } from './exam40/exam40_full';
import { EXAM_39_FULL_QUESTIONS } from './exam39/exam39_full';
import { EXAM_38_FULL_QUESTIONS } from './exam38/exam38_full';
import { EXAM_37_FULL_QUESTIONS } from './exam37/exam37_full';
import { EXAM_36_FULL_QUESTIONS } from './exam36/exam36_full';
import { EXAM_35_FULL_QUESTIONS } from './exam35/exam35_full';
import { EXAM_34_FULL_QUESTIONS } from './exam34/exam34_full';
import { EXAM_33_FULL_QUESTIONS } from './exam33/exam33_full';
import { EXAM_32_FULL_QUESTIONS } from './exam32/exam32_full';
import { EXAM_31_FULL_QUESTIONS } from './exam31/exam31_full';
import { EXAM_30_FULL_QUESTIONS } from './exam30/exam30_full';
import { EXAM_29_FULL_QUESTIONS } from './exam29/exam29_full';
import { EXAM_28_FULL_QUESTIONS } from './exam28/exam28_full';
import { EXAM_27_FULL_QUESTIONS } from './exam27/exam27_full';
import { EXAM_26_FULL_QUESTIONS } from './exam26/exam26_full';
import { EXAM_25_FULL_QUESTIONS } from './exam25/exam25_full';
import { EXAM_24_FULL_QUESTIONS } from './exam24/exam24_full';
import { EXAM_23_FULL_QUESTIONS } from './exam23/exam23_full';
import { EXAM_22_FULL_QUESTIONS } from './exam22/exam22_full';
import { EXAM_21_FULL_QUESTIONS } from './exam21/exam21_full';
import { EXAM_20_FULL_QUESTIONS } from './exam20/exam20_full';
import { EXAM_19_FULL_QUESTIONS } from './exam19/exam19_full';
import { EXAM_18_FULL_QUESTIONS } from './exam18/exam18_full';
import { EXAM_17_FULL_QUESTIONS } from './exam17/exam17_full';
import { EXAM_16_FULL_QUESTIONS } from './exam16/exam16_full';
import { EXAM_15_FULL_QUESTIONS } from './exam15/exam15_full';
import { EXAM_14_FULL_QUESTIONS } from './exam14/exam14_full';
import { EXAM_13_FULL_QUESTIONS } from './exam13/exam13_full';
import { EXAM_12_FULL_QUESTIONS } from './exam12/exam12_full';
import { EXAM_11_FULL_QUESTIONS } from './exam11/exam11_full';
import { EXAM_10_FULL_QUESTIONS } from './exam10/exam10_full';
import { EXAM_9_FULL_QUESTIONS } from './exam9/exam9_full';
import { EXAM_8_FULL_QUESTIONS } from './exam8/exam8_full';
import { EXAM_7_FULL_QUESTIONS } from './exam7/exam7_full';
import { EXAM_6_FULL_QUESTIONS } from './exam6/exam6_full';
import { EXAM_5_FULL_QUESTIONS } from './exam5/exam5_full';
import { EXAM_2011_1_FULL_QUESTIONS } from './exam2011_1/exam2011_1_full';
import { EXAM_2010_3_FULL_QUESTIONS } from './exam2010_3/exam2010_3_full';
import { EXAM_2010_2_FULL_QUESTIONS } from './exam2010_2/exam2010_2_full';
import { EXAM_2010_1_FULL_QUESTIONS } from './exam2010_1/exam2010_1_full';

export interface AvailableExamInfo {
  id: string;
  name: string;
  edition: number;
  year: number;
  totalQuestions: number;
  description: string;
  isNew?: boolean;
}

export const AVAILABLE_EXAMS: AvailableExamInfo[] = [
  {
    id: 'oab-47',
    name: '47º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 47,
    year: 2026,
    totalQuestions: 80,
    description: 'Caderno oficial da banca FGV com 80 questões completas, fundamentação e gabarito comentado.',
    isNew: true,
  },
  {
    id: 'oab-46',
    name: '46º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 46,
    year: 2026,
    totalQuestions: 80,
    description: 'Caderno oficial do 46º Exame da banca FGV com 80 questões completas, base legal, análise do gabarito e pegadinhas da FGV.',
    isNew: true,
  },
  {
    id: 'oab-45',
    name: '45º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 45,
    year: 2025,
    totalQuestions: 80,
    description: 'Caderno oficial do 45º Exame da FGV com as 80 questões comentadas item a item, análise da pegadinha da banca e fundamentação jurídica.',
    isNew: true,
  },
  {
    id: 'oab-44',
    name: '44º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 44,
    year: 2025,
    totalQuestions: 80,
    description: 'Caderno oficial do 44º Exame da FGV (17/08/2025) com as 80 questões completas, gabarito definitivo, comentários didáticos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-43',
    name: '43º Exame de Ordem Unificado (Tipo 3 - Amarela)',
    edition: 43,
    year: 2025,
    totalQuestions: 80,
    description: 'Caderno oficial do 43º Exame da FGV (27/04/2025) Tipo 3 Amarela com as 80 questões completas, gabarito definitivo oficial, análise do gabarito, fundamentação jurídica e pegadinhas da FGV.',
    isNew: true,
  },
  {
    id: 'oab-42',
    name: '42º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 42,
    year: 2024,
    totalQuestions: 80,
    description: 'Caderno oficial do 42º Exame da FGV (01/12/2024) Tipo 1 Branca com as 80 questões completas, gabarito definitivo, análise do gabarito, fundamentação jurídica e pegadinhas da FGV.',
    isNew: true,
  },
  {
    id: 'oab-41',
    name: '41º Exame de Ordem Unificado (2024.2)',
    edition: 41,
    year: 2024,
    totalQuestions: 80,
    description: 'Prova oficial aplicada pela FGV com foco nas recentes atualizações legislativas.',
  },
  {
    id: 'oab-40',
    name: '40º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 40,
    year: 2024,
    totalQuestions: 80,
    description: 'Caderno oficial do 40º Exame da FGV (24/03/2024) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial, comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-39',
    name: '39º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 39,
    year: 2023,
    totalQuestions: 80,
    description: 'Caderno oficial do 39º Exame da FGV (19/11/2023) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 18, 49 e 63), comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-38',
    name: '38º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 38,
    year: 2023,
    totalQuestions: 80,
    description: 'Caderno oficial do 38º Exame da FGV (09/07/2023) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 45, 60 e 62), comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-37',
    name: '37º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 37,
    year: 2023,
    totalQuestions: 80,
    description: 'Caderno oficial do 37º Exame da FGV (26/02/2023) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 7 e 69), comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-36',
    name: '36º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 36,
    year: 2022,
    totalQuestions: 80,
    description: 'Caderno oficial do 36º Exame da FGV (23/10/2022) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 50 e 51), comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-35',
    name: '35º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 35,
    year: 2022,
    totalQuestions: 80,
    description: 'Caderno oficial do 35º Exame da FGV (03/07/2022) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 50 e 59), comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-34',
    name: '34º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 34,
    year: 2022,
    totalQuestions: 80,
    description: 'Caderno oficial do 34º Exame da FGV (20/02/2022) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo questão anulada 63), comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-33',
    name: '33º Exame de Ordem Unificado (Tipo 2 - Verde)',
    edition: 33,
    year: 2021,
    totalQuestions: 80,
    description: 'Caderno oficial do 33º Exame da FGV (17/10/2021) Tipo 2 Verde com as 80 questões completas, gabarito definitivo oficial (incluindo questão anulada 61), comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-32',
    name: '32º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 32,
    year: 2021,
    totalQuestions: 80,
    description: 'Caderno oficial do 32º Exame da FGV (Tipo 1 Branca) com as 80 questões completas, gabarito definitivo oficial, base legal, comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-31',
    name: '31º Exame de Ordem Unificado (Tipo 2 - Verde)',
    edition: 31,
    year: 2020,
    totalQuestions: 80,
    description: 'Caderno oficial do 31º Exame da FGV (09/02/2020) Tipo 2 Verde com as 80 questões completas, gabarito definitivo oficial, base legal, comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-30',
    name: '30º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 30,
    year: 2019,
    totalQuestions: 80,
    description: 'Caderno oficial do 30º Exame da FGV (20/10/2019) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial, base legal, comentários pedagógicos e pegadinhas da banca.',
    isNew: true,
  },
  {
    id: 'oab-29',
    name: '29º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 29,
    year: 2019,
    totalQuestions: 80,
    description: 'Caderno oficial do 29º Exame da FGV (30/06/2019) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 20 e 34), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-28',
    name: '28º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 28,
    year: 2019,
    totalQuestions: 80,
    description: 'Caderno oficial do 28º Exame da FGV (17/03/2019) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo questão anulada 37 e retificação da 47), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-27',
    name: '27º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 27,
    year: 2018,
    totalQuestions: 80,
    description: 'Caderno oficial do 27º Exame da FGV (18/11/2018) Tipo 1 Branca com as 80 questões completas, gabarito definitivo oficial (incluindo retificação da questão 1 de B para A e anulação da questão 41), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-26',
    name: '26º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 26,
    year: 2018,
    totalQuestions: 80,
    description: 'Caderno oficial do 26º Exame da FGV (05/08/2018) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-25',
    name: '25º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 25,
    year: 2018,
    totalQuestions: 80,
    description: 'Caderno oficial do 25º Exame da FGV (08/04/2018) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-24',
    name: '24º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 24,
    year: 2017,
    totalQuestions: 80,
    description: 'Caderno oficial do 24º Exame da FGV (19/11/2017) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (incluindo questão anulada 71), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-23',
    name: '23º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 23,
    year: 2017,
    totalQuestions: 80,
    description: 'Caderno oficial do 23º Exame da FGV (23/07/2017) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-22',
    name: '22º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 22,
    year: 2017,
    totalQuestions: 80,
    description: 'Caderno oficial do 22º Exame da FGV (02/04/2017) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-21',
    name: '21º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 21,
    year: 2016,
    totalQuestions: 80,
    description: 'Caderno oficial do 21º Exame da FGV (27/11/2016) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 7 e 67), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-20',
    name: '20º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 20,
    year: 2016,
    totalQuestions: 80,
    description: 'Caderno oficial do XX Exame da FGV (24/07/2016) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações na prova nacional), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-19',
    name: '19º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 19,
    year: 2016,
    totalQuestions: 80,
    description: 'Caderno oficial do XIX Exame da FGV (03/04/2016) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações, contemplando as retificações das questões 71 e 73), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-18',
    name: '18º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 18,
    year: 2015,
    totalQuestions: 80,
    description: 'Caderno oficial do XVIII Exame da FGV (29/11/2015) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações ou retificações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-17',
    name: '17º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 17,
    year: 2015,
    totalQuestions: 80,
    description: 'Caderno oficial do XVII Exame da FGV (19/07/2015) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 20 e 76), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-16',
    name: '16º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 16,
    year: 2015,
    totalQuestions: 80,
    description: 'Caderno oficial do XVI Exame da FGV (15/03/2015) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações, contemplando a retificação da questão 29 de C para B), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-15',
    name: '15º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 15,
    year: 2014,
    totalQuestions: 80,
    description: 'Caderno oficial do XV Exame da FGV (16/11/2014 - 2014.3) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial de 16/12/2014 (incluindo questões anuladas 33 e 78), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-14',
    name: '14º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 14,
    year: 2014,
    totalQuestions: 80,
    description: 'Caderno oficial do XIV Exame da FGV (03/08/2014 - 2014.2) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial de 29/08/2014 (sem anulações ou retificações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-13',
    name: '13º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 13,
    year: 2014,
    totalQuestions: 80,
    description: 'Caderno oficial do XIII Exame da FGV (13/04/2014 - 2014.1) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial de 14/05/2014 (sem anulações ou retificações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-12',
    name: '12º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 12,
    year: 2013,
    totalQuestions: 80,
    description: 'Caderno oficial do XII Exame da FGV (15/12/2013 - 2013.3) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial de 17/01/2014 (sem anulações ou retificações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-11',
    name: '11º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 11,
    year: 2013,
    totalQuestions: 80,
    description: 'Caderno oficial do XI Exame da FGV (18/08/2013 - 2013.2) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial de 17/09/2013 (incluindo questão anulada 31), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-10',
    name: '10º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 10,
    year: 2013,
    totalQuestions: 80,
    description: 'Caderno oficial do X Exame da FGV (28/04/2013 - 2013.1) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (sem anulações ou retificações na 1ª fase), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-09',
    name: '9º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 9,
    year: 2012,
    totalQuestions: 80,
    description: 'Caderno oficial do IX Exame da FGV (16/12/2012 - 2012.3) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial de 15/01/2013 (incluindo questões anuladas 3, 26 e 27), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-08',
    name: '8º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 8,
    year: 2012,
    totalQuestions: 80,
    description: 'Caderno oficial do VIII Exame da FGV (09/09/2012 - 2012.2) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial de 04/10/2012 (sem anulações), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-07',
    name: '7º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 7,
    year: 2012,
    totalQuestions: 80,
    description: 'Caderno oficial do VII Exame da FGV (27/05/2012 - 2012.1) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial de 19/06/2012 (incluindo questões anuladas 27, 29, 53 e 65), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-06',
    name: '6º Exame de Ordem Unificado (Tipo 1 - Branca)',
    edition: 6,
    year: 2012,
    totalQuestions: 80,
    description: 'Caderno oficial do VI Exame da FGV (05/02/2012 - 2011.3) Tipo 1 Branca com todas as 80 questões completas, gabarito definitivo oficial (incluindo questões anuladas 35 e 51), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-05',
    name: 'V Exame de Ordem Unificado (2011.2 - Tipo 1 Branca)',
    edition: 5,
    year: 2011,
    totalQuestions: 80,
    description: 'Quinto Exame de Ordem Unificado aplicado pela FGV em 30/10/2011 (Caderno Tipo 1 Branca), com as 80 questões completas, gabarito definitivo oficial (incluindo questão anulada 27), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-04',
    name: 'IV Exame de Ordem Unificado (2011.1 - Tipo 1 Branca)',
    edition: 4,
    year: 2011,
    totalQuestions: 80,
    description: 'Quarto Exame de Ordem Unificado aplicado pela FGV em 17/07/2011 (primeiro no formato atual de 80 questões), gabarito definitivo oficial (incluindo questões anuladas 34, 64 e 79), base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-03',
    name: 'III Exame de Ordem Unificado (2010.3 - Tipo 1 Branca)',
    edition: 3,
    year: 2011,
    totalQuestions: 100,
    description: 'Terceiro Exame de Ordem Unificado aplicado pela FGV em 14/02/2011, no formato histórico com 100 questões completas (incluindo questão anulada 94), gabarito oficial, base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-02',
    name: 'II Exame de Ordem Unificado (2010.2 - Tipo 1 Branca)',
    edition: 2,
    year: 2010,
    totalQuestions: 100,
    description: 'Primeiro Exame de Ordem Unificado aplicado pela FGV (26/09/2010), no formato histórico com 100 questões completas (incluindo questão anulada 13), gabarito oficial, base legal e comentários pedagógicos.',
    isNew: true,
  },
  {
    id: 'oab-01',
    name: 'I Exame de Ordem Unificado (2010.1 - Cespe/UnB Afonso Arinos)',
    edition: 1,
    year: 2010,
    totalQuestions: 100,
    description: 'Exame de Ordem Unificado 2010.1 aplicado pelo Cespe/UnB em 13/06/2010 (Caderno Afonso Arinos), no formato histórico com 100 questões completas (incluindo questões anuladas 2, 11, 24, 31 e 33), gabarito definitivo oficial, base legal e comentários pedagógicos.',
    isNew: true,
  },
];

export const getExamQuestions = (examId: string): Question[] => {
  if (examId === 'oab-47' || examId.includes('47')) {
    return EXAM_47_FULL_QUESTIONS;
  }
  if (examId === 'oab-46' || examId.includes('46')) {
    return EXAM_46_FULL_QUESTIONS;
  }
  if (examId === 'oab-45' || examId.includes('45')) {
    return EXAM_45_FULL_QUESTIONS;
  }
  if (examId === 'oab-44' || examId.includes('44')) {
    return EXAM_44_FULL_QUESTIONS;
  }
  if (examId === 'oab-43' || examId.includes('43')) {
    return EXAM_43_FULL_QUESTIONS;
  }
  if (examId === 'oab-42' || examId.includes('42')) {
    return EXAM_42_FULL_QUESTIONS;
  }
  if (examId === 'oab-40' || examId.includes('40')) {
    return EXAM_40_FULL_QUESTIONS;
  }
  if (examId === 'oab-39' || examId.includes('39')) {
    return EXAM_39_FULL_QUESTIONS;
  }
  if (examId === 'oab-38' || examId.includes('38')) {
    return EXAM_38_FULL_QUESTIONS;
  }
  if (examId === 'oab-37' || examId.includes('37')) {
    return EXAM_37_FULL_QUESTIONS;
  }
  if (examId === 'oab-36' || examId.includes('36')) {
    return EXAM_36_FULL_QUESTIONS;
  }
  if (examId === 'oab-35' || examId.includes('35')) {
    return EXAM_35_FULL_QUESTIONS;
  }
  if (examId === 'oab-34' || examId.includes('34')) {
    return EXAM_34_FULL_QUESTIONS;
  }
  if (examId === 'oab-33' || examId.includes('33')) {
    return EXAM_33_FULL_QUESTIONS;
  }
  if (examId === 'oab-32' || examId.includes('32')) {
    return EXAM_32_FULL_QUESTIONS;
  }
  if (examId === 'oab-31' || examId.includes('31')) {
    return EXAM_31_FULL_QUESTIONS;
  }
  if (examId === 'oab-30' || examId.includes('30')) {
    return EXAM_30_FULL_QUESTIONS;
  }
  if (examId === 'oab-29' || examId.includes('29')) {
    return EXAM_29_FULL_QUESTIONS;
  }
  if (examId === 'oab-28' || examId.includes('28')) {
    return EXAM_28_FULL_QUESTIONS;
  }
  if (examId === 'oab-27' || examId.includes('27')) {
    return EXAM_27_FULL_QUESTIONS;
  }
  if (examId === 'oab-26' || examId.includes('26')) {
    return EXAM_26_FULL_QUESTIONS;
  }
  if (examId === 'oab-25' || examId.includes('25')) {
    return EXAM_25_FULL_QUESTIONS;
  }
  if (examId === 'oab-24' || examId.includes('24')) {
    return EXAM_24_FULL_QUESTIONS;
  }
  if (examId === 'oab-23' || examId.includes('23')) {
    return EXAM_23_FULL_QUESTIONS;
  }
  if (examId === 'oab-22' || examId.includes('22')) {
    return EXAM_22_FULL_QUESTIONS;
  }
  if (examId === 'oab-21' || examId.includes('21º') || /\b21\b/.test(examId)) {
    return EXAM_21_FULL_QUESTIONS;
  }
  if (examId === 'oab-20' || examId.includes('20º') || examId.includes('XX Exame')) {
    return EXAM_20_FULL_QUESTIONS;
  }
  if (examId === 'oab-19' || examId.includes('19º') || examId.includes('XIX Exame')) {
    return EXAM_19_FULL_QUESTIONS;
  }
  if (examId === 'oab-18' || examId.includes('18º') || examId.includes('XVIII Exame')) {
    return EXAM_18_FULL_QUESTIONS;
  }
  if (examId === 'oab-17' || examId.includes('17º') || examId.includes('XVII Exame')) {
    return EXAM_17_FULL_QUESTIONS;
  }
  if (examId === 'oab-16' || examId.includes('16º') || examId.includes('XVI Exame')) {
    return EXAM_16_FULL_QUESTIONS;
  }
  if (examId === 'oab-15' || examId.includes('15º') || examId.includes('XV Exame')) {
    return EXAM_15_FULL_QUESTIONS;
  }
  if (examId === 'oab-14' || examId.includes('14º') || examId.includes('XIV Exame')) {
    return EXAM_14_FULL_QUESTIONS;
  }
  if (examId === 'oab-13' || examId.includes('13º') || examId.includes('XIII Exame')) {
    return EXAM_13_FULL_QUESTIONS;
  }
  if (examId === 'oab-12' || examId.includes('12º') || examId.includes('XII Exame')) {
    return EXAM_12_FULL_QUESTIONS;
  }
  if (examId === 'oab-11' || examId.includes('11º') || examId.includes('XI Exame')) {
    return EXAM_11_FULL_QUESTIONS;
  }
  if (examId === 'oab-10' || examId === 'oab-20-10' || examId.includes('10º') || /\bX Exame\b/.test(examId)) {
    return EXAM_10_FULL_QUESTIONS;
  }
  if (examId === 'oab-09' || examId === 'oab-9' || /(?:^|\s)9º/.test(examId) || /(?:^|\s)IX Exame\b/.test(examId)) {
    return EXAM_9_FULL_QUESTIONS;
  }
  if (examId === 'oab-08' || examId === 'oab-8' || /(?:^|\s)8º/.test(examId) || /(?:^|\s)VIII Exame\b/.test(examId)) {
    return EXAM_8_FULL_QUESTIONS;
  }
  if (examId === 'oab-07' || examId === 'oab-7' || /(?:^|\s)7º/.test(examId) || /(?:^|\s)VII Exame\b/.test(examId)) {
    return EXAM_7_FULL_QUESTIONS;
  }
  if (examId === 'oab-06' || examId === 'oab-6' || /(?:^|\s)6º/.test(examId) || /(?:^|\s)VI Exame\b/.test(examId)) {
    return EXAM_6_FULL_QUESTIONS;
  }
  if (examId === 'oab-05' || examId.includes('2011.2') || examId.includes('2011_2')) {
    return EXAM_5_FULL_QUESTIONS;
  }
  if (examId === 'oab-04' || examId.includes('2011.1') || examId.includes('2011_1') || examId === '2011') {
    return EXAM_2011_1_FULL_QUESTIONS;
  }
  if (examId === 'oab-03' || examId.includes('2010.3') || examId.includes('2010_3')) {
    return EXAM_2010_3_FULL_QUESTIONS;
  }
  if (examId === 'oab-01' || examId.includes('2010.1') || examId.includes('2010_1')) {
    return EXAM_2010_1_FULL_QUESTIONS;
  }
  if (examId === 'oab-02' || examId.includes('2010.2') || examId.includes('2010_2') || examId.includes('2010')) {
    return EXAM_2010_2_FULL_QUESTIONS;
  }
  return FULL_MOCK_EXAM_80;
};

export const getAllQuestions = (): Question[] => {
  return [
    ...EXAM_47_FULL_QUESTIONS,
    ...EXAM_46_FULL_QUESTIONS,
    ...EXAM_45_FULL_QUESTIONS,
    ...EXAM_44_FULL_QUESTIONS,
    ...EXAM_43_FULL_QUESTIONS,
    ...EXAM_42_FULL_QUESTIONS,
    ...EXAM_40_FULL_QUESTIONS,
    ...EXAM_39_FULL_QUESTIONS,
    ...EXAM_38_FULL_QUESTIONS,
    ...EXAM_37_FULL_QUESTIONS,
    ...EXAM_36_FULL_QUESTIONS,
    ...EXAM_35_FULL_QUESTIONS,
    ...EXAM_34_FULL_QUESTIONS,
    ...EXAM_33_FULL_QUESTIONS,
    ...EXAM_32_FULL_QUESTIONS,
    ...EXAM_31_FULL_QUESTIONS,
    ...EXAM_30_FULL_QUESTIONS,
    ...EXAM_29_FULL_QUESTIONS,
    ...EXAM_28_FULL_QUESTIONS,
    ...EXAM_27_FULL_QUESTIONS,
    ...EXAM_26_FULL_QUESTIONS,
    ...EXAM_25_FULL_QUESTIONS,
    ...EXAM_24_FULL_QUESTIONS,
    ...EXAM_23_FULL_QUESTIONS,
    ...EXAM_22_FULL_QUESTIONS,
    ...EXAM_21_FULL_QUESTIONS,
    ...EXAM_20_FULL_QUESTIONS,
    ...EXAM_19_FULL_QUESTIONS,
    ...EXAM_18_FULL_QUESTIONS,
    ...EXAM_17_FULL_QUESTIONS,
    ...EXAM_16_FULL_QUESTIONS,
    ...EXAM_15_FULL_QUESTIONS,
    ...EXAM_14_FULL_QUESTIONS,
    ...EXAM_13_FULL_QUESTIONS,
    ...EXAM_12_FULL_QUESTIONS,
    ...EXAM_11_FULL_QUESTIONS,
    ...EXAM_10_FULL_QUESTIONS,
    ...EXAM_9_FULL_QUESTIONS,
    ...EXAM_8_FULL_QUESTIONS,
    ...EXAM_7_FULL_QUESTIONS,
    ...EXAM_6_FULL_QUESTIONS,
    ...EXAM_5_FULL_QUESTIONS,
    ...EXAM_2011_1_FULL_QUESTIONS,
    ...EXAM_2010_3_FULL_QUESTIONS,
    ...EXAM_2010_2_FULL_QUESTIONS,
    ...EXAM_2010_1_FULL_QUESTIONS,
    ...FULL_MOCK_EXAM_80,
  ];
};

export const getQuestionsByDisciplineUnified = (discipline: string, examId?: string): Question[] => {
  if (examId) {
    const list = getExamQuestions(examId);
    return list.filter((q) => q.discipline === discipline);
  }
  // Return from 47, 46, 45, 44, 43, 42, 40, then 41
  return getAllQuestions().filter((q) => q.discipline === discipline);
};

export const findQuestionByIdAnyExam = (id: number): Question | undefined => {
  return (
    EXAM_47_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_46_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_45_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_44_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_43_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_42_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_40_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_39_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_38_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_37_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_36_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_35_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_34_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_33_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_32_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_31_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_30_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_29_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_28_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_27_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_26_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_25_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_24_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_23_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_22_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_21_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_20_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_19_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_18_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_17_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_16_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_15_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_14_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_13_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_12_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_11_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_10_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_9_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_8_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_7_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_6_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_5_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_2011_1_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_2010_3_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_2010_2_FULL_QUESTIONS.find((q) => q.id === id) ||
    EXAM_2010_1_FULL_QUESTIONS.find((q) => q.id === id) ||
    FULL_MOCK_EXAM_80.find((q) => q.id === id)
  );
};



