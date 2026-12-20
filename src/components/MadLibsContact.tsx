import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, CornerDownRight, Mail, RotateCw } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { playClickTone, playHoverTick } from '../utils/sound';

export const CONTACT_TOPICS = portfolioData.contact.projectTypes;

const TIMELINE_CHOICES = [
  'as soon as possible',
  'within a month',
  'next quarter',
  'flexible timing',
];

type ErrorField = 'name' | 'email' | 'agreed' | null;

interface MadLibsContactProps {
  selectedTopic?: string;
  onTopicChange?: (topic: string) => void;
}

function resolveTopicIndex(topic?: string): number {
  if (!topic) return 0;
  const normalized = topic.trim().toLowerCase();
  const idx = CONTACT_TOPICS.findIndex(
    (option) => option.toLowerCase() === normalized
  );
  return idx >= 0 ? idx : 0;
}

export function MadLibsContact({
  selectedTopic,
  onTopicChange,
}: MadLibsContactProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [projectIdx, setProjectIdx] = useState(() =>
    resolveTopicIndex(selectedTopic)
  );
  const [timelineIdx, setTimelineIdx] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [errorField, setErrorField] = useState<ErrorField>(null);
  const [announcement, setAnnouncement] = useState('');
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!selectedTopic) return;
    const nextIdx = resolveTopicIndex(selectedTopic);
    setProjectIdx((prev) => {
      if (prev === nextIdx) return prev;
      setAnnouncement(`Topic set to ${CONTACT_TOPICS[nextIdx]}`);
      return nextIdx;
    });
  }, [selectedTopic]);

  const cycleProject = () => {
    playClickTone();
    const next = (projectIdx + 1) % CONTACT_TOPICS.length;
    setProjectIdx(next);
    const nextTopic = CONTACT_TOPICS[next];
    setAnnouncement(`Topic set to ${nextTopic}`);
    onTopicChange?.(nextTopic);
  };

  const cycleTimeline = () => {
    playClickTone();
    setTimelineIdx((prev) => {
      const next = (prev + 1) % TIMELINE_CHOICES.length;
      setAnnouncement(`Timeline set to ${TIMELINE_CHOICES[next]}`);
      return next;
    });
  };

  const clearError = () => {
    if (error) {
      setError('');
      setErrorField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    playClickTone();

    if (!name.trim()) {
      setError('Please enter your name.');
      setErrorField('name');
      setDraft(null);
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      setErrorField('email');
      setDraft(null);
      return;
    }
    if (!agreed) {
      setError('Please confirm the checkbox before preparing your draft.');
      setErrorField('agreed');
      setDraft(null);
      return;
    }

    setError('');
    setErrorField(null);
    const chosenProject = CONTACT_TOPICS[projectIdx];
    const chosenTimeline = TIMELINE_CHOICES[timelineIdx];
    const text = [
      `Hi ${portfolioData.personal.fullName},`,
      `I'm ${name.trim()}${company.trim() ? ` from ${company.trim()}` : ''}.`,
      `I'd like to talk about ${chosenProject}, ideally ${chosenTimeline}.`,
      `You can reach me at ${email.trim()}.`,
    ].join('\n');
    setDraft(text);
    setCopied(false);
    setAnnouncement('Your message draft is ready.');
  };

  const handleCopy = async () => {
    if (!draft) return;
    playClickTone();
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setAnnouncement('Draft copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const hasEmailHref = Boolean(portfolioData.personal.emailHref.trim());
  const mailtoUrl = hasEmailHref
    ? `${portfolioData.personal.emailHref}?subject=${encodeURIComponent(
        `Inquiry: ${CONTACT_TOPICS[projectIdx]}`
      )}&body=${encodeURIComponent(draft || '')}`
    : '';

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center px-5 pb-20 pt-32 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Screen-reader live announcement for cycling options and draft status */}
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </span>

      <motion.form
        onSubmit={handleSubmit}
        noValidate
        initial={{ opacity: 0, filter: 'blur(10px)', y: 12 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-[920px]"
      >
        <h1
          id="contact-heading"
          className="mb-8 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--fg-muted)]"
        >
          Contact <span className="text-[var(--accent)]">/</span> Start a conversation
        </h1>

        <div className="font-display text-[clamp(1.45rem,4.1vw,3.35rem)] font-normal leading-[1.36] tracking-[-0.025em] text-[var(--fg)]">
          <p>Hi {portfolioData.personal.fullName},</p>

          <p className="mt-2">
            I&apos;m{' '}
            <input
              id="contact-name"
              type="text"
              aria-label="Your name"
              aria-invalid={errorField === 'name'}
              aria-describedby={errorField === 'name' ? 'contact-error' : undefined}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearError();
              }}
              placeholder="your name"
              className="inline-block w-full max-w-[260px] border-b border-[var(--border-strong)] bg-transparent pb-0.5 text-[var(--fg)] placeholder:text-[var(--fg-muted)]/85 focus:border-[var(--accent)] focus:outline-none sm:w-[9ch] sm:min-w-[150px]"
            />{' '}
            from{' '}
            <input
              id="contact-company"
              type="text"
              aria-label="Your company (optional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="company"
              className="inline-block w-full max-w-[240px] border-b border-[var(--border-strong)] bg-transparent pb-0.5 text-[var(--fg)] placeholder:text-[var(--fg-muted)]/85 focus:border-[var(--accent)] focus:outline-none sm:w-[8.2ch] sm:min-w-[140px]"
            />
            .
          </p>

          <p className="mt-2">
            I&apos;d like to talk about{' '}
            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={cycleProject}
              aria-label={`Change topic, currently ${CONTACT_TOPICS[projectIdx]}. Click to cycle options.`}
              className="group inline max-w-full border-b border-[var(--border-strong)] pb-0.5 text-left text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span className="break-words">{CONTACT_TOPICS[projectIdx]}</span>
              <RotateCw
                className="ml-1.5 inline-block h-[0.42em] w-[0.42em] shrink-0 align-middle text-[var(--fg-muted)] transition-transform duration-300 group-hover:rotate-90 group-hover:text-[var(--accent)]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
            <sup className="ml-1 whitespace-nowrap font-mono text-[10px] tabular-nums text-[var(--fg-muted)]">
              {projectIdx + 1}/{CONTACT_TOPICS.length}
            </sup>
            ,
          </p>

          <p className="mt-2">
            ideally{' '}
            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={cycleTimeline}
              aria-label={`Change timeline, currently ${TIMELINE_CHOICES[timelineIdx]}. Click to cycle options.`}
              className="group inline-flex items-baseline gap-1.5 border-b border-[var(--border-strong)] pb-0.5 text-left text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{TIMELINE_CHOICES[timelineIdx]}</span>
              <RotateCw
                className="h-[0.42em] w-[0.42em] shrink-0 self-center text-[var(--fg-muted)] transition-transform duration-300 group-hover:rotate-90 group-hover:text-[var(--accent)]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
            <sup className="ml-1 font-mono text-[10px] tabular-nums text-[var(--fg-muted)]">
              {timelineIdx + 1}/{TIMELINE_CHOICES.length}
            </sup>
            .
          </p>

          <p className="mt-2">
            You can reach me at{' '}
            <input
              id="contact-email"
              type="email"
              aria-label="Your email"
              aria-invalid={errorField === 'email'}
              aria-describedby={errorField === 'email' ? 'contact-error' : undefined}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError();
              }}
              placeholder="your email"
              className="inline-block w-full max-w-[320px] border-b border-[var(--border-strong)] bg-transparent pb-0.5 text-[var(--fg)] placeholder:text-[var(--fg-muted)]/85 focus:border-[var(--accent)] focus:outline-none sm:w-[11ch] sm:min-w-[190px] sm:max-w-[360px]"
            />
            .
          </p>
        </div>

        <div className="mt-10">
          <button
            type="submit"
            onMouseEnter={playHoverTick}
            className="group inline-flex min-h-[48px] items-center gap-3 font-display text-[clamp(1.5rem,2.6vw,2.2rem)] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            <CornerDownRight
              className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
            <span>Send</span>
          </button>

          <label
            htmlFor="contact-agree"
            className="mt-4 flex cursor-pointer items-start gap-2.5 font-mono text-[10.5px] leading-[1.5] tracking-[0.04em] text-[var(--fg-muted)]"
          >
            <input
              id="contact-agree"
              type="checkbox"
              checked={agreed}
              aria-invalid={errorField === 'agreed'}
              aria-describedby={errorField === 'agreed' ? 'contact-error' : undefined}
              onChange={(e) => {
                setAgreed(e.target.checked);
                clearError();
              }}
              className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--accent)]"
            />
            <span>
              SUBMITTING PREPARES A LOCAL DRAFT — NO DATA IS SENT OR STORED BY THIS SITE.
            </span>
          </label>
        </div>

        {error && (
          <p
            id="contact-error"
            role="alert"
            className="mt-5 font-mono text-xs font-medium text-red-700 dark:text-red-400"
          >
            {error}
          </p>
        )}

        {draft && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 backdrop-blur-md"
          >
            <p className="font-mono text-[11px] font-semibold text-[var(--fg)]">
              DRAFT READY (NO BACKEND MAIL SERVICE CONFIGURED)
            </p>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-[1.6] text-[var(--fg-soft)]">
              {draft}
            </pre>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[38px] items-center gap-2 border border-[var(--border-strong)] px-4 py-1.5 font-mono text-[11px] text-[var(--fg)] transition-colors hover:bg-[var(--invert-bg)] hover:text-[var(--invert-fg)]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY DRAFT'}</span>
              </button>
              {hasEmailHref && (
                <a
                  href={mailtoUrl}
                  className="inline-flex min-h-[38px] items-center gap-2 bg-[var(--invert-bg)] px-4 py-1.5 font-mono text-[11px] font-semibold text-[var(--invert-fg)] transition-opacity hover:opacity-85"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>OPEN EMAIL CLIENT</span>
                </a>
              )}
            </div>
          </div>
        )}
      </motion.form>

      {/* Social rail: clean inline footer below form on < xl, fixed corner on xl+ */}
      <nav
        aria-label="Social and email links"
        className="mx-auto mt-14 flex w-full max-w-[920px] flex-wrap items-center gap-6 border-t border-[var(--border-subtle)] pt-6 font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)] xl:fixed xl:bottom-8 xl:left-7 xl:mx-0 xl:mt-0 xl:w-auto xl:max-w-none xl:flex-col xl:items-start xl:gap-1.5 xl:border-t-0 xl:pt-0"
      >
        <span className="hidden text-[var(--fg)] xl:mb-4 xl:block">
          LET&apos;S TALK
        </span>
        {portfolioData.socials.map((social) => {
          const isExternal = social.url.startsWith('http');
          return social.url ? (
            <a
              key={social.label}
              href={social.url}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              onMouseEnter={playHoverTick}
              onClick={playClickTone}
              className="transition-colors hover:text-[var(--fg)]"
            >
              {social.label.toUpperCase()}
            </a>
          ) : null;
        })}
      </nav>
    </section>
  );
}
