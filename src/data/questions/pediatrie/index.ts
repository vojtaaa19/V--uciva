import type { PediatrieTopicId, QuizQuestion } from '../../../types/quiz';
import { PED_DYCHACI_QUESTIONS } from './dychaci';
import { PED_ENDOKRINO_QUESTIONS } from './endokrino';
import { PED_GIT_QUESTIONS } from './git';
import { PED_HOSPITALIZACE_QUESTIONS } from './hospitalizace';
import { PED_KVS_KREV_QUESTIONS } from './kvs_krev';
import { PED_LEDVINY_QUESTIONS } from './ledviny';
import { PED_NOVOROZENEC_QUESTIONS } from './novorozenec';
import { PED_PREVENCE_QUESTIONS } from './prevence';
import { PED_RUST_VYVOJ_QUESTIONS } from './rust_vyvoj';
import { PED_VYZIVA_QUESTIONS } from './vyziva';

export const PEDIATRIE_QUESTIONS: QuizQuestion[] = [
  ...PED_HOSPITALIZACE_QUESTIONS,
  ...PED_PREVENCE_QUESTIONS,
  ...PED_NOVOROZENEC_QUESTIONS,
  ...PED_RUST_VYVOJ_QUESTIONS,
  ...PED_VYZIVA_QUESTIONS,
  ...PED_DYCHACI_QUESTIONS,
  ...PED_GIT_QUESTIONS,
  ...PED_LEDVINY_QUESTIONS,
  ...PED_KVS_KREV_QUESTIONS,
  ...PED_ENDOKRINO_QUESTIONS,
];

export const PEDIATRIE_QUESTIONS_BY_TOPIC: Record<PediatrieTopicId, QuizQuestion[]> = {
  ped_hospitalizace: PED_HOSPITALIZACE_QUESTIONS,
  ped_prevence: PED_PREVENCE_QUESTIONS,
  ped_novorozenec: PED_NOVOROZENEC_QUESTIONS,
  ped_rust_vyvoj: PED_RUST_VYVOJ_QUESTIONS,
  ped_vyziva: PED_VYZIVA_QUESTIONS,
  ped_dychaci: PED_DYCHACI_QUESTIONS,
  ped_git: PED_GIT_QUESTIONS,
  ped_ledviny: PED_LEDVINY_QUESTIONS,
  ped_kvs_krev: PED_KVS_KREV_QUESTIONS,
  ped_endokrino: PED_ENDOKRINO_QUESTIONS,
};
