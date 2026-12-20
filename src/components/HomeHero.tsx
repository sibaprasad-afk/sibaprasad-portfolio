import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { playClickTone, playHoverTick } from '../utils/sound';

interface HomeHeroProps {
  onExploreWork: () => void;
  onConnect: () => void;
}

export function HomeHero({ onExploreWork, onConnect }: HomeHeroProps) {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between px-5 pb-6 pt-32 sm:px-7 md:pb-8 md:pt-32"
    >
      {/* Main editorial centerpiece anchored with matching registration brackets */}
      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center py-8 md:py-12">
        {/* Quiet top-edge identity line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)] sm:mb-10"
        >
          <span className="text-[var(--fg)]">
            {portfolioData.personal.professionalTitle.toUpperCase()}
          </span>
          <span aria-hidden="true" className="text-[var(--border-strong)]">
            /
          </span>
          <span>{portfolioData.personal.location.toUpperCase()}</span>
        </motion.div>

        {/* Framed headline block echoing the WORK showcase L-bracket motif */}
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-3 -top-4 hidden h-4 w-4 border-l border-t border-[var(--fg)] opacity-45 lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-4 hidden h-4 w-4 border-r border-t border-[var(--fg)] opacity-45 lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -left-3 hidden h-4 w-4 border-b border-l border-[var(--fg)] opacity-45 lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -right-3 hidden h-4 w-4 border-b border-r border-[var(--fg)] opacity-45 lg:block"
          />

          <h1 className="max-w-[1160px] font-display text-[clamp(2.45rem,6.9vw,6.4rem)] font-semibold uppercase leading-[0.98] tracking-[-0.035em] text-[var(--fg)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{
                  duration: 0.72,
                  delay: 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                Exploring the future
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-[var(--fg-soft)]"
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{
                  duration: 0.72,
                  delay: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                of decentralized
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{
                  duration: 0.72,
                  delay: 0.38,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                technology
                <span className="text-[var(--accent)]">.</span>
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Introduction copy + CTA pair */}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-[var(--border)] pt-8 md:mt-12 md:grid-cols-12 md:gap-10">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.48,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-xl text-sm leading-[1.7] text-[var(--fg-muted)] sm:text-base md:col-span-6 lg:col-span-7"
          >
            {portfolioData.personal.introduction}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.58,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 md:col-span-6 md:justify-end lg:col-span-5"
          >
            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClickTone();
                onExploreWork();
              }}
              className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[var(--invert-bg)] px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--invert-fg)] transition-colors duration-200 hover:bg-[var(--accent)] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={2}
              />
            </button>

            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClickTone();
                onConnect();
              }}
              className="group inline-flex min-h-[46px] items-center gap-2 border border-[var(--border-strong)] bg-transparent px-6 py-3 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--fg)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap shrink-0"
            >
              <span>LET&apos;S CONNECT</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.85}
              />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom perimeter strip: Social links / Scroll cue / Availability */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.72 }}
        className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-4 font-mono text-[10px] tracking-[0.06em] text-[var(--fg-muted)] sm:flex-row sm:items-center sm:text-[11px]"
      >
        {/* Social Links */}
        <nav aria-label="Social links" className="flex flex-wrap items-center gap-5">
          {portfolioData.socials.map((social) => {
            const isExternal = social.url.startsWith('http');
            return (
              <a
                key={social.label}
                href={social.url}
                {...(isExternal
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                onMouseEnter={playHoverTick}
                onClick={playClickTone}
                className="inline-flex min-h-[32px] items-center gap-1 text-[var(--fg-muted)] transition-colors duration-200 hover:text-[var(--fg)] whitespace-nowrap shrink-0"
              >
                <span>{social.label.toUpperCase()}</span>
                <ArrowUpRight className="h-3 w-3 opacity-65" strokeWidth={1.75} />
              </a>
            );
          })}
        </nav>

        {/* Minimal animated scroll indicator */}
        <button
          type="button"
          onMouseEnter={playHoverTick}
          onClick={() => {
            playClickTone();
            onExploreWork();
          }}
          aria-label="Scroll down to selected work"
          className="group inline-flex min-h-[32px] items-center gap-2.5 text-[var(--fg)] transition-opacity hover:opacity-75 whitespace-nowrap shrink-0"
        >
          <span className="relative flex h-4 w-px overflow-hidden bg-[var(--border-strong)]">
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-2 bg-[var(--accent)]"
              animate={{ y: [-8, 16] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </span>
          <span>SCROLL TO WORK</span>
        </button>

        {/* Verified availability */}
        <p className="hidden text-right text-[var(--fg-muted)] lg:block whitespace-nowrap">
          {portfolioData.personal.availability.toUpperCase()}
        </p>
      </motion.div>
    </section>
  );
}
