import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { CHANNELS } from '../content';
import { useStudio } from '../store';
import type { ChannelId } from '../types';

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="3" y="6" width="26" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3 12h26" stroke="currentColor" strokeWidth="1.7" />
      <path d="M13 17.2 19 14.2v6.6z" fill="currentColor" />
    </svg>
  );
}

export function Sidebar() {
  const {
    data,
    activeProject,
    navOpen,
    setNavOpen,
    setChannelFilter,
    setTheme,
    renameChannel,
    commitChannelName,
    exportJson,
    importJsonText,
    openDialog,
  } = useStudio();
  const [editing, setEditing] = useState<ChannelId | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const total = data.videos.length;

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    importJsonText(await file.text());
    setNavOpen(false);
  };

  return (
    <aside
      className={[
        'flex h-full min-h-0 flex-col border-[var(--line)] bg-[var(--surface)]',
        'max-xl:fixed max-xl:inset-y-0 max-xl:left-0 max-xl:z-40 max-xl:w-[280px] max-xl:border-r max-xl:shadow-2xl',
        navOpen ? 'max-xl:translate-x-0' : 'max-xl:-translate-x-full',
        'xl:static xl:translate-x-0 xl:border-r',
      ].join(' ')}
    >
      <div className="flex items-center gap-3 px-4 py-4">
        <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
          <Mark className="h-6 w-6" />
        </span>
        <div>
          <p className="font-serif text-xl leading-none">Faceless Studio</p>
          <p className="mt-1 text-xs text-[var(--muted)]">Long-form, four channels</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3" aria-label="Channels">
        <button
          type="button"
          data-testid="channel-all"
          onClick={() => setChannelFilter('all')}
          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left"
          style={
            data.channelFilter === 'all' && !activeProject
              ? { background: 'color-mix(in oklab, var(--accent) 18%, transparent)' }
              : undefined
          }
          aria-current={data.channelFilter === 'all' && !activeProject ? 'page' : undefined}
        >
          <span className="font-medium">All channels</span>
          <span className="nums text-xs text-[var(--muted)]">{total}</span>
        </button>
        {data.channels.map((channel) => {
          const active = data.channelFilter === channel.id;
          const count = data.videos.filter((project) => project.channelId === channel.id).length;
          return (
            <div
              key={channel.id}
              className="flex items-center gap-1 rounded-xl px-2 py-1"
              style={active ? { background: 'color-mix(in oklab, var(--accent) 16%, transparent)', boxShadow: `inset 0 0 0 1px ${CHANNELS[channel.id].accent}` } : undefined}
            >
              <button
                type="button"
                data-testid={`channel-${channel.id}`}
                onClick={() => setChannelFilter(channel.id)}
                className="flex min-w-0 flex-1 items-center gap-2 px-1 py-1 text-left"
                aria-current={active ? 'page' : undefined}
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: CHANNELS[channel.id].accent }} />
                {editing === channel.id ? null : <span className="truncate">{channel.name}</span>}
              </button>
              {editing === channel.id ? (
                <input
                  data-testid={`sidebar-name-${channel.id}`}
                  className="control min-w-0 flex-1 py-1"
                  value={channel.name}
                  autoFocus
                  aria-label={`${CHANNELS[channel.id].defaultName} channel name`}
                  onChange={(event) => renameChannel(channel.id, event.target.value)}
                  onBlur={() => {
                    commitChannelName(channel.id);
                    setEditing(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') event.currentTarget.blur();
                  }}
                />
              ) : (
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Rename ${channel.name}`}
                  onClick={() => setEditing(channel.id)}
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M4 20h4l10-10-4-4L4 16v4z" />
                    <path d="M13 7l4 4" />
                  </svg>
                </button>
              )}
              <span className="nums w-6 text-right text-xs text-[var(--muted)]">{count}</span>
            </div>
          );
        })}
      </nav>
      <div className="space-y-2 border-t border-[var(--line)] p-3">
        <button
          type="button"
          data-testid="theme-toggle"
          className="btn btn-ghost w-full"
          onClick={() => setTheme(data.theme === 'dark' ? 'light' : 'dark')}
        >
          {data.theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <button type="button" data-testid="export-json" className="btn btn-ghost w-full" onClick={exportJson}>
          Export JSON
        </button>
        <button type="button" data-testid="import-json" className="btn btn-ghost w-full" onClick={() => fileRef.current?.click()}>
          Import JSON
        </button>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={onFile} />
        <button type="button" data-testid="reset-data" className="btn btn-ghost btn-danger w-full" onClick={() => openDialog({ type: 'reset' })}>
          Reset sample data
        </button>
        <p className="px-1 text-[11px] leading-relaxed text-[var(--muted)]">
          Projects stay on this device. Come back to this same address and they are still here. Nothing is uploaded.
        </p>
      </div>
    </aside>
  );
}
