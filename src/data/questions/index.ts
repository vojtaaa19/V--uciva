import type { QuizQuestion, TopicId } from '../../types/quiz';
import { ARYTMIE_QUESTIONS } from './arytmie';
import { HYPERTENZE_QUESTIONS } from './hypertenze';
import { ICHS_QUESTIONS } from './ichs';
import { INSUFICIENCE_QUESTIONS } from './insuficience';
import { VYSETROVACI_QUESTIONS } from './vysetrovaci';

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...ARYTMIE_QUESTIONS,
  ...HYPERTENZE_QUESTIONS,
  ...ICHS_QUESTIONS,
  ...INSUFICIENCE_QUESTIONS,
  ...VYSETROVACI_QUESTIONS,
];

export const QUESTIONS_BY_TOPIC: Record<TopicId, QuizQuestion[]> = {
  arytmie: ARYTMIE_QUESTIONS,
  hypertenze: HYPERTENZE_QUESTIONS,
  ichs: ICHS_QUESTIONS,
  insuficience: INSUFICIENCE_QUESTIONS,
  vysetrovaci: VYSETROVACI_QUESTIONS,
};
