import type { PrimarniTopicId, QuizQuestion } from '../../../types/quiz';
import { PP_BEZNE_DG_QUESTIONS } from './bezne_dg';
import { PP_DOMACI_PECE_QUESTIONS } from './domaci_pece';
import { PP_DP_SPECIFIKA_QUESTIONS } from './dp_specifika';
import { PP_KOMUNITNI_QUESTIONS } from './komunitni';
import { PP_PALIATIVNI_QUESTIONS } from './paliativni';
import { PP_PREVENCE_CVI_QUESTIONS } from './prevence_cvi';
import { PP_PREVENCE_VPL_QUESTIONS } from './prevence_vpl';
import { PP_RANY_QUESTIONS } from './rany';

export const PRIMARNI_QUESTIONS_BY_TOPIC: Record<PrimarniTopicId, QuizQuestion[]> = {
  pp_domaci_pece: PP_DOMACI_PECE_QUESTIONS,
  pp_paliativni: PP_PALIATIVNI_QUESTIONS,
  pp_prevence_cvi: PP_PREVENCE_CVI_QUESTIONS,
  pp_komunitni: PP_KOMUNITNI_QUESTIONS,
  pp_dp_specifika: PP_DP_SPECIFIKA_QUESTIONS,
  pp_rany: PP_RANY_QUESTIONS,
  pp_prevence_vpl: PP_PREVENCE_VPL_QUESTIONS,
  pp_bezne_dg: PP_BEZNE_DG_QUESTIONS,
};

export const PRIMARNI_QUESTIONS: QuizQuestion[] = [
  ...PP_DOMACI_PECE_QUESTIONS,
  ...PP_PALIATIVNI_QUESTIONS,
  ...PP_PREVENCE_CVI_QUESTIONS,
  ...PP_KOMUNITNI_QUESTIONS,
  ...PP_DP_SPECIFIKA_QUESTIONS,
  ...PP_RANY_QUESTIONS,
  ...PP_PREVENCE_VPL_QUESTIONS,
  ...PP_BEZNE_DG_QUESTIONS,
];
