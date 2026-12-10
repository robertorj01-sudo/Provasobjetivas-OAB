import { Question } from '../../types/oab';
import { exam22_questions_1_10 } from './questions_1_10';
import { exam22_questions_11_20 } from './questions_11_20';
import { exam22_questions_21_30 } from './questions_21_30';
import { exam22_questions_31_40 } from './questions_31_40';
import { exam22_questions_41_50 } from './questions_41_50';
import { exam22_questions_51_60 } from './questions_51_60';
import { exam22_questions_61_70 } from './questions_61_70';
import { exam22_questions_71_80 } from './questions_71_80';

export const EXAM_22_FULL_QUESTIONS: Question[] = [
  ...exam22_questions_1_10,
  ...exam22_questions_11_20,
  ...exam22_questions_21_30,
  ...exam22_questions_31_40,
  ...exam22_questions_41_50,
  ...exam22_questions_51_60,
  ...exam22_questions_61_70,
  ...exam22_questions_71_80,
];
