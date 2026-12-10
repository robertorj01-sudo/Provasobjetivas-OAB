import { Question } from '../../types/oab';
import { exam23_questions_1_10 } from './questions_1_10';
import { exam23_questions_11_20 } from './questions_11_20';
import { exam23_questions_21_30 } from './questions_21_30';
import { exam23_questions_31_40 } from './questions_31_40';
import { exam23_questions_41_50 } from './questions_41_50';
import { exam23_questions_51_60 } from './questions_51_60';
import { exam23_questions_61_70 } from './questions_61_70';
import { exam23_questions_71_80 } from './questions_71_80';

export const EXAM_23_FULL_QUESTIONS: Question[] = [
  ...exam23_questions_1_10,
  ...exam23_questions_11_20,
  ...exam23_questions_21_30,
  ...exam23_questions_31_40,
  ...exam23_questions_41_50,
  ...exam23_questions_51_60,
  ...exam23_questions_61_70,
  ...exam23_questions_71_80,
];
