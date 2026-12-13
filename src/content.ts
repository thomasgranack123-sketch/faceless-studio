import type { CSSProperties } from 'react';
import type { ChannelId, ChecklistItem, SectionKind, Stage } from './types';

export const CHANNEL_ORDER: ChannelId[] = ['history', 'politics', 'kids', 'gaming'];

export const STAGES: { id: Stage; label: string }[] = [
  { id: 'idea', label: 'Idea' },
  { id: 'scripting', label: 'Scripting' },
  { id: 'voiceover', label: 'Voiceover' },
  { id: 'editing', label: 'Editing' },
  { id: 'ready', label: 'Ready / Scheduled' },
  { id: 'published', label: 'Published' },
];

export interface ChannelMeta {
  defaultName: string;
  niche: string;
  tagline: string;
  teaser: string;
  accent: string;
  accentInk: string;
  gradients: [string, string];
}

export const CHANNELS: Record<ChannelId, ChannelMeta> = {
  history: {
    defaultName: 'History',
    niche: 'Long-form documentaries',
    tagline: 'Untold stories and historical deep dives',
    teaser: '8+ min mid-roll · cite sources on screen',
    accent: '#e2a14a',
    accentInk: '#24180a',
    gradients: ['ember', 'midnight'],
  },
  politics: {
    defaultName: 'Politics',
    niche: 'Explainers and analysis',
    tagline: 'Policy breakdowns and geopolitical explainers',
    teaser: 'Advertiser-friendly language · label claims',
    accent: '#ef5d6c',
    accentInk: '#2a0c12',
    gradients: ['signal', 'noir'],
  },
  kids: {
    defaultName: 'Kids',
    niche: 'Educational stories',
    tagline: 'Fun facts and story-shaped lessons',
    teaser: 'Made for Kids · COPPA reminders',
    accent: '#2fbfa8',
    accentInk: '#04221e',
    gradients: ['lagoon', 'glacier'],
  },
  gaming: {
    defaultName: 'Gaming',
    niche: 'Lore and retrospectives',
    tagline: 'Lore essays, retrospectives, and challenge runs',
    teaser: 'Commentary first · spoiler policy',
    accent: '#8d7cff',
    accentInk: '#160e30',
    gradients: ['arcade', 'midnight'],
  },
};

export const GRADIENTS: { id: string; label: string; css: string }[] = [
  { id: 'ember', label: 'Ember', css: 'linear-gradient(145deg, #1a1208 0%, #b86a22 58%, #f3d7b0 100%)' },
  { id: 'midnight', label: 'Midnight', css: 'linear-gradient(160deg, #0c1224 0%, #243056 52%, #c9a227 100%)' },
  { id: 'signal', label: 'Signal', css: 'linear-gradient(145deg, #1a070b 0%, #9a2434 58%, #f0c9b0 100%)' },
  { id: 'noir', label: 'Noir', css: 'linear-gradient(160deg, #090909 0%, #2a2a30 42%, #e11d48 100%)' },
  { id: 'lagoon', label: 'Lagoon', css: 'linear-gradient(145deg, #042f2e 0%, #0f766e 48%, #fde68a 100%)' },
  { id: 'glacier', label: 'Glacier', css: 'linear-gradient(145deg, #082f49 0%, #0284c7 62%, #e0f2fe 100%)' },
  { id: 'arcade', label: 'Arcade', css: 'linear-gradient(145deg, #14081f 0%, #5b21b6 50%, #f472b6 100%)' },
  { id: 'parchment', label: 'Parchment', css: 'linear-gradient(180deg, #3f2e1e 0%, #a16207 100%)' },
];

export function gradientCss(id: string): string {
  return GRADIENTS.find((item) => item.id === id)?.css ?? GRADIENTS[0].css;
}

export function accentStyle(id: ChannelId): CSSProperties {
  const meta = CHANNELS[id];
  return {
    '--accent': meta.accent,
    '--accent-ink': meta.accentInk,
  } as CSSProperties;
}

export function stageIndex(stage: Stage): number {
  return STAGES.findIndex((item) => item.id === stage);
}

export function adjacentStage(stage: Stage, direction: -1 | 1): Stage | null {
  return STAGES[stageIndex(stage) + direction]?.id ?? null;
}

export interface Practice {
  title: string;
  detail: string;
}

export const PRACTICES: Record<ChannelId, Practice[]> = {
  history: [
    {
      title: 'Open on a picture',
      detail: 'A letter, a date, a place. Land the strange detail before the thesis.',
    },
    {
      title: 'Eight minutes, then a chapter',
      detail: 'Mid-roll eligibility generally starts after 8 minutes. Put a chapter turn on that beat.',
    },
    {
      title: 'Sources on screen',
      detail: 'Dates, quotes, and numbers get a lower-third or a description citation.',
    },
    {
      title: 'Footage you can defend',
      detail: 'Public-domain archives, licensed stock, and original maps. Do not rip another documentary.',
    },
    {
      title: 'Chapters every few minutes',
      detail: 'Long-form retention drops in unlabeled stretches. Mark the turns.',
    },
    {
      title: 'Leave the mechanism',
      detail: 'End on how the thing worked, then point at the next story in the series.',
    },
  ],
  politics: [
    {
      title: 'Advertiser-friendly cut',
      detail: 'No slurs, sexual content, graphic injury, or harassment — including inside quoted clips.',
    },
    {
      title: 'Fact, then analysis',
      detail: 'Say what the source shows, then say what you make of it. Keep those beats distinct.',
    },
    {
      title: 'Mid-roll on a turn',
      detail: 'Cross 8 minutes if you want a mid-roll, and break on a chapter, not mid-sentence.',
    },
    {
      title: 'Thumbnail is a claim',
      detail: 'Skip violence, gore, and personal-attack imagery. The title and image must match.',
    },
    {
      title: 'Name the object',
      detail: 'Bill, country, agency, or dataset in the first minute so the video is findable.',
    },
    {
      title: 'Disclose and correct',
      detail: 'Sponsorships go in the description. If a fact changes, say so.',
    },
  ],
  kids: [
    {
      title: 'Made for Kids',
      detail:
        'If the video is directed at children, set Made for Kids before upload. Comments turn off and personalized ads do not run.',
    },
    {
      title: 'No personal information',
      detail: 'Do not ask children for a name, age, school, email, or photo. These notes are not legal advice.',
    },
    {
      title: 'Teach in the first minute',
      detail: 'Fun fact, then the reason, then one sentence they can repeat at dinner.',
    },
    {
      title: 'Gentle pictures',
      detail: 'No jump-scare hooks, dangerous dares, weapons-as-toys, or adult topics.',
    },
    {
      title: 'Licensed everything',
      detail: 'Music and footage need to be cleared. Kid-directed videos also have a narrower ad mix.',
    },
    {
      title: 'Length still matters',
      detail: 'An 8-minute story can qualify for a mid-roll, but the plot has to earn the time.',
    },
  ],
  gaming: [
    {
      title: 'Commentary is the video',
      detail: 'Lore essays and retrospectives should talk over short clips, not dump an unaltered longplay.',
    },
    {
      title: 'Say the question early',
      detail: 'Cold-open the essay question or the challenge rules before the first clip.',
    },
    {
      title: 'Spoiler policy',
      detail: 'If you cover an ending, say so in the title or the first 15 seconds.',
    },
    {
      title: 'Eight minutes for the deep dive',
      detail: 'Mid-rolls generally need a video over 8 minutes. Pace chapters toward that mark.',
    },
    {
      title: 'Publisher rules',
      detail: 'Check the game’s guidelines for captured gameplay and trailer footage before you cut.',
    },
    {
      title: 'Music is separate',
      detail: 'A game soundtrack is not automatically cleared for your upload. Use licensed beds.',
    },
  ],
};

export interface HookTemplate {
  id: string;
  name: string;
  blurb: string;
  text: string;
}

export const HOOK_TEMPLATES: Record<ChannelId, HookTemplate[]> = {
  history: [
    {
      id: 'history-curiosity',
      name: 'Curiosity Gap',
      blurb: 'Open a loop the rest of the film has to close.',
      text: 'In 536, the sun dimmed and stayed dim. Most textbooks still skip the year. The ice does not. What the cold changed is the part the battles leave out.',
    },
    {
      id: 'history-cold',
      name: 'Cold Open',
      blurb: 'Drop the viewer into a scene before you explain it.',
      text: 'The letter went out at dawn. By the time the reply came back, the harvest was already lost and nobody in the capital had a word for why the light looked blue.',
    },
    {
      id: 'history-claim',
      name: 'Bold Claim',
      blurb: 'State the thesis, then spend the video earning it.',
      text: 'The date everyone memorizes is the wrong one. The year that actually bent ordinary life came later, and it started in the sky, not on a battlefield.',
    },
    {
      id: 'history-story',
      name: 'Story Hook',
      blurb: 'Follow one person into the larger mechanism.',
      text: 'She was not famous. She kept the grain receipts. When the receipts stopped matching the fields, she was the first person in the city who could see the famine coming.',
    },
  ],
  politics: [
    {
      id: 'politics-curiosity',
      name: 'Curiosity Gap',
      blurb: 'Promise the mechanism, not a team.',
      text: 'The policy sounds like a single switch. The part nobody puts on the graphic is who pays, who gets around it, and how you would even know it worked.',
    },
    {
      id: 'politics-cold',
      name: 'Cold Open',
      blurb: 'Start in the room where the clause appears.',
      text: 'At 2:14 in the morning, one clause was added to a bill most members would never read line by line. The vote still happened. This is the path that clause had to survive to get there.',
    },
    {
      id: 'politics-claim',
      name: 'Bold Claim',
      blurb: 'A clear claim you can source.',
      text: 'Sanctions are announced as pressure on a government. Measured by who actually loses money, they often land somewhere else. The design of the tool explains why.',
    },
    {
      id: 'politics-story',
      name: 'Story Hook',
      blurb: 'One desk, then the system around it.',
      text: 'A staffer had four hours and a spreadsheet. The memo she wrote did not trend. It did decide which companies stayed on the list and which ones were quietly carved out.',
    },
  ],
  kids: [
    {
      id: 'kids-curiosity',
      name: 'Curiosity Gap',
      blurb: 'A true surprise, then the promise to explain it.',
      text: 'An octopus has three hearts. Two of them stop beating when it swims. That sounds backwards. There is a watery reason, and it is cooler than a magic trick.',
    },
    {
      id: 'kids-cold',
      name: 'Cold Open',
      blurb: 'Start inside the adventure.',
      text: 'You are one raindrop, high above a mountain, and the wind just let you go. This is the longest trip of your life. It has a name: the water cycle.',
    },
    {
      id: 'kids-claim',
      name: 'Bold Claim',
      blurb: 'A big true sentence a kid can repeat.',
      text: 'Bees can tell other bees where the flowers are without making a sound. They dance the map. Today we learn how to read it.',
    },
    {
      id: 'kids-story',
      name: 'Story Hook',
      blurb: 'A character with one clear job.',
      text: 'This is Pip, a honeybee on her first flight outside the hive. She has one job: find lunch and explain the way home. The whole colony is waiting for the dance.',
    },
  ],
  gaming: [
    {
      id: 'gaming-curiosity',
      name: 'Curiosity Gap',
      blurb: 'A mystery in the fiction or the speedrun.',
      text: 'Dark Souls looks like a pile of boss fights. Played as one story, it is a loop: a fire, a choice, and a world that forgets it already made this mistake.',
    },
    {
      id: 'gaming-cold',
      name: 'Cold Open',
      blurb: 'A scene from the game or the arcade.',
      text: 'The cabinet still lights up. Nobody in the room is old enough to remember the week this game was the only thing the street talked about. The score on the screen is older than they are.',
    },
    {
      id: 'gaming-claim',
      name: 'Bold Claim',
      blurb: 'The essay’s question, said out loud.',
      text: 'Speedrunners did not just get good at Ocarina of Time. They found places where the game loads the wrong world, and those mistakes rewrote what “finishing” means.',
    },
    {
      id: 'gaming-story',
      name: 'Story Hook',
      blurb: 'A person in the history of the game.',
      text: 'In 1981, a programmer hid his initials inside a maze because the company would not put his name on the cabinet. The initials outlasted the company. The maze is still the famous part.',
    },
  ],
};

const SHARED_CHECKS: Omit<ChecklistItem, 'done'>[] = [
  {
    id: 'hook-30',
    label: 'Hook lands in the first 30 seconds',
    hint: 'The promise or the scene is on screen before the half-minute mark.',
  },
  {
    id: 'title-thumb',
    label: 'Title and thumbnail make the same promise',
    hint: 'Readable on a phone. Title is comfortable under about 70 characters.',
  },
  {
    id: 'midroll',
    label: 'Runtime is an intentional length',
    hint: 'Cross 8 minutes for a mid-roll, or mark a shorter cut as a choice.',
  },
  {
    id: 'rights',
    label: 'Music, footage, and images are cleared',
    hint: 'Licensed, public domain, or original. No ripped documentaries or unlicensed tracks.',
  },
  {
    id: 'captions',
    label: 'Captions are ready to upload',
    hint: 'SRT or auto-captions reviewed for names and dates.',
  },
  {
    id: 'chapters',
    label: 'Chapters or timestamps are in the description',
    hint: 'One marker per section the viewer might want to return to.',
  },
  {
    id: 'endscreen',
    label: 'End screen points at the next video',
    hint: 'A specific next episode beats a generic subscribe card.',
  },
  {
    id: 'description',
    label: 'Description carries the premise',
    hint: 'First lines say what the video is, then sources, playlist, and disclosures.',
  },
];

const EXTRA_CHECKS: Record<ChannelId, Omit<ChecklistItem, 'done'>[]> = {
  history: [
    {
      id: 'sources',
      label: 'Sources named for dates, quotes, and causes',
      hint: 'On screen or in the description. Separate the chronicle from the interpretation.',
    },
    {
      id: 'factcheck',
      label: 'Names, dates, and places checked against the sources',
      hint: 'Read the quote in context before it hits the voiceover.',
    },
    {
      id: 'no-myth',
      label: 'The hook does not state a myth as settled fact',
      hint: 'If historians disagree, the narration says so.',
    },
  ],
  politics: [
    {
      id: 'advertiser',
      label: 'Advertiser-friendly language pass',
      hint: 'No slurs, graphic injury, sexual content, or harassment in the cut, title, or thumbnail.',
    },
    {
      id: 'label-claims',
      label: 'Sourced fact is separate from analysis',
      hint: 'The viewer can hear when you leave the document and start the argument.',
    },
    {
      id: 'not-misleading',
      label: 'Title and thumbnail are not misleading',
      hint: 'The image does not invent a scandal the video does not support.',
    },
    {
      id: 'disclose',
      label: 'Sponsorships or affiliations are disclosed',
      hint: 'Say it in the video and in the description if anyone paid.',
    },
  ],
  kids: [
    {
      id: 'coppa',
      label: 'Made for Kids is set before upload',
      hint: 'Required when the video is directed at children. Comments will be off. Not legal advice.',
    },
    {
      id: 'no-pii',
      label: 'No request for personal information',
      hint: 'No names, emails, ages, schools, or “tell us where you live.”',
    },
    {
      id: 'safe-images',
      label: 'No frightening or dangerous-challenge imagery',
      hint: 'Keep the pictures as calm as the lesson.',
    },
    {
      id: 'learning',
      label: 'The takeaway is clear in the first minute',
      hint: 'One sentence a child can repeat.',
    },
    {
      id: 'no-comment-bait',
      label: 'No comment bait',
      hint: 'Do not ask viewers to comment an age or a name. Comments will not be there.',
    },
  ],
  gaming: [
    {
      id: 'transformative',
      label: 'Commentary carries the video',
      hint: 'The essay or the challenge rules are the point, not an unaltered longplay.',
    },
    {
      id: 'clips',
      label: 'Gameplay clips are short and support the narration',
      hint: 'Cut to the moment the sentence needs. Check the publisher’s capture rules.',
    },
    {
      id: 'spoilers',
      label: 'Spoiler warning is in the title or the opening',
      hint: 'Required if the essay covers an ending.',
    },
    {
      id: 'rules',
      label: 'The question or the challenge rules are stated up front',
      hint: 'Viewers should know the game before the first attempt or the first lore claim.',
    },
    {
      id: 'game-id',
      label: 'The game’s name is in the title or the first description line',
      hint: 'Search has to be able to find it.',
    },
  ],
};

export function checklistTemplate(channelId: ChannelId): ChecklistItem[] {
  return [...SHARED_CHECKS, ...EXTRA_CHECKS[channelId]].map((item) => ({ ...item, done: false }));
}

export function channelBanner(channelId: ChannelId, madeForKids: boolean): { title: string; body: string } {
  if (channelId === 'kids' && madeForKids) {
    return {
      title: 'Made for Kids',
      body: 'On YouTube, this setting turns comments off and limits ads to non-personalized. Do not ask for a child’s name, age, or contact details. Production reminder, not legal advice.',
    };
  }
  if (channelId === 'kids') {
    return {
      title: 'Kids channel',
      body: 'If this video is directed at children, turn Made for Kids on before upload. These reminders are not legal advice.',
    };
  }
  if (channelId === 'politics') {
    return {
      title: 'Advertiser-friendly',
      body: 'Keep slurs, sexual content, graphic injury, and harassment out of the narration, the clips, the title, and the thumbnail.',
    };
  }
  if (channelId === 'gaming') {
    return {
      title: 'Commentary first',
      body: 'Use short gameplay clips as evidence for the essay or the challenge. Say the spoiler policy up front if you discuss an ending.',
    };
  }
  return {
    title: 'Documentary standard',
    body: 'Open on an image the viewer can see, then earn the thesis. Put sources on screen for dates, quotes, and numbers.',
  };
}

export function sectionKindLabel(kind: SectionKind): string {
  if (kind === 'hook') return 'Hook';
  if (kind === 'intro') return 'Intro';
  if (kind === 'outro') return 'Outro / CTA';
  return 'Chapter';
}
