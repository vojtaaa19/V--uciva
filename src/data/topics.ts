import type { TopicMeta, TopicId } from '../types/quiz';

export const TOPICS: TopicMeta[] = [
  {
    id: 'arytmie',
    order: 1,
    title: 'Arytmie a čtení EKG',
    shortTitle: 'Arytmie',
    description:
      'Tachyarytmie, bradyarytmie, AV bloky, FiS, flutter, komorové arytmie, stimulátory, ICD a rozpoznávání EKG křivek.',
    sourceLabel: 'Přednáška 3 + I. cvičení',
    accentHex: '#be123c',
  },
  {
    id: 'hypertenze',
    order: 2,
    title: 'Arteriální hypertenze',
    shortTitle: 'Hypertenze',
    description:
      'Klasifikace TK, správné měření a velikost manžety, etiologie, komplikace, hypertenzní krize, edukace a farmakoterapie.',
    sourceLabel: 'Přednáška 4 + III. cvičení',
    accentHex: '#e11d48',
  },
  {
    id: 'ichs',
    order: 3,
    title: 'ICHS a infarkt myokardu',
    shortTitle: 'ICHS & AIM',
    description:
      'Angina pectoris, akutní koronární syndromy, typy IM, troponin, lokalizace infarktu na EKG, PCI, CABG a komplikace.',
    sourceLabel: 'Přednáška 5 + IV. cvičení',
    accentHex: '#9f1239',
  },
  {
    id: 'insuficience',
    order: 4,
    title: 'Srdeční insuficience',
    shortTitle: 'Srdeční selhání',
    description:
      'Levo- a pravostranné selhání, HFrEF/HFmrEF/HFpEF, NYHA, plicní edém, auskultační místa, akutní péče a selfmonitoring.',
    sourceLabel: 'Přednáška 11 + II. cvičení',
    accentHex: '#db2777',
  },
  {
    id: 'vysetrovaci',
    order: 5,
    title: 'Vyšetřovací metody v kardiologii',
    shortTitle: 'Vyšetřovací metody',
    description:
      'Laboratorní markery, základy EKG, echo (TTE/TEE/Doppler), Holter, HUTT, zátěžové testy, CT, MR, katetrizace a EFV.',
    sourceLabel: 'Přednáška 2 + diagnostika',
    accentHex: '#c026d3',
  },
];

export const TOPIC_MAP: Record<TopicId, TopicMeta> = TOPICS.reduce(
  (acc, t) => {
    acc[t.id] = t;
    return acc;
  },
  {} as Record<TopicId, TopicMeta>,
);
