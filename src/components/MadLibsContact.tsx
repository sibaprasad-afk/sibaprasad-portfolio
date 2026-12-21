import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  CornerDownRight,
  Loader2,
  Mail,
  RotateCw,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { playClickTone, playHoverTick } from '../utils/sound';

export const CONTACT_TOPICS = portfolioData.contact.projectTypes;

const TIMELINE_CHOICES = [
  'as soon as possible',
  'within a month',
  'next quarter',
  'flexible timing',
];

const REQUEST_TIMEOUT_MS = 15000;

type ErrorField = 'name' | 'email' | 'agreed' | null;
type DeliveryStatus = 'idle' | 'sending' | 'sent' | 'activation_required' | 'error';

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

function resolveContactEndpoint(): string | null {
  const envEndpoint = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim();
  const candidate = envEndpoint || portfolioData.contact.formEndpoint.trim();
  if (!candidate) return null;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function MadLibsContact({
  selectedTopic,
  onTopicChange,
}: MadLibsContactProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [projectIdx, setProjectIdx] = useState(() =>
    resolveTopicIndex(selectedTopic)
  );
  const projectIdxRef = useRef(projectIdx);
  const [timelineIdx, setTimelineIdx] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [errorField, setErrorField] = useState<ErrorField>(null);
  const [announcement, setAnnouncement] = useState('');
  const [status, setStatus] = useState<DeliveryStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [sentSummary, setSentSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    projectIdxRef.current = projectIdx;
  }, [projectIdx]);

  useEffect(() => {
    if (!selectedTopic) return;
    const nextIdx = resolveTopicIndex(selectedTopic);
    if (nextIdx !== projectIdxRef.current) {
      projectIdxRef.current = nextIdx;
      setProjectIdx(nextIdx);
      setAnnouncement(`Topic set to ${CONTACT_TOPICS[nextIdx]}`);
    }
  }, [selectedTopic]);

  const cycleProject = () => {
    if (status === 'sending') return;
    playClickTone();
    const next = (projectIdxRef.current + 1) % CONTACT_TOPICS.length;
    projectIdxRef.current = next;
    setProjectIdx(next);
    const nextTopic = CONTACT_TOPICS[next];
    setAnnouncement(`Topic set to ${nextTopic}`);
    onTopicChange?.(nextTopic);
  };

  const cycleTimeline = () => {
    if (status === 'sending') return;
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

  const resetForm = () => {
    playClickTone();
    setName('');
    setCompany('');
    setEmail('');
    setHoneypot('');
    setAgreed(false);
    setError('');
    setErrorField(null);
    setStatus('idle');
    setStatusMessage('');
    setSentSummary(null);
    setCopied(false);
    setAnnouncement('Form cleared and ready for a new message.');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    playClickTone();

    const trimmedName = name.trim();
    const trimmedCompany = company.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      setErrorField('name');
      setStatus('idle');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      setErrorField('email');
      setStatus('idle');
      return;
    }
    if (!agreed) {
      setError('Please confirm the checkbox before sending your message.');
      setErrorField('agreed');
      setStatus('idle');
      return;
    }

    const chosenProject = CONTACT_TOPICS[projectIdxRef.current];
    const chosenTimeline = TIMELINE_CHOICES[timelineIdx];
    const summaryText = [
      `Hi ${portfolioData.personal.fullName},`,
      `I'm ${trimmedName}${trimmedCompany ? ` from ${trimmedCompany}` : ''}.`,
      `I'd like to talk about ${chosenProject}, ideally ${chosenTimeline}.`,
      `You can reach me at ${trimmedEmail}.`,
    ].join('\n');

    setError('');
    setErrorField(null);
    setCopied(false);

    // Silently ignore automated bot submissions caught by the honeypot field
    if (honeypot.trim()) {
      setSentSummary(summaryText);
      setStatus('sent');
      setStatusMessage('Your message has been sent directly.');
      setAnnouncement('Your message has been sent.');
      return;
    }

    const endpoint = resolveContactEndpoint();
    if (!endpoint) {
      setSentSummary(summaryText);
      setStatus('error');
      setStatusMessage(
        'Direct email delivery is not configured right now. You can copy your message below or use the email link.'
      );
      setAnnouncement('Unable to send message directly.');
      return;
    }

    setSentSummary(summaryText);
    setStatus('sending');
    setStatusMessage('Sending your message…');
    setAnnouncement('Sending your message.');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS
    );

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          company: trimmedCompany || 'Not specified',
          email: trimmedEmail,
          topic: chosenProject,
          timeline: chosenTimeline,
          message: summaryText,
          _subject: `Portfolio Inquiry: ${chosenProject} — ${trimmedName}`,
          _replyto: trimmedEmail,
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
        }),
        signal: controller.signal,
      });

      const payload = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const serverMsg =
        typeof payload?.message === 'string' ? payload.message : '';
      const isSuccess =
        response.ok &&
        (payload?.success === true || payload?.success === 'true');
      const needsActivation =
        /activat|confirm|verify/i.test(serverMsg) && !isSuccess;

      if (isSuccess) {
        setStatus('sent');
        setStatusMessage(
          `Your message has been delivered directly to ${portfolioData.personal.email}.`
        );
        setAnnouncement('Message sent successfully.');
        setName('');
        setCompany('');
        setEmail('');
        setAgreed(false);
      } else if (needsActivation) {
        setStatus('activation_required');
        setStatusMessage(
          `One-time activation is pending: FormSubmit sent a confirmation email to ${portfolioData.personal.email}. Once confirmed, submissions arrive directly in the inbox.`
        );
        setAnnouncement('One-time email activation is required before delivery.');
      } else {
        setStatus('error');
        setStatusMessage(
          serverMsg ||
            'Could not deliver your message right now. Please try again in a moment, or copy your message below.'
        );
        setAnnouncement('Could not send your message. Please try again.');
      }
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError';
      setStatus('error');
      setStatusMessage(
        timedOut
          ? 'The request timed out while sending. Please check your connection and try again.'
          : 'Could not reach the email delivery service right now. Please try again or copy your message below.'
      );
      setAnnouncement('Network error while sending your message.');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleCopy = async () => {
    if (!sentSummary) return;
    playClickTone();
    try {
      await navigator.clipboard.writeText(sentSummary);
      setCopied(true);
      setAnnouncement('Message copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const isSending = status === 'sending';
  const hasEmailHref = Boolean(portfolioData.personal.emailHref.trim());
  const mailtoUrl = hasEmailHref
    ? `${portfolioData.personal.emailHref}?subject=${encodeURIComponent(
        `Inquiry: ${CONTACT_TOPICS[projectIdx]}`
      )}&body=${encodeURIComponent(sentSummary || '')}`
    : '';

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center px-5 pb-20 pt-32 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Screen-reader live announcement for cycling options and delivery status */}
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

        {/* Hidden honeypot field to filter automated spam bots */}
        <input
          type="text"
          name="_honey"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
        />

        <div className="font-display text-[clamp(1.45rem,4.1vw,3.35rem)] font-normal leading-[1.36] tracking-[-0.025em] text-[var(--fg)]">
          <p>Hi {portfolioData.personal.fullName},</p>

          <p className="mt-2">
            I&apos;m{' '}
            <input
              id="contact-name"
              type="text"
              maxLength={100}
              autoComplete="name"
              disabled={isSending}
              aria-label="Your name"
              aria-invalid={errorField === 'name'}
              aria-describedby={errorField === 'name' ? 'contact-error' : undefined}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearError();
              }}
              placeholder="your name"
              className="inline-block w-full max-w-[260px] border-b border-[var(--border-strong)] bg-transparent pb-0.5 text-[var(--fg)] placeholder:text-[var(--fg-muted)]/85 focus:border-[var(--accent)] focus:outline-none disabled:opacity-60 sm:w-[9ch] sm:min-w-[150px]"
            />{' '}
            from{' '}
            <input
              id="contact-company"
              type="text"
              maxLength={120}
              autoComplete="organization"
              disabled={isSending}
              aria-label="Your company (optional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="company"
              className="inline-block w-full max-w-[240px] border-b border-[var(--border-strong)] bg-transparent pb-0.5 text-[var(--fg)] placeholder:text-[var(--fg-muted)]/85 focus:border-[var(--accent)] focus:outline-none disabled:opacity-60 sm:w-[8.2ch] sm:min-w-[140px]"
            />
            .
          </p>

          <p className="mt-2">
            I&apos;d like to talk about{' '}
            <button
              type="button"
              disabled={isSending}
              onMouseEnter={playHoverTick}
              onClick={cycleProject}
              aria-label={`Change topic, currently ${CONTACT_TOPICS[projectIdx]}. Click to cycle options.`}
              className="group inline max-w-full border-b border-[var(--border-strong)] pb-0.5 text-left text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-60"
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
              disabled={isSending}
              onMouseEnter={playHoverTick}
              onClick={cycleTimeline}
              aria-label={`Change timeline, currently ${TIMELINE_CHOICES[timelineIdx]}. Click to cycle options.`}
              className="group inline-flex items-baseline gap-1.5 border-b border-[var(--border-strong)] pb-0.5 text-left text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-60"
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
              maxLength={254}
              autoComplete="email"
              disabled={isSending}
              aria-label="Your email"
              aria-invalid={errorField === 'email'}
              aria-describedby={errorField === 'email' ? 'contact-error' : undefined}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError();
              }}
              placeholder="your email"
              className="inline-block w-full max-w-[320px] border-b border-[var(--border-strong)] bg-transparent pb-0.5 text-[var(--fg)] placeholder:text-[var(--fg-muted)]/85 focus:border-[var(--accent)] focus:outline-none disabled:opacity-60 sm:w-[11ch] sm:min-w-[190px] sm:max-w-[360px]"
            />
            .
          </p>
        </div>

        <div className="mt-10">
          <button
            type="submit"
            disabled={isSending}
            onMouseEnter={playHoverTick}
            className="group inline-flex min-h-[48px] items-center gap-3 font-display text-[clamp(1.5rem,2.6vw,2.2rem)] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] disabled:cursor-wait disabled:opacity-70"
          >
            {isSending ? (
              <Loader2 className="h-6 w-6 animate-spin text-[var(--accent)]" strokeWidth={1.75} />
            ) : (
              <CornerDownRight
                className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            )}
            <span>{isSending ? 'Sending…' : 'Send'}</span>
          </button>

          <label
            htmlFor="contact-agree"
            className="mt-4 flex cursor-pointer items-start gap-2.5 font-mono text-[10.5px] leading-[1.5] tracking-[0.04em] text-[var(--fg-muted)]"
          >
            <input
              id="contact-agree"
              type="checkbox"
              disabled={isSending}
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
              SUBMITTING SENDS THESE DETAILS DIRECTLY TO {portfolioData.personal.fullName.toUpperCase()} VIA FORMSUBMIT — NO DATA IS STORED ON THIS SITE.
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

        {status !== 'idle' && status !== 'sending' && sentSummary && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 backdrop-blur-md"
          >
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.06em]">
              {status === 'sent' ? (
                <>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="text-[var(--fg)]">MESSAGE SENT</span>
                </>
              ) : (
                <>
                  <AlertCircle
                    className={`h-4 w-4 shrink-0 ${
                      status === 'activation_required'
                        ? 'text-amber-500'
                        : 'text-red-500'
                    }`}
                  />
                  <span className="text-[var(--fg)]">
                    {status === 'activation_required'
                      ? 'ACTIVATION REQUIRED'
                      : 'DELIVERY FAILED'}
                  </span>
                </>
              )}
            </div>

            <p className="mt-2.5 text-sm leading-[1.6] text-[var(--fg-soft)]">
              {statusMessage}
            </p>

            <pre className="mt-4 whitespace-pre-wrap border-t border-[var(--border-subtle)] pt-4 font-sans text-sm leading-[1.6] text-[var(--fg-muted)]">
              {sentSummary}
            </pre>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[38px] items-center gap-2 border border-[var(--border-strong)] px-4 py-1.5 font-mono text-[11px] text-[var(--fg)] transition-colors hover:bg-[var(--invert-bg)] hover:text-[var(--invert-fg)]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY MESSAGE'}</span>
              </button>

              {status === 'sent' && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex min-h-[38px] items-center gap-2 bg-[var(--invert-bg)] px-4 py-1.5 font-mono text-[11px] font-semibold text-[var(--invert-fg)] transition-opacity hover:opacity-85"
                >
                  <span>SEND ANOTHER</span>
                </button>
              )}

              {status === 'error' && hasEmailHref && (
                <a
                  href={mailtoUrl}
                  className="inline-flex min-h-[38px] items-center gap-2 bg-[var(--invert-bg)] px-4 py-1.5 font-mono text-[11px] font-semibold text-[var(--invert-fg)] transition-opacity hover:opacity-85"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>EMAIL FALLBACK</span>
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
