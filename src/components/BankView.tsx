import { useMemo, useState } from 'react';
import { Maximize2, Search } from 'lucide-react';
import { TOPICS, TOPIC_MAP } from '../data/topics';
import type { QuizQuestion, TopicId } from '../types/quiz';
import { ImageModal } from './ImageModal';

interface BankViewProps {
  allQuestions: readonly QuizQuestion[];
}

export function BankView({ allQuestions }: BankViewProps) {
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [onlyImages, setOnlyImages] = useState(false);
  const [onlyEkg, setOnlyEkg] = useState(false);
  const [onlyMulti, setOnlyMulti] = useState(false);
  const [query, setQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [zoomImg, setZoomImg] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return allQuestions.filter((item) => {
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      if (onlyImages && !item.image) return false;
      if (onlyEkg && !item.isEkg) return false;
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
  }, [allQuestions, topicFilter, onlyImages, onlyEkg, onlyMulti, query]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const shown = filtered.slice(0, 60);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2b151b] sm:text-3xl">
            Banka otázek a EKG atlas
          </h1>
          <p className="mt-1 text-sm text-[#6c4652]">
            Prohlížej všech 350 otázek, procvičuj EKG křivky i tabulky z přednášek a odhaluj správné odpovědi.
          </p>
        </div>
        <span className="tabular-nums text-sm font-semibold text-[#be123c]">
          Nalezeno {filtered.length} otázek
        </span>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4 rounded-2xl border border-[#ffd6e0] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9b7380]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Hledat téma, lék, EKG nález (např. fibrilace, troponin, manžeta)..."
              aria-label="Hledat v bance otázek"
              className="w-full rounded-xl border border-[#f1d4de] bg-[#fffafc] py-2.5 pl-9 pr-3 text-sm text-[#2b151b] placeholder:text-[#9b7380] focus:border-[#be123c] focus:outline-none"
            />
          </div>
          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value as 'all' | TopicId)}
            aria-label="Filtrovat podle okruhu"
            className="rounded-xl border border-[#f1d4de] bg-[#fffafc] px-3 py-2.5 text-sm font-medium text-[#2b151b] focus:border-[#be123c] focus:outline-none"
          >
            <option value="all">Všechny okruhy (350)</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.order}. {t.shortTitle} (70)
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-[#6c4652]">
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={onlyEkg}
              onChange={(e) => setOnlyEkg(e.target.checked)}
              className="h-4 w-4 accent-[#be123c]"
            />
            <span>Jen EKG záznamy</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={onlyImages}
              onChange={(e) => setOnlyImages(e.target.checked)}
              className="h-4 w-4 accent-[#be123c]"
            />
            <span>Jen s obrázky</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={onlyMulti}
              onChange={(e) => setOnlyMulti(e.target.checked)}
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
              className="flex flex-col justify-between rounded-2xl border border-[#ffdce5] bg-white p-5"
            >
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs text-[#6c4652]">
                  <span className="font-semibold text-[#881337]">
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

                <h2 className="text-base font-semibold leading-snug text-[#2b151b]">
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
                    className="group relative mt-3 block w-full overflow-hidden rounded-xl border border-[#ffe4ec] bg-[#fffafc] p-2"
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
                  className="w-full rounded-lg border border-[#ffd6e0] bg-[#fff0f4] py-2 text-xs font-semibold text-[#881337] transition-colors hover:bg-[#ffe0e8]"
                >
                  {isOpen ? 'Skrýt odpověď' : 'Zobrazit správnou odpověď'}
                </button>
                {isOpen && (
                  <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950">
                    <ul className="list-disc space-y-0.5 pl-4 font-semibold">
                      {item.correctIndices.map((idx) => (
                        <li key={idx}>{item.options[idx]}</li>
                      ))}
                    </ul>
                    <p className="mt-2 text-emerald-900">{item.explanation}</p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length > shown.length && (
        <p className="mt-6 text-center text-xs text-[#6c4652]">
          Zobrazeno prvních {shown.length} z {filtered.length} otázek — upřesni vyhledávání nebo filtr okruhu.
        </p>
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
