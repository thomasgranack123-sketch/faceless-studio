import { CHANNELS } from '../content';
import { clampWpm, countWords, estimateSeconds, formatRuntime, projectWordCount, prose, uid } from './script';
import type { ChannelId, Project, ScriptSection, ThumbnailVariant } from '../types';

export type AiIntent = 'expand' | 'hook' | 'chapter' | 'cues' | 'titles' | 'shorten-intro';

export interface AiEdit {
  project: Project;
  summary: string;
}

const LINES: Record<ChannelId, string[]> = {
  history: [
    'Stay with {title}. The useful move in {section} is to show one object the viewer can picture, then say what it does not yet prove.',
    'Read the date out loud and put the source on screen. If two chronicles disagree, {section} should say they disagree instead of picking a winner for drama.',
    'Ordinary people meet {title} as a shortage, a delay, or a price, not as a famous name. Follow that shortage for one more beat before you return to the court.',
    'Separate the mechanism from the myth. {section} can carry the ice, the letter, or the ledger, and it should label which one is a measurement and which one is a memory.',
    'A long documentary earns the next claim. After you name a cause in {title}, show the step between that cause and the life of someone who never wrote a chronicle.',
    'Keep the uncertainty in the sentence. Historians can know that something broke in {section} and still not know which mountain, which clerk, or which week did the breaking.',
    'Maps help when they are honest. Draw the route, name the year, and tell the viewer which part of {title} is still argued.',
    'End the beat on a mechanism they can repeat: when the condition fails, the harvest, the tax, or the march changes, and {section} is where that change becomes visible.',
  ],
  politics: [
    'Treat {title} as a tool with a job. In {section}, say what is actually restricted, who is carved out, and what would count as the policy working a year from now.',
    'Keep fact and analysis in different sentences. The record can show a vote, a rule, or a budget line. Your reading of {title} comes after that sentence, not inside it.',
    'Skip the team jerseys. {section} should name the institution, the number the rule requires, and the person who never appears in the speech but still pays.',
    'A calendar is more honest than a montage. Show where {title} can stop: a chair, a consent request, a threshold, or a signature, and say which one is law and which one is habit.',
    'Advertiser-friendly here means plain. No slurs, no graphic injury, no personal attack. The pressure in {section} is the design of the instrument.',
    'Ask who can still get paid. If {title} has an exception for energy, food, or a must-pass bill, {section} puts that exception on screen before the adjective "tough."',
    'Give the viewer a test they can reuse. Did the named behavior change, did the cost land on the people in the speech, and did the coalition hold? {section} only needs those three questions.',
    'Close the beat without a villain soundtrack. {title} is a procedure. {section} is one step of that procedure, said slowly enough to follow.',
  ],
  kids: [
    'Keep {title} friendly and clear. In {section}, say the surprising true thing first, then the reason, then one short sentence a kid can repeat at dinner.',
    'Use a picture, not a scare. {section} can show the animal, the cloud, or the dance with calm colors and no sudden zooms.',
    'One idea at a time. If {title} has a big word, {section} says the big word and then says it again in plain language.',
    'Invite them to try a safe version in the room: point, count, or walk. Do not ask for a name, an age, a school, or a photo.',
    'The science stays kind. {section} can say what scientists have learned about {title} without calling anything gross, deadly, or a dare.',
    'Repeat the map. Up, together, down, or one, two, three. {section} points at the step you are on so nobody gets lost.',
    'Leave a dinner sentence. After {section}, a child should be able to tell someone at home the one true thing {title} was about.',
    'Music stays light. No sting, no jump, no "comment your answer." {section} ends on the fact, and the next part can pick up the next fact.',
  ],
  gaming: [
    'Say the question of {title} before the clip. {section} uses a few seconds of the game as evidence, then comes back to the sentence.',
    'This is commentary, not a how-to. If a glitch or a skip matters to {title}, {section} describes what it means and does not list the inputs.',
    'Spoilers get a label. If {section} walks into an ending, the sentence says so before the reveal, and the essay question stays louder than the clip.',
    'Bosses and cabinets are gates, not the whole plot. {section} asks what the gate is for in {title}, then answers it in plain words.',
    'Keep the clips short. A diagram you draw can carry the route, the loop, or the rule, and {section} does not need a long unaltered stretch of play.',
    'Separate the designed game from the sport around it. {title} can love both. {section} should say which one you are talking about.',
    'Licensed beds only. Do not lean on the game\'s own soundtrack. {section} can sit on a spare original tone while the narration does the work.',
    'End on a sentence the viewer can repeat: the loop, the rule, or the room. {section} hands that sentence off to the next chapter of {title}.',
  ],
};

export function detectIntent(instruction: string): AiIntent {
  const text = instruction.toLowerCase();
  if (/title|thumbnail/.test(text)) return 'titles';
  if (/b-roll|visual|audio|sfx|cue/.test(text)) return 'cues';
  if (/hook/.test(text)) return 'hook';
  if (/shorten|shorter|trim|cut/.test(text) && /intro/.test(text)) return 'shorten-intro';
  if (/expand|longer|8\s*\+|8\s*-?\s*min|mid-?roll|more minutes|make this (video |script )?longer/.test(text)) return 'expand';
  if (/chapter/.test(text)) return 'chapter';
  return 'chapter';
}

export function applyBuiltinCommand(project: Project, instruction: string): AiEdit {
  const intent = detectIntent(instruction);
  if (intent === 'expand') return expandProject(project);
  if (intent === 'hook') return rewriteHook(project);
  if (intent === 'cues') return fillCues(project);
  if (intent === 'titles') return addTitles(project);
  if (intent === 'shorten-intro') return shortenIntro(project);
  return addChapter(project, topicFrom(instruction));
}

function topicFrom(instruction: string): string {
  const match = instruction.match(/(?:about|on|called|titled)\s+(.+)/i);
  const topic = (match?.[1] ?? '').replace(/[.?!]+$/g, '').trim();
  if (topic && !/^a chapter$/i.test(topic)) return topic.slice(0, 120);
  return '';
}

function expandProject(project: Project): AiEdit {
  const wpm = clampWpm(project.wpm);
  const minimum = Math.ceil(8 * wpm);
  const sections = project.sections.map((section) => ({ ...section }));
  if (sections.length === 0) {
    sections.push(blankSection('chapter', 'Chapter 1'));
  }
  const goal = Math.max(minimum, projectWordCount(sections) + 90);
  let guard = 0;
  while (projectWordCount(sections) < goal && guard < 50) {
    const hosts = sections.filter((section) => section.kind !== 'outro');
    const host = hosts[guard % Math.max(1, hosts.length)] ?? sections[0];
    if (!host) break;
    const addition = passage(project, host.title, guard);
    host.voiceover = prose(`${host.voiceover}\n\n${addition}`);
    if (!host.visual.trim()) host.visual = visualFor(project, host.title);
    if (!host.audio.trim()) host.audio = audioFor(project, host.title);
    guard += 1;
  }
  const words = projectWordCount(sections);
  const runtime = formatRuntime(estimateSeconds(words, wpm));
  return {
    project: { ...project, sections },
    summary: `Expanded the narration to ${runtime} (${words.toLocaleString('en-US')} words at ${wpm} WPM), past the 8-minute mid-roll mark.`,
  };
}

function rewriteHook(project: Project): AiEdit {
  const sections = project.sections.map((section) => ({ ...section }));
  let hook = sections.find((section) => section.kind === 'hook');
  if (!hook) {
    hook = blankSection('hook', 'Hook');
    sections.unshift(hook);
  }
  hook.voiceover = prose(hookCopy(project));
  hook.visual = visualFor(project, 'the hook');
  hook.audio = audioFor(project, 'the hook');
  return {
    project: { ...project, sections },
    summary: `Rewrote the hook for ${CHANNELS[project.channelId].defaultName} around “${project.title}.”`,
  };
}

function addChapter(project: Project, topic: string): AiEdit {
  const sections = project.sections.map((section) => ({ ...section }));
  const count = sections.filter((section) => section.kind === 'chapter').length + 1;
  const title = topic ? `Chapter ${count} — ${capitalize(topic)}` : `Chapter ${count}`;
  const chapter = blankSection('chapter', title);
  chapter.voiceover = prose(chapterCopy(project, topic || 'the next turn'));
  chapter.visual = visualFor(project, title);
  chapter.audio = audioFor(project, title);
  const outro = sections.findIndex((section) => section.kind === 'outro');
  if (outro === -1) sections.push(chapter);
  else sections.splice(outro, 0, chapter);
  return {
    project: { ...project, sections },
    summary: topic ? `Added ${title}.` : `Added ${title} with narration, B-roll, and audio cues.`,
  };
}

function fillCues(project: Project): AiEdit {
  let filled = 0;
  const sections = project.sections.map((section) => {
    const next = { ...section };
    if (!next.visual.trim()) {
      next.visual = visualFor(project, section.title);
      filled += 1;
    }
    if (!next.audio.trim()) {
      next.audio = audioFor(project, section.title);
      filled += 1;
    }
    return next;
  });
  if (filled === 0) {
    return {
      project,
      summary: 'Every section already has a visual cue and an audio cue.',
    };
  }
  return {
    project: { ...project, sections },
    summary: `Filled ${filled} empty visual or audio cue${filled === 1 ? '' : 's'}.`,
  };
}

function addTitles(project: Project): AiEdit {
  const ideas = titleIdeas(project).slice(0, 2);
  const variants: ThumbnailVariant[] = ideas.map((idea) => ({
    id: uid(),
    title: idea.title,
    overlay: idea.overlay,
    gradientId: CHANNELS[project.channelId].gradients[1],
    imageDataUrl: null,
    duration: project.variants[0]?.duration || formatRuntime(estimateSeconds(projectWordCount(project.sections), project.wpm)),
    winner: false,
  }));
  const next = [...project.variants, ...variants].slice(0, 4);
  return {
    project: { ...project, variants: next },
    summary: `Added ${variants.length} title and thumbnail idea${variants.length === 1 ? '' : 's'}.`,
  };
}

function shortenIntro(project: Project): AiEdit {
  const sections = project.sections.map((section) => ({ ...section }));
  const intro = sections.find((section) => section.kind === 'intro');
  if (!intro) return { project, summary: 'There is no intro section to shorten.' };
  const words = intro.voiceover.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 70) return { project, summary: 'The intro is already short.' };
  intro.voiceover = `${words.slice(0, 70).join(' ')}`;
  return {
    project: { ...project, sections },
    summary: `Shortened the intro from ${words.length} words to 70.`,
  };
}

function passage(project: Project, sectionTitle: string, index: number): string {
  const bank = LINES[project.channelId];
  const chosen = [0, 1, 2, 3].map((offset) => bank[(index * 2 + offset) % bank.length] ?? bank[0] ?? '');
  return chosen.map((line) => fill(line, project.title, sectionTitle)).join(' ');
}

function hookCopy(project: Project): string {
  const premise = project.logline.trim() || project.title;
  const channel = project.channelId;
  if (channel === 'kids') {
    return `Here is a true surprise from ${project.title}. ${premise} We are going to learn it slowly, with a picture you can follow and one sentence you can say at dinner. No tricks, no dares, and no asking for your name. Just the fact, then the reason, then the part you get to remember.`;
  }
  if (channel === 'politics') {
    return `${project.title} is usually told like a switch. ${premise} The switch is the speech. The tool is a list: who may not be paid, what is carved out, and what would count as working a year from now. This cut stays with the mechanism. Fact first. Analysis after. No team, no slur, no graphic detour.`;
  }
  if (channel === 'gaming') {
    return `${project.title} looks like a pile of clips. ${premise} The essay question comes first, and the gameplay is only there as evidence. If an ending shows up, you will hear the spoiler warning before the reveal. This is commentary, not a how-to, and not a longplay with the narration turned down.`;
  }
  return `${project.title} starts with a detail you can see. ${premise} The famous version skips the mechanism. This one stays with the source, says when the record is thin, and leaves you with the step that turns a date into a life. Picture first. Proof second. Myth never gets to pretend it is a measurement.`;
}

function chapterCopy(project: Project, topic: string): string {
  const focus = topic || 'the next turn';
  return passage(project, focus, 1) + ' ' + passage(project, focus, 4);
}

function visualFor(project: Project, label: string): string {
  const channel = project.channelId;
  if (channel === 'kids') return `Calm illustrated card for “${label}” in ${project.title}. Big labels, soft colors, no sudden zoom and no scary close-up.`;
  if (channel === 'politics') return `Simple labeled diagram for “${label}.” Name the institution or the rule on screen. No candidate photos, no flags used as weapons, no graphic footage.`;
  if (channel === 'gaming') return `Short clip or original diagram for “${label}” in ${project.title}. A few seconds under the sentence, then back to the essay. Spoiler label if the ending is in frame.`;
  return `Labeled archival or diagram shot for “${label}.” Show the object, the date, and the source. Mark reconstructions as reconstructions.`;
}

function audioFor(project: Project, label: string): string {
  const channel = project.channelId;
  if (channel === 'kids') return `Light marimba under “${label}.” Duck it when the dinner sentence lands. No sting.`;
  if (channel === 'politics') return `Dry room tone under “${label}.” A soft pulse only when a diagram appears. No news-bed drums.`;
  if (channel === 'gaming') return `Spare original tone under “${label}.” Not the game’s soundtrack. Leave air around the essay question.`;
  return `Low drone under “${label},” then a single restrained note when the source appears. No battle stinger.`;
}

function titleIdeas(project: Project): { title: string; overlay: string }[] {
  const channel = project.channelId;
  const short = project.title.replace(/:.*/, '').trim();
  if (channel === 'kids') {
    return [
      { title: trimTitle(`Why ${short} Works That Way`), overlay: 'THE REAL REASON' },
      { title: trimTitle(`${short}, Explained for Curious Kids`), overlay: 'ONE TRUE THING' },
    ];
  }
  if (channel === 'politics') {
    return [
      { title: trimTitle(`${short}: Who Actually Pays`), overlay: 'READ THE FINE PRINT' },
      { title: trimTitle(`The Mechanism Behind ${short}`), overlay: 'NOT THE SPEECH' },
    ];
  }
  if (channel === 'gaming') {
    return [
      { title: trimTitle(`${short}, Told as One Question`), overlay: 'THE ESSAY' },
      { title: trimTitle(`What ${short} Is Actually About`), overlay: 'SPOILERS LABELED' },
    ];
  }
  return [
    { title: trimTitle(`${short}: The Detail Textbooks Skip`), overlay: 'LOOK CLOSER' },
    { title: trimTitle(`What ${short} Changed, and How We Know`), overlay: 'CHECK THE SOURCE' },
  ];
}

function trimTitle(value: string): string {
  if (value.length <= 70) return value;
  return `${value.slice(0, 67).trimEnd()}…`;
}

function fill(line: string, title: string, section: string): string {
  return line.replaceAll('{title}', title).replaceAll('{section}', section);
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function blankSection(kind: ScriptSection['kind'], title: string): ScriptSection {
  return { id: uid(), kind, title, voiceover: '', visual: '', audio: '' };
}

export function cueCoverage(sections: ScriptSection[]): { empty: number; words: number } {
  const empty = sections.reduce((total, section) => total + (section.visual.trim() ? 0 : 1) + (section.audio.trim() ? 0 : 1), 0);
  return { empty, words: sections.reduce((total, section) => total + countWords(section.voiceover), 0) };
}
