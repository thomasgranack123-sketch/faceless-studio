import { useState } from 'react';
import { CHANNEL_ORDER, CHANNELS, STAGES } from '../content';
import { useStudio } from '../store';
import type { ChannelId, Stage } from '../types';

export function Dialogs() {
  const { dialog, closeDialog, data } = useStudio();
  if (!dialog) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <button type="button" className="absolute inset-0 bg-black/55" aria-label="Close dialog" onClick={closeDialog} />
      <div role="dialog" aria-modal="true" className="panel relative z-10 w-full max-w-lg p-5">
        {dialog.type === 'create' ? <CreateForm /> : null}
        {dialog.type === 'reset' ? <ResetConfirm /> : null}
        {dialog.type === 'delete' ? <DeleteConfirm projectId={dialog.projectId} title={data.videos.find((project) => project.id === dialog.projectId)?.title ?? 'this project'} /> : null}
      </div>
    </div>
  );
}

function CreateForm() {
  const { data, closeDialog, createProject } = useStudio();
  const [title, setTitle] = useState('');
  const [logline, setLogline] = useState('');
  const [channelId, setChannelId] = useState<ChannelId>(data.channelFilter === 'all' ? 'history' : data.channelFilter);
  const [stage, setStage] = useState<Stage>('idea');
  const [error, setError] = useState('');
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!title.trim()) {
          setError('Give the project a title.');
          return;
        }
        createProject({ title, logline, channelId, stage });
      }}
    >
      <h2 className="font-serif text-3xl">New project</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">Starts with a hook, intro, two chapters, and an outro.</p>
      <label className="mt-4 block">
        <span className="lbl">Title</span>
        <input data-testid="new-title" className="control" value={title} onChange={(event) => setTitle(event.target.value)} autoFocus />
      </label>
      <label className="mt-3 block">
        <span className="lbl">Logline</span>
        <input className="control" value={logline} onChange={(event) => setLogline(event.target.value)} />
      </label>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label>
          <span className="lbl">Channel</span>
          <select className="control fill" value={channelId} onChange={(event) => setChannelId(event.target.value as ChannelId)}>
            {CHANNEL_ORDER.map((id) => (
              <option key={id} value={id}>
                {data.channels.find((channel) => channel.id === id)?.name ?? CHANNELS[id].defaultName}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="lbl">Stage</span>
          <select className="control fill" value={stage} onChange={(event) => setStage(event.target.value as Stage)}>
            {STAGES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error ? (
        <p className="mt-3 text-sm" style={{ color: 'var(--danger)' }}>
          {error}
        </p>
      ) : null}
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" className="btn" onClick={closeDialog}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" data-testid="create-project">
          Create
        </button>
      </div>
    </form>
  );
}

function ResetConfirm() {
  const { closeDialog, resetSample } = useStudio();
  return (
    <div>
      <h2 className="font-serif text-3xl">Reset sample data?</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
        This replaces projects, scripts, channel names, and milestone numbers with the sample workspace. Your light or dark theme stays as it is.
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" className="btn" onClick={closeDialog}>
          Cancel
        </button>
        <button type="button" className="btn btn-primary" data-testid="confirm-reset" onClick={resetSample}>
          Reset
        </button>
      </div>
    </div>
  );
}

function DeleteConfirm({ projectId, title }: { projectId: string; title: string }) {
  const { closeDialog, deleteProject } = useStudio();
  return (
    <div>
      <h2 className="font-serif text-3xl">Delete this project?</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">“{title}” and its script, titles, and checklist will be removed from this browser.</p>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" className="btn" onClick={closeDialog}>
          Cancel
        </button>
        <button type="button" className="btn btn-danger" data-testid="confirm-delete" onClick={() => deleteProject(projectId)}>
          Delete
        </button>
      </div>
    </div>
  );
}
