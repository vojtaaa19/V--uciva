import type { QuizQuestion, VychovaTopicId } from '../../../types/quiz';
import { VKZ_NEINFEKCNI_NADORY_QUESTIONS } from './neinfekcni_nadory';
import { VKZ_SPRAVA_PROGRAMY_QUESTIONS } from './sprava_programy';
import { VKZ_VEREJNE_ZDRAVOTNICTVI_QUESTIONS } from './verejne_zdravotnictvi';
import { VKZ_ZAVISLOSTI_STRES_QUESTIONS } from './zavislosti_stres';
import { VKZ_ZDRAVI_PREVENCE_QUESTIONS } from './zdravi_prevence';
import { VKZ_ZIVOTNI_STYL_QUESTIONS } from './zivotni_styl';

export const VYCHOVA_QUESTIONS_BY_TOPIC: Record<VychovaTopicId, QuizQuestion[]> = {
  vkz_verejne_zdravotnictvi: VKZ_VEREJNE_ZDRAVOTNICTVI_QUESTIONS,
  vkz_zdravi_prevence: VKZ_ZDRAVI_PREVENCE_QUESTIONS,
  vkz_zivotni_styl: VKZ_ZIVOTNI_STYL_QUESTIONS,
  vkz_zavislosti_stres: VKZ_ZAVISLOSTI_STRES_QUESTIONS,
  vkz_neinfekcni_nadory: VKZ_NEINFEKCNI_NADORY_QUESTIONS,
  vkz_sprava_programy: VKZ_SPRAVA_PROGRAMY_QUESTIONS,
};

export const VYCHOVA_QUESTIONS: QuizQuestion[] = [
  ...VKZ_VEREJNE_ZDRAVOTNICTVI_QUESTIONS,
  ...VKZ_ZDRAVI_PREVENCE_QUESTIONS,
  ...VKZ_ZIVOTNI_STYL_QUESTIONS,
  ...VKZ_ZAVISLOSTI_STRES_QUESTIONS,
  ...VKZ_NEINFEKCNI_NADORY_QUESTIONS,
  ...VKZ_SPRAVA_PROGRAMY_QUESTIONS,
];
