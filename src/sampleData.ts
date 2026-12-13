import { CHANNELS } from './content';
import { gamingProjects } from './sample/gaming';
import { historyProjects } from './sample/history';
import { kidsProjects } from './sample/kids';
import { politicsProjects } from './sample/politics';
import type { AppState } from './types';

const SAMPLE: AppState = {
  version: 1,
  theme: 'dark',
  channelFilter: 'all',
  stageFilter: 'all',
  viewMode: 'board',
  channels: [
    { id: 'history', name: CHANNELS.history.defaultName, subscribers: 640, watchHours: 980 },
    { id: 'politics', name: CHANNELS.politics.defaultName, subscribers: 210, watchHours: 340 },
    { id: 'kids', name: CHANNELS.kids.defaultName, subscribers: 1800, watchHours: 5200 },
    { id: 'gaming', name: CHANNELS.gaming.defaultName, subscribers: 890, watchHours: 2100 },
  ],
  videos: [...historyProjects, ...politicsProjects, ...kidsProjects, ...gamingProjects],
};

export function createSampleState(): AppState {
  return structuredClone(SAMPLE);
}
