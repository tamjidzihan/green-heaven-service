import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="status-screen" role="alert">
          <div className="status-panel">
            <img alt="" src="/greenheavenservice_logo.svg" />
            <h1>Something went wrong</h1>
            <p>The admin workspace encountered an unexpected error. Reload the page to continue.</p>
            <button
              className="primary-button"
              onClick={() => window.location.reload()}
              type="button"
            >
              Reload workspace
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
