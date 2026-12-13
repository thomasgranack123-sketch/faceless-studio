import type { Project } from '../types';
import { makeProject, sec } from './helpers';

export const gamingProjects: Project[] = [
  makeProject({
    id: 'game-souls',
    channelId: 'gaming',
    title: 'Dark Souls, Told as One Story',
    logline: 'A lore essay on the Age of Fire, the choice to link the flame, and why the cycle is the plot.',
    stage: 'scripting',
    notes: `Spoiler warning belongs in the title thumbnail corner and in the first 15 seconds — this essay discusses the ending choice. Original commentary only; do not paste item-description text. Use short gameplay clips as evidence under the narration. Check the publisher’s capture guidelines. Licensed music, not the game soundtrack, unless clearance exists. Name the game in the title.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-12-03T20:00:00.000Z',
    updatedAt: '2026-12-12T21:10:00.000Z',
    titleA: 'Dark Souls Is One Story, If You Start at the Fire',
    overlayA: 'LINK THE FIRE?',
    durationA: '22:15',
    titleB: 'The Age of Fire, the Undead, and the Ending Dark Souls Keeps Offering',
    overlayB: 'SPOILERS IN THE ESSAY',
    durationB: '22:15',
    sections: [
      sec(
        'game-souls-hook',
        'hook',
        'Hook',
        `Spoiler warning, said plainly: this essay talks about the ending of Dark Souls. Not a list of bosses. The ending. Dark Souls looks like a sequence of locked doors and fights. Played as one story, it is a loop. There was an Age of Fire. It is fading. Someone is asked to kindle it again, knowing that "again" is the saddest word in the sentence. The famous difficulty is the texture. The plot is the choice.`,
        `Firelink Shrine, wide and still, 4 seconds. On-screen text: "Ending spoilers." Then a single flame in a dark hall. No boss health bar in the hook.`,
        `Low embers, a crackle, no choir yet. Voice dry and close.`,
      ),
      sec(
        'game-souls-intro',
        'intro',
        'Intro',
        `The opening crawl already tells you the shape. The fire is dying. The gods who found it are losing their grip. Humans bear a mark that brings them back from death, and that return is not treated as a gift for long. You are one of the undead, pushed toward a pilgrimage that ends at the flame.

A lore essay can get lost in proper nouns. We will keep four. The Age of Fire: the world as it has been. Gwyn: the lord who linked the flame once and burned to do it. The Undead Curse: the mark that will not let you leave the story. And the choice at the end: feed yourself to the fire, or walk away and let the age change. Every NPC, every ruined cathedral, is a comment on those four things. We will visit the comments, briefly, and then stay with the choice.`,
        `Four title cards, each over a short, legal-to-use clip or original illustration: flame, a crown in shadow, a darksign-like original graphic (do not trace the UI exactly if you want a cleaner fair-use posture — prefer original diagram plus a brief clip), a fork in a road. Chapter list.`,
        `A single cello note per card. Out for the four-noun list so the names are audible.`,
      ),
      sec(
        'game-souls-ch1',
        'chapter',
        'Chapter 1 — A fire that has to be fed',
        `In the backstory the game lets you piece together, the lords found powerful souls within the flame and used them to build an age. Gwyn, lord of sunlight, later returned to the flame and linked it, extending the age by burning. The details live in snippets you can miss. The mechanism does not. This world runs on a fuel that is also a person, or a god, willing to be consumed. That is already a horror story before any boss music starts.

Linking the fire is framed, by the people who still benefit from the age, as a duty. The pilgrims, the bells, the tests — they are a hiring process for the next piece of fuel. Once you see that, the cruelty of the road stops looking like random punishment. It looks like a system protecting itself.`,
        `Original diagram: flame, lords taking souls, a later figure returning as fuel. Underneath, 3–5 second clips of the shrine and a bell ringing, narration continuous. On-screen: "Duty, as the age tells it."`,
        `Cello plus a distant bell, mixed quietly. No uploaded soundtrack cue.`,
      ),
      sec(
        'game-souls-ch2',
        'chapter',
        'Chapter 2 — The curse is the ticket',
        `The undead come back. In a different story that would be power. Here it is how the pilgrimage stays staffed. You cannot simply die and be done, not at first. The world needs someone who will keep walking after the walk has stopped making sense. Other characters show the options the game will eventually offer you: people clinging to a mission that has rotted, people hoarding souls, people trying to break the loop by force, people sitting down and refusing the quest. They are not side quests orbiting a hero. They are early drafts of your ending.

This is also why a retrospective that only ranks the bosses misses the essay. The bosses are gates. The story is what the gates are for.`,
        `A row of original silhouettes for the "draft endings," not named character models copied as posters. Brief clips, a few seconds each, of a bonfire rest and a closed door. Caption: "The bosses are gates."`,
        `Harmonic, almost static. Let the "early drafts" sentence sit without a swell.`,
      ),
      sec(
        'game-souls-ch3',
        'chapter',
        'Chapter 3 — The choice, and the word again',
        `At the end you can link the fire. The age continues. You become the next fuel, as Gwyn did. Or you can refuse, leave the flame, and the game lets a different possibility into the room — an age that is not this one. Players argue about which ending is hope. The argument is the point. The game's real line is that the age you were told to save is a cycle, and a cycle's favorite word is again.

Dark Souls did not invent tragic duty. It made the duty a mechanic. You feel the length of the pilgrimage in your hands, and then the story asks you to donate the body that made the trip. Whether you say yes or no, you understood the question. That is a complete story. The rest is footnotes, and the footnotes are wonderful, and they are not required to get the point.`,
        `Split screen, original art: a figure stepping into flame, a figure walking into dark. Text: "Again." Hold. No victory fanfare on either side. Spoiler card stays in the corner.`,
        `The ember crackle from the hook returns. No choir stab on the choice. End the chapter in quiet.`,
      ),
      sec(
        'game-souls-outro',
        'outro',
        'Outro / CTA',
        `If you came for a boss ranking, the wrong essay loaded, and you still got the plot. If you came for the plot, here it is in one breath. An age of fire is ending. The age asks an undead to burn so it can continue. The undead can agree or walk away. Everything else is how long the walk feels.

The next essay leaves the fiction and looks at the players: how speedrunners broke Ocarina of Time, and what a glitch means when the goal is to finish, not to obey.`,
        `End screen: one-breath plot, spoiler label, next card for the Ocarina essay. Description reminder: short clips, publisher rules, licensed music.`,
        `Ember fade. Two seconds of silence before the end screen, so the one-breath plot can land.`,
      ),
    ],
  }),
  makeProject({
    id: 'game-oot',
    channelId: 'gaming',
    title: 'How Speedrunners Broke Ocarina of Time',
    logline: 'A history of the any% community: wrong warps as discoveries, not a how-to.',
    stage: 'voiceover',
    notes: `Do not include button sequences, memory addresses, or a reproduction guide. Describe wrong warps at the level of "a cutscene can be interrupted so the game loads the wrong destination." Credit the community historically without pretending a single person invented every trick. any% means finish as fast as the rules allow, using glitches. Spoiler note: the essay mentions reaching the end early. Licensed music only. Game name in the title.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-11-18T18:00:00.000Z',
    updatedAt: '2026-12-09T22:00:00.000Z',
    titleA: 'The Glitch That Let Speedrunners Skip Ocarina of Time',
    overlayA: 'WRONG WARP',
    durationA: '14:55',
    titleB: 'How Ocarina of Time Speedruns Rewrote What Finishing Means',
    overlayB: 'ANY PERCENT',
    durationB: '14:55',
    sections: [
      sec(
        'game-oot-hook',
        'hook',
        'Hook',
        `In 1998 Nintendo released a game so carefully built that people are still taking it apart. Speedrunners of Ocarina of Time do not just play quickly. They convince the game to load the wrong place. A cutscene is interrupted. The destination that appears is not the one the story intended. The run reaches the end by a door the designers did not put on the map. This is not a tutorial. It is a history of how a community found those doors, and what "finish the game" came to mean once the doors existed.`,
        `N64-era cartridge in a still life, then a title card: "History, not a how-to." A map with a dotted line jumping across regions, labeled "wrong warp — concept." No input display.`,
        `8-bit-ish original motif, written for this channel, not the game's theme. Short, then out.`,
      ),
      sec(
        'game-oot-intro',
        'intro',
        'Intro',
        `Speedrunning splits into categories, and the category matters. Any percent, usually written any%, means reach the ending as fast as the rules allow, glitches included. One hundred percent means something much more complete, and it produces a different sport. The famous Ocarina stories live mostly in any%, because that is where a single wrong load can delete half a quest.

We will do three things. Define what a wrong warp is, without teaching you to perform one. Trace how the community turned accidents into routes. And ask the interesting question: if the game can be finished by breaking its own travel system, what were the dungeons for?`,
        `Category card: any% versus 100%, plain definitions. Three chapter titles. No TAS input viewer.`,
        `Light electronic pulse, documentary not hype trailer.`,
      ),
      sec(
        'game-oot-ch1',
        'chapter',
        'Chapter 1 — A door in the wrong wall',
        `Games of that era often move Link by loading a new scene: a doorway, a cutscene, a trigger. The scene has an identity. If you can fire the trigger at a moment the game did not plan for, the identity it loads may be a scene from much later in the quest, or a scene used for the credits. Runners call a family of these tricks wrong warps. The exact setup took years of frame-level attention. The idea, said in a sentence, is enough for this essay: the game trusts its own cutscenes, and the runners stopped trusting them.

That trust is not a moral failure by the developers. Ordinary play never asks a cutscene to survive a bizarre interruption. Speedrunners ask questions the manual does not contain. The answers rewrote the route.`,
        `Original diagram of "intended door" versus "interrupted cutscene → unexpected scene." A 3-second clip of ordinary travel, then a cut back to the diagram. Do not show the setup inputs.`,
        `Pulse holds. A small reverse sound, tasteful, once, on "wrong warps."`,
      ),
      sec(
        'game-oot-ch2',
        'chapter',
        'Chapter 2 — From accident to route',
        `Early Ocarina speedruns were already astonishing, and they still looked like the game: boots, swords, dungeons, played by people with extraordinary hands. Over time, glitch hunters treated the cartridge like a system. They shared notes. They argued about categories, because a trick that skips the story is legal in any% and beside the point in a race that wants every heart piece. The leaderboard is not just times. It is a debate about which game you agreed to play.

The cultural shift is the part worth keeping. A glitch starts as a funny clip. Then it becomes a route. Then the route becomes the default, and a new runner learns the broken game first and the designed game later. That order would have baffled someone in 1998. It is normal in the community now. The designed dungeons did not get worse. They got optional, in one specific sport, because a faster definition of "done" was discovered.`,
        `Timeline graphic: early dungeon-faithful runs, then glitch-route era, labeled with community milestones only if the dates are sourced in the description. Commentators as silhouettes, not ripped avatars.`,
        `The motif returns, a little quicker, under the timeline. Duck it for "which game you agreed to play."`,
      ),
      sec(
        'game-oot-outro',
        'outro',
        'Outro / CTA',
        `Ocarina of Time remains a landmark because the designed game is rich. The speedrun is a second artwork built in the gaps of the first. You can love both without confusing them. One asks you to be a hero in a story. The other asks how little of that story the machine requires before it will roll the credits.

We are not going to show you the inputs. If you want the sport, the community’s own guides are the place, and they change. If you want the next essay here, it leaves the cartridge and goes back to the room around it: the rise and quiet fall of the arcade cabinet.`,
        `End screen: "History, not a how-to." Next card: arcade essay. Description lists category definitions and any sourced dates.`,
        `Motif resolves. No record-scratch.`,
      ),
    ],
  }),
  makeProject({
    id: 'game-arcade',
    channelId: 'gaming',
    title: 'The Last Night of the Arcade',
    logline: 'A retrospective outline: the cabinet boom, the 1983 crash, and what the rooms were actually for.',
    stage: 'idea',
    notes: `Outline stage. Cover the late-1970s boom, Space Invaders and Pac-Man as cultural objects not as footage to rip, the 1983 video-game crash at the level of oversupply and a collapse in confidence, and the fact that arcades persisted longer in Japan. No invented revenue figures. Licensed b-roll of cabinets or original photography. Music licensed.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-12-04T13:00:00.000Z',
    updatedAt: '2026-12-04T13:25:00.000Z',
    titleA: 'What Happened to the Arcade?',
    overlayA: 'INSERT COIN',
    durationA: '16:00',
    titleB: 'The Cabinet Boom and the Quiet Rooms That Followed',
    overlayB: 'AFTER THE BOOM',
    durationB: '16:00',
    sections: [
      sec(
        'game-arcade-hook',
        'hook',
        'Hook',
        `The cabinet still lights up. The marquee is faded, and the high score on the screen may be older than the person playing it. For a few years at the end of the 1970s and the start of the 1980s, rooms full of these machines were where a new kind of play lived in public. Then the rooms thinned out. This essay is about what the rooms were for, and why a crash in the home-console business is only part of why they emptied.`,
        `Original photo or licensed still of a powered cabinet in a dim room. No gameplay rip. Title: "A retrospective."`,
        `Room tone, a distant joystick click. Music waits.`,
      ),
      sec(
        'game-arcade-intro',
        'intro',
        'Intro',
        `Outline: quarters as the business model, the attraction of a shared spectacle, the hit cabinets everyone could name, the flood of weaker machines, the 1983 crash in confidence and retail, and the longer afterlife of arcades in Japan. Thesis to test in the script: the arcade was a place first and a technology second, and home consoles took the technology without replacing the place.`,
        `Three cards: place, hits, crash. A map pin for Japan as the afterlife chapter.`,
        `Soft synth pad, original.`,
      ),
      sec(
        'game-arcade-ch1',
        'chapter',
        'Chapter 1 — A public machine',
        `To write: a cabinet is a performance. Strangers can watch. The high score is a local fame. Contrast with a living-room console, which is better at privacy and worse at spectacle. Use that contrast as the spine so the crash chapter does not have to carry the whole argument.`,
        `Split diagram: sidewalk crowd around a cabinet versus a sofa. No copyrighted character art.`,
        `Pad holds. A single coin drop, foley, once.`,
      ),
      sec(
        'game-arcade-outro',
        'outro',
        'Outro / CTA',
        `End on a modern barcade or a museum cabinet and ask what it preserved: the game, or the room. Point back to the Ocarina essay as the private, bedroom version of the same question — what is left of a game when you take it apart.`,
        `End screen with the question as text. Next card optional, back to the speedrun essay.`,
        `Coin drop, then silence.`,
      ),
    ],
  }),
];
