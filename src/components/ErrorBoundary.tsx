import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Changing this key (e.g. the pathname) clears the error state. */
  resetKey: string;
}

interface State {
  failed: boolean;
}

/** Catches render errors in a route so one broken page does not blank the whole site. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Production logging would go here. Avoid sending user data.
    console.error('Route render failed', error.message, info.componentStack);
  }

  componentDidUpdate(prev: Props) {
    if (this.state.failed && prev.resetKey !== this.props.resetKey) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (this.state.failed) {
      return (
        <main id="main" className="container not-found">
          <p className="eyebrow">Something went wrong</p>
          <h1 className="display display--lg">This page could not be shown.</h1>
          <p className="lede">
            Please try again, or <a href="/">return to the homepage</a>. For reservations, call{' '}
            <a href="tel:+919527021339">+91 95270 21339</a>.
          </p>
        </main>
      );
    }
    return this.props.children;
  }
}
