import React from 'react';

type Props = {
  fallback?: React.ReactNode;
  onError?: (error: unknown) => void;
  children: React.ReactNode;
};

class ErrorBoundary extends React.Component<Props, { hasError: boolean }> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: unknown) {
    this.props.onError?.(error);
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children as React.ReactElement;
  }
}

export default ErrorBoundary;


