import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { GRADIENTS, accentStyle, gradientCss } from '../content';
import { compressImage, feedMeta, titleLengthNote } from '../lib/script';
import { useStudio } from '../store';
import type { Project, ThumbnailVariant } from '../types';

export function TitleLab({ project }: { project: Project }) {
  const { data, updateVariant, addVariant, removeVariant, setWinner, updateProject } = useStudio();
  const channel = data.channels.find((item) => item.id === project.channelId);
  const winnerId = project.variants.find((variant) => variant.winner)?.id ?? project.variants[0]?.id ?? '';
  const [selectedId, setSelectedId] = useState(winnerId);
  useEffect(() => {
    setSelectedId(winnerId);
  }, [project.id, winnerId]);
  const selected = project.variants.find((variant) => variant.id === selectedId) ?? project.variants[0];

  return (
    <section data-testid="title-lab" style={accentStyle(project.channelId)}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <p className="kicker">Title & thumbnail lab</p>
          <h2 className="font-serif text-2xl">Feed preview</h2>
        </div>
        <button type="button" className="btn btn-sm" onClick={() => addVariant(project.id)} disabled={project.variants.length >= 4}>
          Add variant
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {project.variants.map((variant, index) => (
          <VariantCard
            key={variant.id}
            project={project}
            variant={variant}
            label={'ABCD'[index] ?? String(index + 1)}
            channelName={channel?.name ?? 'Channel'}
            selected={variant.id === selected?.id}
            onSelect={() => setSelectedId(variant.id)}
            onWinner={() => setWinner(project.id, variant.id)}
          />
        ))}
      </div>
      {selected ? (
        <VariantEditor
          project={project}
          variant={selected}
          canRemove={project.variants.length > 1}
          onChange={(patch) => updateVariant(project.id, selected.id, patch)}
          onRemove={() => removeVariant(project.id, selected.id)}
          onMeta={(patch) => updateProject(project.id, patch)}
        />
      ) : null}
    </section>
  );
}

function VariantCard({
  project,
  variant,
  label,
  channelName,
  selected,
  onSelect,
  onWinner,
}: {
  project: Project;
  variant: ThumbnailVariant;
  label: string;
  channelName: string;
  selected: boolean;
  onSelect: () => void;
  onWinner: () => void;
}) {
  const note = titleLengthNote(variant.title.length);
  const tone = note.tone === 'ok' ? 'var(--muted)' : note.tone === 'near' ? 'var(--warn)' : 'var(--danger)';
  const background = variant.imageDataUrl
    ? `center / cover no-repeat url("${variant.imageDataUrl}")`
    : gradientCss(variant.gradientId);
  return (
    <article
      className="rounded-xl border p-2"
      style={{
        borderColor: variant.winner ? 'var(--accent)' : 'var(--line)',
        boxShadow: selected ? 'inset 0 0 0 1px var(--accent)' : undefined,
      }}
    >
      <button type="button" className="block w-full text-left" onClick={onSelect} data-testid="thumbnail-preview">
        <div className="relative aspect-video overflow-hidden rounded-lg" style={{ background }}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />
          <span className="absolute left-1.5 top-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">{label}</span>
          {variant.winner ? (
            <span className="absolute right-1.5 top-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
              Winner
            </span>
          ) : null}
          <p className="absolute bottom-2 left-2 right-10 line-clamp-3 text-[15px] font-extrabold uppercase leading-[0.9] text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,.7)' }}>
            {variant.overlay || 'Add overlay'}
          </p>
          <span className="absolute bottom-1.5 right-1.5 rounded-sm bg-black/80 px-1 py-0.5 text-[10px] font-semibold text-white">
            {variant.duration || '0:00'}
          </span>
        </div>
        <div className="mt-2 flex gap-2">
          <span
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            {channelName.slice(0, 1)}
          </span>
          <span className="min-w-0">
            <span className="line-clamp-2 block text-[13px] font-semibold leading-snug">{variant.title || 'Untitled'}</span>
            <span className="block truncate text-[11px] text-[var(--muted)]">{channelName}</span>
            <span className="block text-[11px] text-[var(--muted)]">{feedMeta(project)}</span>
          </span>
        </div>
      </button>
      <p className="mt-1 text-[11px] leading-snug" style={{ color: tone }}>
        {variant.title.length} characters · {note.message}
      </p>
      <button type="button" className="btn btn-sm mt-2 w-full" onClick={onWinner} aria-pressed={variant.winner}>
        {variant.winner ? 'Winner' : 'Mark winner'}
      </button>
    </article>
  );
}

function VariantEditor({
  project,
  variant,
  canRemove,
  onChange,
  onRemove,
  onMeta,
}: {
  project: Project;
  variant: ThumbnailVariant;
  canRemove: boolean;
  onChange: (patch: Partial<Omit<ThumbnailVariant, 'id' | 'winner'>>) => void;
  onRemove: () => void;
  onMeta: (patch: Partial<Pick<Project, 'feedViews' | 'feedWhen'>>) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const { notify } = useStudio();
  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      notify('Please choose an image file.');
      return;
    }
    try {
      const dataUrl = await compressImage(file);
      onChange({ imageDataUrl: dataUrl });
    } catch {
      notify('Could not read that image.');
    }
  };

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
      <label className="block">
        <span className="lbl">Title</span>
        <textarea className="control" rows={2} value={variant.title} onChange={(event) => onChange({ title: event.target.value.slice(0, 140) })} />
      </label>
      <label className="block">
        <span className="lbl">Overlay text</span>
        <input className="control" value={variant.overlay} maxLength={80} onChange={(event) => onChange({ overlay: event.target.value })} />
      </label>
      <label className="block">
        <span className="lbl">Duration badge</span>
        <input className="control" value={variant.duration} maxLength={12} onChange={(event) => onChange({ duration: event.target.value })} />
      </label>
      <div>
        <span className="lbl">Background</span>
        <div className="flex flex-wrap gap-2">
          {GRADIENTS.map((gradient) => (
            <button
              key={gradient.id}
              type="button"
              aria-label={gradient.label}
              aria-pressed={variant.gradientId === gradient.id && !variant.imageDataUrl}
              className="h-7 w-7 rounded-full border"
              style={{
                background: gradient.css,
                borderColor: variant.gradientId === gradient.id ? 'var(--ink)' : 'transparent',
              }}
              onClick={() => onChange({ gradientId: gradient.id, imageDataUrl: null })}
            />
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" onClick={() => fileRef.current?.click()}>
            Upload image
          </button>
          {variant.imageDataUrl ? (
            <button type="button" className="btn btn-sm" onClick={() => onChange({ imageDataUrl: null })}>
              Use gradient
            </button>
          ) : null}
          <input ref={fileRef} className="hidden" type="file" accept="image/*" onChange={onFile} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="lbl">Preview views</span>
          <input className="control" value={project.feedViews} maxLength={24} onChange={(event) => onMeta({ feedViews: event.target.value })} />
        </label>
        <label className="block">
          <span className="lbl">Preview age</span>
          <input className="control" value={project.feedWhen} maxLength={32} onChange={(event) => onMeta({ feedWhen: event.target.value })} />
        </label>
      </div>
      <button type="button" className="btn btn-sm btn-danger" disabled={!canRemove} onClick={onRemove}>
        Remove this variant
      </button>
    </div>
  );
}
