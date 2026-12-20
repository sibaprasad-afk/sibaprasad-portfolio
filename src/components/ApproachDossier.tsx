import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Printer } from 'lucide-react';
import { portfolioData, CredentialItem } from '../data/portfolio';
import { MediaFrame } from './MediaFrame';
import { playClickTone, playHoverTick } from '../utils/sound';

interface ApproachDossierProps {
  onGoToContact: (topic?: string) => void;
}

const CREDENTIAL_KIND_LABEL: Record<CredentialItem['kind'], string> = {
  Simulation: 'VIRTUAL SIMULATION',
  Certification: 'CERTIFICATION',
  Workshop: 'WORKSHOP',
  Participation: 'PARTICIPATION',
  Publication: 'PUBLICATION',
};

export function ApproachDossier({ onGoToContact }: ApproachDossierProps) {
  const hasPdf = Boolean(portfolioData.resume.pdfUrl.trim());
  const headingWithoutPeriod = portfolioData.about.heading.replace(/\.$/, '');

  const internshipEntries = portfolioData.experience.filter(
    (entry) => entry.type === 'Work'
  );
  const leadershipEntries = portfolioData.experience.filter(
    (entry) => entry.type === 'Leadership'
  );
  const educationEntry = portfolioData.experience.find(
    (entry) => entry.type === 'Education'
  );

  const certificationsGroup = portfolioData.credentials.find(
    (g) => g.id === 'certifications-simulations'
  );
  const workshopsGroup = portfolioData.credentials.find(
    (g) => g.id === 'workshops'
  );
  const competitionsGroup = portfolioData.credentials.find(
    (g) => g.id === 'competitions-activities'
  );
  const publicationGroup = portfolioData.credentials.find(
    (g) => g.id === 'publication'
  );

  return (
    <motion.section
      aria-label="Approach, About, Expertise, Experience, Education, Certifications, Services, and Resume"
      initial={{ opacity: 0, filter: 'blur(10px)', y: 12 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-[100dvh] w-full px-6 pb-24 pt-32 print:min-h-0 print:p-0 md:px-10 md:pt-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1220px] space-y-24 print:max-w-none print:space-y-0 md:space-y-32">
        {/* 01. ABOUT / INTRODUCTION */}
        <div id="about" className="no-print scroll-mt-28 border-b border-[var(--border)] pb-16 md:pb-20">
          <nav
            aria-label="Page sections"
            className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--border-subtle)] pb-4 font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)] md:mb-12"
          >
            {[
              { id: 'about', label: '01 ABOUT' },
              { id: 'process', label: '02 PROCESS' },
              { id: 'expertise', label: '03 EXPERTISE' },
              { id: 'experience', label: '04 EXPERIENCE' },
              { id: 'credentials', label: '05 CREDENTIALS' },
              { id: 'services', label: '06 SERVICES' },
              { id: 'resume-print-area', label: '07 RESUME' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  playClickTone();
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="whitespace-nowrap transition-colors hover:text-[var(--fg)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-20 md:space-y-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
                01. ABOUT / APPROACH
              </p>
              <h1 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--fg)]">
                {headingWithoutPeriod}
                <span className="text-[var(--accent)]">.</span>
              </h1>
              <div className="mt-8 space-y-5 text-base leading-[1.72] text-[var(--fg-muted)]">
                {portfolioData.about.introParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'text-[var(--fg)]'
                        : idx === portfolioData.about.introParagraphs.length - 1
                          ? 'text-[var(--fg-soft)]'
                          : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <dl className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)] font-mono text-[11px]">
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-[var(--fg-muted)] sm:col-span-4">
                    LOCATION
                  </dt>
                  <dd className="text-[var(--fg)] sm:col-span-8">
                    {portfolioData.personal.location}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-[var(--fg-muted)] sm:col-span-4">
                    FOCUS
                  </dt>
                  <dd className="text-[var(--fg)] sm:col-span-8">
                    Blockchain · Web3 · Python · Solidity · Ethereum
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-[var(--fg-muted)] sm:col-span-4">
                    AVAILABILITY
                  </dt>
                  <dd className="text-[var(--fg)] sm:col-span-8">
                    {portfolioData.personal.availability}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <figure className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2.5 -top-2.5 hidden h-4 w-4 border-l border-t border-[var(--fg)] opacity-45 sm:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-4 w-4 border-r border-t border-[var(--fg)] opacity-45 sm:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -left-2.5 hidden h-4 w-4 border-b border-l border-[var(--fg)] opacity-45 sm:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 hidden h-4 w-4 border-b border-r border-[var(--fg)] opacity-45 sm:block"
                />

                <div className="overflow-hidden border border-[var(--border)] bg-[var(--bg-panel)]">
                  <MediaFrame
                    src={portfolioData.about.portrait.image}
                    alt={portfolioData.about.portrait.alt}
                    aspectClass="aspect-[4/5]"
                    imgClassName="object-[50%_42%] scale-[1.06] contrast-[1.04] brightness-[0.95] grayscale-[0.2] hover:grayscale-0 hover:brightness-100"
                    fallbackTitle={portfolioData.personal.fullName}
                    priority
                  />
                </div>
                <figcaption className="mt-4 border-l border-[var(--accent)] pl-3.5 text-sm leading-[1.6] text-[var(--fg-soft)]">
                  {portfolioData.about.portrait.caption}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 01.1 HOW IT STARTED & 01.2 WHERE I'M HEADED */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[var(--border-strong)] pt-6 lg:col-span-6"
            >
              <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
                <span className="text-[var(--accent)]">01.1</span>{' '}
                / JOURNEY
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-medium tracking-[-0.025em] text-[var(--fg)]">
                {portfolioData.about.journey.title}
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-[1.75] text-[var(--fg-muted)] sm:text-[15px]">
                {portfolioData.about.journey.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[var(--border-strong)] pt-6 lg:col-span-6"
            >
              <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
                <span className="text-[var(--accent)]">01.2</span>{' '}
                / CAREER GOALS
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-medium tracking-[-0.025em] text-[var(--fg)]">
                {portfolioData.about.careerGoals.title}
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-[1.75] text-[var(--fg-muted)] sm:text-[15px]">
                {portfolioData.about.careerGoals.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* 01.3 WHAT DEFINES MY APPROACH (STRENGTHS) */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
                  <span className="text-[var(--accent)]">01.3</span>{' '}
                  / STRENGTHS
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.4rem)] font-medium tracking-[-0.025em] text-[var(--fg)]">
                  {portfolioData.about.strengths.title}
                </h2>
              </div>
              <p className="font-mono text-[10px] tracking-[0.06em] text-[var(--fg-muted)] sm:text-[11px]">
                09 CORE QUALITIES
              </p>
            </motion.div>

            <ul className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {portfolioData.about.strengths.items.map((strength, idx) => (
                <motion.li
                  key={strength}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: (idx % 3) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={playHoverTick}
                  className="group flex items-baseline justify-between gap-4 border-t border-[var(--border)] py-6 transition-colors duration-200 hover:border-[var(--accent)]"
                >
                  <span className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)] md:text-[1.35rem]">
                    {strength}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-[var(--fg-muted)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* 01.4 EDUCATIONAL SUMMARY */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[var(--border-strong)] pt-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
                <span className="text-[var(--accent)]">01.4</span>{' '}
                / EDUCATIONAL SUMMARY
              </p>
              <span className="font-mono text-[11px] tabular-nums text-[var(--fg)]">
                2024 – 2028
              </span>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[var(--border)] pt-6 sm:grid-cols-2 lg:grid-cols-5">
              {portfolioData.about.educationSummary.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <dt className="font-mono text-[10px] tracking-[0.06em] text-[var(--fg-muted)]">
                    {item.label.toUpperCase()}
                  </dt>
                  <dd className="text-sm font-medium leading-[1.45] text-[var(--fg)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
          </div>
        </div>

        {/* 02. CREATIVE PROCESS */}
        <div id="process" className="no-print scroll-mt-28 border-b border-[var(--border)] pb-16">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
            02. CREATIVE PROCESS
          </p>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {portfolioData.process.map((stage, idx) => (
              <motion.div
                key={stage.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-[var(--border-strong)] pt-5"
              >
                <p className="font-mono text-[11px] tabular-nums text-[var(--fg-muted)]">
                  {stage.index}.
                </p>
                <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-[var(--fg)]">
                  {stage.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[var(--fg-soft)]">
                  {stage.tagline}
                </p>
                <p className="mt-2.5 text-sm leading-[1.6] text-[var(--fg-muted)]">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 03. EXPERTISE */}
        <div id="expertise" className="no-print scroll-mt-28 border-b border-[var(--border)] pb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
              03. EXPERTISE
            </p>
            <p className="font-mono text-[10px] tracking-[0.06em] text-[var(--fg-muted)]">
              TECHNICAL STACK &amp; TOOLS
            </p>
          </div>
          <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {portfolioData.expertise.map((group) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-6 py-7 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <h2 className="font-display text-xl font-medium text-[var(--fg)]">
                    {group.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-[1.55] text-[var(--fg-muted)]">
                    {group.summary}
                  </p>
                </div>
                <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 font-mono text-[12px] text-[var(--fg)] sm:grid-cols-2 lg:grid-cols-3 md:col-span-8 md:items-center">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-2.5 transition-colors hover:border-[var(--accent)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-px w-2 shrink-0 bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 04. EXPERIENCE & EDUCATION */}
        <div id="experience" className="no-print scroll-mt-28 border-b border-[var(--border)] pb-16">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
            04. EXPERIENCE &amp; EDUCATION
          </p>
          <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {portfolioData.experience.map((entry) => {
              const isHighlighted =
                entry.type === 'Leadership' || entry.type === 'Education';
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12"
                >
                  <div className="font-mono text-[11px] md:col-span-3">
                    <p
                      className={`uppercase tabular-nums ${
                        isHighlighted
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--fg)]'
                      }`}
                    >
                      {entry.period}
                    </p>
                    <p className="mt-1 text-[var(--fg-muted)]">
                      {entry.type.toUpperCase()}
                      {entry.location ? ` · ${entry.location.toUpperCase()}` : ''}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h2 className="font-display text-xl font-medium text-[var(--fg)]">
                      {entry.title}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-[var(--fg-soft)]">
                      {entry.organization}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-[1.68] text-[var(--fg-muted)]">
                      {entry.description}
                    </p>
                    {entry.highlights.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-[var(--fg-soft)]">
                        {entry.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className={`h-px w-2.5 ${
                                isHighlighted
                                  ? 'bg-[var(--accent)]'
                                  : 'bg-[var(--border-strong)]'
                              }`}
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 05. CERTIFICATIONS, WORKSHOPS & ACTIVITIES */}
        <div id="credentials" className="no-print scroll-mt-28 border-b border-[var(--border)] pb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
              05. CERTIFICATIONS, WORKSHOPS &amp; ACTIVITIES
            </p>
            <p className="font-mono text-[10px] tracking-[0.06em] text-[var(--fg-muted)]">
              VERIFIED RECORDS
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2">
            {portfolioData.credentials.map((group) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-[var(--border-strong)] pt-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--fg)]">
                    {group.title}
                  </h2>
                  <span className="font-mono text-[10px] tabular-nums text-[var(--fg-muted)]">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>

                <ul className="mt-5 divide-y divide-[var(--border)] border-t border-[var(--border-subtle)]">
                  {group.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium leading-[1.45] text-[var(--fg)]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                          {item.issuer}
                          {item.date ? ` · ${item.date}` : ''}
                          {item.credentialId ? ` · ID: ${item.credentialId}` : ''}
                        </p>
                        {item.note && (
                          <p className="mt-1 text-xs text-[var(--fg-soft)]">
                            {item.note}
                          </p>
                        )}
                      </div>
                      <span
                        className={`shrink-0 font-mono text-[9.5px] tracking-[0.06em] whitespace-nowrap ${
                          item.kind === 'Publication' || item.kind === 'Certification'
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--fg-muted)]'
                        }`}
                      >
                        {CREDENTIAL_KIND_LABEL[item.kind]}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 06. SERVICES */}
        <div id="services" className="no-print scroll-mt-28 border-b border-[var(--border)] pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
              06. SERVICES
            </p>
            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClickTone();
                onGoToContact('General Collaboration');
              }}
              className="inline-flex items-center gap-1.5 bg-[var(--invert-bg)] px-3 py-1.5 font-mono text-[10px] font-semibold text-[var(--invert-fg)] transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
            >
              <span>START A CONVERSATION</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {portfolioData.services.map((service) => (
              <div
                key={service.id}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-center"
              >
                <div className="flex items-baseline gap-3 md:col-span-5">
                  <span className="font-mono text-[10px] text-[var(--fg-muted)] tabular-nums">
                    {service.index}.
                  </span>
                  <h2 className="font-display text-lg font-medium text-[var(--fg)]">
                    {service.title}
                  </h2>
                </div>
                <p className="text-sm leading-[1.6] text-[var(--fg-muted)] md:col-span-5">
                  {service.description}
                </p>
                <div className="md:col-span-2 md:text-right">
                  <button
                    type="button"
                    onClick={() => {
                      playClickTone();
                      onGoToContact(service.projectTypeValue);
                    }}
                    className="font-mono text-[10px] text-[var(--fg)] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                  >
                    INQUIRE →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 07. RESUME / CV — Complete 11-section printable application copy */}
        <div
          id="resume-print-area"
          className="scroll-mt-28 border border-[var(--border)] bg-[var(--bg-elevated)] p-7 backdrop-blur-sm md:p-10 lg:p-12"
        >
          {/* Header & Actions */}
          <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">
                07. RESUME / CV
              </p>
              <p className="mt-1.5 text-xs text-[var(--fg-muted)]">
                {hasPdf
                  ? 'Download the PDF or print directly from your browser.'
                  : 'Use Print / Save PDF for a clean application copy.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {hasPdf && (
                <a
                  href={portfolioData.resume.pdfUrl}
                  download
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[var(--border-strong)] px-4 py-2 font-mono text-[11px] text-[var(--fg)] transition-colors hover:bg-[var(--invert-bg)] hover:text-[var(--invert-fg)] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>DOWNLOAD CV</span>
                </a>
              )}

              <button
                type="button"
                onMouseEnter={playHoverTick}
                onClick={() => {
                  playClickTone();
                  window.print();
                }}
                className="inline-flex min-h-[40px] items-center gap-2 bg-[var(--invert-bg)] px-4 py-2 font-mono text-[11px] font-semibold text-[var(--invert-fg)] transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>PRINT / SAVE PDF</span>
              </button>
            </div>
          </div>

          {/* 1. Name & Professional Title + 2. Contact Information */}
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-strong)] pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)] print:text-2xl md:text-4xl">
                {portfolioData.personal.fullName}
              </h2>
              <p className="mt-1 font-mono text-xs tracking-[0.06em] text-[var(--accent)] print:text-black">
                {portfolioData.personal.professionalTitle.toUpperCase()}
              </p>
            </div>

            <div className="flex flex-col gap-1 font-mono text-[11px] text-[var(--fg-soft)] md:items-end md:text-right">
              <span>{portfolioData.personal.location}</span>
              <a
                href={portfolioData.personal.emailHref}
                className="underline-offset-4 hover:text-[var(--fg)] hover:underline"
              >
                {portfolioData.personal.email}
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-1 md:justify-end">
                {portfolioData.socials
                  .filter((social) => social.url.startsWith('http'))
                  .map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:text-[var(--fg)] hover:underline"
                    >
                      {social.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    </a>
                  ))}
              </div>
            </div>
          </div>

          {/* Resume Body */}
          <div className="mt-7 space-y-7 text-sm leading-[1.6] text-[var(--fg-soft)] print:mt-5 print:space-y-4 print:text-[11px]">
            {/* 3. Professional Summary */}
            <div>
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                PROFESSIONAL SUMMARY
              </h3>
              <p className="mt-2 max-w-4xl text-[var(--fg)]">
                {portfolioData.resume.summary}
              </p>
            </div>

            {/* 4. Education */}
            {educationEntry && (
              <div className="border-t border-[var(--border)] pt-5 print:pt-3.5">
                <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                  EDUCATION
                </h3>
                <div className="mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <p className="font-medium text-[var(--fg)]">
                      {educationEntry.title} — Specialization: Blockchain Technology
                    </p>
                    <p className="text-xs text-[var(--fg-muted)]">
                      {educationEntry.organization} · {educationEntry.location} · Third-year student
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--fg)]">
                    {educationEntry.period}
                  </span>
                </div>
              </div>
            )}

            {/* 5. Technical Skills */}
            <div className="border-t border-[var(--border)] pt-5 print:pt-3.5">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                TECHNICAL SKILLS
              </h3>
              <dl className="mt-2.5 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {portfolioData.expertise.map((group) => (
                  <div key={group.id}>
                    <dt className="font-mono text-[10px] text-[var(--fg-muted)]">
                      {group.title.toUpperCase()}
                    </dt>
                    <dd className="mt-0.5 text-[var(--fg)]">
                      {group.items.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 6. Internship Experience */}
            {internshipEntries.length > 0 && (
              <div className="border-t border-[var(--border)] pt-5 print:pt-3.5">
                <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                  INTERNSHIP EXPERIENCE
                </h3>
                <div className="mt-2.5 space-y-4 print:space-y-3">
                  {internshipEntries.map((entry) => (
                    <div key={entry.id}>
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <div>
                          <p className="font-medium text-[var(--fg)]">
                            {entry.title}
                          </p>
                          <p className="text-xs text-[var(--fg-muted)]">
                            {entry.organization}
                            {entry.status ? ` · ${entry.status}` : ''}
                            {entry.location && entry.location !== entry.status
                              ? ` · ${entry.location}`
                              : ''}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--fg)]">
                          {entry.period}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-4xl">{entry.description}</p>
                      {entry.highlights.length > 0 && (
                        <p className="mt-1 font-mono text-[10.5px] text-[var(--fg-muted)]">
                          Areas: {entry.highlights.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. Leadership Experience */}
            {leadershipEntries.length > 0 && (
              <div className="border-t border-[var(--border)] pt-5 print:pt-3.5">
                <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                  LEADERSHIP EXPERIENCE
                </h3>
                <div className="mt-2.5 space-y-4 print:space-y-3">
                  {leadershipEntries.map((entry) => (
                    <div key={entry.id}>
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <div>
                          <p className="font-medium text-[var(--fg)]">
                            {entry.title}
                          </p>
                          <p className="text-xs text-[var(--fg-muted)]">
                            {entry.organization}
                            {entry.location ? ` · ${entry.location}` : ''}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--fg)]">
                          {entry.period}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-4xl">{entry.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. Projects */}
            <div className="border-t border-[var(--border)] pt-5 print:pt-3.5">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                PROJECTS
              </h3>
              <div className="mt-2.5 space-y-4 print:space-y-3">
                {portfolioData.projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <div>
                        <p className="font-medium text-[var(--fg)]">
                          {project.title}
                        </p>
                        <p className="text-xs text-[var(--fg-muted)]">
                          {project.role} · {project.status}
                        </p>
                      </div>
                      {project.caseStudy.repoUrl && (
                        <a
                          href={project.caseStudy.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 font-mono text-[10.5px] text-[var(--fg)] underline underline-offset-4 print:no-underline"
                        >
                          {project.caseStudy.repoUrl.replace('https://', '')}
                        </a>
                      )}
                    </div>
                    <p className="mt-1.5 max-w-4xl">{project.shortDescription}</p>
                    <p className="mt-1 font-mono text-[10.5px] text-[var(--fg-muted)]">
                      Stack: {project.tools.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 9. Certifications & 10. Workshops / Competitions & 11. Publication */}
            <div className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-5 print:grid-cols-2 print:gap-5 print:pt-3.5 lg:grid-cols-2">
              {certificationsGroup && (
                <div>
                  <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                    CERTIFICATIONS &amp; VIRTUAL SIMULATIONS
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {certificationsGroup.items.map((item) => (
                      <li key={item.id}>
                        <span className="font-medium text-[var(--fg)]">{item.title}</span>
                        <span className="text-xs text-[var(--fg-muted)]">
                          {' '}— {item.issuer} ({item.kind})
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(workshopsGroup || competitionsGroup) && (
                <div>
                  <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                    WORKSHOPS &amp; COMPETITIONS
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {workshopsGroup?.items.map((item) => (
                      <li key={item.id}>
                        <span className="font-medium text-[var(--fg)]">{item.title}</span>
                        <span className="text-xs text-[var(--fg-muted)]">
                          {' '}— {item.issuer} (Workshop)
                        </span>
                      </li>
                    ))}
                    {competitionsGroup?.items.map((item) => (
                      <li key={item.id}>
                        <span className="font-medium text-[var(--fg)]">{item.title}</span>
                        <span className="text-xs text-[var(--fg-muted)]">
                          {' '}— {item.issuer} (Participation)
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {publicationGroup && (
              <div className="border-t border-[var(--border)] pt-5 print:pt-3.5">
                <h3 className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--fg-muted)]">
                  PUBLICATION
                </h3>
                <ul className="mt-2 space-y-1">
                  {publicationGroup.items.map((item) => (
                    <li key={item.id}>
                      <span className="font-medium text-[var(--fg)]">{item.title}</span>
                      <span className="text-xs text-[var(--fg-muted)]">
                        {' '}— {item.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <footer className="no-print flex flex-col gap-2 border-t border-[var(--border)] pt-6 font-mono text-[10.5px] tracking-[0.05em] text-[var(--fg-muted)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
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
        </footer>
      </div>
    </motion.section>
  );
}
