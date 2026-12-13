import { CHANNELS, checklistTemplate } from './content';
import { uid } from './lib/script';
import type { ChannelId, NewProjectInput, Project, ScriptSection, ThumbnailVariant } from './types';

export function blankSections(): ScriptSection[] {
  return [
    { id: uid(), kind: 'hook', title: 'Hook', voiceover: '', visual: '', audio: '' },
    { id: uid(), kind: 'intro', title: 'Intro', voiceover: '', visual: '', audio: '' },
    { id: uid(), kind: 'chapter', title: 'Chapter 1', voiceover: '', visual: '', audio: '' },
    { id: uid(), kind: 'chapter', title: 'Chapter 2', voiceover: '', visual: '', audio: '' },
    { id: uid(), kind: 'outro', title: 'Outro / CTA', voiceover: '', visual: '', audio: '' },
  ];
}

export function starterVariants(title: string, channelId: ChannelId): ThumbnailVariant[] {
  const [primary, secondary] = CHANNELS[channelId].gradients;
  const overlay = title.trim().split(/\s+/).slice(0, 4).join(' ').toUpperCase() || 'NEW VIDEO';
  return [
    {
      id: uid(),
      title,
      overlay,
      gradientId: primary,
      imageDataUrl: null,
      duration: '12:00',
      winner: true,
    },
    {
      id: uid(),
      title: '',
      overlay: '',
      gradientId: secondary,
      imageDataUrl: null,
      duration: '12:00',
      winner: false,
    },
  ];
}

export function buildProject(input: NewProjectInput): Project {
  const now = new Date().toISOString();
  const title = input.title.trim();
  return {
    id: uid(),
    channelId: input.channelId,
    title,
    logline: input.logline.trim(),
    stage: input.stage,
    wpm: 150,
    madeForKids: input.channelId === 'kids',
    notes: '',
    feedViews: '—',
    feedWhen: 'today',
    sections: blankSections(),
    variants: starterVariants(title, input.channelId),
    checklist: checklistTemplate(input.channelId),
    createdAt: now,
    updatedAt: now,
  };
}
