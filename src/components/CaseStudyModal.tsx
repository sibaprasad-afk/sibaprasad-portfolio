import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { Project } from '../data/portfolio';
import { MediaFrame, SystemSpecimen } from './MediaFrame';
import { ProjectSchematic } from './ShowcaseStage';
import { playClickTone, playHoverTick } from '../utils/sound';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
}: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const onNavigateRef = useRef(onNavigate);
  const isOpen = Boolean(project);

  useEffect(() => {
    onCloseRef.current = onClose;
    onNavigateRef.current = onNavigate;
  }, [onClose, onNavigate]);

  // Capture triggering element strictly on closed -> open transition,
  // and restore focus when closing or unmounting.
  useEffect(() => {
    if (!isOpen) return;

    const triggerEl = document.activeElement;
    lastFocusedRef.current =
      triggerEl instanceof HTMLElement ? triggerEl : null;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      const elementToRestore = lastFocusedRef.current;
      lastFocusedRef.current = null;
      if (
        elementToRestore &&
        elementToRestore.isConnected &&
        typeof elementToRestore.focus === 'function'
      ) {
        elementToRestore.focus();
      }
    };
  }, [isOpen]);

  // Keyboard handling (Escape, Tab focus trap, ArrowLeft/ArrowRight navigation)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (event.key === 'ArrowRight') onNavigateRef.current('next');
      if (event.key === 'ArrowLeft') onNavigateRef.current('prev');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[70] flex flex-col bg-[var(--bg)]/96 backdrop-blur-md"
        >
          {/* Sticky monograph top bar */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-6 md:h-20 md:px-10 lg:px-14">
            <div className="flex min-w-0 items-center gap-3 text-xs text-[var(--fg-muted)] sm:text-sm">
              <span className="font-mono text-[var(--fg)] tabular-nums">
                {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate text-[var(--fg)]">{project.title}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--accent)] sm:inline">
                {project.status}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClickTone();
                onClose();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 px-3 text-sm font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
              aria-label="Close project dossier"
            >
              <span>Close</span>
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 overflow-y-auto"
          >
            <div className="mx-auto max-w-[1160px] px-6 py-12 md:px-10 md:py-16 lg:py-20">
              <div className="grid grid-cols-1 gap-8 border-b border-[var(--border)] pb-10 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[var(--accent)]">
                      {project.status}
                    </span>
                  </p>
                  <h2
                    id="case-study-title"
                    className="mt-4 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--fg)]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-[1.68] text-[var(--fg-soft)] md:text-lg">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="space-y-4 text-sm lg:col-span-5 lg:text-right">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
                      Role
                    </p>
                    <p className="mt-1 text-[var(--fg)]">{project.role}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
                      Status
                    </p>
                    <p className="mt-1 font-medium text-[var(--accent)]">
                      {project.status}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
                      Repository
                    </p>
                    {project.caseStudy.repoUrl && (
                      <a
                        href={project.caseStudy.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClickTone}
                        className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
                      >
                        <span>{project.caseStudy.repoUrl.replace('https://', '')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-10 overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)]">
                {project.motif ? (
                  <ProjectSchematic
                    motif={project.motif}
                    index={project.index}
                    aspectClass="aspect-[16/9]"
                  />
                ) : project.visualType === 'specimen' ? (
                  <SystemSpecimen
                    label={project.title}
                    subtitle={`${project.category} · Full System Overview`}
                    aspectClass="aspect-[16/9]"
                  />
                ) : (
                  <MediaFrame
                    src={project.coverImage}
                    alt={project.coverAlt}
                    aspectClass="aspect-[16/9]"
                    priority
                    fallbackTitle={project.title}
                  />
                )}
              </div>

              <div className="mt-14 space-y-12">
                <CaseStudyRow index="01" heading="Overview">
                  <p className="text-base leading-[1.72] text-[var(--fg-soft)]">
                    {project.caseStudy.overview}
                  </p>
                </CaseStudyRow>

                <CaseStudyRow index="02" heading="Contributions">
                  <ul className="grid grid-cols-1 gap-x-8 gap-y-3 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
                    {project.contributions.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 border-b border-[var(--border-subtle)] pb-2.5 text-sm text-[var(--fg-soft)]"
                      >
                        <span className="pt-0.5 font-mono text-[11px] tabular-nums text-[var(--accent)]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CaseStudyRow>

                <CaseStudyRow index="03" heading="Challenge">
                  <p className="text-base leading-[1.72] text-[var(--fg-muted)]">
                    {project.caseStudy.challenge}
                  </p>
                </CaseStudyRow>

                <CaseStudyRow index="04" heading="Goals">
                  <ul className="space-y-3 border-t border-[var(--border)] pt-4">
                    {project.caseStudy.goals.map((goal, idx) => (
                      <li
                        key={goal}
                        className="flex items-start gap-4 border-b border-[var(--border-subtle)] pb-3 text-sm leading-[1.6] text-[var(--fg-soft)] md:text-base"
                      >
                        <span className="pt-1 font-mono text-xs tabular-nums text-[var(--accent)]">
                          0{idx + 1}
                        </span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </CaseStudyRow>

                <CaseStudyRow index="05" heading="Research">
                  <p className="text-base leading-[1.72] text-[var(--fg-muted)]">
                    {project.caseStudy.research}
                  </p>
                </CaseStudyRow>

                <CaseStudyRow index="06" heading="Technology Stack">
                  <ul className="flex flex-wrap gap-2">
                    {project.tools.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--fg)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm leading-[1.7] text-[var(--fg-muted)]">
                    {project.caseStudy.development}
                  </p>
                  {project.stackNote && (
                    <p className="mt-3 font-mono text-[11px] leading-[1.6] text-[var(--fg-muted)]">
                      Note: {project.stackNote}
                    </p>
                  )}
                </CaseStudyRow>

                <CaseStudyRow index="07" heading="Current Status">
                  <p className="text-base leading-[1.72] text-[var(--fg-soft)]">
                    {project.caseStudy.finalResults}
                  </p>
                </CaseStudyRow>
              </div>

              {project.caseStudy.screenshots.length > 0 && (
                <div className="mt-16 border-t border-[var(--border)] pt-12">
                  <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                    Project Plates
                  </h3>
                  <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                    {project.caseStudy.screenshots.map((shot, i) => (
                      <figure key={shot.caption} className="space-y-3">
                        <div className="overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)]">
                          {shot.variant === 'specimen' || !shot.image ? (
                            <SystemSpecimen
                              label={`Detail Plate 0${i + 1}`}
                              subtitle={shot.caption}
                              aspectClass="aspect-[16/10]"
                            />
                          ) : (
                            <MediaFrame
                              src={shot.image}
                              alt={shot.caption}
                              aspectClass="aspect-[16/10]"
                              fallbackTitle={shot.caption}
                            />
                          )}
                        </div>
                        <figcaption className="text-xs text-[var(--fg-muted)]">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--border)] pt-8">
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  {project.caseStudy.liveUrl && (
                    <a
                      href={project.caseStudy.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClickTone}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[var(--invert-bg)] px-6 py-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--invert-fg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                    >
                      <span>VISIT LIVE PROJECT</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  )}

                  {project.caseStudy.repoUrl && (
                    <a
                      href={project.caseStudy.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={playHoverTick}
                      onClick={playClickTone}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[var(--accent)] px-6 py-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-white transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>VIEW ON GITHUB</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickTone();
                      onNavigate('prev');
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--border)] px-4 py-2 text-sm text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickTone();
                      onNavigate('next');
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--border)] px-4 py-2 text-sm text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CaseStudyRow({
  index,
  heading,
  children,
}: {
  index: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">
        <p className="font-mono text-xs text-[var(--fg-muted)] tabular-nums">
          {index}.
        </p>
        <h3 className="mt-1 font-display text-lg font-medium text-[var(--fg)] md:text-xl">
          {heading}
        </h3>
      </div>
      <div className="md:col-span-8">{children}</div>
    </div>
  );
}
