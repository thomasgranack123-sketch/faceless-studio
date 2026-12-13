import type { Project } from '../types';
import { makeProject, sec } from './helpers';

export const politicsProjects: Project[] = [
  makeProject({
    id: 'pol-sanctions',
    channelId: 'politics',
    title: 'Why Sanctions Miss the Speech',
    logline: 'A mechanism explainer: what sanctions restrict, who can evade them, and what “working” would even mean.',
    stage: 'voiceover',
    notes: `Advertiser-friendly pass: no graphic war footage, no slurs, no personal harassment. Separate design (what the measure restricts) from outcomes (what researchers and governments have reported). Use the Russia measures after 2022 only as a widely documented example of energy carve-outs and third-country trade, and describe them qualitatively — do not invent dollar figures. Mention humanitarian carve-outs as part of the design, not as an afterthought. Disclose that this is an explainer, not legal advice and not a government position.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-11-28T14:00:00.000Z',
    updatedAt: '2026-12-13T09:40:00.000Z',
    titleA: 'Why Sanctions Rarely Do What the Speech Promised',
    overlayA: 'WHO ACTUALLY PAYS',
    durationA: '15:20',
    titleB: 'Sanctions, Explained: Pressure, Evasion, and the Bill That Lands Somewhere Else',
    overlayB: 'THE BILL LANDS ELSEWHERE',
    durationB: '15:20',
    sections: [
      sec(
        'pol-sanctions-hook',
        'hook',
        'Hook',
        `A sanction is announced like a switch. A government, a bank, a shipment of oil, turned off. The speech is clean because a switch is easy to picture. The tool is not a switch. It is a pile of lists: who may not be paid, which ships may not be insured, which parts may not be sold, and which exceptions are quietly written in so food and medicine can still move. This video is about that pile. Not who deserves punishment. What the instrument can and cannot do, and why the people in the speech are so often not the people holding the bill.`,
        `A simple on/off graphic snaps to a stack of documents: entity list, insurance ban, export control, humanitarian carve-out. No missile footage. No flags used as weapons.`,
        `Dry room tone. A paper shuffle under "pile of lists." Music stays out through the hook.`,
      ),
      sec(
        'pol-sanctions-intro',
        'intro',
        'Intro',
        `Governments reach for sanctions when they want to coerce, constrain, or signal, and when they do not want to use force, or not yet. Coerce means change a policy. Constrain means make the next project slower and more expensive. Signal means tell domestic audiences and allies that something was done. Those are three different jobs. A measure can succeed at one and fail at the others, and the press conference will still use the word "working."

We will walk the mechanism in four steps. What actually gets restricted. Why evasion is a feature of a connected economy, not a surprise. Who inside the target country is positioned to dodge the cost. And what a fair test of success would look like, if you refuse to grade the policy on the adjectives in the speech.`,
        `Three cards: coerce, constrain, signal. Then a four-chapter roadmap. Keep every label literal.`,
        `Neutral pulse, low volume, under the three jobs. Out for the roadmap so the four steps are intelligible.`,
      ),
      sec(
        'pol-sanctions-ch1',
        'chapter',
        'Chapter 1 — Lists, not switches',
        `Classic sanctions restrict trade, finance, or travel. An export control says a chip, a machine tool, or a chemical may not be sold to a named end user. A financial sanction says named banks or people may not use the sanctioning country's financial system, and often that foreign banks will be punished if they help. A travel ban is the smallest of the three and mostly symbolic.

The fine print is the policy. Energy is often carved out, especially at the start, because the sanctioning countries buy it and because a sudden halt spikes prices at home. Food and medicine are often carved out on paper. Banks still sometimes refuse the lawful transactions, a problem researchers call over-compliance: the rule allows the payment, and the compliance department says no anyway because the risk of a mistake is higher than the fee. So the first gap between the speech and the world is already here. The speech says the target is isolated. The legal text says the target is isolated except where isolation would be too expensive, too slow, or too cruel — and private companies may isolate even more than the text requires.`,
        `Table graphic with three rows: trade, finance, travel. A second column for common carve-outs. A third column labeled "what firms actually do," with over-compliance explained in one sentence on screen.`,
        `Keep score minimal. A soft tick when each row appears.`,
      ),
      sec(
        'pol-sanctions-ch2',
        'chapter',
        'Chapter 2 — Evasion is a route, not a plot twist',
        `If a good is banned on one road, and the world has other roads, someone prices the detour. Third countries re-export. Ships turn off trackers or transfer cargo at sea. Shell companies sit between the buyer and the name on the list. None of this requires a movie. It requires a commercial incentive and a jurisdiction that did not sign the same measure.

After 2022, the sanctions on Russia became the case everyone could watch in public. Energy was not fully cut at the start. A price cap tried to keep oil moving while squeezing revenue. Reporters and governments documented goods showing up through neighbors that were not supposed to be the destination. You do not need a secret number to see the shape. A ban in one legal system is a business opportunity in another, until the first system spends the years it takes to chase the intermediaries. Chasing them is the actual work. The announcement is the first afternoon.`,
        `Diagram: origin, intermediary, end user, with the intermediary labeled "not on the list." A second diagram for a price cap: oil still flows, revenue is the target. Caption the Russia example as documented reporting, not as a courtroom finding in this video.`,
        `The pulse from the intro returns, slightly faster, under the detour diagram. No alarm stingers.`,
      ),
      sec(
        'pol-sanctions-ch3',
        'chapter',
        'Chapter 3 — Who holds the bill',
        `Inside the target country, the cost does not fall evenly. People with access to foreign currency, state contracts, or the security services can often reroute their own lives. People who buy imported medicine, spare parts, or the weaker currency at the shop counter cannot. A rally effect is also common: an outside punishment becomes evidence, in domestic politics, that the country is under siege, which is a story strongmen are already telling. That does not make the sanction immoral or moral. It means the political feedback loop was available before you used the tool.

A fair test asks three questions, and it asks them on a clock longer than a news cycle. Did the targeted policy change, or did the targeted project get slower and more expensive? Did the cost land on the people the speech named, or on bystanders? And did the sanctioning coalition hold, or did trade leak until the measure became a paperwork burden for honest firms and a minor tax for everyone else? If you cannot answer those, you do not yet have an outcome. You have an announcement.`,
        `Two columns: "insulated" and "exposed," with examples that stay structural (access to hard currency, import-dependent goods) and name no private individual. Three-question card for the test. Hold it.`,
        `Music drops out for the three questions. Leave air.`,
      ),
      sec(
        'pol-sanctions-outro',
        'outro',
        'Outro / CTA',
        `Sanctions are a real instrument. They have constrained weapons programs, raised the price of aggression, and given governments something to do between a statement and a war. They have also missed, punished the wrong people, and been sold as a result before anyone measured one. The adult way to watch the next announcement is to ask what is actually banned, what is carved out, who can still get paid, and what would count as the policy working a year from now.

The next explainer stays with the fine print: how a bill becomes a ban, and how a single clause in a long statute outlives the speech that introduced it.`,
        `End screen repeats the four questions as a checklist the viewer can screenshot. Next-video card: how a bill dies. No donate shout. Description disclosure line on the end card: explainer, not legal advice.`,
        `Room tone only under the questions. A short resolve chord on the next-video line, then out.`,
      ),
    ],
  }),
  makeProject({
    id: 'pol-electoral',
    channelId: 'politics',
    title: 'The Electoral College Without the Shouting',
    logline: 'How 538 votes are assembled, why the national popular vote can diverge, and what the Constitution actually specifies.',
    stage: 'ready',
    notes: `Civics explainer. No party graphics as heroes or villains. Facts to keep straight: 538 electors, 270 to win, electors equal a state's House seats plus two senators, D.C. has three electors under the 23rd Amendment, Maine and Nebraska allocate by district, most states are winner-take-all by state law rather than by constitutional command. Faithless electors are rare; some states replace or punish them. Do not invent turnout or demographic stats. Title and thumbnail must not imply a stolen election.`,
    feedViews: '—',
    feedWhen: 'premiere',
    createdAt: '2026-11-12T10:00:00.000Z',
    updatedAt: '2026-12-10T13:15:00.000Z',
    titleA: 'The Electoral College, Explained Without the Shouting',
    overlayA: '270 TO WIN',
    durationA: '13:48',
    titleB: 'Why the Electoral College and the Popular Vote Are Different Contests',
    overlayB: 'TWO CONTESTS',
    durationB: '13:48',
    sections: [
      sec(
        'pol-electoral-hook',
        'hook',
        'Hook',
        `There are two contests on an American presidential ballot, and only one of them decides the winner. You vote for a slate of electors. Those electors cast the votes that the Constitution counts. There are 538 of them. It takes 270. Everything else people shout about — the national popular vote, a single big state, a map that looks unfair — is a consequence of that design. Here is the design, without a team.`,
        `A ballot stub beside a second, smaller card labeled "electors." Numbers 538 and 270 typeset large. No candidate photos.`,
        `Quiet piano, single notes. No news-bed drums.`,
      ),
      sec(
        'pol-electoral-intro',
        'intro',
        'Intro',
        `The framers did not hold a national popular vote and then lose the paperwork. They built a compound republic: people choose the House, states have equal senators, and the presidency is chosen by electors appointed however each state legislature directs. That last clause is why the system can change without a new constitution. Winner-take-all is a state choice. District allocation, which Maine and Nebraska use, is a state choice. The Constitution requires the electors. It does not require the map you saw on television.

This film has three chapters. How the 538 is built. How a popular-vote win and an electoral win come apart. And what is law, what is state habit, and what is just a graphic.`,
        `Article II and the 12th Amendment cited as on-screen references, short quotes only. Three chapter cards.`,
        `Strings under the framers paragraph, out for the three-chapter list.`,
      ),
      sec(
        'pol-electoral-ch1',
        'chapter',
        'Chapter 1 — Where 538 comes from',
        `Each state gets electors equal to its members of Congress: seats in the House, which follow population, plus two senators, which do not. The District of Columbia gets three electors under the 23rd Amendment, and no more than the least populous state. Add the states and the district and you get 538. Half of 538 is 269, so a tie is possible, and 270 is the first majority.

Because the Senate's two extra electors do not scale with population, smaller states have a slightly larger voice per person than larger ones. That is arithmetic, not a conspiracy. It is the same compromise as the Senate itself, copied into the presidential vote. House seats still do most of the work. California's electors dwarf Wyoming's. They just do not dwarf them by the full ratio of their populations.`,
        `Build 538 as a stack: House seats, plus two per state, plus D.C.'s three. A per-person comparison of one large and one small state, labeled as a simplified illustration, not a live census extract unless the numbers are sourced in the description.`,
        `A soft click for each block added to the 538 stack. Silence on the arithmetic sentence.`,
      ),
      sec(
        'pol-electoral-ch2',
        'chapter',
        'Chapter 2 — Two different contests',
        `In a winner-take-all state, the slate that finishes first takes every elector. Margins do not travel. A candidate can win California by a lot, lose a handful of close states by a little, and finish with fewer electors and more citizen votes, or the reverse. The national popular vote is a real number. It is not the number the Constitution asks Congress to count.

District systems change the texture, not the existence, of the gap. Maine and Nebraska award two electors to the statewide winner and one to the winner of each House district. A candidate can pick up a single elector without winning the state. Campaigns behave accordingly. They spend time where an elector is actually in play, which is a rational response to the rules and a bad way to pretend the country is only six counties.

Faithless electors — people who do not vote for the candidate their state awarded them to — are rare. Some states void the vote or replace the elector. The Supreme Court has allowed states to punish or replace faithless electors. It is not the plot of a normal election. The plot is the map of winner-take-all rules plus the two-senator bump.`,
        `A toy map of five states with popular margins and elector totals that diverge, labeled "illustration." Maine and Nebraska called out. A one-line citation for the faithless-elector cases in the description, named on screen without turning the video into a case brief.`,
        `Keep the illustration musical bed flatter than the intro so the toy map does not feel like a thriller.`,
      ),
      sec(
        'pol-electoral-outro',
        'outro',
        'Outro / CTA',
        `You can think the Electoral College is a reasonable federal compromise or an outdated accident. This video does not need you to pick. It needs the vocabulary to stay clean. People vote. States appoint electors, almost always by a winner-take-all rule they could change. Congress counts electoral votes. The first candidate to 270 wins. The national popular vote is a different contest, run on the same night, with no constitutional prize.

If you want the next layer, the following explainer is how a tied electoral vote would be thrown to the House — and why that vote is one per state delegation, which is yet another rule people only look up when the map is already on fire.`,
        `End screen: 538 / 270 / winner-take-all is state law. Next video card on a House contingency. Thumbnail must stay typographic, no candidate faces.`,
        `Single resolved chord. No applause sting.`,
      ),
    ],
  }),
  makeProject({
    id: 'pol-bill',
    channelId: 'politics',
    title: 'How a Bill Actually Dies',
    logline: 'The quiet mechanics: committee, calendar, holds, cloture, and veto — where legislation stops.',
    stage: 'scripting',
    notes: `Schoolhouse-adjacent, but precise. Most bills die in committee. The House has a Rules Committee that controls floor terms; the Senate does not work that way. A filibuster is a Senate practice; cloture on most legislation requires 60 votes. Holds are informal objections that the leadership usually honors. A veto returns the bill; an override needs two-thirds of both chambers. Skip pocket-veto technicalities unless a sourced sidebar is ready. No partisan villains.`,
    feedViews: '—',
    feedWhen: 'draft',
    createdAt: '2026-12-05T17:00:00.000Z',
    updatedAt: '2026-12-08T19:45:00.000Z',
    titleA: 'How a Bill Actually Dies in Congress',
    overlayA: 'IT DIES QUIETLY',
    durationA: '12:30',
    titleB: 'The Committee, the Hold, and the 60 Votes: Where Bills Really Stop',
    overlayB: '60 VOTES',
    durationB: '12:30',
    sections: [
      sec(
        'pol-bill-hook',
        'hook',
        'Hook',
        `Most bills do not die in a dramatic floor vote. They die because nothing happens. A committee never schedules them. A chair never puts them on the markup. A senator objects and the leader decides the week is too short. The public version of Congress is a speech. The working version is a calendar. This is the calendar.`,
        `An empty hearing room, then a paper calendar with most lines blank. Date stamp generic, not a real session unless sourced.`,
        `HVAC hum of a hearing room. No gavel smash.`,
      ),
      sec(
        'pol-bill-intro',
        'intro',
        'Intro',
        `A bill can be introduced by any member. Introduction is the easy part, and it is why the number of bills introduced is a vanity statistic. Referral sends it to a committee with jurisdiction. The committee chair controls whether that bill gets a hearing, a markup, or a drawer. In the House, even a bill that survives committee still needs a rule from the Rules Committee to reach the floor on predictable terms. In the Senate, there is no equivalent traffic cop, which is why a single objection can stall a unanimous consent request and why major legislation usually needs 60 votes to end debate.

We will follow one imaginary bill — a narrow infrastructure repair, chosen so the lesson is the path and not the issue — through the places it can stop.`,
        `Flowchart: introduction, referral, committee, House rule or Senate consent, floor, other chamber, conference, president. X marks on the quiet exits.`,
        `Light marimba, almost comic, under "vanity statistic," then neutral.`,
      ),
      sec(
        'pol-bill-ch1',
        'chapter',
        'Chapter 1 — The chair and the drawer',
        `Committee staff decide whether a hearing teaches anything or simply announces a side. A markup is where the text actually changes: amendments, recorded votes, a report. If the chair does not want the fight, the bill does not get a markup. That is not a secret. It is the job description of a majority. The minority can protest, offer discharge strategies that rarely work, or wait for a larger vehicle — a must-pass funding bill — and try to attach a piece of their idea as an amendment. Riders are how small ideas sometimes travel. They are also how nobody can explain, later, what the large bill contained.`,
        `Diagram of a markup versus a hearing. A "must-pass vehicle" shown as a train with a small box bolted on, labeled rider.`,
        `Paper and chair sounds. Keep music thin.`,
      ),
      sec(
        'pol-bill-ch2',
        'chapter',
        'Chapter 2 — Sixty, and the veto pen',
        `On the Senate floor, most legislation can be talked about until 60 senators vote for cloture. That number is not in the original Constitution. It is a rule the Senate set for itself and could change. Whether it should is a separate video. For this one, the fact is enough: a bill with 51 sincere supporters can still stop.

If both chambers pass text, it still has to be the same text. A conference, or an exchange of amendments, resolves the differences. Then the president signs, or vetoes. A veto sends the bill back. An override needs two-thirds of both chambers. That bar is why a veto usually ends the story unless the bill was already huge and bipartisan. Our imaginary repair bill dies earlier than that, in a committee that never marked it up, which is the statistically ordinary ending. The speech on the floor was about a different bill, the one that had the votes and the calendar.`,
        `60 of 100 dots lighting up for cloture, then failing at 55. A second scene: signature versus veto stamp. End on the drawer from the hook, now labeled "ordinary ending."`,
        `The hum returns. No sad trombone. Let the 60-vote graphic be the sound of a soft click per dot.`,
      ),
      sec(
        'pol-bill-outro',
        'outro',
        'Outro / CTA',
        `If you only watch the floor, Congress looks like oratory. If you watch the calendar, it looks like a filter. Chairs, rules, consent, cloture, identical text, a signature. Most ideas never clear the second step. That is not a glitch the internet discovered. It is the mechanism.

Next: how a single clause gets into a must-pass bill at 2 a.m., and how to read a long statute without pretending you read all of it.`,
        `End screen checklist of the six filters. Next video card on the 2 a.m. clause.`,
        `Room tone fade.`,
      ),
    ],
  }),
];
