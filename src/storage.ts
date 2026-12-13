import { CHANNEL_ORDER, CHANNELS, checklistTemplate, sectionKindLabel } from './content';
import { starterVariants } from './factories';
import { STORAGE_KEY, clampCount, clampWpm, uid } from './lib/script';
import type {
  AppState,
  Channel,
  ChannelId,
  ChecklistItem,
  Project,
  ScriptSection,
  SectionKind,
  Stage,
  ThumbnailVariant,
  ViewMode,
} from './types';

const STAGE_IDS = new Set<Stage>(['idea', 'scripting', 'voiceover', 'editing', 'ready', 'published']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asChannelId(value: unknown): ChannelId | null {
  return CHANNEL_ORDER.includes(value as ChannelId) ? (value as ChannelId) : null;
}

function normalizeSection(item: unknown): ScriptSection | null {
  if (!isRecord(item)) return null;
  const kind: SectionKind =
    item.kind === 'hook' || item.kind === 'intro' || item.kind === 'chapter' || item.kind === 'outro'
      ? item.kind
      : 'chapter';
  const title = typeof item.title === 'string' ? item.title.trim().slice(0, 80) : '';
  return {
    id: typeof item.id === 'string' && item.id ? item.id : uid(),
    kind,
    title: title || sectionKindLabel(kind),
    voiceover: typeof item.voiceover === 'string' ? item.voiceover : '',
    visual: typeof item.visual === 'string' ? item.visual : '',
    audio: typeof item.audio === 'string' ? item.audio : '',
  };
}

function normalizeVariants(value: unknown, title: string, channelId: ChannelId): ThumbnailVariant[] {
  if (!Array.isArray(value)) return starterVariants(title, channelId);
  const variants: ThumbnailVariant[] = [];
  for (const item of value) {
    if (!isRecord(item)) continue;
    const image = typeof item.imageDataUrl === 'string' && item.imageDataUrl.startsWith('data:image/') ? item.imageDataUrl : null;
    variants.push({
      id: typeof item.id === 'string' && item.id ? item.id : uid(),
      title: typeof item.title === 'string' ? item.title.slice(0, 140) : '',
      overlay: typeof item.overlay === 'string' ? item.overlay.slice(0, 80) : '',
      gradientId: typeof item.gradientId === 'string' ? item.gradientId : CHANNELS[channelId].gradients[0],
      imageDataUrl: image,
      duration: typeof item.duration === 'string' ? item.duration.slice(0, 12) : '0:00',
      winner: item.winner === true,
    });
  }
  if (variants.length === 0) return starterVariants(title, channelId);
  const winnerIndex = Math.max(0, variants.findIndex((variant) => variant.winner));
  return variants.map((variant, index) => ({ ...variant, winner: index === winnerIndex }));
}

function normalizeChecklist(value: unknown, channelId: ChannelId): ChecklistItem[] {
  if (!Array.isArray(value)) return checklistTemplate(channelId);
  const items: ChecklistItem[] = [];
  for (const item of value) {
    if (!isRecord(item) || typeof item.id !== 'string' || typeof item.label !== 'string') continue;
    items.push({
      id: item.id,
      label: item.label.slice(0, 180),
      hint: typeof item.hint === 'string' ? item.hint.slice(0, 280) : '',
      done: item.done === true,
    });
  }
  return items.length > 0 ? items : checklistTemplate(channelId);
}

function normalizeProject(item: unknown): Project | null {
  if (!isRecord(item)) return null;
  const channelId = asChannelId(item.channelId);
  if (!channelId || typeof item.id !== 'string' || !item.id) return null;
  const title = typeof item.title === 'string' && item.title.trim() ? item.title.trim().slice(0, 140) : 'Untitled project';
  const stage = STAGE_IDS.has(item.stage as Stage) ? (item.stage as Stage) : 'idea';
  const sections = Array.isArray(item.sections) ? item.sections.map(normalizeSection).filter((section) => section !== null) : [];
  const createdAt = typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString();
  const updatedAt = typeof item.updatedAt === 'string' ? item.updatedAt : createdAt;
  return {
    id: item.id,
    channelId,
    title,
    logline: typeof item.logline === 'string' ? item.logline.slice(0, 280) : '',
    stage,
    wpm: clampWpm(typeof item.wpm === 'number' ? item.wpm : Number(item.wpm)),
    madeForKids: channelId === 'kids' ? item.madeForKids !== false : item.madeForKids === true,
    notes: typeof item.notes === 'string' ? item.notes : '',
    feedViews: typeof item.feedViews === 'string' ? item.feedViews.slice(0, 24) : '—',
    feedWhen: typeof item.feedWhen === 'string' ? item.feedWhen.slice(0, 32) : 'today',
    sections,
    variants: normalizeVariants(item.variants, title, channelId),
    checklist: normalizeChecklist(item.checklist, channelId),
    createdAt,
    updatedAt,
  };
}

export function normalizeState(input: unknown): AppState | null {
  if (!isRecord(input) || input.version !== 1) return null;
  if (!Array.isArray(input.channels) || !Array.isArray(input.videos)) return null;

  const channels: Channel[] = [];
  for (const id of CHANNEL_ORDER) {
    const found = input.channels.find((item) => isRecord(item) && item.id === id);
    if (!isRecord(found)) return null;
    const name = typeof found.name === 'string' ? found.name.trim().slice(0, 40) : '';
    channels.push({
      id,
      name: name || CHANNELS[id].defaultName,
      subscribers: clampCount(typeof found.subscribers === 'number' ? found.subscribers : Number(found.subscribers)),
      watchHours: clampCount(typeof found.watchHours === 'number' ? found.watchHours : Number(found.watchHours)),
    });
  }

  const videos = input.videos.map(normalizeProject).filter((project) => project !== null);
  const channelFilter =
    input.channelFilter === 'all' || asChannelId(input.channelFilter) ? (input.channelFilter as ChannelId | 'all') : 'all';
  const stageFilter =
    input.stageFilter === 'all' || STAGE_IDS.has(input.stageFilter as Stage) ? (input.stageFilter as Stage | 'all') : 'all';
  const viewMode: ViewMode = input.viewMode === 'list' ? 'list' : 'board';

  return {
    version: 1,
    theme: input.theme === 'light' ? 'light' : 'dark',
    channelFilter,
    stageFilter,
    viewMode,
    channels,
    videos,
  };
}

export function loadState(): AppState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normalizeState(JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

export function saveState(state: AppState): { ok: true } | { ok: false; error: string } {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch {
    return { ok: false, error: 'Could not save in this browser. A thumbnail image may be too large.' };
  }
}
