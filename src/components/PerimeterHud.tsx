import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { playClickTone, playHoverTick, playToggleChime } from '../utils/sound';

export type ActiveView = 'work' | 'contact' | 'approach' | 'not-found';

interface PerimeterHudProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  theme: 'dark' | 'light';
  onToggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function PerimeterHud({
  activeView,
  onChangeView,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
}: PerimeterHudProps) {
  const [clock, setClock] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat(undefined, {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setClock(formatted);
      } catch {
        setClock('');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 py-3.5 transition-all duration-300 md:px-7 md:py-5 ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--bg)]/82 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[var(--bg)]/75 via-[var(--bg)]/30 to-transparent'
      }`}
    >
      <div className="flex items-start justify-between gap-2 min-[360px]:gap-3 font-mono text-[11px] leading-[1.4] tracking-[0.04em] text-[var(--fg-muted)] sm:gap-5 sm:text-[13px]">
        {/* Left: Brand Identity OR Back to Work */}
        <div className="min-w-0 flex-1 overflow-hidden sm:flex-initial">
          {activeView === 'work' ? (
            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClickTone();
                onChangeView('work');
              }}
              className="group block w-full min-w-0 overflow-hidden text-left transition-opacity hover:opacity-80"
            >
              <span className="block truncate text-[11.5px] min-[360px]:text-[12.5px] font-semibold text-[var(--fg)] sm:text-[15px]">
                {portfolioData.personal.brandMark}
              </span>
              <span className="mt-0.5 hidden max-w-[260px] truncate text-[11px] text-[var(--fg-muted)] sm:block sm:text-[12px]">
                {portfolioData.personal.professionalTitle}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClickTone();
                onChangeView('work');
              }}
              className="inline-flex min-h-[36px] max-w-full items-center gap-2 overflow-hidden whitespace-nowrap text-[11.5px] font-semibold text-[var(--fg)] transition-opacity hover:opacity-75 sm:text-[13px]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span className="truncate">BACK TO WORK</span>
            </button>
          )}
        </div>

        {/* Center-Left: Availability & Live Clock (desktop) */}
        <div className="hidden whitespace-nowrap lg:block">
          <p className="text-[12px] text-[var(--fg)] sm:text-[13px]">
            OPEN TO INTERNSHIPS &amp; FREELANCE
          </p>
          <p className="mt-0.5 text-[12px] tabular-nums text-[var(--fg-muted)] sm:text-[13px]">
            {clock || '00:00:00'} {portfolioData.personal.timezone}
          </p>
        </div>

        {/* Center-Right: Lights & Sound switches (tablet/desktop) */}
        <div className="hidden whitespace-nowrap sm:flex sm:flex-col sm:items-start sm:gap-1">
          <button
            type="button"
            onMouseEnter={playHoverTick}
            onClick={(e) => {
              playClickTone();
              onToggleTheme(e);
            }}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'light'}
            className="py-0.5 text-left text-[12px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] sm:text-[13px]"
          >
            {theme === 'dark' ? 'LIGHTS ON' : 'LIGHTS OFF'}
          </button>
          <button
            type="button"
            onMouseEnter={playHoverTick}
            onClick={() => {
              playToggleChime(!soundEnabled);
              onToggleSound();
            }}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable ambient sound'}
            className="py-0.5 text-left text-[12px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] sm:text-[13px]"
          >
            {soundEnabled ? 'SOUND ON' : 'SOUND OFF'}
          </button>
        </div>

        {/* Right: Primary CONTACT button + ABOUT / APPROACH toggle */}
        <div className="flex shrink-0 flex-col items-end gap-1 whitespace-nowrap">
          <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClickTone();
                onChangeView(activeView === 'approach' ? 'work' : 'approach');
              }}
              aria-label={
                activeView === 'approach'
                  ? 'Close About and Approach page'
                  : 'Open About, Approach, Experience and Resume'
              }
              aria-current={activeView === 'approach' ? 'page' : undefined}
              className={`px-1.5 py-1 text-[11px] transition-colors sm:order-2 sm:text-[13px] ${
                activeView === 'approach'
                  ? 'text-[var(--fg)] underline underline-offset-4'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              <span className="sm:hidden">ABOUT</span>
              <span className="hidden sm:inline">ABOUT · APPROACH</span>
            </button>

            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClickTone();
                onChangeView(activeView === 'contact' ? 'work' : 'contact');
              }}
              aria-current={activeView === 'contact' ? 'page' : undefined}
              className={`px-3 py-1.5 text-[11px] font-semibold transition-opacity hover:opacity-85 sm:order-1 sm:px-4 sm:py-1.5 sm:text-[13px] ${
                activeView === 'contact'
                  ? 'border border-[var(--fg)] bg-transparent text-[var(--fg)]'
                  : 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
              }`}
            >
              {activeView === 'contact' ? 'CLOSE' : 'CONTACT'}
            </button>
          </div>
        </div>
      </div>

      {/* Compact single-row mobile utility strip */}
      <div className="mt-2 flex items-center justify-between border-t border-[var(--border-subtle)] pt-1.5 font-mono text-[10.5px] tracking-[0.05em] text-[var(--fg-muted)] sm:hidden">
        <span className="truncate pr-3">
          {activeView === 'work'
            ? portfolioData.personal.professionalTitle
            : portfolioData.personal.location}
        </span>
        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            onClick={(e) => {
              playClickTone();
              onToggleTheme(e);
            }}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'light'}
            className="min-h-[28px] whitespace-nowrap text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            {theme === 'dark' ? 'LIGHT' : 'DARK'}
          </button>
          <button
            type="button"
            onClick={() => {
              playToggleChime(!soundEnabled);
              onToggleSound();
            }}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable ambient sound'}
            className="min-h-[28px] whitespace-nowrap text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            {soundEnabled ? 'SFX ON' : 'SFX OFF'}
          </button>
        </div>
      </div>
    </header>
  );
}
