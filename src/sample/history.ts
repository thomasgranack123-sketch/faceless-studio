import type { Project } from '../types';
import { makeProject, sec } from './helpers';

export const historyProjects: Project[] = [
  makeProject({
    id: 'hist-536',
    channelId: 'history',
    title: 'The Year the Sun Failed',
    logline: 'How the volcanic winter of 536 AD starved an empire that was busy reconquering the west.',
    stage: 'scripting',
    notes: `Sources to put on screen:
Procopius, History of the Wars — the sun giving light without brightness through 536.
Cassiodorus, Variae — letters on a blue sun, summer frost, and fruit that would not ripen.
Ice-core sulfate and tephra studies of the mid-sixth century. A northern eruption around 536 and a second large eruption around 540 are the current leading reading; the exact crater is still debated. Do not pin one volcano as settled.
Tree-ring reconstructions showing narrow rings, the signature of cold growing seasons, in the late 530s.
The Plague of Justinian arrives in 541. Treat the climate shock and the plague as stacked crises, not as one causing the other by magic.
The line "worst year to be alive" is a modern judgment (Michael McCormick has used it in interviews). Attribute it. Do not present it as a measurement.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-12-02T15:00:00.000Z',
    updatedAt: '2026-12-12T18:20:00.000Z',
    titleA: 'The Year the Sun Failed: What 536 AD Did to the World',
    overlayA: 'THE YEAR WITHOUT A SUN',
    durationA: '16:40',
    titleB: '536 AD: The Volcanic Winter Some Historians Call the Worst Year to Be Alive',
    overlayB: '536 AD',
    durationB: '16:40',
    sections: [
      sec(
        'hist-536-hook',
        'hook',
        'Hook',
        `In the year 536, the sun went dim and stayed that way. Chroniclers from Constantinople to China described a blue, weak light and a summer that never warmed. Snow fell in places that should have been harvesting. Crops failed from Ireland to China. For a long time, modern history treated that year like a mood in an old book. Ice cores say otherwise. Somewhere in the Northern Hemisphere, a volcano — or more than one — threw enough sulfur into the stratosphere to veil the planet. What followed was famine, migration, and a reshuffling of power that most documentaries skip on the way to the fall of Rome. Some researchers have called 536 one of the worst years to be alive in the last two millennia. The reason is written in ice.`,
        `Slow push-in on a pale, blue-tinted sun over a reconstructed sixth-century harbor. Lower-third: Constantinople, 536. Cut to a hand brushing dust off a slab of ice core, one dark sulfate line catching the light.`,
        `Low drone, no melody yet. A single bowed note enters under the word "ice." No percussion until the intro.`,
      ),
      sec(
        'hist-536-intro',
        'intro',
        'Intro',
        `If you only remember one date from late antiquity, it is probably 476, the traditional fall of the Western Roman Empire. That date is tidy. It is also the wrong place to feel how ordinary people lived. Fifty years later the west was already a patchwork of kingdoms, and the east, ruled from Constantinople, still had money, grain fleets, and an emperor who believed the Roman world could be stitched back together. His name was Justinian. He had lawyers rewriting the law, generals marching west, and a building program that would give us Hagia Sophia. He also had no idea the sky was about to fail.

To understand 536 you have to hold two ideas at once. The first is climate: a physical event, recorded in ice, tree rings, and dust. The second is human: how a shortage of sunlight becomes a shortage of bread, and how a shortage of bread becomes politics, disease, and myth. We will move in that order. First the evidence that the sun really did dim. Then the search for the volcano. Then the famine. Then the decade that followed, when plague moved through the same weakened world. And finally, why this year still matters when we talk about collapse — because collapse is rarely one battle. It is often a harvest that does not come.`,
        `Map animation: Western Rome already fragmented by 500, Eastern Roman territory still ringing the Mediterranean. Portrait-style bust of Justinian, then a hard cut to a dimmed sun. Chapter card: "1 — The sun goes wrong."`,
        `Soft library tone under the 476 setup. Strings enter, restrained, when Justinian's name appears. Dip the music out before "two ideas at once" so the structure can be heard.`,
      ),
      sec(
        'hist-536-ch1',
        'chapter',
        'Chapter 1 — The sun goes wrong',
        `The written record is strangely consistent, which is what makes it credible. Procopius, the Greek historian who chronicled Justinian's wars, wrote that the sun gave forth its light without brightness, like the moon, through the whole of that year. Cassiodorus, a Roman official in Italy, wrote about a sun that looked blue, about frost in summer, about fruit that would not ripen. Further east, Chinese court records describe a dimmed star and failed harvests. In Ireland, the annals mention a failure of bread. None of these writers knew each other. They were not coordinating a story. They were describing a sky.

For a long time, modern readers filed these passages under medieval gloom — the habit of treating old texts as mood rather than measurement. That changed when scientists started reading ice. Layers in Greenland and Antarctica trap aerosols. A spike in sulfuric acid means a volcano punched material into the stratosphere, where it can linger and scatter sunlight back into space. The mid-sixth century has one of those spikes. Tree rings tell the same story from the ground: a cluster of very narrow rings, the signature of cold growing seasons, shows up from Europe to the Altai and into North America. You can argue about the exact month. You cannot honestly argue that nothing happened. The planet cooled. The question became which mountain did this.`,
        `Split screen: a translated line from Procopius on the left, Cassiodorus on the right, both attributed. Then a light-table shot of an ice core with the sulfate band highlighted. Simple tree-ring graphic: a run of thin rings labeled late 530s. End the chapter on a question card: "Which volcano?"`,
        `Page-turn texture under the quotations, very quiet. A low pulse starts when the ice core appears and holds through the tree rings. Kill the pulse on the question card.`,
      ),
      sec(
        'hist-536-ch2',
        'chapter',
        'Chapter 2 — Finding the volcano',
        `For years the leading suspect was a tropical eruption, something with the reach of Krakatoa, big enough to throw sulfur across both hemispheres. Ilopango in El Salvador was a serious candidate. It is a caldera. It erupted catastrophically. And a tropical eruption is very good at cooling the whole planet, because the stratosphere spreads material along the equator and then toward both poles.

More recent work on ice cores split that argument open. The sulfur and the tiny shards of volcanic glass in Greenland ice from this period point to a Northern Hemisphere source, not only a tropical one. A major line of research places a high-latitude eruption, likely Icelandic, around 536, and a second large eruption a few years later, around 540. Two blows, not one. That detail matters. A single bad summer is a crisis. A second veil of sulfur before the farms recover is how a crisis becomes a decade.

This is also where an honest documentary has to slow down. The science is strong that massive eruptions happened. The exact crater is still debated. Ilopango has not been fully retired by everyone. The Icelandic candidates are not a single mountain with a plaque on it. We will not pretend the case file is closed. What we can say is that the sky dimmed because of volcanic sulfur, that a second eruption likely followed, and that the climate effect lines up with the letters, the annals, and the trees.`,
        `Animated globe: an older "tropical veil" hypothesis, then a revised northern plume around 536 and a second pulse near 540. Label the graphic "leading reading, crater debated." No fake satellite footage. Use a simple shaded atmosphere and a caption for every date.`,
        `A deeper drone under the tropical theory. When the graphic switches to the northern reading, add a sparse ticking pulse — two hits, a gap, two hits — to mark the double eruption. Silence for the "case file is closed" sentence.`,
      ),
      sec(
        'hist-536-ch3',
        'chapter',
        'Chapter 3 — From dim light to empty ovens',
        `Sunlight is not a metaphor in an agricultural society. It is the energy input of the food system. Cool the growing season, soak the fields, cut the light, and wheat, barley, and grapes miss their window. Cassiodorus describes grain that did not mature and a public mood that slid from confusion into fear. In a world without global shipping, you do not replace a failed harvest with a market somewhere else. You eat what the valley stored. Then you eat the seed you were supposed to plant. Then you move.

Prices jump. Landlords and tax collectors do not automatically lower what they are owed, because the state, the church, and the armed men are also short. This is the quiet machinery of famine. It is less a single picture of an empty bowl and more a sequence: a late frost, a thin harvest, a higher price, a longer walk to find grain, a village that loses the people who used to work the next field.

Justinian's government was, at this exact moment, trying to reconquer Italy. Wars are paid for in grain and gold. A climate shock does not pause a war. It changes what the war costs the people underneath it. And then, while the climate was still unstable, the plague arrived.`,
        `Sequence, not a montage of generic suffering: frost on a vine, a ledger with a rising price, a road with a few travelers, a grain ship leaving a harbor. Map: Gothic War in Italy, labeled as ongoing. Last frame holds on the harbor as the word "plague" lands. No graphic bodies.`,
        `Bare piano, slow, through the harvest sequence. Drop it out for the famine "sequence" sentence so the list can be heard. A low horn, one note, under "the plague arrived."`,
      ),
      sec(
        'hist-536-ch4',
        'chapter',
        'Chapter 4 — The plague and the story we tell',
        `In 541, bubonic plague reached the Roman world — the pandemic later called the Plague of Justinian. It came through Egypt, into Constantinople, and then across the Mediterranean. Ports that lived on grain ships also lived on rats and fleas. We should be careful about causation. A volcanic winter does not create a bacterium. What a famine does is remove the margin. People are hungrier, more likely to move, more crowded in the cities where relief grain is supposed to arrive, and less able to survive an infection that would have been devastating anyway.

Contemporary writers describe death on a scale that sounds impossible until you set it next to better-documented plagues. Justinian himself fell ill and recovered. The building projects and the wars continued, which is its own historical fact: states do not freeze just because the harvest failed. They extract, they reorganize, and sometimes they overreach. The Gothic War in Italy dragged on. The dream of a restored Roman west frayed.

If you tell the sixth century only as a story of emperors and battles, 536 is a weird weather anecdote. If you tell it as a story of energy, food, and disease, it is the hinge. The "worst year to be alive" line comes from modern historians trying to rank human suffering — a grim exercise, and not a precise one. The useful version of that claim is narrower. For a huge number of ordinary people across the northern hemisphere, the late 530s were a time when the basic promise of the seasons broke, and the institutions above them were busy with other plans.`,
        `Port map from Egypt to Constantinople, arrows for grain and for the 541 outbreak, clearly labeled as two different movements. A still of Hagia Sophia's plan, to show the state kept building. End card for the chapter: "Weather anecdote, or hinge?" Avoid reconstructions of mass death.`,
        `Strings return, thinner than the intro. No choir. Let the "careful about causation" paragraph sit almost dry. Music only swells, slightly, on "it is the hinge," then backs off for the attribution of the modern phrase.`,
      ),
      sec(
        'hist-536-outro',
        'outro',
        'Outro / CTA',
        `So what do you do with a year like 536? You stop treating climate as scenery in the background of history. The sun dimmed. The ice remembers the sulfur. The trees remember the cold. The letters remember the fear. We still argue about which volcano, and we should, because the difference between a tropical caldera and a northern eruption changes the map of the disaster. The argument is about the source, not about whether it happened.

If you make faceless history, this is the standard worth keeping. Start with the strange detail everyone can picture — a blue sun, a frost in summer — then earn the right to explain it. Name your sources. Separate what the ice can prove from what the chroniclers felt. And leave the viewer with a mechanism, not a myth. The mechanism here is simple enough to carry out of the video. When the light fails, the harvest fails. When the harvest fails, the political story everyone prefers to tell is already being rewritten from underneath.

The next film in this series follows the plague ships into Constantinople, and what a city looks like when the grain and the sickness arrive on the same tide. If that is the story you want, it is the next one.`,
        `Reprise the blue sun, then the ice-core line, then the letter. Three quick, labeled shots. End screen: a card for the Constantinople plague episode, plus a "sources" card the description will mirror. Hold the mechanism sentence as on-screen text.`,
        `The bowed note from the hook returns alone. No stinger. Fade under the end screen so the next-episode line can be heard cleanly.`,
      ),
    ],
  }),
  makeProject({
    id: 'hist-telegram',
    channelId: 'history',
    title: 'The Telegram That Lit the Fuse',
    logline: 'July 1914, told as a chain of messages: how a blank check became a timetable war.',
    stage: 'editing',
    notes: `Stick to the July Crisis chronology. Name the Austrian ultimatum to Serbia, the German "blank cheque," Russian mobilization, and the railway timetables that made partial mobilization look impossible to the general staffs. Do not psychologize the assassins beyond the date and the place: Sarajevo, 28 June 1914. Use public-domain newspapers and diplomatic extracts, attributed.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-11-20T12:00:00.000Z',
    updatedAt: '2026-12-11T16:05:00.000Z',
    titleA: 'How One Telegram Helped Start World War I',
    overlayA: 'ONE TELEGRAM',
    durationA: '14:05',
    titleB: 'July 1914: The Messages That Turned a Crisis Into a Timetable',
    overlayB: 'JULY 1914',
    durationB: '14:05',
    sections: [
      sec(
        'hist-telegram-hook',
        'hook',
        'Hook',
        `On 6 July 1914, a message left Berlin that historians still call the blank cheque. Austria-Hungary wanted to punish Serbia after the assassinations in Sarajevo. Germany told its ally, in essence, that it would stand behind whatever Vienna decided. The sentence was short. The month that followed was not. This is that month, told as a chain of messages, because the war did not begin as a feeling. It began as paperwork that arrived too late to stop a railway timetable.`,
        `Close on a telegraph key, then a dated card: 6 July 1914, Berlin. No explosion footage in the hook.`,
        `Single telegraph click, then room tone. Music stays out for the first 20 seconds.`,
      ),
      sec(
        'hist-telegram-intro',
        'intro',
        'Intro',
        `Everyone knows the shot in Sarajevo on 28 June. Fewer people can say what the governments actually did in the next four weeks, which is the part that turned a Balkan crisis into a continental war. Austria wanted a short, local punishment. Russia saw itself as Serbia's protector. France was tied to Russia. Britain was not formally tied to anyone in the same way, and spent the month hoping a conference could still exist. Germany had the strongest army in Europe and a plan that assumed a two-front war would be won by speed.

Hold those four positions in your head. The rest of the film is what happens when each capital answers the last message a day too late, and when the soldiers' railway schedules start to matter more than the diplomats' adjectives.`,
        `Four labeled desks on a map: Vienna, Berlin, St. Petersburg, Paris, with London slightly offset. Dates tick in the corner from 28 June.`,
        `Low strings, tempo of a clock, not a battle theme.`,
      ),
      sec(
        'hist-telegram-ch1',
        'chapter',
        'Chapter 1 — The blank cheque',
        `Austria-Hungary's leaders were divided about a war, but not about the insult. The empire was a pile of nationalities held together by a court, and a public humiliation in the Balkans looked, from Vienna, like the start of a crack. The German Kaiser and his chancellor told the Austrian ambassador that Vienna could count on German support even if the punishment of Serbia brought Russia into the quarrel. That promise is the blank cheque. It did not order an invasion. It removed the reason to be cautious.

Once Vienna believed Berlin would not abandon it, the argument inside the Austrian government shifted. A harsh ultimatum became thinkable. A short local war became thinkable. The people drafting the note knew Serbia could not accept every demand without giving up its sovereignty. That was part of the design.`,
        `Attributed extract of the German assurance, paraphrased on screen if the translation is long. Vienna interior, maps of the Balkans, a draft ultimatum with clauses highlighted.`,
        `Keep the score under the extract. A slightly brighter tone when "removed the reason to be cautious" lands, then pull it back.`,
      ),
      sec(
        'hist-telegram-ch2',
        'chapter',
        'Chapter 2 — Forty-eight hours',
        `The ultimatum reached Belgrade on 23 July, with a 48-hour clock. Serbia accepted most of it and dodged the demand that would have let Austrian officials operate on Serbian soil. Vienna treated the reply as a rejection. On 28 July, Austria-Hungary declared war on Serbia. Shells fell on Belgrade the next day.

Russia mobilized. Here the timetable becomes the villain. A full mobilization was a huge railway problem: men, horses, and guns had to move in a fixed order. The German general staff believed that if Russia mobilized, Germany could not wait, because the French army would be ready while German trains were still pointed east. Their war plan sent the bulk of the army west first, through Belgium, on the theory that France could be knocked out before Russia finished assembling. A plan like that does not have a small version. Once the telegrams said "mobilize," the plan wanted the whole machine.`,
        `Calendar wipe: 23 July, 28 July, 29 July. Animated rail lines leaving Berlin, one set west through Belgium, one set east. Label the Schlieffen logic as a plan, not as fate.`,
        `Percussion enters as a slow train rhythm, not a march. Drop it for the Belgian border so the next chapter can reset.`,
      ),
      sec(
        'hist-telegram-outro',
        'outro',
        'Outro / CTA',
        `The July Crisis is often told as a story about sleepwalkers, or about villains, depending on the book. The more useful version is colder. A guarantee in Berlin made a harsh note in Vienna seem safe. A harsh note made a Serbian compromise look like a no. A declaration of war pulled in a Russian mobilization. A mobilization collided with a German plan that only worked if it started immediately and went west. Britain entered when Belgian neutrality, which London had guaranteed, was crossed.

None of those steps was a law of nature. Each one was a message someone could have written differently, and several people tried. They lost to the clock. The next film stays on that clock: the Belgian frontier in the first week of August, and why a plan drawn up for a short war produced a trench.`,
        `End screen: five dated messages in a vertical stack, then the Belgium episode card. Sources card with the July dates.`,
        `Telegraph clicks return, spaced out, under the five-step recap. Fade to room tone.`,
      ),
    ],
  }),
  makeProject({
    id: 'hist-library',
    channelId: 'history',
    title: 'What the Library of Alexandria Actually Was',
    logline: 'A research file on the library as a working institution — and why "it burned once" is the wrong story.',
    stage: 'idea',
    notes: `Research before scripting. The library was a Mouseion institution in the Ptolemaic period, not a single magical building that vanished in one fire. Gather the ancient references (Plutarch on Caesar's harbor fire, and later sources) and the scholarly caution that the collection declined over centuries. Do not use the "all ancient knowledge was lost in one night" hook.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-12-09T11:00:00.000Z',
    updatedAt: '2026-12-09T11:30:00.000Z',
    titleA: 'The Library of Alexandria Did Not Burn in One Night',
    overlayA: 'IT DID NOT BURN ONCE',
    durationA: '18:00',
    titleB: 'Alexandria’s Library: What Survived, What Didn’t, and Who Kept Copying',
    overlayB: 'THE COPIES',
    durationB: '18:00',
    sections: [
      sec(
        'hist-library-hook',
        'hook',
        'Hook',
        `The story everyone knows is a fire. One night, the Library of Alexandria burns, and the ancient world loses its memory. The story is satisfying. It is also not how libraries die. This film is the slower version: a research institution, a harbor, a succession of rulers, and a collection that was copied, neglected, and argued over for centuries.`,
        `Night harbor of Alexandria, then a hard cut to a modern reading room full of copies. Title card questions the single fire.`,
        `No fire whoosh in the hook. Water and distant voices only.`,
      ),
      sec(
        'hist-library-intro',
        'intro',
        'Intro',
        `Outline to write: what the Mouseion was, how acquisition worked, including the famous copy-and-return habit with ships in the harbor, and why "the library" was probably more than one collection. Promise the viewer a clean split between what ancient sources actually say and what later retellings added.`,
        `Map of the Ptolemaic city. Three question cards: institution, acquisition, decline.`,
        `Light scholarly bed, keep it out of the way of the promise.`,
      ),
      sec(
        'hist-library-ch1',
        'chapter',
        'Chapter 1 — A workplace, not a myth',
        `To script: scholars on stipend, rooms for work, a collection built by a dynasty that wanted cultural authority. Avoid marble-fantasy B-roll that looks like Rome. Use diagrams.`,
        `Diagram of a working library: stacks, copyists, a dining hall for scholars. Label it as a reconstruction, not a photograph.`,
        `Quiet room tone.`,
      ),
      sec(
        'hist-library-outro',
        'outro',
        'Outro / CTA',
        `End on the copies that did survive because someone made them somewhere else. Point to a follow-up on how texts actually traveled — monastery, translation movement, and the markets — instead of a single disaster.`,
        `End screen: "How a book outlives a city."`,
        `Single page-turn, then silence.`,
      ),
    ],
  }),
];
