import { useId } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData, Project } from '../data/portfolio';
import { MediaFrame } from './MediaFrame';
import { playClickTone, playHoverTick } from '../utils/sound';

interface ShowcaseStageProps {
  onOpenProject: (project: Project) => void;
  isModalOpen?: boolean;
  onBackToTop?: () => void;
}

export function ShowcaseStage({
  onOpenProject,
  onBackToTop,
}: ShowcaseStageProps) {
  const projects = portfolioData.projects;

  return (
    <section
      id="work"
      aria-label="Selected projects showcase"
      className="relative w-full overflow-x-clip py-24 sm:py-28 lg:py-32"
    >
      {/* SUBTLE GIANT BACKGROUND TYPOGRAPHY */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
      >
        <div className="flex w-max items-center gap-[5vw] whitespace-nowrap font-display text-[clamp(4.5rem,13vw,13rem)] font-bold leading-none tracking-[-0.04em] text-[var(--fg-faint)] opacity-45">
          <span>SENTINEL.AI</span>
          <span>/</span>
          <span>DOSETIX.COM</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--fg-muted)]">
              SELECTED WORK · {String(projects.length).padStart(2, '0')} PROJECTS
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--fg)]">
              Current Builds
            </h2>
          </div>

          <div className="flex items-center gap-5 font-mono text-[11px] tracking-[0.08em]">
            <span className="font-semibold text-[var(--accent)]">
              IN DEVELOPMENT
            </span>
            {onBackToTop && (
              <button
                type="button"
                onMouseEnter={playHoverTick}
                onClick={() => {
                  playClickTone();
                  onBackToTop();
                }}
                className="whitespace-nowrap shrink-0 text-[var(--fg-muted)] underline-offset-4 transition-colors hover:text-[var(--fg)] hover:underline"
              >
                ↑ HERO
              </button>
            )}
          </div>
        </motion.div>

        {/* ARCHITECTURAL 2-CARD EDITORIAL GRID */}
        <div className="relative">
          {/* Corner registration brackets framing the two-card stage */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2.5 -top-2.5 hidden h-5 w-5 border-l border-t border-[var(--fg)] opacity-45 sm:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-5 w-5 border-r border-t border-[var(--fg)] opacity-45 sm:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 hidden h-5 w-5 border-b border-l border-[var(--fg)] opacity-45 sm:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -right-2.5 hidden h-5 w-5 border-b border-r border-[var(--fg)] opacity-45 sm:block"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                delay={idx * 0.08}
                onOpen={() => onOpenProject(project)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  delay,
  onOpen,
}: {
  project: Project;
  delay: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="plate-glass-edge group flex h-full flex-col border border-[var(--border)] bg-[var(--bg-panel)] backdrop-blur-sm transition-colors duration-300 hover:border-[var(--border-strong)]"
    >
      {/* ABSTRACT SCHEMATIC HEADER PLATE (clickable to view full details) */}
      <button
        type="button"
        onMouseEnter={playHoverTick}
        onClick={() => {
          playClickTone();
          onOpen();
        }}
        aria-label={`View details for ${project.title}`}
        className="relative block w-full overflow-hidden border-b border-[var(--border)] text-left focus-visible:outline-offset-[-2px]"
      >
        {project.motif ? (
          <ProjectSchematic
            motif={project.motif}
            index={project.index}
            aspectClass="aspect-[16/9]"
          />
        ) : (
          <MediaFrame
            src={project.coverImage}
            alt={project.coverAlt}
            aspectClass="aspect-[16/9]"
            fallbackTitle={project.title}
          />
        )}

        {/* Quiet hover affordance overlay */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/20"
        >
          <span className="translate-y-1 bg-[var(--invert-bg)] px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--invert-fg)] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            OPEN DOSSIER
          </span>
        </span>
      </button>

      {/* CARD BODY */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] tracking-[0.08em]">
          <div className="flex items-center gap-2.5 text-[var(--fg-muted)]">
            <span className="tabular-nums text-[var(--fg)]">{project.index}</span>
            <span aria-hidden="true">/</span>
            <span className="uppercase">{project.category}</span>
          </div>
          <span className="font-semibold uppercase text-[var(--accent)]">
            {project.status}
          </span>
        </div>

        {/* Title & Role */}
        <h3 className="mt-5 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--fg)]">
          <button
            type="button"
            onMouseEnter={playHoverTick}
            onClick={() => {
              playClickTone();
              onOpen();
            }}
            className="text-left transition-colors hover:text-[var(--accent)]"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2 font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
          ROLE · <span className="text-[var(--fg-soft)]">{project.role}</span>
        </p>

        {/* Description */}
        <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-[var(--fg-soft)]">
          {project.shortDescription}
        </p>

        {/* Documented Tech Stack */}
        <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
          <p className="font-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--fg-muted)]">
            TECH STACK
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${project.title} technology stack`}>
            {project.tools.map((tech) => (
              <li
                key={tech}
                className="border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10.5px] leading-none text-[var(--fg-soft)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Row */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <button
            type="button"
            onMouseEnter={playHoverTick}
            onClick={() => {
              playClickTone();
              onOpen();
            }}
            className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap shrink-0 bg-[var(--invert-bg)] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--invert-fg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            VIEW DETAILS
          </button>

          {project.caseStudy.repoUrl && (
            <a
              href={project.caseStudy.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playHoverTick}
              onClick={playClickTone}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 border border-[var(--border-strong)] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>GITHUB</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Restrained architectural SVG schematic plates.
 * Intentionally abstract — not screenshots, metrics, or live UI claims.
 */
export function ProjectSchematic({
  motif,
  index,
  aspectClass = 'aspect-[16/9]',
}: {
  motif: 'sentinel' | 'dosetix';
  index: string;
  aspectClass?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const sentinelGlowId = `sentinel-glow-${uid}`;
  const sentinelWaveId = `sentinel-wave-${uid}`;
  const dosetixGlowId = `dosetix-glow-${uid}`;

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#06070B] ${aspectClass}`}
      aria-hidden="true"
    >
      {/* Subtle monochrome hairline grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {motif === 'sentinel' ? (
        <svg
          viewBox="0 0 640 360"
          className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id={sentinelGlowId} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#286BFF" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#286BFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#06070B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={sentinelWaveId} x1="0" y1="0" x2="640" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F4F4F5" stopOpacity="0.1" />
              <stop offset="35%" stopColor="#F4F4F5" stopOpacity="0.65" />
              <stop offset="52%" stopColor="#427EFF" stopOpacity="1" />
              <stop offset="70%" stopColor="#F4F4F5" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#F4F4F5" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          <rect width="640" height="360" fill={`url(#${sentinelGlowId})`} />

          {/* Concentric clinical reticle rings */}
          <circle cx="320" cy="180" r="132" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 6" />
          <circle cx="320" cy="180" r="96" stroke="rgba(255,255,255,0.14)" />
          <circle cx="320" cy="180" r="56" stroke="rgba(66,126,255,0.38)" />

          {/* Axis crosshairs */}
          <line x1="120" y1="180" x2="520" y2="180" stroke="rgba(255,255,255,0.1)" />
          <line x1="320" y1="42" x2="320" y2="318" stroke="rgba(255,255,255,0.1)" />

          {/* Outer framing tick marks */}
          <path d="M224 88 H240 M224 88 V104" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
          <path d="M416 88 H400 M416 88 V104" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
          <path d="M224 272 H240 M224 272 V256" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
          <path d="M416 272 H400 M416 272 V256" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />

          {/* Signal waveform */}
          <path
            d="M40 180 H195 L220 180 L238 148 L254 208 L272 165 L288 180 H304 L318 98 L334 252 L352 142 L366 180 H405 L422 166 L438 192 L456 180 H600"
            stroke={`url(#${sentinelWaveId})`}
            strokeWidth="1.75"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Prioritization focus node */}
          <circle cx="318" cy="98" r="4.5" fill="#427EFF" />
          <circle cx="318" cy="98" r="10" stroke="#427EFF" strokeOpacity="0.45" />
          <circle cx="334" cy="252" r="2.5" fill="#F4F4F5" fillOpacity="0.7" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 640 360"
          className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id={dosetixGlowId} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#286BFF" stopOpacity="0.2" />
              <stop offset="65%" stopColor="#286BFF" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#06070B" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="640" height="360" fill={`url(#${dosetixGlowId})`} />

          {/* Orbital compound guide arcs */}
          <ellipse
            cx="320"
            cy="180"
            rx="178"
            ry="96"
            stroke="rgba(255,255,255,0.09)"
            strokeDasharray="4 6"
          />
          <ellipse
            cx="320"
            cy="180"
            rx="128"
            ry="128"
            stroke="rgba(255,255,255,0.06)"
          />

          {/* Twin interlocking capsule silhouettes */}
          <rect
            x="166"
            y="148"
            width="136"
            height="64"
            rx="32"
            transform="rotate(-24 234 180)"
            stroke="rgba(244,244,245,0.52)"
            strokeWidth="1.4"
          />
          <line
            x1="220"
            y1="146"
            x2="248"
            y2="214"
            stroke="rgba(244,244,245,0.28)"
            strokeWidth="1.1"
          />

          <rect
            x="338"
            y="148"
            width="136"
            height="64"
            rx="32"
            transform="rotate(24 406 180)"
            stroke="rgba(244,244,245,0.52)"
            strokeWidth="1.4"
          />
          <line
            x1="420"
            y1="146"
            x2="392"
            y2="214"
            stroke="rgba(244,244,245,0.28)"
            strokeWidth="1.1"
          />

          {/* Interaction lattice connectors */}
          <polygon
            points="320,96 392,138 392,222 320,264 248,222 248,138"
            stroke="rgba(66,126,255,0.34)"
            strokeWidth="1.1"
          />
          <line x1="234" y1="180" x2="406" y2="180" stroke="#427EFF" strokeOpacity="0.6" strokeWidth="1.2" />

          {/* Vertex nodes */}
          <circle cx="320" cy="96" r="3" fill="#F4F4F5" fillOpacity="0.65" />
          <circle cx="320" cy="264" r="3" fill="#F4F4F5" fillOpacity="0.65" />
          <circle cx="248" cy="138" r="2.5" fill="rgba(244,244,245,0.5)" />
          <circle cx="392" cy="138" r="2.5" fill="rgba(244,244,245,0.5)" />
          <circle cx="248" cy="222" r="2.5" fill="rgba(244,244,245,0.5)" />
          <circle cx="392" cy="222" r="2.5" fill="rgba(244,244,245,0.5)" />

          {/* Central check intersection diamond */}
          <rect
            x="312"
            y="172"
            width="16"
            height="16"
            transform="rotate(45 320 180)"
            fill="#06070B"
            stroke="#427EFF"
            strokeWidth="1.6"
          />
          <circle cx="320" cy="180" r="2.8" fill="#427EFF" />
        </svg>
      )}

      {/* Subtle registration labels */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 font-mono text-[10px] tracking-[0.12em] text-white/75">
        <span>FIG. {index}</span>
        <span>{motif === 'sentinel' ? 'SIGNAL MATRIX' : 'COMPOUND LATTICE'}</span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 font-mono text-[9.5px] tracking-[0.1em] text-white/65">
        <span>ABSTRACT SCHEMATIC</span>
        <span>NO SCREENSHOTS YET</span>
      </div>
    </div>
  );
}
