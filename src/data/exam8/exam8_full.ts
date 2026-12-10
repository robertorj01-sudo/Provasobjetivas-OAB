import { Question } from '../../types/oab';
import { exam8_questions_1_10 } from './questions_1_10';
import { exam8_questions_11_20 } from './questions_11_20';
import { exam8_questions_21_30 } from './questions_21_30';
import { exam8_questions_31_40 } from './questions_31_40';
import { exam8_questions_41_50 } from './questions_41_50';
import { exam8_questions_51_60 } from './questions_51_60';
import { exam8_questions_61_70 } from './questions_61_70';
import { exam8_questions_71_80 } from './questions_71_80';

export const EXAM_8_FULL_QUESTIONS: Question[] = [
  ...exam8_questions_1_10,
  ...exam8_questions_11_20,
  ...exam8_questions_21_30,
  ...exam8_questions_31_40,
  ...exam8_questions_41_50,
  ...exam8_questions_51_60,
  ...exam8_questions_61_70,
  ...exam8_questions_71_80,
];
