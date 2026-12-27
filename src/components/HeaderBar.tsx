import { Rocket } from 'lucide-react';
import type { AppView } from '../types/quiz';
import { DoctorIcon } from './DoctorIcon';

interface HeaderBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenRocketGame: () => void;
}

export function HeaderBar({
  activeView,
  onNavigate,
  onOpenRocketGame,
}: HeaderBarProps) {
  const navItems: Array<{ view: AppView; label: string }> = [
    { view: 'generator', label: 'Generátor' },
    { view: 'bank', label: 'Banka otázek' },
    { view: 'history', label: 'Historie' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#ffdbe5] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand mark with Doctor Icon */}
        <button
          type="button"
          onClick={() => onNavigate('generator')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c]"
        >
          <DoctorIcon size={38} />
          <span className="font-[Outfit] text-lg font-bold tracking-tight text-[#881337]">
            KardioSestra
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Hlavní navigace"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const isActive =
              activeView === item.view ||
              (item.view === 'generator' &&
                (activeView === 'quiz' || activeView === 'results'));
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#be123c] ${
                  isActive
                    ? 'text-[#be123c]'
                    : 'text-[#6c4652] hover:text-[#2b151b]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] rounded-full bg-[#be123c]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Rocket relaxation game CTA */}
        <button
          type="button"
          onClick={onOpenRocketGame}
          aria-label="Spustit relaxační hru s raketkou"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#be123c] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9f1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c]"
        >
          <Rocket className="h-4 w-4" aria-hidden="true" />
          <span>Oddech</span>
        </button>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobilní navigace"
        className="flex items-center justify-around border-t border-[#fff0f4] px-2 py-1.5 md:hidden"
      >
        {navItems.map((item) => {
          const isActive =
            activeView === item.view ||
            (item.view === 'generator' &&
              (activeView === 'quiz' || activeView === 'results'));
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-[#fff0f4] text-[#be123c]'
                  : 'text-[#6c4652] hover:text-[#2b151b]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
