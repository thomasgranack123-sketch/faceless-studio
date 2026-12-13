import { CHANNELS, checklistTemplate } from '../content';
import { prose } from '../lib/script';
import type { ChannelId, ChecklistItem, Project, ScriptSection, SectionKind, Stage, ThumbnailVariant } from '../types';

const DONE_COUNT: Record<Stage, number> = {
  idea: 0,
  scripting: 2,
  voiceover: 4,
  editing: 6,
  ready: 100,
  published: 100,
};

export function checks(channelId: ChannelId, stage: Stage): ChecklistItem[] {
  const items = checklistTemplate(channelId);
  const count = stage === 'ready' ? Math.max(0, items.length - 1) : DONE_COUNT[stage];
  return items.map((item, index) => ({ ...item, done: index < count }));
}

export function sec(
  id: string,
  kind: SectionKind,
  title: string,
  voiceover: string,
  visual: string,
  audio: string,
): ScriptSection {
  return {
    id,
    kind,
    title,
    voiceover: prose(voiceover),
    visual: prose(visual),
    audio: prose(audio),
  };
}

export function makeProject(input: {
  id: string;
  channelId: ChannelId;
  title: string;
  logline: string;
  stage: Stage;
  notes: string;
  feedViews: string;
  feedWhen: string;
  createdAt: string;
  updatedAt: string;
  titleA: string;
  overlayA: string;
  durationA: string;
  titleB: string;
  overlayB: string;
  durationB: string;
  sections: ScriptSection[];
}): Project {
  const [primary, secondary] = CHANNELS[input.channelId].gradients;
  const variants: ThumbnailVariant[] = [
    {
      id: `${input.id}-a`,
      title: input.titleA,
      overlay: input.overlayA,
      gradientId: primary,
      imageDataUrl: null,
      duration: input.durationA,
      winner: true,
    },
    {
      id: `${input.id}-b`,
      title: input.titleB,
      overlay: input.overlayB,
      gradientId: secondary,
      imageDataUrl: null,
      duration: input.durationB,
      winner: false,
    },
  ];
  return {
    id: input.id,
    channelId: input.channelId,
    title: input.title,
    logline: input.logline,
    stage: input.stage,
    wpm: 150,
    madeForKids: input.channelId === 'kids',
    notes: prose(input.notes),
    feedViews: input.feedViews,
    feedWhen: input.feedWhen,
    sections: input.sections,
    variants,
    checklist: checks(input.channelId, input.stage),
    createdAt: input.createdAt,
    updatedAt: input.updatedAt,
  };
}
