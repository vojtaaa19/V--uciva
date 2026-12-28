import {
  Activity,
  Baby,
  BookOpen,
  CheckSquare,
  HeartPulse,
  Image as ImageIcon,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Stethoscope,
} from 'lucide-react';
import type {
  QuestionFilterMode,
  QuizConfig,
  QuizQuestion,
  StoredProgress,
  SubjectId,
  SubjectMeta,
  TopicId,
  TopicMeta,
} from '../types/quiz';
import { filterQuestionsPool } from '../utils/quizEngine';
import { DoctorIcon } from './DoctorIcon';

interface GeneratorViewProps {
  subject: SubjectMeta;
  topics: readonly TopicMeta[];
  allQuestions: readonly QuizQuestion[];
  config: QuizConfig;
  progress: StoredProgress;
  onChangeConfig: (next: QuizConfig) => void;
  onStartQuiz: () => void;
  onStartSingleTopic: (topicId: TopicId) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
}

const FILTER_OPTIONS: Array<{
  mode: QuestionFilterMode;
  label: string;
  hint: string;
}> = [
  { mode: 'all', label: 'Všechny otázky', hint: 'Mix jedné i více odpovědí' },
  { mode: 'multi', label: 'Více správných', hint: 'Procvičení multi-select' },
  { mode: 'ekg', label: 'Jen EKG záznamy', hint: 'Poznávání křivek a rytmů' },
  { mode: 'images', label: 'S obrázky', hint: 'EKG, schémata i tabulky' },
  { mode: 'missed', label: 'Chybné odpovědi', hint: 'Opakování dřívějších chyb' },
];

const QUICK_COUNTS = [5, 10, 20, 30, 50, 70, 100];

export function GeneratorView({
  subject,
  topics,
  allQuestions,
  config,
  progress,
  onChangeConfig,
  onStartQuiz,
  onStartSingleTopic,
  onSelectSubject,
}: GeneratorViewProps) {
  if (subject.comingSoon) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16">
        <section className="rounded-3xl border border-[#ffd6e0] bg-white p-8 text-center shadow-sm dark:border-[#3b2735] dark:bg-[#1e151c] sm:p-12">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#ffd6e0] bg-[#fff7fa] dark:border-[#4a3142] dark:bg-[#271c25]">
            <Stethoscope className="h-9 w-9 text-[#be123c] dark:text-[#fb7185]" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#be123c] dark:text-[#fb7185]">
            Pro sestry · Připravujeme
          </p>
          <h1 className="mt-2 font-[Outfit] text-3xl font-bold tracking-tight text-[#2b151b] dark:text-[#f7ebf0] sm:text-4xl">
            {subject.heroTitle}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#6c4652] dark:text-[#cbb3be]">
            {subject.comingSoonText ?? subject.heroDescription}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onSelectSubject('kardiologie')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#be123c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9f1239] dark:hover:bg-[#e11d48]"
            >
              <HeartPulse className="h-4 w-4" aria-hidden="true" />
              <span>Procvičovat Kardiologii</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectSubject('pediatrie')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#ffd6e0] bg-[#fff7fa] px-5 py-2.5 text-sm font-semibold text-[#881337] transition-colors hover:bg-[#fff0f4] dark:border-[#4a3142] dark:bg-[#3a1c2a] dark:text-[#fda4af] dark:hover:bg-[#492234]"
            >
              <Baby className="h-4 w-4" aria-hidden="true" />
              <span>Procvičovat Pediatrii</span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  const subjectQuestionIds = new Set(allQuestions.map((q) => q.id));
  const subjectImageCount = allQuestions.filter((q) => Boolean(q.image)).length;
  const scopedMissedIds = progress.missedIds.filter((id) =>
    subjectQuestionIds.has(id),
  );

  const visibleFilters = FILTER_OPTIONS.filter((opt) => {
    if (opt.mode === 'ekg' && !subject.hasEkg) return false;
    if (opt.mode === 'images' && subjectImageCount === 0) return false;
    return true;
  });

  const activeFilterMode: QuestionFilterMode = visibleFilters.some(
    (f) => f.mode === config.filterMode,
  )
    ? config.filterMode
    : 'all';

  const availablePool = filterQuestionsPool(
    allQuestions,
    config.selectedTopics,
    activeFilterMode,
    scopedMissedIds,
  );
  const maxAvailable = availablePool.length;
  const effectiveCount =
    maxAvailable === 0 ? 0 : Math.min(Math.max(1, config.questionCount), maxAvailable);

  const toggleTopic = (topicId: TopicId) => {
    const exists = config.selectedTopics.includes(topicId);
    const nextTopics = exists
      ? config.selectedTopics.filter((id) => id !== topicId)
      : [...config.selectedTopics, topicId];
    onChangeConfig({ ...config, selectedTopics: nextTopics });
  };

  const selectAllTopics = () => {
    onChangeConfig({
      ...config,
      selectedTopics: topics.map((t) => t.id),
    });
  };

  let answeredTotal = 0;
  let masteredTotal = 0;
  for (const [id, correct] of Object.entries(progress.answeredIds)) {
    if (subjectQuestionIds.has(id)) {
      answeredTotal += 1;
      if (correct) masteredTotal += 1;
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-12">
      {/* Split Hero + Generator Control Deck */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left editorial welcome */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <DoctorIcon size={68} className="animate-soft-float shrink-0" />
              <div className="text-sm text-[#6c4652] dark:text-[#cbb3be]">
                <p className="font-semibold text-[#881337] dark:text-[#fda4af]">
                  Pro sestry · {subject.title}
                </p>
                <p className="tabular-nums">
                  {topics.length} okruhů · {allQuestions.length} otázek ·{' '}
                  {subject.subtitleSuffix}
                </p>
              </div>
            </div>

            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-[#2b151b] dark:text-[#f7ebf0] sm:text-4xl lg:text-[42px]">
              {subject.heroTitle}
            </h1>

            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-[#6c4652] dark:text-[#cbb3be]">
              {subject.heroDescription}
            </p>
          </div>

          {/* Subject Visual Summary Box */}
          <div className="rounded-2xl border border-[#ffd6e0] bg-white p-5 dark:border-[#3b2735] dark:bg-[#1e151c]">
            {subject.hasEkg ? (
              <svg
                viewBox="0 0 360 54"
                className="mb-4 h-11 w-full text-[#e11d48] dark:text-[#fb7185]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 32H66L76 26L86 32H112L120 36L131 8L142 46L151 32H175C184 22 194 22 203 32H245L255 26L265 32H290L298 36L309 12L320 44L329 32H360"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <div className="mb-4 flex items-center gap-3 text-sm text-[#6c4652] dark:text-[#cbb3be]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0f4] text-[#be123c] dark:bg-[#3a1c2a] dark:text-[#fb7185]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="leading-snug">{subject.sourceSummary}</p>
              </div>
            )}

            <dl className="grid grid-cols-3 gap-4 border-t border-[#fff0f4] pt-4 text-left dark:border-[#2e1e29]">
              <div>
                <dt className="text-xs text-[#6c4652] dark:text-[#a28794]">Celkem otázek</dt>
                <dd className="tabular-nums mt-0.5 font-[Outfit] text-xl font-bold text-[#881337] dark:text-[#fda4af]">
                  {allQuestions.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6c4652] dark:text-[#a28794]">Zvládnuto</dt>
                <dd className="tabular-nums mt-0.5 font-[Outfit] text-xl font-bold text-[#be123c] dark:text-[#fb7185]">
                  {masteredTotal}/{answeredTotal || 0}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6c4652] dark:text-[#a28794]">K zopakování</dt>
                <dd className="tabular-nums mt-0.5 font-[Outfit] text-xl font-bold text-[#2b151b] dark:text-[#f7ebf0]">
                  {scopedMissedIds.length}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right generator control panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#ffd6e0] bg-white p-6 shadow-sm dark:border-[#3b2735] dark:bg-[#1e151c] sm:p-7 lg:col-span-7">
          <div className="space-y-6">
            {/* Step 1: Topics */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-[#2b151b] dark:text-[#f7ebf0]">
                  1. Vyber studijní okruhy
                </h2>
                <button
                  type="button"
                  onClick={selectAllTopics}
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#be123c] hover:underline dark:text-[#fb7185]"
                >
                  Vybrat vše ({topics.length})
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {topics.map((topic) => {
                  const selected = config.selectedTopics.includes(topic.id);
                  const topicCount = allQuestions.filter(
                    (q) => q.topic === topic.id,
                  ).length;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => toggleTopic(topic.id)}
                      aria-pressed={selected}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#be123c] ${
                        selected
                          ? 'border-[#e11d48] bg-[#fff0f4] text-[#881337] dark:border-[#fb7185]/80 dark:bg-[#3a1c2a] dark:text-[#fda4af]'
                          : 'border-[#f3d9e2] bg-[#fffafc] text-[#6c4652] hover:border-[#fec2d2] hover:text-[#2b151b] dark:border-[#3b2735] dark:bg-[#271c25] dark:text-[#cbb3be] dark:hover:border-[#4a3142] dark:hover:text-[#f7ebf0]'
                      }`}
                    >
                      <span className="truncate text-sm font-medium">
                        {topic.order}. {topic.shortTitle}
                      </span>
                      <span
                        className={`tabular-nums shrink-0 text-xs font-semibold ${
                          selected
                            ? 'text-[#be123c] dark:text-[#fb7185]'
                            : 'text-[#9b7380] dark:text-[#a28794]'
                        }`}
                      >
                        {topicCount} ot.
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Filter mode */}
            <div>
              <h2 className="mb-3 text-base font-semibold text-[#2b151b] dark:text-[#f7ebf0]">
                2. Zaměření testu
              </h2>
              <div className="flex flex-wrap gap-2">
                {visibleFilters.map((opt) => {
                  const active = activeFilterMode === opt.mode;
                  const disabledMissed =
                    opt.mode === 'missed' && scopedMissedIds.length === 0;
                  return (
                    <button
                      key={opt.mode}
                      type="button"
                      disabled={disabledMissed}
                      onClick={() =>
                        onChangeConfig({ ...config, filterMode: opt.mode })
                      }
                      aria-pressed={active}
                      title={opt.hint}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#be123c] disabled:cursor-not-allowed disabled:opacity-45 ${
                        active
                          ? 'border-[#be123c] bg-[#be123c] text-white dark:border-[#e11d48]'
                          : 'border-[#f3d9e2] bg-white text-[#6c4652] hover:border-[#fec2d2] hover:text-[#2b151b] dark:border-[#3b2735] dark:bg-[#271c25] dark:text-[#cbb3be] dark:hover:border-[#4a3142] dark:hover:text-[#f7ebf0]'
                      }`}
                    >
                      {opt.mode === 'all' && <Layers className="h-3.5 w-3.5" aria-hidden="true" />}
                      {opt.mode === 'multi' && <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />}
                      {opt.mode === 'ekg' && <Activity className="h-3.5 w-3.5" aria-hidden="true" />}
                      {opt.mode === 'images' && <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                      {opt.mode === 'missed' && <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Question count */}
            <div>
              <div className="mb-2 flex items-baseline justify-between gap-4">
                <label
                  htmlFor="question-count-slider"
                  className="text-base font-semibold text-[#2b151b] dark:text-[#f7ebf0]"
                >
                  3. Počet otázek v testu
                </label>
                <span className="tabular-nums text-sm text-[#6c4652] dark:text-[#cbb3be]">
                  <strong className="font-[Outfit] text-2xl font-bold text-[#be123c] dark:text-[#fb7185]">
                    {effectiveCount}
                  </strong>{' '}
                  / {maxAvailable} dostupných
                </span>
              </div>

              <input
                id="question-count-slider"
                type="range"
                min={maxAvailable === 0 ? 0 : 1}
                max={Math.max(1, maxAvailable)}
                value={effectiveCount}
                disabled={maxAvailable === 0}
                onChange={(e) =>
                  onChangeConfig({
                    ...config,
                    questionCount: Number(e.target.value),
                  })
                }
                className="rose-slider w-full"
              />

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {QUICK_COUNTS.filter((n) => n < maxAvailable).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() =>
                      onChangeConfig({ ...config, questionCount: n })
                    }
                    className={`tabular-nums rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      effectiveCount === n
                        ? 'border-[#e11d48] bg-[#fff0f4] text-[#be123c] dark:border-[#fb7185] dark:bg-[#3a1c2a] dark:text-[#fda4af]'
                        : 'border-[#f3d9e2] text-[#6c4652] hover:bg-[#fff0f4] dark:border-[#3b2735] dark:text-[#cbb3be] dark:hover:bg-[#271c25]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                {maxAvailable > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig({ ...config, questionCount: maxAvailable })
                    }
                    className={`tabular-nums rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      effectiveCount === maxAvailable
                        ? 'border-[#e11d48] bg-[#fff0f4] text-[#be123c] dark:border-[#fb7185] dark:bg-[#3a1c2a] dark:text-[#fda4af]'
                        : 'border-[#f3d9e2] text-[#6c4652] hover:bg-[#fff0f4] dark:border-[#3b2735] dark:text-[#cbb3be] dark:hover:bg-[#271c25]'
                    }`}
                  >
                    Vše ({maxAvailable})
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Footer options + Generate CTA */}
          <div className="mt-7 flex flex-col gap-4 border-t border-[#fff0f4] pt-5 dark:border-[#2e1e29] sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[#6c4652] dark:text-[#cbb3be]">
              <input
                type="checkbox"
                checked={config.shuffleOptions}
                onChange={(e) =>
                  onChangeConfig({
                    ...config,
                    shuffleOptions: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded accent-[#be123c]"
              />
              <Shuffle className="h-4 w-4 text-[#be123c] dark:text-[#fb7185]" aria-hidden="true" />
              <span>Zamíchat pořadí odpovědí</span>
            </label>

            <button
              type="button"
              onClick={onStartQuiz}
              disabled={effectiveCount === 0}
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#be123c] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9f1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c] disabled:cursor-not-allowed disabled:bg-[#d6a3b1] dark:hover:bg-[#e11d48] dark:disabled:bg-[#5c3040] dark:disabled:text-[#cbb3be]"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Vygenerovat test ({effectiveCount})</span>
            </button>
          </div>
          {maxAvailable === 0 && (
            <p className="mt-3 text-xs font-medium text-[#be123c] dark:text-[#fb7185]">
              Vyber prosím alespoň jeden okruh nebo změň filtr, aby bylo z čeho test vygenerovat.
            </p>
          )}
        </div>
      </section>

      {/* Topics Overview Grid */}
      <section className="mt-12" aria-labelledby="topics-heading">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="topics-heading"
            className="text-xl font-bold tracking-tight text-[#2b151b] dark:text-[#f7ebf0]"
          >
            Přehled okruhů — {subject.title}
          </h2>
          <p className="text-sm text-[#6c4652] dark:text-[#cbb3be]">
            Kliknutím na okruh rychle spustíš procvičování celého tématu
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => {
            const qs = allQuestions.filter((q) => q.topic === topic.id);
            const imgCount = qs.filter((q) => Boolean(q.image)).length;
            const multiCount = qs.filter((q) => q.correctIndices.length > 1).length;
            const masteredCount = qs.filter(
              (q) => progress.answeredIds[q.id] === true,
            ).length;
            const pct = qs.length === 0 ? 0 : Math.round((masteredCount / qs.length) * 100);

            return (
              <div
                key={topic.id}
                className="flex flex-col justify-between rounded-2xl border border-[#ffdce5] bg-white p-5 transition-colors hover:border-[#fda4af] dark:border-[#3b2735] dark:bg-[#1e151c] dark:hover:border-[#fb7185]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6c4652] dark:text-[#a28794]">
                    <span>
                      {String(topic.order).padStart(2, '0')}. {topic.sourceLabel}
                    </span>
                    {subject.id === 'kardiologie' && (
                      <HeartPulse className="h-4 w-4 shrink-0 text-[#e11d48] dark:text-[#fb7185]" aria-hidden="true" />
                    )}
                    {subject.id === 'pediatrie' && (
                      <Baby className="h-4 w-4 shrink-0 text-[#db2777] dark:text-[#f472b6]" aria-hidden="true" />
                    )}
                    {subject.id === 'primarni_pece' && (
                      <Stethoscope className="h-4 w-4 shrink-0 text-[#be123c] dark:text-[#fb7185]" aria-hidden="true" />
                    )}
                    {subject.id === 'vychova_ke_zdravi' && (
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#be123c] dark:text-[#fb7185]" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#2b151b] dark:text-[#f7ebf0]">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6c4652] dark:text-[#cbb3be]">
                    {topic.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs text-[#6c4652] dark:text-[#cbb3be]">
                    <span className="tabular-nums">
                      {qs.length} otázek · {multiCount} více správných
                      {imgCount > 0 ? ` · ${imgCount} obr.` : ''}
                    </span>
                    <span className="tabular-nums font-semibold text-[#be123c] dark:text-[#fb7185]">
                      {pct} %
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#fff0f4] dark:bg-[#2e1e29]">
                    <div
                      className="h-full rounded-full bg-[#e11d48] transition-all duration-300 dark:bg-[#fb7185]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartSingleTopic(topic.id)}
                    className="mt-4 w-full rounded-lg border border-[#ffd6e0] bg-[#fffafc] py-2 text-xs font-semibold text-[#881337] transition-colors hover:bg-[#fff0f4] hover:text-[#be123c] dark:border-[#4a3142] dark:bg-[#271c25] dark:text-[#fda4af] dark:hover:bg-[#3a1c2a] dark:hover:text-[#f7ebf0]"
                  >
                    Spustit okruh {topic.shortTitle}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
