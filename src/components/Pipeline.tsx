import { useState } from 'react';
import { CHANNELS, STAGES, accentStyle, adjacentStage } from '../content';
import { estimateSeconds, formatRuntime, formatShortDate, matchesProject, projectWordCount } from '../lib/script';
import { Monetization } from './Monetization';
import { useStudio } from '../store';
import type { Project, Stage } from '../types';

export function Pipeline() {
  const { data, query, setQuery, setStageFilter, setViewMode, renameChannel, commitChannelName, openDialog, moveProject } =
    useStudio();
  const [over, setOver] = useState<Stage | null>(null);
  const channel = data.channelFilter === 'all' ? null : data.channels.find((item) => item.id === data.channelFilter) ?? null;
  const projects = data.videos
    .filter((project) => matchesProject(project, data.channelFilter, data.stageFilter, query))
    .slice()
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const visibleStages = data.stageFilter === 'all' ? STAGES : STAGES.filter((stage) => stage.id === data.stageFilter);

  return (
    <div data-testid="dashboard" className="flex h-full min-h-0 flex-col">
      <header className="shrink-0 px-4 pb-3 pt-4 md:px-6 md:pt-5">
        <p className="kicker">Production workspace</p>
        {channel ? (
          <input
            data-testid="channel-name-input"
            aria-label="Channel name"
            value={channel.name}
            onChange={(event) => renameChannel(channel.id, event.target.value)}
            onBlur={() => commitChannelName(channel.id)}
            className="mt-1 w-full bg-transparent font-serif text-4xl leading-tight outline-none"
          />
        ) : (
          <h1 className="mt-1 font-serif text-4xl leading-tight">All channels</h1>
        )}
        <p className="mt-1 max-w-3xl text-sm text-[var(--muted)]">
          {channel ? CHANNELS[channel.id].tagline : 'History, Politics, Kids, and Gaming — one slate.'}{' '}
          <span className="nums">{projects.length}</span> showing
          {data.channelFilter === 'all' ? '. Milestone tracker: 1,000 subscribers and 4,000 public watch hours.' : '.'}
        </p>
      </header>
      <div className="shrink-0 px-4 pb-3 md:px-6">
        <Monetization />
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2 px-4 pb-3 md:px-6">
        <div className="flex rounded-full border border-[var(--line)] p-0.5">
          <button type="button" className="chip" aria-pressed={data.viewMode === 'board'} onClick={() => setViewMode('board')}>
            Board
          </button>
          <button type="button" className="chip" aria-pressed={data.viewMode === 'list'} onClick={() => setViewMode('list')} data-testid="view-list">
            List
          </button>
        </div>
        <label className="min-w-[12rem] flex-1">
          <span className="sr-only">Search projects</span>
          <input
            data-testid="search"
            className="control"
            placeholder="Search projects"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <button type="button" className="btn btn-primary" data-testid="new-project" onClick={() => openDialog({ type: 'create' })}>
          New project
        </button>
        <div className="flex w-full gap-1 overflow-x-auto pb-1">
          <button type="button" className="chip shrink-0" aria-pressed={data.stageFilter === 'all'} onClick={() => setStageFilter('all')}>
            All stages
          </button>
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              className="chip shrink-0"
              aria-pressed={data.stageFilter === stage.id}
              onClick={() => setStageFilter(stage.id)}
            >
              {stage.label}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-4 pb-6 md:px-6">
        {projects.length === 0 ? (
          <div className="panel px-6 py-10 text-center">
            <p className="font-serif text-2xl">No projects match</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Clear the search or stage filter, or start a new one.</p>
            <button type="button" className="btn mt-4" onClick={() => { setQuery(''); setStageFilter('all'); }}>
              Clear filters
            </button>
          </div>
        ) : data.viewMode === 'list' ? (
          <List projects={projects} />
        ) : (
          <div className="flex h-full min-h-[28rem] gap-3" style={{ minWidth: visibleStages.length > 1 ? `${visibleStages.length * 210}px` : undefined }}>
            {visibleStages.map((stage) => {
              const cards = projects.filter((project) => project.stage === stage.id);
              return (
                <section
                  key={stage.id}
                  data-stage-column={stage.id}
                  className="flex min-w-[200px] flex-1 flex-col"
                  onDragOver={(event) => {
                    event.preventDefault();
                    setOver(stage.id);
                  }}
                  onDragLeave={() => setOver((current) => (current === stage.id ? null : current))}
                  onDrop={(event) => {
                    event.preventDefault();
                    const id = event.dataTransfer.getData('text/plain');
                    if (id) moveProject(id, stage.id);
                    setOver(null);
                  }}
                >
                  <header className="mb-2 flex items-baseline justify-between gap-2 px-1">
                    <h2 className="text-sm font-semibold leading-tight">{stage.label}</h2>
                    <span className="nums text-xs text-[var(--muted)]">{cards.length}</span>
                  </header>
                  <div
                    className="flex min-h-24 flex-1 flex-col gap-2 rounded-2xl p-1"
                    style={over === stage.id ? { boxShadow: 'inset 0 0 0 1px var(--accent)' } : undefined}
                  >
                    {cards.map((project) => (
                      <ProjectCard key={project.id} project={project} showChannel={data.channelFilter === 'all'} />
                    ))}
                    {cards.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-[var(--line)] px-3 py-6 text-center text-xs text-[var(--muted)]">
                        Drop a project here
                      </p>
                    ) : null}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function List({ projects }: { projects: Project[] }) {
  const { data, openProject, moveProject, openDialog } = useStudio();
  return (
    <div className="space-y-2">
      {projects.map((project) => {
        const channel = data.channels.find((item) => item.id === project.channelId);
        const words = projectWordCount(project.sections);
        const runtime = formatRuntime(estimateSeconds(words, project.wpm));
        return (
          <article key={project.id} className="panel flex flex-wrap items-center gap-3 px-3 py-3" style={accentStyle(project.channelId)}>
            <button type="button" className="min-w-[12rem] flex-1 text-left" onClick={() => openProject(project.id)}>
              <span className="block font-serif text-lg leading-tight">{project.title}</span>
              <span className="mt-1 block text-xs text-[var(--muted)]">
                {channel?.name} · {runtime} · {formatShortDate(project.updatedAt)}
              </span>
            </button>
            <select
              className="control"
              aria-label={`Stage for ${project.title}`}
              value={project.stage}
              onChange={(event) => moveProject(project.id, event.target.value as Stage)}
            >
              {STAGES.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.label}
                </option>
              ))}
            </select>
            <button type="button" className="btn btn-sm" onClick={() => openProject(project.id)}>
              Open
            </button>
            <button type="button" className="btn btn-sm btn-danger" onClick={() => openDialog({ type: 'delete', projectId: project.id })}>
              Delete
            </button>
          </article>
        );
      })}
    </div>
  );
}

function ProjectCard({ project, showChannel }: { project: Project; showChannel: boolean }) {
  const { data, openProject, moveProject, openDialog } = useStudio();
  const channel = data.channels.find((item) => item.id === project.channelId);
  const words = projectWordCount(project.sections);
  const runtime = formatRuntime(estimateSeconds(words, project.wpm));
  const previous = adjacentStage(project.stage, -1);
  const next = adjacentStage(project.stage, 1);
  return (
    <article
      data-testid={`video-card-${project.id}`}
      className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3"
      style={accentStyle(project.channelId)}
    >
      <div className="mb-1 flex items-center gap-1">
        <button
          type="button"
          className="icon-btn cursor-grab"
          draggable
          aria-label={`Drag ${project.title} to another stage`}
          onDragStart={(event) => {
            event.dataTransfer.setData('text/plain', project.id);
            event.dataTransfer.effectAllowed = 'move';
          }}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <circle cx="9" cy="7" r="1.2" />
            <circle cx="15" cy="7" r="1.2" />
            <circle cx="9" cy="12" r="1.2" />
            <circle cx="15" cy="12" r="1.2" />
            <circle cx="9" cy="17" r="1.2" />
            <circle cx="15" cy="17" r="1.2" />
          </svg>
        </button>
        {showChannel ? (
          <span className="kicker truncate" style={{ color: CHANNELS[project.channelId].accent }}>
            {channel?.name}
          </span>
        ) : (
          <span className="kicker">Project</span>
        )}
      </div>
      <button type="button" className="w-full text-left" onClick={() => openProject(project.id)}>
        <span className="line-clamp-2 font-serif text-[1.05rem] leading-snug">{project.title}</span>
        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-[var(--muted)]">{project.logline}</span>
      </button>
      <p className="nums mt-2 text-[11px] text-[var(--muted)]">
        {runtime} · {words.toLocaleString('en-US')} words
      </p>
      <div className="mt-2 flex items-center justify-between gap-1">
        <div className="flex min-w-0 items-center gap-0.5">
          <button type="button" className="icon-btn" aria-label="Move to previous stage" disabled={!previous} onClick={() => previous && moveProject(project.id, previous)}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M14 6 8 12l6 6" />
            </svg>
          </button>
          <span className="truncate text-xs text-[var(--muted)]" data-testid={`stage-${project.id}`}>
            {project.stage === 'ready' ? 'Ready' : STAGES.find((stage) => stage.id === project.stage)?.label}
          </span>
          <button type="button" className="icon-btn" aria-label="Move to next stage" disabled={!next} onClick={() => next && moveProject(project.id, next)}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m10 6 6 6-6 6" />
            </svg>
          </button>
        </div>
        <button type="button" className="icon-btn" aria-label={`Delete ${project.title}`} onClick={() => openDialog({ type: 'delete', projectId: project.id })}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" />
          </svg>
        </button>
      </div>
    </article>
  );
}
