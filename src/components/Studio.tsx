import { useState } from 'react';
import { CHANNELS, HOOK_TEMPLATES, STAGES, channelBanner, sectionKindLabel } from '../content';
import {
  MIDROLL_SECONDS,
  clampWpm,
  copyText,
  downloadText,
  estimateSeconds,
  formatNumber,
  formatRuntime,
  productionMarkdown,
  projectWordCount,
  slugify,
  voiceoverExport,
} from '../lib/script';
import { useStudio } from '../store';
import type { Project, ScriptSection, Stage } from '../types';
import { AiAssistant } from './AiAssistant';
import { TitleLab } from './TitleLab';
import { VideoCreator } from './VideoCreator';

export function Studio({ project }: { project: Project }) {
  const {
    data,
    closeProject,
    updateProject,
    updateSection,
    addChapter,
    removeSection,
    moveSection,
    insertHook,
    toggleCheck,
    openDialog,
    notify,
  } = useStudio();
  const channel = data.channels.find((item) => item.id === project.channelId);
  const channelName = channel?.name ?? CHANNELS[project.channelId].defaultName;
  const banner = channelBanner(project.channelId, project.madeForKids);
  const done = project.checklist.filter((item) => item.done).length;
  const [aiOpen, setAiOpen] = useState(false);
  const [workspace, setWorkspace] = useState<'script' | 'video'>('script');

  return (
    <div data-testid="script-studio" className="flex h-full min-h-0 flex-col">
      <header className="flex shrink-0 flex-wrap items-start justify-between gap-3 border-b border-[var(--line)] px-4 py-3 md:px-6">
        <div className="min-w-[16rem] flex-1">
          <button type="button" className="text-xs text-[var(--muted)]" onClick={closeProject}>
            ← Pipeline
          </button>
          <input
            data-testid="project-title"
            aria-label="Project title"
            className="mt-1 w-full bg-transparent font-serif text-3xl leading-tight outline-none"
            value={project.title}
            onChange={(event) => updateProject(project.id, { title: event.target.value })}
          />
          <input
            aria-label="Logline"
            className="mt-1 w-full bg-transparent text-sm text-[var(--muted)] outline-none"
            value={project.logline}
            placeholder="Logline"
            onChange={(event) => updateProject(project.id, { logline: event.target.value })}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className={workspace === 'script' ? 'btn btn-sm btn-primary' : 'btn btn-sm'}
              data-testid="tab-script"
              aria-pressed={workspace === 'script'}
              onClick={() => setWorkspace('script')}
            >
              Script Studio
            </button>
            <button
              type="button"
              className={workspace === 'video' ? 'btn btn-sm btn-primary' : 'btn btn-sm'}
              data-testid="tab-video"
              aria-pressed={workspace === 'video'}
              onClick={() => {
                setWorkspace('video');
                setAiOpen(false);
              }}
            >
              Video Creator
            </button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="kicker" style={{ color: CHANNELS[project.channelId].accent }}>
              {channelName}
            </span>
            <select
              data-testid="studio-stage"
              className="control py-1 text-xs"
              aria-label="Project stage"
              value={project.stage}
              onChange={(event) => updateProject(project.id, { stage: event.target.value as Stage })}
            >
              {STAGES.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="chip"
              aria-pressed={project.madeForKids}
              onClick={() => updateProject(project.id, { madeForKids: !project.madeForKids })}
            >
              Made for Kids {project.madeForKids ? 'on' : 'off'}
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-sm btn-primary"
            data-testid="ai-assistant-button"
            aria-expanded={aiOpen}
            onClick={() => setAiOpen((open) => !open)}
          >
            AI Assistant
          </button>
          <button
            type="button"
            className="btn btn-sm"
            data-testid="copy-voiceover"
            onClick={() => {
              void copyText(voiceoverExport(project, channelName)).then((ok) => {
                notify(ok ? 'Voiceover copied.' : 'Clipboard was blocked. Download the sheet instead.');
              });
            }}
          >
            Copy voiceover
          </button>
          <button
            type="button"
            className="btn btn-sm"
            data-testid="copy-markdown"
            onClick={() => {
              void copyText(productionMarkdown(project, channelName)).then((ok) => {
                notify(ok ? 'Production sheet copied.' : 'Clipboard was blocked. Download the sheet instead.');
              });
            }}
          >
            Copy sheet
          </button>
          <button
            type="button"
            className="btn btn-sm"
            data-testid="download-markdown"
            onClick={() => {
              downloadText(
                `${slugify(project.title)}-production-sheet.md`,
                productionMarkdown(project, channelName),
                'text/markdown',
              );
              notify('Production sheet downloaded.');
            }}
          >
            Download .md
          </button>
          <button type="button" className="btn btn-sm btn-danger" onClick={() => openDialog({ type: 'delete', projectId: project.id })}>
            Delete
          </button>
        </div>
      </header>
      {workspace === 'video' ? (
        <VideoCreator project={project} />
      ) : (
      <div className={`grid min-h-0 flex-1 xl:overflow-hidden ${aiOpen ? 'xl:grid-cols-[minmax(0,1fr)_26rem]' : 'xl:grid-cols-[minmax(0,1fr)_34rem]'}`}>
        <div className="space-y-4 overflow-y-auto px-4 py-4 md:px-6">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3">
            <p className="text-sm font-semibold">{banner.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{banner.body}</p>
          </div>
          <RuntimeMeter project={project} />
          <div>
            <p className="lbl">Hook starters</p>
            <div className="flex flex-wrap gap-2">
              {HOOK_TEMPLATES[project.channelId].map((template) => (
                <button
                  key={template.id}
                  type="button"
                  className="chip"
                  data-testid={`hook-${template.id}`}
                  title={template.blurb}
                  onClick={() => insertHook(project.id, template.text)}
                >
                  {template.name}
                </button>
              ))}
            </div>
          </div>
          {project.sections.map((section, index) => (
            <SectionCard
              key={section.id}
              section={section}
              index={index}
              total={project.sections.length}
              onChange={(patch) => updateSection(project.id, section.id, patch)}
              onRemove={() => removeSection(project.id, section.id)}
              onMove={(direction) => moveSection(project.id, section.id, direction)}
            />
          ))}
          <button type="button" className="btn" onClick={() => addChapter(project.id)}>
            Add chapter
          </button>
          <label className="block">
            <span className="lbl">Description and sources</span>
            <textarea
              className="control"
              rows={5}
              value={project.notes}
              placeholder="Description draft, citations, disclosures."
              onChange={(event) => updateProject(project.id, { notes: event.target.value })}
            />
          </label>
        </div>
        {aiOpen ? (
          <AiAssistant project={project} onClose={() => setAiOpen(false)} />
        ) : (
        <aside className="space-y-6 overflow-y-auto border-[var(--line)] px-4 py-4 md:px-5 xl:border-l">
          <TitleLab project={project} />
          <section data-testid="checklist">
            <div className="mb-2 flex items-baseline justify-between">
              <h2 className="font-serif text-2xl">Pre-publish</h2>
              <span className="nums text-xs text-[var(--muted)]">
                {done}/{project.checklist.length}
              </span>
            </div>
            <ul className="space-y-2">
              {project.checklist.map((item) => (
                <li key={item.id}>
                  <label className="flex gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
                    <input
                      data-testid={`check-${item.id}`}
                      type="checkbox"
                      className="mt-1"
                      checked={item.done}
                      onChange={() => toggleCheck(project.id, item.id)}
                    />
                    <span>
                      <span className="block text-sm">{item.label}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-[var(--muted)]">{item.hint}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        </aside>
        )}
      </div>
      )}
    </div>
  );
}

function RuntimeMeter({ project }: { project: Project }) {
  const { updateProject } = useStudio();
  const words = projectWordCount(project.sections);
  const wpm = clampWpm(project.wpm);
  const seconds = estimateSeconds(words, wpm);
  const scale = 16 * 60;
  const fill = Math.min(100, (seconds / scale) * 100);
  const eligible = seconds >= MIDROLL_SECONDS;
  const delta = Math.abs(seconds - MIDROLL_SECONDS);
  const needed = Math.ceil(8 * wpm);
  const remaining = Math.max(0, needed - words);
  return (
    <section data-testid="runtime-meter" className="panel p-4" aria-live="polite">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker">Runtime</p>
          <p className="mt-1 font-serif text-3xl nums">
            {formatRuntime(seconds)}
            <span className="ml-2 text-base text-[var(--muted)]">at {wpm} WPM</span>
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {formatNumber(words)} words
            {eligible
              ? ` · ${formatRuntime(delta)} past the 8-minute mid-roll mark`
              : ` · ${formatNumber(remaining)} words short of 8:00`}
          </p>
        </div>
        <label className="w-40 text-xs text-[var(--muted)]">
          Narration speed
          <input
            data-testid="wpm-input"
            className="mt-1"
            type="range"
            min={80}
            max={220}
            step={5}
            value={wpm}
            onChange={(event) => updateProject(project.id, { wpm: Number(event.target.value) })}
          />
        </label>
      </div>
      <div className="relative mt-4 h-2 rounded-full" style={{ background: 'color-mix(in oklab, var(--ink) 12%, transparent)' }}>
        <div className="absolute bottom-[-5px] top-[-5px] w-px" style={{ left: '50%', background: 'var(--warn)' }} />
        <div className="h-full rounded-full" style={{ width: `${fill}%`, background: eligible ? 'var(--ok)' : 'var(--accent)' }} />
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-[var(--muted)]">
        <span>0:00</span>
        <span>8:00 mid-roll</span>
        <span>16:00</span>
      </div>
      <p className="mt-2 text-sm" style={{ color: eligible ? 'var(--ok)' : 'var(--warn)' }}>
        {eligible ? 'Mid-roll length reached.' : 'Under the 8-minute mid-roll threshold.'}
      </p>
    </section>
  );
}

function SectionCard({
  section,
  index,
  total,
  onChange,
  onRemove,
  onMove,
}: {
  section: ScriptSection;
  index: number;
  total: number;
  onChange: (patch: Partial<Pick<ScriptSection, 'title' | 'voiceover' | 'visual' | 'audio'>>) => void;
  onRemove: () => void;
  onMove: (direction: -1 | 1) => void;
}) {
  return (
    <article className="panel overflow-hidden" data-testid={`section-${section.kind}`}>
      <header className="flex items-center gap-2 border-b border-[var(--line)] px-3 py-2">
        <span className="kicker shrink-0">{sectionKindLabel(section.kind)}</span>
        <input
          aria-label={`${sectionKindLabel(section.kind)} title`}
          className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none"
          value={section.title}
          onChange={(event) => onChange({ title: event.target.value.slice(0, 80) })}
        />
        <button type="button" className="icon-btn" aria-label="Move section up" disabled={index === 0} onClick={() => onMove(-1)}>
          ↑
        </button>
        <button type="button" className="icon-btn" aria-label="Move section down" disabled={index === total - 1} onClick={() => onMove(1)}>
          ↓
        </button>
        <button type="button" className="icon-btn" aria-label="Remove section" onClick={onRemove}>
          ×
        </button>
      </header>
      <div className="space-y-3 p-3">
        <label className="block">
          <span className="lbl">Voiceover</span>
          <textarea className="control" rows={section.kind === 'hook' ? 6 : 5} value={section.voiceover} onChange={(event) => onChange({ voiceover: event.target.value })} />
        </label>
        <label className="block">
          <span className="lbl">Visual / B-roll / Stock</span>
          <textarea data-testid="broll-cue" className="control" rows={3} value={section.visual} onChange={(event) => onChange({ visual: event.target.value })} />
        </label>
        <label className="block">
          <span className="lbl">Audio / Music / SFX</span>
          <textarea className="control" rows={2} value={section.audio} onChange={(event) => onChange({ audio: event.target.value })} />
        </label>
      </div>
    </article>
  );
}
