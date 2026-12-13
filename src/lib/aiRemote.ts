import { CHANNELS } from '../content';
import { applyBuiltinCommand } from './aiEngine';
import type { AiEdit } from './aiEngine';
import { projectWordCount, uid } from './script';
import type { Project, ScriptSection, SectionKind, ThumbnailVariant } from '../types';

export const AI_SETTINGS_KEY = 'faceless-studio-ai';

export type AiProvider = 'xai' | 'openai' | 'custom';

export interface AiSettings {
  mode: 'builtin' | 'byok';
  provider: AiProvider;
  model: string;
  apiKey: string;
  customUrl: string;
}

export const DEFAULT_AI_SETTINGS: AiSettings = {
  mode: 'builtin',
  provider: 'xai',
  model: '',
  apiKey: '',
  customUrl: '',
};

const DEFAULT_MODELS: Record<AiProvider, string> = {
  xai: 'grok-3',
  openai: 'gpt-4o-mini',
  custom: 'gpt-4o-mini',
};

export function loadAiSettings(): AiSettings {
  try {
    const raw = localStorage.getItem(AI_SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_AI_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AiSettings>;
    const provider: AiProvider = parsed.provider === 'openai' || parsed.provider === 'custom' ? parsed.provider : 'xai';
    return {
      mode: parsed.mode === 'byok' ? 'byok' : 'builtin',
      provider,
      model: typeof parsed.model === 'string' ? parsed.model.slice(0, 80) : '',
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
      customUrl: typeof parsed.customUrl === 'string' ? parsed.customUrl.slice(0, 300) : '',
    };
  } catch {
    return { ...DEFAULT_AI_SETTINGS };
  }
}

export function saveAiSettings(settings: AiSettings): void {
  localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(settings));
}

export function defaultModel(provider: AiProvider): string {
  return DEFAULT_MODELS[provider];
}

export function endpointFor(settings: AiSettings): string {
  if (settings.provider === 'openai') return 'https://api.openai.com/v1/chat/completions';
  if (settings.provider === 'custom') return settings.customUrl.trim();
  return 'https://api.x.ai/v1/chat/completions';
}

export async function runInstruction(project: Project, instruction: string, settings: AiSettings): Promise<AiEdit> {
  if (settings.mode !== 'byok') return applyBuiltinCommand(project, instruction);
  if (!settings.apiKey.trim()) {
    throw new Error('Add an API key in AI Settings, or switch back to Built-in Smart Mode.');
  }
  const url = endpointFor(settings);
  if (!url) throw new Error('Add the custom chat-completions URL.');
  const model = settings.model.trim() || defaultModel(settings.provider);
  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${settings.apiKey.trim()}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        messages: [
          { role: 'system', content: systemPrompt(project) },
          { role: 'user', content: userPrompt(project, instruction) },
        ],
      }),
    });
  } catch {
    throw new Error('The provider blocked the browser request. That is usually CORS, a network block, or a bad URL. Check the key and endpoint, or use Built-in Smart Mode.');
  }
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    const clipped = detail.replace(/\s+/g, ' ').slice(0, 180);
    throw new Error(`The provider returned ${response.status}${clipped ? `: ${clipped}` : ''}. Check the key and model, or switch back to Built-in Smart Mode.`);
  }
  const payload = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  const content = payload.choices?.[0]?.message?.content;
  if (!content) throw new Error('The provider returned an empty reply.');
  return applyRemoteJson(project, extractJson(content));
}

function systemPrompt(project: Project): string {
  const niche = CHANNELS[project.channelId];
  return [
    'You edit one faceless long-form YouTube project. Reply with JSON only.',
    `Channel niche: ${niche.defaultName}. ${niche.tagline}.`,
    'Kids edits stay gentle, educational, and free of personal-data asks. Politics edits stay advertiser-friendly: no slurs, graphic injury, or harassment. Gaming edits stay commentary, not input-by-input glitch guides. History edits separate evidence from myth.',
    'JSON shape: {"summary":"one sentence","logline":"optional","sections":[{"kind":"hook|intro|chapter|outro","title":"","voiceover":"","visual":"","audio":""}],"variants":[{"title":"","overlay":""}]}',
    'Include sections when the script should change. Keep narration substantial. visual is the B-roll cue. audio is the music or SFX cue.',
  ].join('\n');
}

function userPrompt(project: Project, instruction: string): string {
  const slim = {
    title: project.title,
    logline: project.logline,
    wpm: project.wpm,
    words: projectWordCount(project.sections),
    sections: project.sections.map((section) => ({
      kind: section.kind,
      title: section.title,
      voiceover: section.voiceover,
      visual: section.visual,
      audio: section.audio,
    })),
  };
  return `Instruction: ${instruction}\n\nProject:\n${JSON.stringify(slim)}`;
}

function extractJson(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced?.[1] ?? text;
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('The model did not return a project edit.');
  try {
    return JSON.parse(raw.slice(start, end + 1)) as unknown;
  } catch {
    throw new Error('The model returned invalid JSON, so nothing was changed.');
  }
}

const KINDS = new Set<SectionKind>(['hook', 'intro', 'chapter', 'outro']);

function applyRemoteJson(project: Project, raw: unknown): AiEdit {
  if (!raw || typeof raw !== 'object') throw new Error('The model did not return a project edit.');
  const data = raw as Record<string, unknown>;
  const summary = typeof data.summary === 'string' && data.summary.trim() ? data.summary.trim().slice(0, 280) : 'Applied the connected-model edit.';
  const next: Project = structuredClone(project);
  let changed = false;
  if (typeof data.logline === 'string' && data.logline.trim()) {
    next.logline = data.logline.trim().slice(0, 280);
    changed = true;
  }
  if (Array.isArray(data.sections)) {
    const sections = data.sections.map((item) => normalizeSection(item)).filter((section) => section !== null);
    if (sections.length === 0 || projectWordCount(sections) === 0) {
      throw new Error('The edit had no usable narration, so it was not applied.');
    }
    next.sections = sections;
    changed = true;
  }
  if (Array.isArray(data.variants)) {
    const additions: ThumbnailVariant[] = [];
    for (const item of data.variants) {
      if (!item || typeof item !== 'object') continue;
      const variant = item as Record<string, unknown>;
      if (typeof variant.title !== 'string' || !variant.title.trim()) continue;
      additions.push({
        id: uid(),
        title: variant.title.trim().slice(0, 140),
        overlay: typeof variant.overlay === 'string' ? variant.overlay.trim().slice(0, 80) : '',
        gradientId: CHANNELS[project.channelId].gradients[0],
        imageDataUrl: null,
        duration: project.variants[0]?.duration || '12:00',
        winner: false,
      });
    }
    if (additions.length > 0) {
      next.variants = [...project.variants, ...additions].slice(0, 4);
      changed = true;
    }
  }
  if (!changed) throw new Error('The model returned nothing to apply.');
  return { project: next, summary };
}

function normalizeSection(item: unknown): ScriptSection | null {
  if (!item || typeof item !== 'object') return null;
  const section = item as Record<string, unknown>;
  const kind = KINDS.has(section.kind as SectionKind) ? (section.kind as SectionKind) : 'chapter';
  const voiceover = typeof section.voiceover === 'string' ? section.voiceover : '';
  const title = typeof section.title === 'string' && section.title.trim() ? section.title.trim().slice(0, 80) : kind;
  return {
    id: uid(),
    kind,
    title,
    voiceover,
    visual: typeof section.visual === 'string' ? section.visual : '',
    audio: typeof section.audio === 'string' ? section.audio : '',
  };
}
