import type {
  ActiveQuizQuestion,
  QuestionAnswerState,
  QuestionFilterMode,
  QuizConfig,
  QuizQuestion,
  SavedQuizResult,
  SubjectId,
  TopicId,
} from '../types/quiz';

/** Fisher–Yates shuffle supporting optional deterministic RNG for tests. */
export function shuffleArray<T>(
  items: readonly T[],
  rng: () => number = Math.random,
): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function isMultiSelect(question: Pick<QuizQuestion, 'correctIndices'>): boolean {
  return question.correctIndices.length > 1;
}

export function filterQuestionsPool(
  allQuestions: readonly QuizQuestion[],
  selectedTopics: readonly TopicId[],
  filterMode: QuestionFilterMode,
  missedIds: readonly string[] = [],
): QuizQuestion[] {
  const topicSet = new Set(selectedTopics);
  const missedSet = new Set(missedIds);

  return allQuestions.filter((q) => {
    if (!topicSet.has(q.topic)) return false;
    switch (filterMode) {
      case 'multi':
        return isMultiSelect(q);
      case 'images':
        return Boolean(q.image);
      case 'ekg':
        return Boolean(q.isEkg);
      case 'missed':
        return missedSet.has(q.id);
      case 'all':
      default:
        return true;
    }
  });
}

export function generateQuiz(
  allQuestions: readonly QuizQuestion[],
  config: QuizConfig,
  missedIds: readonly string[] = [],
  rng: () => number = Math.random,
): ActiveQuizQuestion[] {
  const pool = filterQuestionsPool(
    allQuestions,
    config.selectedTopics,
    config.filterMode,
    missedIds,
  );
  if (pool.length === 0 || config.questionCount <= 0) return [];

  const targetCount = Math.min(config.questionCount, pool.length);

  // Balance picks across selected topics when generating mixed tests in 'all' mode
  let picked: QuizQuestion[];
  if (config.selectedTopics.length > 1) {
    const buckets = new Map<TopicId, QuizQuestion[]>();
    for (const topic of config.selectedTopics) {
      buckets.set(topic, shuffleArray(pool.filter((q) => q.topic === topic), rng));
    }
    const balanced: QuizQuestion[] = [];
    const topicOrder = shuffleArray([...config.selectedTopics], rng);
    let idx = 0;
    while (balanced.length < targetCount) {
      let addedAny = false;
      for (const topic of topicOrder) {
        const list = buckets.get(topic);
        if (list && idx < list.length) {
          balanced.push(list[idx]);
          addedAny = true;
          if (balanced.length === targetCount) break;
        }
      }
      if (!addedAny) break;
      idx += 1;
    }
    picked = shuffleArray(balanced, rng);
  } else {
    picked = shuffleArray(pool, rng).slice(0, targetCount);
  }

  return picked.map((q) => {
    const baseOrder = q.options.map((_, i) => i);
    const optionOrder = config.shuffleOptions
      ? shuffleArray(baseOrder, rng)
      : baseOrder;

    const displayOptions = optionOrder.map((origIdx) => q.options[origIdx]);
    const displayCorrectIndices = q.correctIndices
      .map((origIdx) => optionOrder.indexOf(origIdx))
      .sort((a, b) => a - b);

    return {
      ...q,
      displayOptions,
      optionOrder,
      displayCorrectIndices,
    };
  });
}

export function evaluateAnswer(
  selectedIndices: readonly number[],
  correctIndices: readonly number[],
): { isCorrect: boolean; isPartial: boolean } {
  const uniqueSel = Array.from(new Set(selectedIndices)).sort((a, b) => a - b);
  const uniqueCor = Array.from(new Set(correctIndices)).sort((a, b) => a - b);

  if (uniqueSel.length === 0) {
    return { isCorrect: false, isPartial: false };
  }

  const isExactMatch =
    uniqueSel.length === uniqueCor.length &&
    uniqueSel.every((v, i) => v === uniqueCor[i]);

  if (isExactMatch) {
    return { isCorrect: true, isPartial: false };
  }

  const corSet = new Set(uniqueCor);
  const hitCount = uniqueSel.filter((i) => corSet.has(i)).length;
  const wrongCount = uniqueSel.length - hitCount;

  // Partial only applies to multi-select questions where user picked at least 1 right and no wrong
  const isPartial = uniqueCor.length > 1 && hitCount > 0 && wrongCount === 0;
  return { isCorrect: false, isPartial };
}

export function buildQuizResult(
  questions: readonly ActiveQuizQuestion[],
  answers: Record<string, QuestionAnswerState>,
  durationSec: number,
  subject?: SubjectId,
): SavedQuizResult {
  let correctCount = 0;
  let partialCount = 0;
  const missedQuestionIds: string[] = [];
  const topicMap = new Map<TopicId, { correct: number; total: number }>();

  for (const q of questions) {
    const entry = topicMap.get(q.topic) ?? { correct: 0, total: 0 };
    entry.total += 1;

    const ans = answers[q.id];
    if (ans?.isCorrect) {
      correctCount += 1;
      entry.correct += 1;
    } else {
      if (ans?.isPartial) partialCount += 1;
      missedQuestionIds.push(q.id);
    }

    topicMap.set(q.topic, entry);
  }

  const totalQuestions = questions.length;
  const percent =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  return {
    id: `res-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    ...(subject ? { subject } : {}),
    completedAt: new Date().toISOString(),
    totalQuestions,
    correctCount,
    partialCount,
    percent,
    topics: Array.from(topicMap.keys()),
    durationSec: Math.max(0, Math.round(durationSec)),
    missedQuestionIds,
    topicBreakdown: Array.from(topicMap.entries()).map(([topic, stats]) => ({
      topic,
      correct: stats.correct,
      total: stats.total,
    })),
  };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
