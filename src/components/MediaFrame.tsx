import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const showFallback = !src || hasError;

  return (
    <div
      className={`relative overflow-hidden bg-[var(--bg-elevated)] ${aspectClass} ${className}`}
    >
      {showFallback ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[var(--bg-elevated)] p-8 text-center">
          <div className="flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--fg-muted)]">
            <Layers className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <p className="max-w-xs font-display text-base font-medium text-[var(--fg)]">
            {fallbackTitle || alt}
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

interface SystemSpecimenProps {
  label?: string;
  subtitle?: string;
  aspectClass?: string;
  className?: string;
}

export function SystemSpecimen({
  label = 'Modular System Architecture',
  subtitle = 'Grid · Spacing Scale · Token Hierarchy · Components',
  aspectClass = 'aspect-[16/9]',
  className = '',
}: SystemSpecimenProps) {
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#0E1014] p-6 sm:p-10 ${aspectClass} ${className}`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
        viewBox="0 0 1200 675"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="specimen-grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="1200" height="675" fill="url(#specimen-grid)" />
        <rect x="110" y="96" width="310" height="420" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" />
        <rect x="456" y="96" width="634" height="196" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" />
        <rect x="456" y="324" width="302" height="192" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" />
        <rect x="788" y="324" width="302" height="192" fill="rgba(40,107,255,0.08)" stroke="rgba(40,107,255,0.48)" />
        <line x1="146" y1="168" x2="364" y2="168" stroke="rgba(245,245,245,0.58)" strokeWidth="2" />
        <line x1="146" y1="204" x2="310" y2="204" stroke="rgba(245,245,245,0.3)" strokeWidth="1.5" />
        <line x1="146" y1="234" x2="270" y2="234" stroke="rgba(245,245,245,0.18)" strokeWidth="1" />
        <rect x="146" y="340" width="24" height="12" fill="rgba(255,255,255,0.2)" />
        <rect x="146" y="368" width="48" height="12" fill="rgba(255,255,255,0.32)" />
        <rect x="146" y="396" width="96" height="12" fill="rgba(255,255,255,0.46)" />
        <rect x="146" y="424" width="160" height="12" fill="#286BFF" />
        <circle cx="939" cy="420" r="56" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" />
        <circle cx="939" cy="420" r="28" fill="none" stroke="#286BFF" strokeWidth="1.5" />
        <line x1="860" y1="420" x2="1018" y2="420" stroke="rgba(255,255,255,0.14)" />
        <line x1="939" y1="342" x2="939" y2="498" stroke="rgba(255,255,255,0.14)" />
        <rect x="500" y="148" width="110" height="92" fill="#08090B" stroke="rgba(255,255,255,0.2)" />
        <rect x="630" y="148" width="110" height="92" fill="#161920" stroke="rgba(255,255,255,0.2)" />
        <rect x="760" y="148" width="110" height="92" fill="#969BA5" />
        <rect x="890" y="148" width="110" height="92" fill="#286BFF" />
        <path d="M 492 470 C 540 468, 570 375, 620 372 C 668 369, 686 430, 728 360" fill="none" stroke="rgba(245,245,245,0.68)" strokeWidth="1.5" />
        <line x1="492" y1="470" x2="728" y2="470" stroke="rgba(255,255,255,0.14)" />
      </svg>

      <div className="relative z-10 mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.1] pt-4">
        <div>
          <p className="font-display text-sm font-medium text-[#F5F5F5] sm:text-base">
            {label}
          </p>
          <p className="mt-1 text-xs text-[#969BA5]">{subtitle}</p>
        </div>
        <span className="font-mono text-[11px] text-[#969BA5] tabular-nums">
          Plate Specification
        </span>
      </div>
    </div>
  );
}
