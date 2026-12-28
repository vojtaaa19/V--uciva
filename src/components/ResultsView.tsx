import { useState } from 'react';
import {
  CheckCircle2,
  Home,
  Rocket,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { TOPIC_MAP } from '../data/topics';
import type {
  ActiveQuizQuestion,
  QuestionAnswerState,
  SavedQuizResult,
} from '../types/quiz';
import { formatDuration } from '../utils/quizEngine';
import { DoctorIcon } from './DoctorIcon';

interface ResultsViewProps {
  result: SavedQuizResult;
  questions: readonly ActiveQuizQuestion[];
  answers: Record<string, QuestionAnswerState>;
  onRetryMissed: () => void;
  onNewQuiz: () => void;
  onOpenRocketGame: () => void;
}

export function ResultsView({
  result,
  questions,
  answers,
  onRetryMissed,
  onNewQuiz,
  onOpenRocketGame,
}: ResultsViewProps) {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'missed'>('missed');

  const headline =
    result.percent >= 85
      ? 'Skvělá práce, máš to v malíčku!'
      : result.percent >= 65
        ? 'Moc hezký výsledek, jen tak dál!'
        : 'Super trénink — chyby tě posunou dál.';

  const filteredQuestions =
    reviewFilter === 'missed'
      ? questions.filter((q) => !answers[q.id]?.isCorrect)
      : questions;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 md:py-10">
      {/* Summary Header Card */}
      <section className="rounded-2xl border border-[#ffd6e0] bg-white p-6 shadow-sm dark:border-[#3b2735] dark:bg-[#1e151c] sm:p-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <DoctorIcon size={64} />
            <div>
              <p className="text-xs font-semibold text-[#be123c] dark:text-[#fb7185]">
                Výsledek testu · čas {formatDuration(result.durationSec)}
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#2b151b] dark:text-[#f7ebf0] sm:text-3xl">
                {headline}
              </h1>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="tabular-nums font-[Outfit] text-4xl font-bold text-[#be123c] dark:text-[#fb7185] sm:text-5xl">
              {result.percent} %
            </p>
            <p className="tabular-nums mt-0.5 text-sm text-[#6c4652] dark:text-[#cbb3be]">
              {result.correctCount} z {result.totalQuestions} správně
              {result.partialCount > 0 && ` · ${result.partialCount} částečně`}
            </p>
          </div>
        </div>

        {/* Per-topic breakdown */}
        <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[#fff0f4] pt-6 dark:border-[#2e1e29] sm:grid-cols-2">
          {result.topicBreakdown.map((item) => {
            const meta = TOPIC_MAP[item.topic];
            const pct = Math.round((item.correct / item.total) * 100);
            return (
              <div
                key={item.topic}
                className="rounded-xl border border-[#ffe4ec] bg-[#fffafc] p-3.5 dark:border-[#3b2735] dark:bg-[#271c25]"
              >
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#2b151b] dark:text-[#f7ebf0]">
                    {meta.shortTitle}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-[#be123c] dark:text-[#fb7185]">
                    {item.correct}/{item.total} ({pct} %)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ffe0e8] dark:bg-[#3b2735]">
                  <div
                    className="h-full rounded-full bg-[#e11d48] dark:bg-[#fb7185]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="mt-7 flex flex-wrap gap-3">
          {result.missedQuestionIds.length > 0 && (
            <button
              type="button"
              onClick={onRetryMissed}
              className="inline-flex items-center gap-2 rounded-xl bg-[#be123c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9f1239] dark:hover:bg-[#e11d48]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Zopakovat chyby ({result.missedQuestionIds.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={onNewQuiz}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
              result.missedQuestionIds.length === 0
                ? 'bg-[#be123c] text-white hover:bg-[#9f1239] dark:hover:bg-[#e11d48]'
                : 'border border-[#ffd6e0] bg-[#fff0f4] text-[#881337] hover:bg-[#ffe0e8] dark:border-[#4a3142] dark:bg-[#3a1c2a] dark:text-[#fda4af] dark:hover:bg-[#492234]'
            }`}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Nový test</span>
          </button>
          <button
            type="button"
            onClick={onOpenRocketGame}
            className="inline-flex items-center gap-2 rounded-xl border border-[#ffd6e0] bg-white px-5 py-2.5 text-sm font-semibold text-[#be123c] transition-colors hover:bg-[#fff0f4] dark:border-[#4a3142] dark:bg-[#271c25] dark:text-[#fb7185] dark:hover:bg-[#3a1c2a]"
          >
            <Rocket className="h-4 w-4" aria-hidden="true" />
            <span>Chvilka odpočinku</span>
          </button>
        </div>
      </section>

      {/* Review List */}
      <section className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#2b151b] dark:text-[#f7ebf0]">
            Rozbor otázek a vysvětlení
          </h2>
          <div className="flex items-center gap-1 rounded-lg bg-[#fff0f4] p-1 dark:bg-[#271c25]">
            <button
              type="button"
              onClick={() => setReviewFilter('missed')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                reviewFilter === 'missed'
                  ? 'bg-white text-[#be123c] shadow-sm dark:bg-[#3a1c2a] dark:text-[#fda4af]'
                  : 'text-[#6c4652] hover:text-[#2b151b] dark:text-[#cbb3be] dark:hover:text-[#f7ebf0]'
              }`}
            >
              Jen chyby ({result.missedQuestionIds.length})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                reviewFilter === 'all'
                  ? 'bg-white text-[#be123c] shadow-sm dark:bg-[#3a1c2a] dark:text-[#fda4af]'
                  : 'text-[#6c4652] hover:text-[#2b151b] dark:text-[#cbb3be] dark:hover:text-[#f7ebf0]'
              }`}
            >
              Všechny ({questions.length})
            </button>
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-[#ffd6e0] bg-white p-8 text-center text-sm text-[#6c4652] dark:border-[#3b2735] dark:bg-[#1e151c] dark:text-[#cbb3be]">
            Žádné chyby v tomto testu — úžasné! Přepni na „Všechny“ pro prohlédnutí celého testu.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((q, idx) => {
              const ans = answers[q.id];
              const ok = ans?.isCorrect;
              const correctTexts = q.displayCorrectIndices.map(
                (i) => q.displayOptions[i],
              );
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-[#ffdce5] bg-white p-5 dark:border-[#3b2735] dark:bg-[#1e151c]"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#6c4652] dark:text-[#a28794]">
                      {TOPIC_MAP[q.topic].shortTitle} · #{idx + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        ok
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {ok ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Správně</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>K zopakování</span>
                        </>
                      )}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#2b151b] dark:text-[#f7ebf0]">
                    {q.question}
                  </h3>
                  {q.image && (
                    <img
                      src={q.image}
                      alt={q.imageAlt || q.question}
                      referrerPolicy="no-referrer"
                      className="mt-3 max-h-48 rounded-lg border border-[#ffe4ec] bg-[#fffafc] object-contain p-1 dark:border-[#4a3142] dark:bg-[#f8f5f6]"
                    />
                  )}
                  <div className="mt-3 text-sm">
                    <p className="font-semibold text-emerald-800 dark:text-emerald-300">
                      Správná odpověď:
                    </p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[#2b151b] dark:text-[#f7ebf0]">
                      {correctTexts.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-3 border-t border-[#fff0f4] pt-2.5 text-sm leading-relaxed text-[#6c4652] dark:border-[#2e1e29] dark:text-[#cbb3be]">
                    {q.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
