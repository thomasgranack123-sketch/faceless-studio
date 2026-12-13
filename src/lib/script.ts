import type { ChannelId, Project, ScriptSection, Stage } from '../types';

export const SUB_TARGET = 1000;
export const HOURS_TARGET = 4000;
export const MIDROLL_SECONDS = 8 * 60;
export const STORAGE_KEY = 'faceless-studio-v1';

export function uid(): string {
  return crypto.randomUUID();
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function projectWordCount(sections: ScriptSection[]): number {
  return sections.reduce((total, section) => total + countWords(section.voiceover), 0);
}

export function clampWpm(value: number): number {
  if (!Number.isFinite(value)) return 150;
  return Math.min(220, Math.max(80, Math.round(value)));
}

export function clampCount(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(100_000_000, Math.round(value));
}

export function estimateSeconds(words: number, wpm: number): number {
  const speed = clampWpm(wpm);
  if (words <= 0) return 0;
  return Math.round((words / speed) * 60);
}

export function formatRuntime(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const seconds = safe % 60;
  const totalMinutes = Math.floor(safe / 60);
  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${totalMinutes}:${seconds.toString().padStart(2, '0')}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(value));
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function slugify(value: string): string {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  return slug || 'video';
}

export function prose(text: string): string {
  return text
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function voiceoverExport(project: Project, channelName: string): string {
  const words = projectWordCount(project.sections);
  const seconds = estimateSeconds(words, project.wpm);
  const lines = [
    `# ${project.title}`,
    '',
    `Channel: ${channelName}`,
    `Narration only · ${formatNumber(words)} words · about ${formatRuntime(seconds)} at ${clampWpm(project.wpm)} WPM`,
    'Section titles are markers for the read. Skip them in the booth if you prefer a continuous take.',
    '',
  ];
  for (const section of project.sections) {
    lines.push(`## ${section.title}`, '', section.voiceover.trim() || '(empty)', '', '');
  }
  return lines.join('\n').trim() + '\n';
}

export function productionMarkdown(project: Project, channelName: string): string {
  const words = projectWordCount(project.sections);
  const seconds = estimateSeconds(words, project.wpm);
  const eligible = seconds >= MIDROLL_SECONDS;
  const winner = project.variants.find((variant) => variant.winner) ?? project.variants[0];
  const lines = [
    `# ${project.title}`,
    '',
    `- Channel: ${channelName}`,
    `- Stage: ${project.stage}`,
    `- Logline: ${project.logline || '—'}`,
    `- Narration: ${formatNumber(words)} words · ${formatRuntime(seconds)} at ${clampWpm(project.wpm)} WPM`,
    `- Mid-roll length: ${eligible ? 'at or past 8:00' : 'under 8:00'}`,
    `- Made for Kids: ${project.madeForKids ? 'yes' : 'no'}`,
  ];
  if (winner) {
    lines.push(`- Winning title: ${winner.title || '—'}`);
    lines.push(`- Thumbnail overlay: ${winner.overlay || '—'}`);
    lines.push(`- Duration badge: ${winner.duration || '—'}`);
  }
  if (project.notes.trim()) {
    lines.push('', '## Description and sources', '', project.notes.trim());
  }
  lines.push('');
  for (const section of project.sections) {
    lines.push(
      `## ${section.title}`,
      '',
      '### Voiceover',
      '',
      section.voiceover.trim() || '—',
      '',
      '### Visual / B-roll / Stock',
      '',
      section.visual.trim() || '—',
      '',
      '### Audio / Music / SFX',
      '',
      section.audio.trim() || '—',
      '',
    );
  }
  return lines.join('\n').trim() + '\n';
}

export function downloadText(filename: string, text: string, type: string): void {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export function feedMeta(project: Project): string {
  if (project.stage === 'published') {
    return `${project.feedViews || '—'} views · ${project.feedWhen || 'recently'}`;
  }
  if (project.stage === 'ready') return 'Scheduled preview';
  return 'Draft preview';
}

export function matchesProject(
  project: Project,
  channel: ChannelId | 'all',
  stage: Stage | 'all',
  query: string,
): boolean {
  if (channel !== 'all' && project.channelId !== channel) return false;
  if (stage !== 'all' && project.stage !== stage) return false;
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return (
    project.title.toLowerCase().includes(needle) ||
    project.logline.toLowerCase().includes(needle) ||
    project.notes.toLowerCase().includes(needle)
  );
}

export function titleLengthNote(length: number): { tone: 'ok' | 'near' | 'over'; message: string } {
  if (length > 100) {
    return { tone: 'over', message: 'Over the 100-character YouTube title limit.' };
  }
  if (length > 70) {
    return { tone: 'over', message: 'Likely truncated in the feed (past ~70 characters).' };
  }
  if (length >= 65) {
    return { tone: 'near', message: 'Near the truncation zone (about 65–70 characters).' };
  }
  return { tone: 'ok', message: 'Feed length looks comfortable.' };
}

export async function compressImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const maxEdge = 960;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) {
    bitmap.close();
    throw new Error('canvas');
  }
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.78);
}
