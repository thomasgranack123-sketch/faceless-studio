import { clampWpm, countWords } from './script';
import type { Project, ScriptSection } from '../types';

export interface CaptionCue {
  text: string;
  start: number;
  end: number;
}

export interface TimelineEntry {
  section: ScriptSection;
  start: number;
  duration: number;
}

export function sectionDuration(section: ScriptSection, wpm: number, rate: number, audioSeconds: number): number {
  const words = countWords(section.voiceover);
  const spoken = words > 0 ? (words / (clampWpm(wpm) * rate)) * 60 : 3;
  const audio = audioSeconds > 0.4 ? audioSeconds : 0;
  return Math.max(3, spoken, audio);
}

export function buildTimeline(project: Project, rate: number, audioSeconds: Record<string, number>): TimelineEntry[] {
  let cursor = 0;
  return project.sections.map((section) => {
    const duration = sectionDuration(section, project.wpm, rate, audioSeconds[section.id] ?? 0);
    const entry = { section, start: cursor, duration };
    cursor += duration;
    return entry;
  });
}

export function entryAt(entries: TimelineEntry[], time: number): TimelineEntry | null {
  if (entries.length === 0) return null;
  const found = entries.find((entry) => time >= entry.start && time < entry.start + entry.duration - 0.001);
  return found ?? entries[entries.length - 1] ?? null;
}

export function captionCues(text: string, duration: number): CaptionCue[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0 || duration <= 0) return [];
  const chunks: string[] = [];
  for (let index = 0; index < words.length; index += 8) {
    chunks.push(words.slice(index, index + 8).join(' '));
  }
  const slice = duration / chunks.length;
  return chunks.map((chunk, index) => ({
    text: chunk,
    start: index * slice,
    end: index === chunks.length - 1 ? duration : (index + 1) * slice,
  }));
}

export function activeCaption(cues: CaptionCue[], sectionTime: number): string {
  const cue = cues.find((item) => sectionTime >= item.start && sectionTime < item.end);
  return cue?.text ?? cues[cues.length - 1]?.text ?? '';
}

export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const remain = safe % 60;
  return `${minutes}:${remain.toString().padStart(2, '0')}`;
}
