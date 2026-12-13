import { Component } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { STORAGE_KEY } from './lib/script';
import { StudioProvider } from './store';
import './index.css';

class AppErrorBoundary extends Component<{ children: ReactNode }, { message: string | null }> {
  state = { message: null as string | null };

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : 'Something went wrong.' };
  }

  render() {
    if (this.state.message) {
      return (
        <div className="mx-auto max-w-lg p-8">
          <h1 className="font-serif text-4xl">Faceless Studio hit a problem</h1>
          <p className="mt-3 text-sm">{this.state.message}</p>
          <button
            type="button"
            className="btn btn-primary mt-5"
            onClick={() => {
              localStorage.removeItem(STORAGE_KEY);
              location.reload();
            }}
          >
            Reset sample data
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const root = document.getElementById('root');
if (!root) throw new Error('Root element missing');

createRoot(root).render(
  <AppErrorBoundary>
    <StudioProvider>
      <App />
    </StudioProvider>
  </AppErrorBoundary>,
);
