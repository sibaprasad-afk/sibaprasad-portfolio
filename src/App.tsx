import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { portfolioData, Project } from './data/portfolio';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { PerimeterHud, ActiveView } from './components/PerimeterHud';
import { HomeHero } from './components/HomeHero';
import { ShowcaseStage } from './components/ShowcaseStage';
import { CustomCursor } from './components/CustomCursor';
import { setSoundEnabled } from './utils/sound';

const MadLibsContact = lazy(() =>
  import('./components/MadLibsContact').then((mod) => ({
    default: mod.MadLibsContact,
  }))
);
const ApproachDossier = lazy(() =>
  import('./components/ApproachDossier').then((mod) => ({
    default: mod.ApproachDossier,
  }))
);
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((mod) => ({
    default: mod.CaseStudyModal,
  }))
);

const THEME_STORAGE_KEY = 'portfolio_theme_preference';
const SOUND_STORAGE_KEY = 'portfolio_sound_preference';

function readInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

function readInitialSound(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
}

const KNOWN_PATH_SLUGS = new Set(['', 'work', 'about', 'approach', 'contact']);
const APPROACH_SECTION_SLUGS = new Set([
  'about',
  'approach',
  'process',
  'expertise',
  'experience',
  'credentials',
  'services',
  'resume-print-area',
]);

function readPathSlug(): string {
  if (typeof window === 'undefined') return '';
  return window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
}

function readHashSlug(): string {
  if (typeof window === 'undefined') return '';
  return window.location.hash.replace(/^#/, '').trim().toLowerCase();
}

function readRouteSlug(): string {
  const hash = readHashSlug();
  const path = readPathSlug();
  return hash || path;
}

function readInitialView(): ActiveView {
  const path = readPathSlug();
  if (!KNOWN_PATH_SLUGS.has(path)) return 'not-found';
  const hash = readHashSlug();
  const route = hash || path;
  if (route === 'contact') return 'contact';
  if (APPROACH_SECTION_SLUGS.has(route)) return 'approach';
  return 'work';
}

function ViewFallback() {
  return (
    <div
      className="flex min-h-[100dvh] w-full items-center justify-center font-mono text-[11px] tracking-[0.1em] text-[var(--fg-muted)]"
      role="status"
      aria-live="polite"
    >
      LOADING…
    </div>
  );
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(readInitialView);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactTopic, setContactTopic] = useState<string>(
    portfolioData.contact.projectTypes[0]
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(readInitialTheme);
  const [soundEnabled, setSoundPref] = useState<boolean>(readInitialSound);

  const scrollToElementIfNeeded = useCallback((id: string) => {
    if (!id) return;
    let attempts = 0;
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts < 16) {
        attempts += 1;
        window.setTimeout(tryScroll, 60);
      }
    };
    window.setTimeout(tryScroll, 60);
  }, []);

  useEffect(() => {
    // Handle direct /#work or Approach section hash visit on initial page load
    const initialView = readInitialView();
    const initialHash = readHashSlug();
    if (initialView === 'work' && initialHash === 'work') {
      scrollToElementIfNeeded('work');
    } else if (
      initialView === 'approach' &&
      APPROACH_SECTION_SLUGS.has(initialHash) &&
      initialHash !== 'about' &&
      initialHash !== 'approach'
    ) {
      scrollToElementIfNeeded(initialHash);
    }

    const syncViewFromUrl = () => {
      const nextView = readInitialView();
      const slug = readRouteSlug();
      setSelectedProject(null);
      setActiveView(nextView);
      if (nextView === 'work' && slug === 'work') {
        scrollToElementIfNeeded('work');
      } else if (
        nextView === 'approach' &&
        APPROACH_SECTION_SLUGS.has(slug) &&
        slug !== 'about' &&
        slug !== 'approach'
      ) {
        scrollToElementIfNeeded(slug);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', syncViewFromUrl);
    window.addEventListener('popstate', syncViewFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncViewFromUrl);
      window.removeEventListener('popstate', syncViewFromUrl);
    };
  }, [scrollToElementIfNeeded]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        'content',
        theme === 'dark' ? '#050507' : '#C4C4C2'
      );
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    setSoundEnabled(soundEnabled);
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? 'on' : 'off');
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  // Centralized body scroll lock for open modal
  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleToggleTheme = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
      const x = event.clientX || window.innerWidth * 0.68;
      const y = event.clientY || 28;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
        };
      };

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (docWithTransition.startViewTransition && !prefersReducedMotion) {
        const transition = docWithTransition.startViewTransition(() => {
          document.documentElement.classList.toggle('dark', nextTheme === 'dark');
          setTheme(nextTheme);
        });

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 620,
                easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {});
      } else {
        setTheme(nextTheme);
      }
    },
    [theme]
  );

  const handleToggleSound = useCallback(() => {
    setSoundPref((prev) => !prev);
  }, []);

  const handleChangeView = useCallback(
    (view: ActiveView) => {
      setSelectedProject(null);
      if (view === activeView && view === 'work') {
        try {
          if (window.location.hash) {
            window.history.pushState(
              null,
              '',
              `${window.location.pathname}${window.location.search}`
            );
          }
        } catch {
          // ignore sandboxed history restrictions
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (view !== activeView) {
        setActiveView(view);
        try {
          const basePath = '/';
          const nextUrl =
            view === 'work'
              ? `${basePath}${window.location.search}`
              : view === 'not-found'
                ? `${window.location.pathname}${window.location.search}`
                : `${basePath}${window.location.search}#${view}`;
          window.history.pushState(null, '', nextUrl);
        } catch {
          // Ignore history restrictions inside sandboxed iframes
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeView]
  );

  const handleGoToContact = useCallback(
    (topic?: string) => {
      if (topic) {
        setContactTopic(topic);
      }
      handleChangeView('contact');
    },
    [handleChangeView]
  );

  const handleExploreWork = useCallback(() => {
    try {
      const targetUrl = `${window.location.pathname}${window.location.search}#work`;
      if (window.location.hash !== '#work') {
        window.history.pushState(null, '', targetUrl);
      }
    } catch {
      // ignore history restrictions
    }
    document
      .getElementById('work')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const list = portfolioData.projects;
      const currentIdx = list.findIndex((p) => p.id === selectedProject.id);
      if (currentIdx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (currentIdx + 1) % list.length
          : (currentIdx - 1 + list.length) % list.length;
      setSelectedProject(list[nextIdx]);
    },
    [selectedProject]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[var(--fg)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--invert-bg)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--invert-fg)]"
        >
          Skip to main content
        </a>

        <AtmosphericBackground
          theme={theme}
          paused={Boolean(selectedProject)}
        />
        <CustomCursor />

        <PerimeterHud
          activeView={activeView}
          onChangeView={handleChangeView}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
          <AnimatePresence mode="wait" initial={false}>
            {activeView === 'work' && (
              <motion.div
                key="view-work"
                initial={{ opacity: 0, filter: 'blur(12px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(12px)' }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <HomeHero
                  onExploreWork={handleExploreWork}
                  onConnect={() => handleChangeView('contact')}
                />
                <ShowcaseStage
                  onOpenProject={setSelectedProject}
                  isModalOpen={Boolean(selectedProject)}
                  onBackToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                />
                <footer className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-10 sm:px-8 lg:px-12">
                  <div className="flex flex-col gap-2 border-t border-[var(--border)] pt-6 font-mono text-[10.5px] tracking-[0.05em] text-[var(--fg-muted)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                    <span>
                      © {portfolioData.personal.copyrightYear} {portfolioData.personal.fullName}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                      <span>{portfolioData.personal.location}</span>
                      <a
                        href={portfolioData.personal.emailHref}
                        className="underline-offset-4 transition-colors hover:text-[var(--fg)] hover:underline"
                      >
                        {portfolioData.personal.email}
                      </a>
                    </div>
                  </div>
                </footer>
              </motion.div>
            )}

            {activeView === 'contact' && (
              <motion.div
                key="view-contact"
                initial={{ opacity: 0, filter: 'blur(12px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(12px)' }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <Suspense fallback={<ViewFallback />}>
                  <MadLibsContact
                    selectedTopic={contactTopic}
                    onTopicChange={setContactTopic}
                  />
                </Suspense>
              </motion.div>
            )}

            {activeView === 'approach' && (
              <motion.div
                key="view-approach"
                initial={{ opacity: 0, filter: 'blur(12px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(12px)' }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <Suspense fallback={<ViewFallback />}>
                  <ApproachDossier onGoToContact={handleGoToContact} />
                </Suspense>
              </motion.div>
            )}

            {activeView === 'not-found' && (
              <motion.section
                key="view-not-found"
                aria-labelledby="not-found-heading"
                initial={{ opacity: 0, filter: 'blur(12px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(12px)' }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 text-center"
              >
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  ERROR
                </p>
                <h1
                  id="not-found-heading"
                  className="mt-4 font-display text-[clamp(5rem,18vw,11rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--fg)]"
                >
                  404<span className="text-[var(--accent)]">.</span>
                </h1>
                <p className="mt-5 font-sans text-base text-[var(--fg-soft)] sm:text-lg">
                  This page doesn&apos;t exist.
                </p>
                <button
                  type="button"
                  onClick={() => handleChangeView('work')}
                  className="mt-9 inline-flex min-h-[44px] items-center justify-center bg-[var(--invert-bg)] px-6 py-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--invert-fg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                >
                  RETURN HOME
                </button>
              </motion.section>
            )}
          </AnimatePresence>
        </main>

        <Suspense fallback={null}>
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onNavigate={handleNavigateProject}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
