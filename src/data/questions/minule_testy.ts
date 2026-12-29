import type { QuizQuestion } from '../../types/quiz';
import { MINULE_TESTY_PART1 } from './minule_testy_part1';
import { MINULE_TESTY_PART2 } from './minule_testy_part2';

export const MINULE_TESTY_QUESTIONS: QuizQuestion[] = [
  ...MINULE_TESTY_PART1,
  ...MINULE_TESTY_PART2,
];
