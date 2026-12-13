export type ChannelId = 'history' | 'politics' | 'kids' | 'gaming';

export type Stage = 'idea' | 'scripting' | 'voiceover' | 'editing' | 'ready' | 'published';

export type SectionKind = 'hook' | 'intro' | 'chapter' | 'outro';

export type ThemeName = 'dark' | 'light';

export type ViewMode = 'board' | 'list';

export interface ScriptSection {
  id: string;
  kind: SectionKind;
  title: string;
  voiceover: string;
  visual: string;
  audio: string;
}

export interface ThumbnailVariant {
  id: string;
  title: string;
  overlay: string;
  gradientId: string;
  imageDataUrl: string | null;
  duration: string;
  winner: boolean;
}

export interface ChecklistItem {
  id: string;
  label: string;
  hint: string;
  done: boolean;
}

export interface Channel {
  id: ChannelId;
  name: string;
  subscribers: number;
  watchHours: number;
}

export interface Project {
  id: string;
  channelId: ChannelId;
  title: string;
  logline: string;
  stage: Stage;
  wpm: number;
  madeForKids: boolean;
  notes: string;
  feedViews: string;
  feedWhen: string;
  sections: ScriptSection[];
  variants: ThumbnailVariant[];
  checklist: ChecklistItem[];
  createdAt: string;
  updatedAt: string;
}

export interface AppState {
  version: 1;
  theme: ThemeName;
  channelFilter: ChannelId | 'all';
  stageFilter: Stage | 'all';
  viewMode: ViewMode;
  channels: Channel[];
  videos: Project[];
}

export interface NewProjectInput {
  title: string;
  channelId: ChannelId;
  logline: string;
  stage: Stage;
}
