import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_QUESTIONS,
  CARDIO_QUESTIONS,
  PEDIATRIE_QUESTIONS,
  PRIMARNI_QUESTIONS,
  QUESTIONS_BY_SUBJECT,
  QUESTIONS_BY_TOPIC,
  VYCHOVA_QUESTIONS,
} from '../data/questions';
import {
  CARDIO_TOPICS,
  PEDIATRIE_TOPICS,
  PRIMARNI_TOPICS,
  TOPICS,
  VYCHOVA_TOPICS,
} from '../data/topics';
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

test('question bank has Kardiologie (570), Pediatrie (500), Primární péče (360), and Výchova ke zdraví (240), 1670 total', () => {
  assert.equal(CARDIO_TOPICS.length, 6);
  assert.equal(CARDIO_QUESTIONS.length, 570);
  assert.equal(QUESTIONS_BY_SUBJECT.kardiologie.length, 570);

  const expectedCardioCounts: Record<string, number> = {
    arytmie: 70,
    hypertenze: 70,
    ichs: 70,
    insuficience: 70,
    vysetrovaci: 70,
    minule_testy: 220,
  };
  for (const topic of CARDIO_TOPICS) {
    assert.equal(
      QUESTIONS_BY_TOPIC[topic.id].length,
      expectedCardioCounts[topic.id],
      `Expected ${expectedCardioCounts[topic.id]} questions for cardio topic ${topic.id}`,
    );
  }

  assert.equal(PEDIATRIE_TOPICS.length, 10);
  assert.equal(PEDIATRIE_QUESTIONS.length, 500);
  assert.equal(QUESTIONS_BY_SUBJECT.pediatrie.length, 500);

  for (const topic of PEDIATRIE_TOPICS) {
    assert.equal(
      QUESTIONS_BY_TOPIC[topic.id].length,
      50,
      `Expected 50 questions for pediatrie topic ${topic.id}`,
    );
  }

  assert.equal(PRIMARNI_TOPICS.length, 8);
  assert.equal(PRIMARNI_QUESTIONS.length, 360);
  assert.equal(QUESTIONS_BY_SUBJECT.primarni_pece.length, 360);

  const expectedPrimarniCounts: Record<string, number> = {
    pp_domaci_pece: 45,
    pp_paliativni: 50,
    pp_prevence_cvi: 40,
    pp_komunitni: 40,
    pp_dp_specifika: 30,
    pp_rany: 55,
    pp_prevence_vpl: 50,
    pp_bezne_dg: 50,
  };
  for (const topic of PRIMARNI_TOPICS) {
    assert.equal(
      QUESTIONS_BY_TOPIC[topic.id].length,
      expectedPrimarniCounts[topic.id],
      `Unexpected question count for primarni topic ${topic.id}`,
    );
  }

  assert.equal(VYCHOVA_TOPICS.length, 6);
  assert.equal(VYCHOVA_QUESTIONS.length, 240);
  assert.equal(QUESTIONS_BY_SUBJECT.vychova_ke_zdravi.length, 240);

  const expectedVychovaCounts: Record<string, number> = {
    vkz_verejne_zdravotnictvi: 40,
    vkz_zdravi_prevence: 40,
    vkz_zivotni_styl: 35,
    vkz_zavislosti_stres: 45,
    vkz_neinfekcni_nadory: 45,
    vkz_sprava_programy: 35,
  };
  for (const topic of VYCHOVA_TOPICS) {
    assert.equal(
      QUESTIONS_BY_TOPIC[topic.id].length,
      expectedVychovaCounts[topic.id],
      `Unexpected question count for vychova topic ${topic.id}`,
    );
  }

  assert.equal(TOPICS.length, 30);
  assert.equal(ALL_QUESTIONS.length, 1670);
});

test('all 1670 questions have unique IDs, valid options, valid correctIndices, images, and explanations', () => {
  const seen = new Set<string>();
  let cardioMulti = 0;
  let pedMulti = 0;
  let ppMulti = 0;
  let vkzMulti = 0;
  let imageCount = 0;
  let pedImages = 0;
  let ppImages = 0;
  let ekgCount = 0;
  const ppImageFiles = new Set<string>();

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

    if (isMultiSelect(q)) {
      if (q.topic.startsWith('ped_')) pedMulti += 1;
      else if (q.topic.startsWith('pp_')) ppMulti += 1;
      else if (q.topic.startsWith('vkz_')) vkzMulti += 1;
      else cardioMulti += 1;

      if (q.topic.startsWith('pp_') || q.topic.startsWith('vkz_') || q.topic === 'minule_testy') {
        const match = q.question.match(/\(vyber\s+(\d+)/i);
        assert.ok(match, `Multi-select ${q.id} should specify (vyber N)`);
        assert.equal(Number(match[1]), q.correctIndices.length, `Count mismatch in ${q.id}`);
      }
    }

    if (q.image) {
      imageCount += 1;
      assert.ok(q.image.startsWith('./images/'), `Expected relative ./images/ path in ${q.id}: ${q.image}`);
      const diskPath = path.resolve(process.cwd(), 'public', q.image.replace(/^\.\//, ''));
      assert.ok(fs.existsSync(diskPath), `Missing image asset for ${q.id}: ${diskPath}`);
      if (q.topic.startsWith('ped_')) pedImages += 1;
      if (q.topic.startsWith('pp_')) {
        ppImages += 1;
        ppImageFiles.add(path.basename(q.image));
      }
    }
    if (q.isEkg) ekgCount += 1;
  }

  const diskPpFiles = fs
    .readdirSync(path.resolve(process.cwd(), 'public/images/primarni'))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

  assert.equal(
    ppImageFiles.size,
    diskPpFiles.length,
    `Expected all ${diskPpFiles.length} Primární péče images to be used, got ${ppImageFiles.size}. Missing: ${diskPpFiles.filter((f) => !ppImageFiles.has(f)).join(', ')}`,
  );

  assert.ok(cardioMulti >= 60, `Expected substantial cardio multi-select questions, got ${cardioMulti}`);
  assert.ok(pedMulti >= 60, `Expected substantial pediatrie multi-select questions, got ${pedMulti}`);
  assert.ok(ppMulti >= 25, `Expected substantial primarni multi-select questions, got ${ppMulti}`);
  assert.ok(vkzMulti >= 60, `Expected substantial vychova multi-select questions, got ${vkzMulti}`);
  assert.ok(pedImages >= 28, `Expected >=28 pediatrie images, got ${pedImages}`);
  assert.ok(ppImages >= 52, `Expected >=52 primarni images, got ${ppImages}`);
  assert.ok(imageCount >= 130, `Expected >=130 total image questions, got ${imageCount}`);
  assert.ok(ekgCount >= 25, `Expected substantial EKG questions, got ${ekgCount}`);
});

test('filterQuestionsPool respects topic and mode filters across subjects', () => {
  const onlyArytmieEkg = filterQuestionsPool(CARDIO_QUESTIONS, ['arytmie'], 'ekg');
  assert.ok(onlyArytmieEkg.length >= 20);
  assert.ok(onlyArytmieEkg.every((q) => q.topic === 'arytmie' && q.isEkg));

  const pedMultiOnly = filterQuestionsPool(PEDIATRIE_QUESTIONS, ['ped_git', 'ped_dychaci'], 'multi');
  assert.ok(pedMultiOnly.length >= 15);
  assert.ok(pedMultiOnly.every((q) => q.correctIndices.length > 1));

  const missed = filterQuestionsPool(
    ALL_QUESTIONS,
    ['arytmie', 'ped_git'],
    'missed',
    ['ary-01', 'ped_git_01', 'ichs-01'],
  );
  assert.deepEqual(missed.map((q) => q.id).sort(), ['ary-01', 'ped_git_01']);
});

test('generateQuiz balances across topics for both Kardiologie and Pediatrie', () => {
  const cardioGen = generateQuiz(
    CARDIO_QUESTIONS,
    {
      selectedTopics: CARDIO_TOPICS.map((t) => t.id),
      questionCount: 30,
      filterMode: 'all',
      shuffleOptions: true,
    },
    [],
    createSeededRng(42),
  );
  assert.equal(cardioGen.length, 30);

  const cardioCounts = new Map<string, number>();
  for (const q of cardioGen) {
    cardioCounts.set(q.topic, (cardioCounts.get(q.topic) ?? 0) + 1);
    const origTexts = q.correctIndices.map((i) => q.options[i]).sort();
    const mappedTexts = q.displayCorrectIndices.map((i) => q.displayOptions[i]).sort();
    assert.deepEqual(mappedTexts, origTexts, `Shuffled option mapping mismatch for ${q.id}`);
  }
  for (const topic of CARDIO_TOPICS) {
    assert.equal(cardioCounts.get(topic.id), 5);
  }

  const pedGen = generateQuiz(
    PEDIATRIE_QUESTIONS,
    {
      selectedTopics: PEDIATRIE_TOPICS.map((t) => t.id),
      questionCount: 30,
      filterMode: 'all',
      shuffleOptions: true,
    },
    [],
    createSeededRng(99),
  );
  assert.equal(pedGen.length, 30);

  const pedCounts = new Map<string, number>();
  for (const q of pedGen) {
    pedCounts.set(q.topic, (pedCounts.get(q.topic) ?? 0) + 1);
  }
  for (const topic of PEDIATRIE_TOPICS) {
    assert.equal(pedCounts.get(topic.id), 3);
  }

  const ppGen = generateQuiz(
    PRIMARNI_QUESTIONS,
    {
      selectedTopics: PRIMARNI_TOPICS.map((t) => t.id),
      questionCount: 24,
      filterMode: 'all',
      shuffleOptions: true,
    },
    [],
    createSeededRng(123),
  );
  assert.equal(ppGen.length, 24);
  const ppCounts = new Map<string, number>();
  for (const q of ppGen) {
    ppCounts.set(q.topic, (ppCounts.get(q.topic) ?? 0) + 1);
  }
  for (const topic of PRIMARNI_TOPICS) {
    assert.equal(ppCounts.get(topic.id), 3);
  }

  const vkzGen = generateQuiz(
    VYCHOVA_QUESTIONS,
    {
      selectedTopics: VYCHOVA_TOPICS.map((t) => t.id),
      questionCount: 18,
      filterMode: 'all',
      shuffleOptions: true,
    },
    [],
    createSeededRng(2026),
  );
  assert.equal(vkzGen.length, 18);
  const vkzCounts = new Map<string, number>();
  for (const q of vkzGen) {
    vkzCounts.set(q.topic, (vkzCounts.get(q.topic) ?? 0) + 1);
  }
  for (const topic of VYCHOVA_TOPICS) {
    assert.equal(vkzCounts.get(topic.id), 3);
  }
});

test('evaluateAnswer handles single-choice and multi-select accurately', () => {
  assert.deepEqual(evaluateAnswer([1], [1]), { isCorrect: true, isPartial: false });
  assert.deepEqual(evaluateAnswer([0], [1]), { isCorrect: false, isPartial: false });
  assert.deepEqual(evaluateAnswer([], [1]), { isCorrect: false, isPartial: false });

  assert.deepEqual(evaluateAnswer([2, 0], [0, 2]), { isCorrect: true, isPartial: false });
  assert.deepEqual(evaluateAnswer([0], [0, 2]), { isCorrect: false, isPartial: true });
  assert.deepEqual(evaluateAnswer([0, 1], [0, 2]), { isCorrect: false, isPartial: false });
});

test('buildQuizResult records subject, accuracy, breakdown, and missed list', () => {
  const sample = generateQuiz(
    PEDIATRIE_QUESTIONS,
    {
      selectedTopics: ['ped_git', 'ped_ledviny'],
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

  const result = buildQuizResult(sample, answers, 125, 'pediatrie');
  assert.equal(result.subject, 'pediatrie');
  assert.equal(result.totalQuestions, 4);
  assert.equal(result.correctCount, 2);
  assert.equal(result.partialCount, 1);
  assert.equal(result.percent, 50);
  assert.deepEqual(result.missedQuestionIds, [sample[2].id, sample[3].id]);
  assert.equal(formatDuration(125), '2:05');
});
