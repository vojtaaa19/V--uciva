import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageModalProps {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export function ImageModal({ src, alt, caption, onClose }: ImageModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Zvětšený náhled obrázku"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b151b]/75 p-4 dark:bg-black/80 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:border dark:border-[#3b2735] dark:bg-[#1e151c]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#ffe0e8] px-5 py-3.5 dark:border-[#3b2735]">
          <p className="truncate text-sm font-medium text-[#2b151b] dark:text-[#f7ebf0]">
            {caption || alt}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zavřít zvětšený obrázek"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#6c4652] transition-colors hover:bg-[#fff0f4] hover:text-[#be123c] focus-visible:outline-2 focus-visible:outline-[#be123c] dark:text-[#cbb3be] dark:hover:bg-[#3a1c2a] dark:hover:text-[#fda4af]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-1 items-center justify-center overflow-auto bg-[#fffafc] p-4 dark:bg-[#f8f5f6] md:p-6">
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            className="max-h-[76vh] w-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
