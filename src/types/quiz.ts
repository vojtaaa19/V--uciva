export type SubjectId =
  | 'kardiologie'
  | 'pediatrie'
  | 'primarni_pece'
  | 'vychova_ke_zdravi';

export type CardioTopicId =
  | 'arytmie'
  | 'hypertenze'
  | 'ichs'
  | 'insuficience'
  | 'vysetrovaci'
  | 'minule_testy';

export type PediatrieTopicId =
  | 'ped_hospitalizace'
  | 'ped_prevence'
  | 'ped_novorozenec'
  | 'ped_rust_vyvoj'
  | 'ped_vyziva'
  | 'ped_dychaci'
  | 'ped_git'
  | 'ped_ledviny'
  | 'ped_kvs_krev'
  | 'ped_endokrino';

export type PrimarniTopicId =
  | 'pp_domaci_pece'
  | 'pp_paliativni'
  | 'pp_prevence_cvi'
  | 'pp_komunitni'
  | 'pp_dp_specifika'
  | 'pp_rany'
  | 'pp_prevence_vpl'
  | 'pp_bezne_dg';

export type VychovaTopicId =
  | 'vkz_verejne_zdravotnictvi'
  | 'vkz_zdravi_prevence'
  | 'vkz_zivotni_styl'
  | 'vkz_zavislosti_stres'
  | 'vkz_neinfekcni_nadory'
  | 'vkz_sprava_programy';

export type TopicId =
  | CardioTopicId
  | PediatrieTopicId
  | PrimarniTopicId
  | VychovaTopicId;

export type QuestionFilterMode =
  | 'all'
  | 'multi'
  | 'images'
  | 'ekg'
  | 'missed';

export type AppView = 'generator' | 'quiz' | 'results' | 'bank' | 'history';

export interface SubjectMeta {
  id: SubjectId;
  title: string;
  shortTitle: string;
  heroTitle: string;
  heroDescription: string;
  subtitleSuffix: string;
  sourceSummary: string;
  comingSoon?: boolean;
  comingSoonText?: string;
  hasEkg?: boolean;
  accentHex: string;
}

export interface TopicMeta {
  id: TopicId;
  subject: SubjectId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  sourceLabel: string;
  accentHex: string;
}

export interface QuizQuestion {
  id: string;
  topic: TopicId;
  question: string;
  options: string[];
  correctIndices: number[]; // length === 1 for single-choice, >= 2 for multi-select
  explanation: string;
  image?: string; // relative path like ./images/ekg/ekg_fis_velky.jpg
  imageAlt?: string;
  imageCaption?: string;
  isEkg?: boolean;
  difficulty?: 1 | 2 | 3;
}

export interface QuizConfig {
  selectedTopics: TopicId[];
  questionCount: number;
  filterMode: QuestionFilterMode;
  shuffleOptions: boolean;
}

export interface QuestionAnswerState {
  selectedIndices: number[];
  submitted: boolean;
  isCorrect: boolean;
  isPartial: boolean;
}

export interface ActiveQuizQuestion extends QuizQuestion {
  displayOptions: string[];
  /** Maps displayed option index -> original option index */
  optionOrder: number[];
  displayCorrectIndices: number[];
}

export interface SavedQuizResult {
  id: string;
  subject?: SubjectId;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  partialCount: number;
  percent: number;
  topics: TopicId[];
  durationSec: number;
  missedQuestionIds: string[];
  topicBreakdown: Array<{
    topic: TopicId;
    correct: number;
    total: number;
  }>;
}

export interface StoredProgress {
  answeredIds: Record<string, boolean>; // questionId -> last attempt correct
  missedIds: string[];
  history: SavedQuizResult[];
  rocketBestStars: number;
}
