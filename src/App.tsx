import { Dialogs } from './components/Dialogs';
import { Pipeline } from './components/Pipeline';
import { Sidebar } from './components/Sidebar';
import { Studio } from './components/Studio';
import { useStudio } from './store';

export default function App() {
  const { data, activeProject, navOpen, setNavOpen, toasts, dismissToast } = useStudio();
  const accent = activeProject?.channelId ?? data.channelFilter;
  return (
    <div className="h-full xl:grid xl:grid-cols-[248px_minmax(0,1fr)]" data-accent={accent} data-testid="app-shell">
      {navOpen ? (
        <button type="button" className="fixed inset-0 z-30 bg-black/50 xl:hidden" aria-label="Close menu" onClick={() => setNavOpen(false)} />
      ) : null}
      <Sidebar />
      <div className="flex h-full min-h-0 min-w-0 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-[var(--line)] px-3 xl:hidden">
          <button type="button" className="btn btn-sm" aria-label="Open menu" onClick={() => setNavOpen(true)}>
            Menu
          </button>
          <span className="font-serif text-lg">Faceless Studio</span>
        </header>
        <div className="min-h-0 flex-1">{activeProject ? <Studio project={activeProject} /> : <Pipeline />}</div>
      </div>
      <Dialogs />
      <div className="fixed bottom-4 right-4 z-50 flex w-80 max-w-[calc(100%-2rem)] flex-col gap-2" aria-live="polite">
        {toasts.map((toast) => (
          <button key={toast.id} type="button" className="panel px-3 py-2 text-left text-sm" onClick={() => dismissToast(toast.id)}>
            {toast.message}
          </button>
        ))}
      </div>
    </div>
  );
}
