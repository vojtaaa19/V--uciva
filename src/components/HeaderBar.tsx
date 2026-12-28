import { Baby, HeartPulse, Moon, Rocket, ShieldCheck, Stethoscope, Sun } from 'lucide-react';
import { SUBJECTS } from '../data/topics';
import type { AppView, SubjectId } from '../types/quiz';
import { DoctorIcon } from './DoctorIcon';

interface HeaderBarProps {
  activeView: AppView;
  activeSubject: SubjectId;
  questionCounts: Record<SubjectId, number>;
  isDark: boolean;
  onToggleTheme: () => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onNavigate: (view: AppView) => void;
  onOpenRocketGame: () => void;
}

export function HeaderBar({
  activeView,
  activeSubject,
  questionCounts,
  isDark,
  onToggleTheme,
  onSelectSubject,
  onNavigate,
  onOpenRocketGame,
}: HeaderBarProps) {
  const navItems: Array<{ view: AppView; label: string }> = [
    { view: 'generator', label: 'Generátor' },
    { view: 'bank', label: 'Banka otázek' },
    { view: 'history', label: 'Historie' },
  ];

  const renderSubjectIcon = (id: SubjectId) => {
    switch (id) {
      case 'kardiologie':
        return <HeartPulse className="hidden h-3.5 w-3.5 shrink-0 sm:block" aria-hidden="true" />;
      case 'pediatrie':
        return <Baby className="hidden h-3.5 w-3.5 shrink-0 sm:block" aria-hidden="true" />;
      case 'vychova_ke_zdravi':
        return <ShieldCheck className="hidden h-3.5 w-3.5 shrink-0 sm:block" aria-hidden="true" />;
      case 'primarni_pece':
      default:
        return <Stethoscope className="hidden h-3.5 w-3.5 shrink-0 sm:block" aria-hidden="true" />;
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#ffdbe5] bg-white/95 backdrop-blur-sm dark:border-[#3b2735] dark:bg-[#1e151c]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand mark with Doctor Icon */}
        <button
          type="button"
          onClick={() => onNavigate('generator')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c]"
        >
          <DoctorIcon size={38} />
          <span className="font-[Outfit] text-lg font-bold tracking-tight text-[#881337] dark:text-[#fda4af]">
            Pro Sestřičky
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
                    ? 'text-[#be123c] dark:text-[#fb7185]'
                    : 'text-[#6c4652] hover:text-[#2b151b] dark:text-[#cbb3be] dark:hover:text-[#f7ebf0]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] rounded-full bg-[#be123c] dark:bg-[#fb7185]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + Rocket relaxation game CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'
            }
            title={
              isDark ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'
            }
            aria-pressed={isDark}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#f3d9e2] bg-[#fff7fa] text-[#881337] transition-colors hover:border-[#fda4af] hover:bg-[#fff0f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c] dark:border-[#4a3142] dark:bg-[#271c25] dark:text-[#fda4af] dark:hover:border-[#fb7185]/60 dark:hover:bg-[#3a1c2a]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenRocketGame}
            aria-label="Spustit relaxační hru s raketkou"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#be123c] px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9f1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c] dark:hover:bg-[#e11d48] sm:px-4"
          >
            <Rocket className="h-4 w-4" aria-hidden="true" />
            <span>Oddech</span>
          </button>
        </div>
      </div>

      {/* Subject Switcher Bar */}
      <div className="border-t border-[#fff0f4] bg-[#fff7fa] dark:border-[#2e1e29] dark:bg-[#191118]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-wider text-[#9b7380] dark:text-[#a28794] sm:inline">
            Učivo
          </span>
          <div
            role="tablist"
            aria-label="Přepínač učiva"
            className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto sm:flex-wrap sm:gap-2"
          >
            {SUBJECTS.map((subj) => {
              const selected = activeSubject === subj.id;
              const count = questionCounts[subj.id] ?? 0;
              return (
                <button
                  key={subj.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectSubject(subj.id)}
                  className={`inline-flex min-w-0 items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#be123c] sm:gap-1.5 sm:px-3.5 sm:text-[13px] ${
                    selected
                      ? 'border-[#be123c] bg-[#be123c] text-white shadow-xs dark:border-[#e11d48]'
                      : 'border-[#f3d9e2] bg-white text-[#6c4652] hover:border-[#fda4af] hover:text-[#881337] dark:border-[#3b2735] dark:bg-[#271c25] dark:text-[#cbb3be] dark:hover:border-[#fb7185]/50 dark:hover:text-[#fda4af]'
                  }`}
                >
                  {renderSubjectIcon(subj.id)}
                  <span className="whitespace-nowrap">{subj.shortTitle}</span>
                  <span
                    className={`hidden tabular-nums text-[11px] font-medium sm:inline ${
                      selected
                        ? 'text-rose-100'
                        : 'text-[#9b7380] dark:text-[#a28794]'
                    }`}
                  >
                    {subj.comingSoon ? 'brzy' : `${count}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobilní navigace"
        className="flex items-center justify-around border-t border-[#fff0f4] px-2 py-1.5 dark:border-[#2e1e29] md:hidden"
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
                  ? 'bg-[#fff0f4] text-[#be123c] dark:bg-[#3a1c2a] dark:text-[#fda4af]'
                  : 'text-[#6c4652] hover:text-[#2b151b] dark:text-[#cbb3be] dark:hover:text-[#f7ebf0]'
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
