import { Component, type ReactNode } from 'react';
import { site } from '@/config/site';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-obsidian px-6 text-text">
          <div className="max-w-md border-y border-line py-12 text-center">
            <p className="eyebrow">System notice</p>
            <h1 className="display-heading mt-4 text-4xl text-text">Something went wrong.</h1>
            <p className="mt-4 text-[15px] leading-[1.7] text-body">
              We hit an unexpected rendering issue. Please refresh the page or reach us at{' '}
              <a
                href={`mailto:${site.email}`}
                className="focus-ring rounded-sm text-text underline underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="focus-ring mt-8 inline-flex h-11 items-center justify-center rounded-full border border-white/[0.16] px-6 text-[13px] font-medium text-text transition-colors duration-500 ease-quiet hover:border-white/[0.38]"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
