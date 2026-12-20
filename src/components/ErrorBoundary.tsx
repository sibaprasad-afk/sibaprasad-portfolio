import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--fg)]">
          <p className="font-mono text-xs tracking-[0.06em] text-[var(--fg-muted)]">
            DISPLAY INTERRUPTED
          </p>
          <h1 className="mt-3 font-display text-2xl font-medium">
            Something went wrong while loading the page.
          </h1>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 bg-[var(--invert-bg)] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--invert-fg)]"
          >
            RELOAD PAGE
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
