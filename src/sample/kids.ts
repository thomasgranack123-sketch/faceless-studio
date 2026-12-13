import type { Project } from '../types';
import { makeProject, sec } from './helpers';

export const kidsProjects: Project[] = [
  makeProject({
    id: 'kids-octopus',
    channelId: 'kids',
    title: 'Why Octopuses Have Three Hearts',
    logline: 'A made-for-kids story about blue blood, two extra hearts, and why an octopus would rather crawl than race.',
    stage: 'published',
    notes: `Made for Kids: on. Comments will be off. No "tell us your name" line. No jump scares. Science to keep straight: three hearts; two branchial hearts push blood through the gills; the systemic heart circulates it to the body; the branchial hearts stop while the octopus swims, which is one reason swimming tires them out; blood uses hemocyanin (copper) and looks blue when oxygenated. Say "scientists have learned" where a detail is simplified. Music must be licensed for children's content.`,
    feedViews: '186K',
    feedWhen: '3 weeks ago',
    createdAt: '2026-11-01T15:00:00.000Z',
    updatedAt: '2026-12-01T15:00:00.000Z',
    titleA: 'Why Do Octopuses Have Three Hearts?',
    overlayA: 'THREE HEARTS',
    durationA: '9:12',
    titleB: 'The Amazing Reason an Octopus Gets Tired When It Swims',
    overlayB: 'BLUE BLOOD',
    durationB: '9:12',
    sections: [
      sec(
        'kids-octopus-hook',
        'hook',
        'Hook',
        `An octopus has three hearts. Not two. Three. Two of them have a very specific job, and they take a break when the octopus swims. That sounds like a riddle. It is actually a watery kind of engineering. Today we will meet the three hearts, the blue blood, and the reason an octopus would often rather walk than race.`,
        `Friendly illustrated octopus on a soft reef, counting 1, 2, 3 with gentle pulses of light on the body. No sudden zooms. No scary open beak.`,
        `Warm marimba, mid-tempo, smiling but not hyper. A soft bubble pop on each count.`,
      ),
      sec(
        'kids-octopus-intro',
        'intro',
        'Intro',
        `You have one heart. It is a pump. It sends blood out to your body and back through your lungs, where the blood picks up oxygen from the air. An octopus lives in water, and it picks up oxygen with gills instead of lungs. It also has a lot of arms to feed with that oxygen. One pump is not the design it got.

Here is the map. Heart number one and heart number two sit near the gills. Their job is to push blood through the gills so it can grab oxygen. Heart number three, the systemic heart, sends that oxygen-rich blood out to the body and the arms. Three pumps. One delivery system. Let us see them work.`,
        `Side-by-side diagram: a simple human heart and lungs, then an octopus with two gill hearts and one systemic heart, labeled in big type. Colors are calm teal and coral, high contrast, easy to see on a tablet.`,
        `Marimba continues under the diagram. Duck it slightly when the three jobs are named.`,
      ),
      sec(
        'kids-octopus-ch1',
        'chapter',
        'Chapter 1 — The hearts that stop',
        `When an octopus swims, those two gill hearts stop beating. The systemic heart keeps going, but the blood is not getting the same push through the gills. Swimming becomes expensive. The animal gets tired. This is why you will often see an octopus crawling on the seafloor with its arms, saving the big swim for when it matters.

You can try a tiny version of the idea on land. Walk across the room. Easy. Now hop the whole way. You are using a faster, more tiring plan to go the same distance. The octopus is not being lazy. It is choosing the trip its hearts can afford.`,
        `Illustrated octopus crawls, then swims, with the two gill hearts dimming during the swim and lighting up again when it lands. Cut to a child-safe hopping comparison, feet only, no faces required. Caption: "Swimming costs more."`,
        `Tempo lifts a little during the swim, then settles when the octopus lands. A single tired tuba note, playful, on "gets tired."`,
      ),
      sec(
        'kids-octopus-ch2',
        'chapter',
        'Chapter 2 — Blue blood',
        `Our blood is red because it uses iron to carry oxygen. An octopus uses copper instead, in a molecule called hemocyanin. When that molecule is carrying oxygen, the blood looks blue. In the cold, deep, low-oxygen parts of the ocean, that copper delivery service works well. It is another piece of the same puzzle. The hearts, the gills, and the blue blood are all answers to one question: how do you move oxygen around a soft body that lives in water?

Octopuses are also famous for being clever. They solve puzzles and squeeze through tiny holes because they have no bones. That is a different story for another day. The story for today fits in one sentence you can take to dinner: an octopus has three hearts, two of them rest when it swims, and its blood is blue because of copper.`,
        `A beaker graphic: red drop labeled iron, blue drop labeled copper. Then the dinner-sentence written out, one line at a time, big enough for a read-along. No lab glass that looks dangerous. No "try this at home" with chemicals.`,
        `A gentle chime on the blue drop. Read-along music goes sparse so a parent can repeat the sentence.`,
      ),
      sec(
        'kids-octopus-outro',
        'outro',
        'Outro / CTA',
        `Next time you see an octopus in a book or at an aquarium, count the hearts you cannot see. Two for the gills. One for the body. And if it is crawling instead of zooming, you will know why.

Our next story follows a single raindrop from a cloud to a river. If you liked having a map for a mystery, that one is a map of the whole sky. See you there.`,
        `End card with the three-heart diagram and the dinner sentence. Next story card: a raindrop, bright and calm. No "comment your age." No ask for names. Subscribe line is visual only, because comments will be off.`,
        `Marimba tag, four bars, then a soft button. Leave a beat of quiet before the end screen audio ducks.`,
      ),
    ],
  }),
  makeProject({
    id: 'kids-rain',
    channelId: 'kids',
    title: 'The Journey of a Raindrop',
    logline: 'The water cycle as one drop’s trip: up, together, down, and around again.',
    stage: 'editing',
    notes: `Made for Kids stays on. Steps to keep accurate: evaporation, condensation, precipitation, collection. The sun's energy drives evaporation. Clouds are tiny droplets or ice crystals, not bags of water. No scary storm chase. No asking where the child lives.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-12-01T12:00:00.000Z',
    updatedAt: '2026-12-07T18:10:00.000Z',
    titleA: 'Follow a Raindrop Through the Whole Water Cycle',
    overlayA: 'ONE DROP’S TRIP',
    durationA: '8:40',
    titleB: 'How a Raindrop Gets Back Up to the Cloud',
    overlayB: 'UP, TOGETHER, DOWN',
    durationB: '8:40',
    sections: [
      sec(
        'kids-rain-hook',
        'hook',
        'Hook',
        `Pretend you are one raindrop, high in a cloud, and the wind just let you go. You are about to fall on a mountain, roll into a stream, and — this is the surprising part — rise back up again later without anyone throwing you. The trip has a name. It is called the water cycle. We are going to ride it once, all the way around.`,
        `A single bright drop on a leaf, then the camera tilts up to a soft cloud. Arrow graphic appears only after the promise: up, together, down, around.`,
        `Light pizzicato. A single water plink on "let you go."`,
      ),
      sec(
        'kids-rain-intro',
        'intro',
        'Intro',
        `Water does not get used up and thrown away. It moves. The sun warms rivers, lakes, puddles, and even wet clothes on a line. Some of that water becomes vapor, which is invisible, like the clear air above a warm cup. That rising is evaporation. High up, the vapor cools and gathers into tiny droplets. That gathering is condensation, and it is how a cloud is built. When the droplets get heavy enough, they fall as rain, snow, or hail. That fall is precipitation. Then the water collects in streams, soil, lakes, and oceans, and the sun can lift it again.

Four words. We will meet them in order, as one drop.`,
        `Four big words on a loop diagram with icons: sun, cloud, rain, lake. Each word lights once.`,
        `A four-note motif, one note per word, then under the narration quietly.`,
      ),
      sec(
        'kids-rain-ch1',
        'chapter',
        'Chapter 1 — Up and together',
        `Our drop starts in a lake. The sun warms the surface. Our drop becomes vapor and rises. You cannot see it now. That is all right. Invisible is still real. Up high, the air is cooler. The vapor becomes tiny droplets again and joins millions of others. A cloud is not a sponge full of one giant splash. It is a crowd of very small ones. Our drop has friends now.`,
        `Lake surface with gentle sunbeams, vapor drawn as soft wavy lines (labeled "invisible — drawn so we can see it"). Cloud assembled from dots.`,
        `Motif rises in pitch with the vapor. A hush of air in the cloud.`,
      ),
      sec(
        'kids-rain-ch2',
        'chapter',
        'Chapter 2 — Down and around',
        `The crowd gets heavy. Our drop falls on a mountain, joins a trickle, and the trickle joins a stream. The stream runs back toward a lake. Nothing in this story was destroyed. It changed jobs: lake, vapor, cloud, rain, stream, lake. If it had fallen as snow, it would have waited in a cold white blanket until the sun said it could move again. Same cycle. Different costume.

Dinner sentence: the sun lifts water up, clouds gather it, rain brings it down, and rivers carry it on.`,
        `Mountain trickle to stream to lake, a simple map a child can follow with a finger. Dinner sentence on screen, read-along.`,
        `Pizzicato returns. Chime on the dinner sentence.`,
      ),
      sec(
        'kids-rain-outro',
        'outro',
        'Outro / CTA',
        `The next time it rains on your window, you are watching a drop near the end of a long trip, and also near the start of the next one. Our next story is about bees who give directions without words. Bring your dancing shoes. Or just your ears.`,
        `Window rain, calm, then a bee end card. No location ask.`,
        `Four-note motif, once, and out.`,
      ),
    ],
  }),
  makeProject({
    id: 'kids-bees',
    channelId: 'kids',
    title: 'How Bees Talk Without Words',
    logline: 'The waggle dance as a map: direction by the sun, distance by the wiggle.',
    stage: 'idea',
    notes: `Made for Kids on. Waggle dance: direction relative to the sun, translated to gravity on the vertical comb; duration of the waggle run relates to distance. Credit Karl von Frisch at a level kids can hear: "a scientist named Karl von Frisch spent years watching." Do not overclaim exact meter counts unless sourced. No stinger close-ups meant to scare.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-12-06T16:00:00.000Z',
    updatedAt: '2026-12-06T16:20:00.000Z',
    titleA: 'How Bees Tell Each Other Where the Flowers Are',
    overlayA: 'THEY DANCE THE MAP',
    durationA: '8:05',
    titleB: 'The Bee Dance That Points to Lunch',
    overlayB: 'FOLLOW THE WIGGLE',
    durationB: '8:05',
    sections: [
      sec(
        'kids-bees-hook',
        'hook',
        'Hook',
        `Bees can tell other bees where the flowers are without making a sound you and I would call a word. They dance the map. One wiggle says the direction. The length of the wiggle says how far. A scientist named Karl von Frisch spent years figuring that out. We are going to learn the dance slowly enough to try it in a living room.`,
        `A friendly bee on a flower, then a top-down diagram of a figure-eight dance. No aggressive close-up of a stinger.`,
        `Light ukulele. Stop before the dance explanation so the two rules land.`,
      ),
      sec(
        'kids-bees-intro',
        'intro',
        'Intro',
        `Outline to film: a forager finds flowers, returns to the dark hive, dances on the comb. Outside, direction is relative to the sun. Inside, the bee uses "up" on the comb to stand in for the sun. Distance is the duration of the waggle run. Keep the living-room activity as pointing and stepping, not as anything involving real bees or food dyes.`,
        `Sun arrow outside, gravity arrow inside the hive, labeled "up means toward the sun."`,
        `Ukulele bed, ducked under the two rules.`,
      ),
      sec(
        'kids-bees-ch1',
        'chapter',
        'Chapter 1 — Try the dance',
        `Activity: one person hides a paper flower in the room. The dancer may only point and waggle, no talking. The group follows. Then explain the real bee's version is more exact and was studied with careful experiments. Dinner sentence: bees dance a map, direction and distance, so the hive can share lunch.`,
        `Living-room wide shot, paper flower, arrows drawn on screen. End card with the dinner sentence.`,
        `A clap on each waggle step, soft, so it stays playful.`,
      ),
      sec(
        'kids-bees-outro',
        'outro',
        'Outro / CTA',
        `Next up we go back to the water cycle and follow one drop. If you already saw that one, the octopus hearts are waiting. Pick either. Both are maps.`,
        `Two calm end cards. No comment prompt.`,
        `Ukulele button, short.`,
      ),
    ],
  }),
];
