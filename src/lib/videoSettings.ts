export interface ChapterMedia {
  imageDataUrl: string | null;
  audioDataUrl: string | null;
  audioLabel: string;
}

export interface VideoSettings {
  captions: boolean;
  captionSize: 'medium' | 'large';
  voiceURI: string;
  rate: number;
  music: boolean;
  musicVolume: number;
  clips: Record<string, ChapterMedia>;
  ttsProvider: 'openai' | 'elevenlabs';
  ttsKey: string;
  ttsVoice: string;
}

const KEY = 'faceless-studio-video-v1';

export function emptyClip(): ChapterMedia {
  return { imageDataUrl: null, audioDataUrl: null, audioLabel: '' };
}

export function defaultVideoSettings(): VideoSettings {
  return {
    captions: true,
    captionSize: 'medium',
    voiceURI: '',
    rate: 1,
    music: true,
    musicVolume: 0.45,
    clips: {},
    ttsProvider: 'openai',
    ttsKey: '',
    ttsVoice: 'nova',
  };
}

export function loadVideoSettings(projectId: string): VideoSettings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultVideoSettings();
    const parsed = JSON.parse(raw) as Record<string, Partial<VideoSettings>>;
    const saved = parsed[projectId];
    if (!saved) return defaultVideoSettings();
    const base = defaultVideoSettings();
    return {
      ...base,
      captions: saved.captions !== false,
      captionSize: saved.captionSize === 'large' ? 'large' : 'medium',
      voiceURI: typeof saved.voiceURI === 'string' ? saved.voiceURI : '',
      rate: clampRate(saved.rate),
      music: saved.music !== false,
      musicVolume: clampUnit(saved.musicVolume, 0.45),
      clips: sanitizeClips(saved.clips),
      ttsProvider: saved.ttsProvider === 'elevenlabs' ? 'elevenlabs' : 'openai',
      ttsKey: typeof saved.ttsKey === 'string' ? saved.ttsKey : '',
      ttsVoice: typeof saved.ttsVoice === 'string' && saved.ttsVoice ? saved.ttsVoice : base.ttsVoice,
    };
  } catch {
    return defaultVideoSettings();
  }
}

export function saveVideoSettings(projectId: string, settings: VideoSettings): { ok: boolean } {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, VideoSettings>) : {};
    parsed[projectId] = settings;
    localStorage.setItem(KEY, JSON.stringify(parsed));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

function sanitizeClips(value: unknown): Record<string, ChapterMedia> {
  if (!value || typeof value !== 'object') return {};
  const clips: Record<string, ChapterMedia> = {};
  for (const [id, item] of Object.entries(value as Record<string, Partial<ChapterMedia>>)) {
    clips[id] = {
      imageDataUrl: typeof item?.imageDataUrl === 'string' ? item.imageDataUrl : null,
      audioDataUrl: typeof item?.audioDataUrl === 'string' ? item.audioDataUrl : null,
      audioLabel: typeof item?.audioLabel === 'string' ? item.audioLabel.slice(0, 80) : '',
    };
  }
  return clips;
}

function clampRate(value: unknown): number {
  const number = typeof value === 'number' ? value : 1;
  if (!Number.isFinite(number)) return 1;
  return Math.min(1.35, Math.max(0.85, Math.round(number * 20) / 20));
}

function clampUnit(value: unknown, fallback: number): number {
  const number = typeof value === 'number' ? value : fallback;
  if (!Number.isFinite(number)) return fallback;
  return Math.min(1, Math.max(0, number));
}
