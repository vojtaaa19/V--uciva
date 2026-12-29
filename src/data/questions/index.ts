import type { QuizQuestion, SubjectId, TopicId } from '../../types/quiz';
import { ARYTMIE_QUESTIONS } from './arytmie';
import { HYPERTENZE_QUESTIONS } from './hypertenze';
import { ICHS_QUESTIONS } from './ichs';
import { INSUFICIENCE_QUESTIONS } from './insuficience';
import { MINULE_TESTY_QUESTIONS } from './minule_testy';
import { PEDIATRIE_QUESTIONS, PEDIATRIE_QUESTIONS_BY_TOPIC } from './pediatrie';
import { PRIMARNI_QUESTIONS, PRIMARNI_QUESTIONS_BY_TOPIC } from './primarni';
import { VYCHOVA_QUESTIONS, VYCHOVA_QUESTIONS_BY_TOPIC } from './vychova';
import { VYSETROVACI_QUESTIONS } from './vysetrovaci';

export const CARDIO_QUESTIONS: QuizQuestion[] = [
  ...ARYTMIE_QUESTIONS,
  ...HYPERTENZE_QUESTIONS,
  ...ICHS_QUESTIONS,
  ...INSUFICIENCE_QUESTIONS,
  ...VYSETROVACI_QUESTIONS,
  ...MINULE_TESTY_QUESTIONS,
];

export { PEDIATRIE_QUESTIONS, PRIMARNI_QUESTIONS, VYCHOVA_QUESTIONS };

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...CARDIO_QUESTIONS,
  ...PEDIATRIE_QUESTIONS,
  ...PRIMARNI_QUESTIONS,
  ...VYCHOVA_QUESTIONS,
];

export const QUESTIONS_BY_SUBJECT: Record<SubjectId, QuizQuestion[]> = {
  kardiologie: CARDIO_QUESTIONS,
  pediatrie: PEDIATRIE_QUESTIONS,
  primarni_pece: PRIMARNI_QUESTIONS,
  vychova_ke_zdravi: VYCHOVA_QUESTIONS,
};

export const QUESTIONS_BY_TOPIC: Record<TopicId, QuizQuestion[]> = {
  arytmie: ARYTMIE_QUESTIONS,
  hypertenze: HYPERTENZE_QUESTIONS,
  ichs: ICHS_QUESTIONS,
  insuficience: INSUFICIENCE_QUESTIONS,
  vysetrovaci: VYSETROVACI_QUESTIONS,
  minule_testy: MINULE_TESTY_QUESTIONS,
  ...PEDIATRIE_QUESTIONS_BY_TOPIC,
  ...PRIMARNI_QUESTIONS_BY_TOPIC,
  ...VYCHOVA_QUESTIONS_BY_TOPIC,
};
