import React from "react";

interface ErrorBoundaryProps {
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // You could also send this to a logging endpoint
    console.error("Map ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="h-full w-full flex items-center justify-center p-6">
            <div className="rounded-lg border border-border bg-card text-card-foreground p-6 max-w-md text-center shadow-sm">
              <h2 className="text-lg font-semibold mb-2">Map failed to load</h2>
              <p className="text-sm text-muted-foreground">
                Please refresh the page. If the issue persists, try again later.
              </p>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
