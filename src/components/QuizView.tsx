import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Maximize2,
  Rocket,
  XCircle,
} from 'lucide-react';
import { TOPIC_MAP } from '../data/topics';
import type {
  ActiveQuizQuestion,
  QuestionAnswerState,
} from '../types/quiz';
import { ImageModal } from './ImageModal';

interface QuizViewProps {
  questions: readonly ActiveQuizQuestion[];
  currentIndex: number;
  answers: Record<string, QuestionAnswerState>;
  onSelectOption: (questionId: string, displayIndex: number) => void;
  onSubmitAnswer: (questionId: string) => void;
  onGoToIndex: (index: number) => void;
  onFinishQuiz: () => void;
  onExitQuiz: () => void;
  onOpenRocketGame: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function QuizView({
  questions,
  currentIndex,
  answers,
  onSelectOption,
  onSubmitAnswer,
  onGoToIndex,
  onFinishQuiz,
  onExitQuiz,
  onOpenRocketGame,
}: QuizViewProps) {
  const [zoomed, setZoomed] = useState(false);

  const current = questions[currentIndex];
  if (!current) return null;

  const ansState = answers[current.id] ?? {
    selectedIndices: [],
    submitted: false,
    isCorrect: false,
    isPartial: false,
  };

  const multi = current.displayCorrectIndices.length > 1;
  const topicMeta = TOPIC_MAP[current.topic];
  const answeredCount = questions.filter((q) => answers[q.id]?.submitted).length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);
  const isLast = currentIndex === questions.length - 1;

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 md:py-9">
      {/* Top Quiz Utility Strip */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExitQuiz}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-[#6c4652] transition-colors hover:bg-[#fff0f4] hover:text-[#be123c] dark:text-[#cbb3be] dark:hover:bg-[#3a1c2a] dark:hover:text-[#fda4af]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Zpět na generátor</span>
        </button>

        <div className="flex items-center gap-4 text-xs font-medium text-[#6c4652] dark:text-[#cbb3be]">
          <span className="tabular-nums">
            Otázka <strong className="text-[#2b151b] dark:text-[#f7ebf0]">{currentIndex + 1}</strong> /{' '}
            {questions.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            Vyhodnoceno <strong className="text-[#be123c] dark:text-[#fb7185]">{answeredCount}</strong>
          </span>
          <button
            type="button"
            onClick={onOpenRocketGame}
            className="hidden items-center gap-1 rounded-lg border border-[#ffd6e0] bg-[#fff0f4] px-2.5 py-1 text-xs font-semibold text-[#be123c] transition-colors hover:bg-[#ffe0e8] dark:border-[#4a3142] dark:bg-[#3a1c2a] dark:text-[#fda4af] dark:hover:bg-[#492234] sm:inline-flex"
          >
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pauza</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        className="mb-6 h-2 w-full overflow-hidden rounded-full bg-[#ffe4ec] dark:bg-[#2e1e29]"
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Průběh testu"
      >
        <div
          className="h-full rounded-full bg-[#be123c] transition-all duration-300 dark:bg-[#fb7185]"
          style={{ width: `${Math.max(progressPct, ((currentIndex + 1) / questions.length) * 100 * 0.2)}%` }}
        />
      </div>

      {/* Main Question Surface */}
      <article className="rounded-2xl border border-[#ffd6e0] bg-white p-5 shadow-sm dark:border-[#3b2735] dark:bg-[#1e151c] sm:p-7">
        {/* Quiet unboxed metadata line */}
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#6c4652] dark:text-[#a28794]">
          <span className="font-semibold text-[#881337] dark:text-[#fda4af]">
            {topicMeta.order}. {topicMeta.shortTitle}
          </span>
          <span aria-hidden="true">·</span>
          <span className={multi ? 'font-semibold text-[#be123c] dark:text-[#fb7185]' : ''}>
            {multi
              ? `Více správných odpovědí (vyber ${current.displayCorrectIndices.length})`
              : 'Jedna správná odpověď'}
          </span>
          {current.isEkg && (
            <>
              <span aria-hidden="true">·</span>
              <span>EKG záznam</span>
            </>
          )}
        </div>

        <h1 className="text-xl font-bold leading-snug text-[#2b151b] dark:text-[#f7ebf0] sm:text-2xl">
          {current.question}
        </h1>

        {/* Optional EKG / Clinical Image */}
        {current.image && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="Zvětšit obrázek pro detailní prohlédnutí"
              className="group relative block w-full overflow-hidden rounded-xl border border-[#ffdce5] bg-[#fffafc] p-2 text-left transition-colors hover:border-[#fda4af] focus-visible:outline-2 focus-visible:outline-[#be123c] dark:border-[#4a3142] dark:bg-[#f8f5f6]"
            >
              <img
                src={current.image}
                alt={current.imageAlt || current.question}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[340px] w-auto rounded-lg object-contain"
              />
              <span className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-[#6c4652] group-hover:text-[#be123c]">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {current.imageCaption
                    ? `${current.imageCaption} — klikni pro zvětšení`
                    : 'Klikni pro zvětšení obrázku'}
                </span>
              </span>
            </button>
          </div>
        )}

        {/* Answer Options */}
        <div
          className="mt-6 space-y-2.5"
          role={multi ? 'group' : 'radiogroup'}
          aria-label="Možnosti odpovědí"
        >
          {current.displayOptions.map((optionText, idx) => {
            const isSelected = ansState.selectedIndices.includes(idx);
            const isRightOption = current.displayCorrectIndices.includes(idx);

            let stateClass =
              'border-[#f1d4de] bg-[#fffafc] text-[#2b151b] hover:border-[#fda4af] hover:bg-[#fff0f4] dark:border-[#3b2735] dark:bg-[#271c25] dark:text-[#f7ebf0] dark:hover:border-[#fb7185]/60 dark:hover:bg-[#3a1c2a]';
            let statusIcon: React.ReactNode = null;

            if (!ansState.submitted) {
              if (isSelected) {
                stateClass =
                  'border-[#be123c] bg-[#fff0f4] text-[#881337] ring-1 ring-[#be123c]/25 dark:border-[#fb7185] dark:bg-[#3a1c2a] dark:text-[#fda4af] dark:ring-[#fb7185]/35';
              }
            } else {
              if (isRightOption && isSelected) {
                stateClass =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-100';
                statusIcon = (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Správně</span>
                  </span>
                );
              } else if (isRightOption && !isSelected) {
                stateClass =
                  'border-emerald-400 bg-emerald-50/60 text-emerald-900 border-dashed dark:border-emerald-600/80 dark:bg-emerald-950/35 dark:text-emerald-200';
                statusIcon = (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Mělo být</span>
                  </span>
                );
              } else if (!isRightOption && isSelected) {
                stateClass =
                  'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-100';
                statusIcon = (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chyba</span>
                  </span>
                );
              } else {
                stateClass =
                  'border-[#f5e3e9] bg-white text-[#8c6873] opacity-75 dark:border-[#2e1e29] dark:bg-[#1a1219] dark:text-[#a28794]';
              }
            }

            return (
              <button
                key={`${current.id}-opt-${idx}`}
                type="button"
                disabled={ansState.submitted}
                onClick={() => onSelectOption(current.id, idx)}
                aria-pressed={isSelected}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-[15px] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-[#be123c] disabled:cursor-default ${stateClass}`}
              >
                <span className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold ${
                      multi ? 'rounded-md' : 'rounded-full'
                    } ${
                      isSelected && !ansState.submitted
                        ? 'bg-[#be123c] text-white dark:bg-[#e11d48]'
                        : 'border border-[#e7c4d0] bg-white text-[#881337] dark:border-[#4a3142] dark:bg-[#1e151c] dark:text-[#fda4af]'
                    }`}
                  >
                    {OPTION_LETTERS[idx] ?? idx + 1}
                  </span>
                  <span>{optionText}</span>
                </span>
                {statusIcon}
              </button>
            );
          })}
        </div>

        {/* Clinical Explanation after submission */}
        {ansState.submitted && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-6 rounded-xl border p-4 ${
              ansState.isCorrect
                ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/55 dark:text-emerald-100'
                : ansState.isPartial
                  ? 'border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-100'
                  : 'border-rose-200 bg-rose-50/80 text-rose-950 dark:border-rose-700/70 dark:bg-rose-950/55 dark:text-rose-100'
            }`}
          >
            <div className="mb-1.5 flex items-center gap-2 text-sm font-bold">
              {ansState.isCorrect && (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                  <span>Výborně, odpověď je správná!</span>
                </>
              )}
              {!ansState.isCorrect && ansState.isPartial && (
                <>
                  <AlertCircle className="h-4 w-4 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                  <span>Částečně správně — chyběla ještě další správná volba.</span>
                </>
              )}
              {!ansState.isCorrect && !ansState.isPartial && (
                <>
                  <XCircle className="h-4 w-4 text-rose-700 dark:text-rose-300" aria-hidden="true" />
                  <span>Nevadí, zkus si zapamatovat toto vysvětlení:</span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed">{current.explanation}</p>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#fff0f4] pt-5 dark:border-[#2e1e29]">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => onGoToIndex(currentIndex - 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#f3d9e2] px-4 py-2.5 text-sm font-semibold text-[#6c4652] transition-colors hover:bg-[#fff0f4] hover:text-[#2b151b] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#3b2735] dark:text-[#cbb3be] dark:hover:bg-[#271c25] dark:hover:text-[#f7ebf0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Předchozí</span>
          </button>

          {!ansState.submitted ? (
            <button
              type="button"
              disabled={ansState.selectedIndices.length === 0}
              onClick={() => onSubmitAnswer(current.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#be123c] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:bg-[#d6a3b1] dark:hover:bg-[#e11d48] dark:disabled:bg-[#5c3040] dark:disabled:text-[#cbb3be]"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Zkontrolovat odpověď</span>
            </button>
          ) : isLast ? (
            <button
              type="button"
              onClick={onFinishQuiz}
              className="inline-flex items-center gap-2 rounded-xl bg-[#be123c] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9f1239] dark:hover:bg-[#e11d48]"
            >
              <span>Vyhodnotit celý test</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onGoToIndex(currentIndex + 1)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#be123c] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9f1239] dark:hover:bg-[#e11d48]"
            >
              <span>Další otázka</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </article>

      {/* Compact Question Navigator */}
      <nav
        aria-label="Přehled otázek v testu"
        className="mt-5 rounded-2xl border border-[#ffe0e8] bg-white p-4 dark:border-[#3b2735] dark:bg-[#1e151c]"
      >
        <div className="mb-2.5 flex items-center justify-between text-xs text-[#6c4652] dark:text-[#cbb3be]">
          <span>Rychlý přechod mezi otázkami</span>
          {answeredCount > 0 && answeredCount < questions.length && (
            <button
              type="button"
              onClick={onFinishQuiz}
              className="font-semibold text-[#be123c] hover:underline dark:text-[#fb7185]"
            >
              Ukončit a vyhodnotit
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {questions.map((q, idx) => {
            const st = answers[q.id];
            const active = idx === currentIndex;
            let cls =
              'border-[#f3d9e2] bg-[#fffafc] text-[#6c4652] hover:border-[#fda4af] dark:border-[#3b2735] dark:bg-[#271c25] dark:text-[#cbb3be] dark:hover:border-[#fb7185]/60';
            if (st?.submitted && st.isCorrect) {
              cls =
                'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/80 dark:bg-emerald-950/60 dark:text-emerald-200';
            } else if (st?.submitted && st.isPartial) {
              cls =
                'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700/80 dark:bg-amber-950/55 dark:text-amber-200';
            } else if (st?.submitted && !st.isCorrect) {
              cls =
                'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-700/80 dark:bg-rose-950/60 dark:text-rose-200';
            }
            if (active) {
              cls +=
                ' ring-2 ring-[#be123c] ring-offset-1 font-bold dark:ring-[#fb7185] dark:ring-offset-[#1e151c]';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onGoToIndex(idx)}
                aria-label={`Otázka ${idx + 1}`}
                aria-current={active ? 'step' : undefined}
                className={`tabular-nums flex h-8 min-w-8 items-center justify-center rounded-lg border px-1.5 text-xs transition-colors ${cls}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </nav>

      {zoomed && current.image && (
        <ImageModal
          src={current.image}
          alt={current.imageAlt || current.question}
          caption={current.imageCaption}
          onClose={() => setZoomed(false)}
        />
      )}
    </main>
  );
}
