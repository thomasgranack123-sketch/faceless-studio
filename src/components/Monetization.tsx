import { useEffect, useState } from 'react';
import { CHANNELS, PRACTICES, accentStyle } from '../content';
import { HOURS_TARGET, SUB_TARGET, formatNumber } from '../lib/script';
import { useStudio } from '../store';
import type { Channel, ChannelId } from '../types';

function Meter({ value, max }: { value: number; max: number }) {
  const pct = max <= 0 ? 0 : Math.min(100, (value / max) * 100);
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-black/10" style={{ background: 'color-mix(in oklab, var(--ink) 12%, transparent)' }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
    </div>
  );
}

function CountField({
  label,
  value,
  testId,
  onChange,
}: {
  label: string;
  value: number;
  testId: string;
  onChange: (value: number) => void;
}) {
  const [text, setText] = useState(String(value));
  useEffect(() => {
    setText(String(value));
  }, [value]);
  return (
    <label className="flex items-center justify-between gap-2 text-xs">
      <span className="text-[var(--muted)]">{label}</span>
      <input
        data-testid={testId}
        className="nums w-24 rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1 text-right"
        inputMode="numeric"
        aria-label={label}
        value={text}
        onChange={(event) => {
          const next = event.target.value;
          if (!/^\d*$/.test(next)) return;
          setText(next);
          if (next !== '') onChange(Number(next));
        }}
        onBlur={() => {
          if (text === '') {
            setText('0');
            onChange(0);
          }
        }}
      />
    </label>
  );
}

function statusLine(channel: Channel): string | null {
  const subs = channel.subscribers >= SUB_TARGET;
  const hours = channel.watchHours >= HOURS_TARGET;
  if (subs && hours) return 'Both milestones met';
  if (subs) return 'Subscriber milestone met';
  if (hours) return 'Watch-hour milestone met';
  return null;
}

export function Monetization() {
  const { data, setChannelFilter, setMilestone } = useStudio();
  const active = data.channelFilter === 'all' ? null : data.channels.find((channel) => channel.id === data.channelFilter) ?? null;

  if (active) {
    const reached = statusLine(active);
    return (
      <div data-testid="monetization" className="grid gap-3 lg:grid-cols-[minmax(260px,340px)_minmax(0,1fr)]">
        <article className="panel p-4" style={accentStyle(active.id)} data-testid={`monetization-${active.id}`}>
          <p className="kicker">Monetization tracker</p>
          <h2 className="mt-1 font-serif text-2xl">{active.name}</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">Toward 1,000 subscribers and 4,000 public watch hours.</p>
          <div className="mt-4 space-y-3">
            <CountField
              label="Subscribers"
              value={active.subscribers}
              testId={`subs-${active.id}`}
              onChange={(subscribers) => setMilestone(active.id, { subscribers })}
            />
            <div className="flex items-center justify-between text-[11px] text-[var(--muted)]">
              <span className="nums">
                {formatNumber(active.subscribers)} / {formatNumber(SUB_TARGET)}
              </span>
              <span className="nums">{Math.min(100, Math.round((active.subscribers / SUB_TARGET) * 100))}%</span>
            </div>
            <Meter value={active.subscribers} max={SUB_TARGET} />
            <CountField
              label="Watch hours"
              value={active.watchHours}
              testId={`hours-${active.id}`}
              onChange={(watchHours) => setMilestone(active.id, { watchHours })}
            />
            <div className="flex items-center justify-between text-[11px] text-[var(--muted)]">
              <span className="nums">
                {formatNumber(active.watchHours)} / {formatNumber(HOURS_TARGET)}
              </span>
              <span className="nums">{Math.min(100, Math.round((active.watchHours / HOURS_TARGET) * 100))}%</span>
            </div>
            <Meter value={active.watchHours} max={HOURS_TARGET} />
          </div>
          {reached ? (
            <p className="mt-3 text-xs" style={{ color: 'var(--ok)' }}>
              {reached}. YouTube still checks other eligibility rules before an application.
            </p>
          ) : (
            <p className="mt-3 text-xs text-[var(--muted)]">Planning numbers, saved in this browser. Not a live YouTube connection.</p>
          )}
        </article>
        <article className="panel p-4" data-testid="best-practices">
          <p className="kicker">{CHANNELS[active.id].niche}</p>
          <h2 className="mt-1 font-serif text-2xl">Niche notes</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {PRACTICES[active.id].map((practice) => (
              <li key={practice.title} className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
                <p className="text-sm font-semibold">{practice.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{practice.detail}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    );
  }

  return (
    <div data-testid="monetization" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {data.channels.map((channel) => (
        <CompactCard key={channel.id} channel={channel} onOpen={() => setChannelFilter(channel.id)} />
      ))}
    </div>
  );
}

function CompactCard({ channel, onOpen }: { channel: Channel; onOpen: () => void }) {
  const { data, setMilestone } = useStudio();
  const count = data.videos.filter((project) => project.channelId === channel.id).length;
  const reached = statusLine(channel);
  const id = channel.id as ChannelId;
  return (
    <article className="panel p-3" style={accentStyle(id)} data-testid={`monetization-${id}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <button type="button" onClick={onOpen} className="flex min-w-0 items-center gap-2 text-left">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: CHANNELS[id].accent }} />
          <span className="truncate font-semibold">{channel.name}</span>
        </button>
        <span className="nums text-[11px] text-[var(--muted)]">{count}</span>
      </div>
      <div className="space-y-2">
        <CountField
          label="Subscribers"
          value={channel.subscribers}
          testId={`subs-${id}`}
          onChange={(subscribers) => setMilestone(id, { subscribers })}
        />
        <Meter value={channel.subscribers} max={SUB_TARGET} />
        <p className="nums text-[11px] text-[var(--muted)]">
          {formatNumber(channel.subscribers)} / {formatNumber(SUB_TARGET)}
        </p>
        <CountField
          label="Watch hours"
          value={channel.watchHours}
          testId={`hours-${id}`}
          onChange={(watchHours) => setMilestone(id, { watchHours })}
        />
        <Meter value={channel.watchHours} max={HOURS_TARGET} />
        <p className="nums text-[11px] text-[var(--muted)]">
          {formatNumber(channel.watchHours)} / {formatNumber(HOURS_TARGET)}
        </p>
      </div>
      <p className="mt-2 text-[11px] leading-snug text-[var(--muted)]">{CHANNELS[id].teaser}</p>
      {reached ? (
        <p className="mt-1 text-[11px]" style={{ color: 'var(--ok)' }}>
          {reached}
        </p>
      ) : null}
    </article>
  );
}
