import { Trash2 } from 'lucide-react';
import { SUBJECT_MAP, TOPIC_MAP } from '../data/topics';
import type { StoredProgress } from '../types/quiz';
import { formatDuration } from '../utils/quizEngine';

interface HistoryViewProps {
  progress: StoredProgress;
  onResetProgress: () => void;
}

export function HistoryView({ progress, onResetProgress }: HistoryViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2b151b] dark:text-[#f7ebf0] sm:text-3xl">
            Historie testů a postup
          </h1>
          <p className="mt-1 text-sm text-[#6c4652] dark:text-[#cbb3be]">
            Výsledky i průběžný postup se ukládají přímo ve tvém prohlížeči.
          </p>
        </div>

        {(progress.history.length > 0 ||
          Object.keys(progress.answeredIds).length > 0) && (
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#ffd6e0] bg-white px-3.5 py-2 text-xs font-semibold text-[#be123c] transition-colors hover:bg-[#fff0f4] dark:border-[#4a3142] dark:bg-[#271c25] dark:text-[#fb7185] dark:hover:bg-[#3a1c2a]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Smazat historii</span>
          </button>
        )}
      </div>

      {/* History List */}
      <section className="rounded-2xl border border-[#ffd6e0] bg-white p-5 dark:border-[#3b2735] dark:bg-[#1e151c] sm:p-6">
        <h2 className="mb-4 text-base font-bold text-[#2b151b] dark:text-[#f7ebf0]">
          Dokončené testy ({progress.history.length})
        </h2>

        {progress.history.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#6c4652] dark:text-[#cbb3be]">
            Zatím tu není žádný dokončený test. Vygeneruj si první test a uvidíš tady svůj pokrok.
          </p>
        ) : (
          <div className="divide-y divide-[#fff0f4] dark:divide-[#2e1e29]">
            {progress.history.map((entry) => {
              const dateLabel = new Date(entry.completedAt).toLocaleString(
                'cs-CZ',
                {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                },
              );
              const entrySubjectId =
                entry.subject ??
                TOPIC_MAP[entry.topics[0]]?.subject ??
                'kardiologie';
              const subjectLabel = SUBJECT_MAP[entrySubjectId]?.title ?? 'Učivo';
              const topicsLabel = entry.topics
                .map((t) => TOPIC_MAP[t]?.shortTitle ?? t)
                .join(', ');
              return (
                <div
                  key={entry.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#be123c] dark:text-[#fb7185]">
                      {subjectLabel}
                    </p>
                    <p className="text-sm font-semibold text-[#2b151b] dark:text-[#f7ebf0]">
                      {topicsLabel}
                    </p>
                    <p className="tabular-nums mt-0.5 text-xs text-[#6c4652] dark:text-[#a28794]">
                      {dateLabel} · {entry.totalQuestions} otázek · čas{' '}
                      {formatDuration(entry.durationSec)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="tabular-nums font-[Outfit] text-xl font-bold text-[#be123c] dark:text-[#fb7185]">
                      {entry.percent} %
                    </p>
                    <p className="tabular-nums text-xs text-[#6c4652] dark:text-[#cbb3be]">
                      {entry.correctCount}/{entry.totalQuestions} správně
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
