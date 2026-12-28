import { useEffect, useMemo, useState } from 'react';
import { Maximize2, Search, Stethoscope } from 'lucide-react';
import { TOPIC_MAP } from '../data/topics';
import type {
  QuizQuestion,
  SubjectId,
  SubjectMeta,
  TopicId,
  TopicMeta,
} from '../types/quiz';
import { ImageModal } from './ImageModal';

interface BankViewProps {
  subject: SubjectMeta;
  topics: readonly TopicMeta[];
  allQuestions: readonly QuizQuestion[];
  onSelectSubject: (subjectId: SubjectId) => void;
}

const PAGE_SIZE = 60;

export function BankView({
  subject,
  topics,
  allQuestions,
  onSelectSubject,
}: BankViewProps) {
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [onlyImages, setOnlyImages] = useState(false);
  const [onlyEkg, setOnlyEkg] = useState(false);
  const [onlyMulti, setOnlyMulti] = useState(false);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [zoomImg, setZoomImg] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  useEffect(() => {
    setTopicFilter('all');
    setOnlyImages(false);
    setOnlyEkg(false);
    setOnlyMulti(false);
    setQuery('');
    setLimit(PAGE_SIZE);
  }, [subject.id]);

  const hasAnyImages = useMemo(
    () => allQuestions.some((q) => Boolean(q.image)),
    [allQuestions],
  );

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return allQuestions.filter((item) => {
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      if (hasAnyImages && onlyImages && !item.image) return false;
      if (subject.hasEkg && onlyEkg && !item.isEkg) return false;
      if (onlyMulti && item.correctIndices.length < 2) return false;
      if (
        qLower &&
        !item.question.toLowerCase().includes(qLower) &&
        !item.explanation.toLowerCase().includes(qLower)
      ) {
        return false;
      }
      return true;
    });
  }, [
    allQuestions,
    hasAnyImages,
    onlyEkg,
    onlyImages,
    onlyMulti,
    query,
    subject.hasEkg,
    topicFilter,
  ]);

  if (subject.comingSoon) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <section className="rounded-3xl border border-[#ffd6e0] bg-white p-8 text-center shadow-sm dark:border-[#3b2735] dark:bg-[#1e151c] sm:p-12">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ffd6e0] bg-[#fff7fa] dark:border-[#4a3142] dark:bg-[#271c25]">
            <Stethoscope className="h-8 w-8 text-[#be123c] dark:text-[#fb7185]" aria-hidden="true" />
          </div>
          <h1 className="font-[Outfit] text-2xl font-bold text-[#2b151b] dark:text-[#f7ebf0] sm:text-3xl">
            Banka otázek — {subject.title}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6c4652] dark:text-[#cbb3be]">
            {subject.comingSoonText ?? subject.heroDescription}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onSelectSubject('kardiologie')}
              className="rounded-xl bg-[#be123c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9f1239] dark:hover:bg-[#e11d48]"
            >
              Otevřít Kardiologii
            </button>
            <button
              type="button"
              onClick={() => onSelectSubject('pediatrie')}
              className="rounded-xl border border-[#ffd6e0] bg-[#fff7fa] px-4 py-2 text-xs font-semibold text-[#881337] hover:bg-[#fff0f4] dark:border-[#4a3142] dark:bg-[#3a1c2a] dark:text-[#fda4af] dark:hover:bg-[#492234]"
            >
              Otevřít Pediatrii
            </button>
          </div>
        </section>
      </main>
    );
  }

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const shown = filtered.slice(0, limit);
  const remaining = Math.max(0, filtered.length - shown.length);
  const nextBatch = Math.min(PAGE_SIZE, remaining);

  const searchPlaceholder =
    subject.id === 'kardiologie'
      ? 'Hledat téma, lék, EKG nález (např. fibrilace, troponin, manžeta)...'
      : subject.id === 'primarni_pece'
        ? 'Hledat téma, škálu nebo výkon (např. SPIKES, ABI, biofilm, SCORE2)...'
        : subject.id === 'vychova_ke_zdravi'
          ? 'Hledat pojem, zákon nebo téma (např. WHO, PIVO, BMI, Zdraví 2030)...'
          : 'Hledat téma, nemoc, lék nebo pojem (např. celiakie, očkování, Apgarová, DKA)...';

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2b151b] dark:text-[#f7ebf0] sm:text-3xl">
            {subject.hasEkg
              ? 'Banka otázek a EKG atlas'
              : `Banka otázek — ${subject.title}`}
          </h1>
          <p className="mt-1 text-sm text-[#6c4652] dark:text-[#cbb3be]">
            {subject.hasEkg
              ? `Prohlížej všech ${allQuestions.length} otázek, procvičuj EKG křivky i tabulky z přednášek a odhaluj správné odpovědi.`
              : `Prohlížej všech ${allQuestions.length} otázek z ${topics.length} okruhů přednášek a odhaluj správné odpovědi s vysvětlením.`}
          </p>
        </div>
        <span className="tabular-nums text-sm font-semibold text-[#be123c] dark:text-[#fb7185]">
          Nalezeno {filtered.length} otázek
        </span>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4 rounded-2xl border border-[#ffd6e0] bg-white p-4 dark:border-[#3b2735] dark:bg-[#1e151c] sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9b7380] dark:text-[#a28794]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder={searchPlaceholder}
              aria-label="Hledat v bance otázek"
              className="w-full rounded-xl border border-[#f1d4de] bg-[#fffafc] py-2.5 pl-9 pr-3 text-sm text-[#2b151b] placeholder:text-[#9b7380] focus:border-[#be123c] focus:outline-none dark:border-[#4a3142] dark:bg-[#271c25] dark:text-[#f7ebf0] dark:placeholder:text-[#a28794] dark:focus:border-[#fb7185]"
            />
          </div>
          <select
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value as 'all' | TopicId);
              setLimit(PAGE_SIZE);
            }}
            aria-label="Filtrovat podle okruhu"
            className="rounded-xl border border-[#f1d4de] bg-[#fffafc] px-3 py-2.5 text-sm font-medium text-[#2b151b] focus:border-[#be123c] focus:outline-none dark:border-[#4a3142] dark:bg-[#271c25] dark:text-[#f7ebf0] dark:focus:border-[#fb7185]"
          >
            <option value="all">Všechny okruhy ({allQuestions.length})</option>
            {topics.map((t) => {
              const count = allQuestions.filter((q) => q.topic === t.id).length;
              return (
                <option key={t.id} value={t.id}>
                  {t.order}. {t.shortTitle} ({count})
                </option>
              );
            })}
          </select>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-[#6c4652] dark:text-[#cbb3be]">
          {subject.hasEkg && (
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={onlyEkg}
                onChange={(e) => {
                  setOnlyEkg(e.target.checked);
                  setLimit(PAGE_SIZE);
                }}
                className="h-4 w-4 accent-[#be123c]"
              />
              <span>Jen EKG záznamy</span>
            </label>
          )}
          {hasAnyImages && (
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={onlyImages}
                onChange={(e) => {
                  setOnlyImages(e.target.checked);
                  setLimit(PAGE_SIZE);
                }}
                className="h-4 w-4 accent-[#be123c]"
              />
              <span>Jen s obrázky</span>
            </label>
          )}
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={onlyMulti}
              onChange={(e) => {
                setOnlyMulti(e.target.checked);
                setLimit(PAGE_SIZE);
              }}
              className="h-4 w-4 accent-[#be123c]"
            />
            <span>Jen více správných odpovědí</span>
          </label>
        </div>
      </div>

      {/* Question Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {shown.map((item) => {
          const isOpen = revealedIds.has(item.id);
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#ffdce5] bg-white p-5 dark:border-[#3b2735] dark:bg-[#1e151c]"
            >
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs text-[#6c4652] dark:text-[#a28794]">
                  <span className="font-semibold text-[#881337] dark:text-[#fda4af]">
                    {TOPIC_MAP[item.topic].shortTitle}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {item.correctIndices.length > 1
                      ? 'Více správných'
                      : 'Jedna správná'}
                  </span>
                  {item.isEkg && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>EKG</span>
                    </>
                  )}
                </div>

                <h2 className="text-base font-semibold leading-snug text-[#2b151b] dark:text-[#f7ebf0]">
                  {item.question}
                </h2>

                {item.image && (
                  <button
                    type="button"
                    onClick={() =>
                      setZoomImg({
                        src: item.image!,
                        alt: item.imageAlt || item.question,
                        caption: item.imageCaption,
                      })
                    }
                    className="group relative mt-3 block w-full overflow-hidden rounded-xl border border-[#ffe4ec] bg-[#fffafc] p-2 dark:border-[#4a3142] dark:bg-[#f8f5f6]"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt || item.question}
                      referrerPolicy="no-referrer"
                      className="mx-auto max-h-44 w-auto object-contain"
                    />
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#6c4652] group-hover:text-[#be123c]">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      Zvětšit
                    </span>
                  </button>
                )}
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => toggleReveal(item.id)}
                  className="w-full rounded-lg border border-[#ffd6e0] bg-[#fff0f4] py-2 text-xs font-semibold text-[#881337] transition-colors hover:bg-[#ffe0e8] dark:border-[#4a3142] dark:bg-[#3a1c2a] dark:text-[#fda4af] dark:hover:bg-[#492234]"
                >
                  {isOpen ? 'Skrýt odpověď' : 'Zobrazit správnou odpověď'}
                </button>
                {isOpen && (
                  <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/55 dark:text-emerald-100">
                    <ul className="list-disc space-y-0.5 pl-4 font-semibold">
                      {item.correctIndices.map((idx) => (
                        <li key={idx}>{item.options[idx]}</li>
                      ))}
                    </ul>
                    <p className="mt-2 text-emerald-900 dark:text-emerald-200">{item.explanation}</p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {remaining > 0 && (
        <div className="mt-6 flex flex-col items-center gap-2 text-center">
          <p className="tabular-nums text-xs text-[#6c4652] dark:text-[#cbb3be]">
            Zobrazeno {shown.length} z {filtered.length} otázek
          </p>
          <button
            type="button"
            onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
            className="rounded-xl border border-[#ffd6e0] bg-white px-5 py-2.5 text-sm font-semibold text-[#881337] shadow-xs transition-colors hover:bg-[#fff0f4] hover:text-[#be123c] dark:border-[#4a3142] dark:bg-[#271c25] dark:text-[#fda4af] dark:hover:bg-[#3a1c2a] dark:hover:text-[#f7ebf0]"
          >
            Zobrazit dalších {nextBatch} otázek
          </button>
        </div>
      )}

      {zoomImg && (
        <ImageModal
          src={zoomImg.src}
          alt={zoomImg.alt}
          caption={zoomImg.caption}
          onClose={() => setZoomImg(null)}
        />
      )}
    </main>
  );
}
