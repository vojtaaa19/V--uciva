import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_QUESTIONS, QUESTIONS_BY_TOPIC } from '../data/questions';
import { TOPICS } from '../data/topics';
import {
  buildQuizResult,
  evaluateAnswer,
  filterQuestionsPool,
  formatDuration,
  generateQuiz,
  isMultiSelect,
} from './quizEngine';

function createSeededRng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

test('question bank has exactly 5 topics with 70 questions each (350 total)', () => {
  assert.equal(TOPICS.length, 5);
  assert.equal(ALL_QUESTIONS.length, 350);

  for (const topic of TOPICS) {
    const list = QUESTIONS_BY_TOPIC[topic.id];
    assert.equal(
      list.length,
      70,
      `Expected 70 questions for topic ${topic.id}, got ${list.length}`,
    );
  }
});

test('all questions have unique IDs, valid options, valid correctIndices, and explanations', () => {
  const seen = new Set<string>();
  let multiCount = 0;
  let imageCount = 0;
  let ekgCount = 0;

  for (const q of ALL_QUESTIONS) {
    assert.ok(!seen.has(q.id), `Duplicate ID: ${q.id}`);
    seen.add(q.id);
    assert.ok(q.question.trim().length > 5, `Short question: ${q.id}`);
    assert.ok(q.options.length >= 4, `Expected >=4 options: ${q.id}`);
    assert.ok(q.correctIndices.length >= 1, `Missing correctIndices: ${q.id}`);
    assert.ok(q.explanation.trim().length > 5, `Missing explanation: ${q.id}`);

    const uniqueCorrect = new Set(q.correctIndices);
    assert.equal(uniqueCorrect.size, q.correctIndices.length, `Duplicate correct index: ${q.id}`);

    for (const idx of q.correctIndices) {
      assert.ok(
        idx >= 0 && idx < q.options.length,
        `Out-of-range correct index ${idx} in ${q.id}`,
      );
    }

    if (isMultiSelect(q)) multiCount += 1;
    if (q.image) {
      imageCount += 1;
      assert.ok(q.image.startsWith('./images/'), `Expected relative ./images/ path in ${q.id}: ${q.image}`);
      const diskPath = path.resolve(process.cwd(), 'public', q.image.replace(/^\.\//, ''));
      assert.ok(fs.existsSync(diskPath), `Missing image asset for ${q.id}: ${diskPath}`);
    }
    if (q.isEkg) ekgCount += 1;
  }

  assert.ok(multiCount >= 60, `Expected substantial multi-select questions, got ${multiCount}`);
  assert.ok(imageCount >= 50, `Expected substantial image questions, got ${imageCount}`);
  assert.ok(ekgCount >= 25, `Expected substantial EKG questions, got ${ekgCount}`);
});

test('filterQuestionsPool respects topic and mode filters', () => {
  const onlyArytmieEkg = filterQuestionsPool(ALL_QUESTIONS, ['arytmie'], 'ekg');
  assert.ok(onlyArytmieEkg.length >= 20);
  assert.ok(onlyArytmieEkg.every((q) => q.topic === 'arytmie' && q.isEkg));

  const multiOnly = filterQuestionsPool(ALL_QUESTIONS, ['hypertenze', 'ichs'], 'multi');
  assert.ok(multiOnly.length >= 15);
  assert.ok(multiOnly.every((q) => q.correctIndices.length > 1));

  const missed = filterQuestionsPool(
    ALL_QUESTIONS,
    ['arytmie', 'hypertenze'],
    'missed',
    ['ary-01', 'hyp-02', 'ichs-01'],
  );
  assert.deepEqual(missed.map((q) => q.id).sort(), ['ary-01', 'hyp-02']);
});

test('generateQuiz balances across topics and preserves correct answer mapping when shuffling options', () => {
  const rng = createSeededRng(42);
  const generated = generateQuiz(
    ALL_QUESTIONS,
    {
      selectedTopics: ['arytmie', 'hypertenze', 'ichs', 'insuficience', 'vysetrovaci'],
      questionCount: 25,
      filterMode: 'all',
      shuffleOptions: true,
    },
    [],
    rng,
  );

  assert.equal(generated.length, 25);

  const countsByTopic = new Map<string, number>();
  for (const q of generated) {
    countsByTopic.set(q.topic, (countsByTopic.get(q.topic) ?? 0) + 1);
    const origTexts = q.correctIndices.map((i) => q.options[i]).sort();
    const mappedTexts = q.displayCorrectIndices.map((i) => q.displayOptions[i]).sort();
    assert.deepEqual(mappedTexts, origTexts, `Shuffled option mapping mismatch for ${q.id}`);
  }

  for (const topic of TOPICS) {
    assert.equal(countsByTopic.get(topic.id), 5, `Expected balanced 5 questions for ${topic.id}`);
  }
});

test('evaluateAnswer handles single-choice and multi-select accurately', () => {
  assert.deepEqual(evaluateAnswer([1], [1]), { isCorrect: true, isPartial: false });
  assert.deepEqual(evaluateAnswer([0], [1]), { isCorrect: false, isPartial: false });
  assert.deepEqual(evaluateAnswer([], [1]), { isCorrect: false, isPartial: false });

  // Multi-select
  assert.deepEqual(evaluateAnswer([2, 0], [0, 2]), { isCorrect: true, isPartial: false });
  assert.deepEqual(evaluateAnswer([0], [0, 2]), { isCorrect: false, isPartial: true });
  assert.deepEqual(evaluateAnswer([0, 1], [0, 2]), { isCorrect: false, isPartial: false });
});

test('buildQuizResult computes accuracy, breakdown, and missed list', () => {
  const sample = generateQuiz(
    ALL_QUESTIONS,
    {
      selectedTopics: ['arytmie', 'hypertenze'],
      questionCount: 4,
      filterMode: 'all',
      shuffleOptions: false,
    },
    [],
    createSeededRng(7),
  );

  const answers = {
    [sample[0].id]: { selectedIndices: sample[0].displayCorrectIndices, submitted: true, isCorrect: true, isPartial: false },
    [sample[1].id]: { selectedIndices: sample[1].displayCorrectIndices, submitted: true, isCorrect: true, isPartial: false },
    [sample[2].id]: { selectedIndices: [99], submitted: true, isCorrect: false, isPartial: false },
    [sample[3].id]: { selectedIndices: [sample[3].displayCorrectIndices[0]], submitted: true, isCorrect: false, isPartial: true },
  };

  const result = buildQuizResult(sample, answers, 125);
  assert.equal(result.totalQuestions, 4);
  assert.equal(result.correctCount, 2);
  assert.equal(result.partialCount, 1);
  assert.equal(result.percent, 50);
  assert.deepEqual(result.missedQuestionIds, [sample[2].id, sample[3].id]);
  assert.equal(formatDuration(125), '2:05');
});
