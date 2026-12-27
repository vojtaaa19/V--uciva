export type TopicId =
  | 'arytmie'
  | 'hypertenze'
  | 'ichs'
  | 'insuficience'
  | 'vysetrovaci';

export type QuestionFilterMode =
  | 'all'
  | 'multi'
  | 'images'
  | 'ekg'
  | 'missed';

export type AppView = 'generator' | 'quiz' | 'results' | 'bank' | 'history';

export interface TopicMeta {
  id: TopicId;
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
