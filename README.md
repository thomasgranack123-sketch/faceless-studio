# Faceless Studio

A local, browser-only workspace for long-form faceless YouTube production across four channels: History, Politics, Kids, and Gaming.

No account and no server. Projects, scripts, milestone numbers, title tests, and checklists stay in `localStorage` under the key `faceless-studio-v1`.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## What you can do

- Switch between All Channels and each niche. Rename a channel. Track progress toward 1,000 subscribers and 4,000 public watch hours.
- Read niche notes: mid-roll length, source standards, advertiser-friendly reminders, and Made for Kids / COPPA production notes. Those notes are reminders, not legal advice.
- Move videos across Idea, Scripting, Voiceover, Editing, Ready / Scheduled, and Published. Create, filter, and delete projects.
- Write a chaptered script with voiceover, B-roll, and audio cues. Word count and runtime follow an adjustable words-per-minute rate (default 150) and flag the 8-minute mid-roll mark.
- Drop in a hook starter (Curiosity Gap, Cold Open, Bold Claim, Story Hook) written for the channel.
- Copy voiceover-only text, or copy and download a Markdown production sheet.
- Compare title and thumbnail variants on a feed card, including a truncation warning around 65–70 characters, and mark a winner.
- Work a pre-publish checklist that changes with the channel.
- Export or import a JSON backup, or reset the sample workspace.

The sample slate is ready on first load: documentaries, explainers, kids stories, and gaming essays already sit on the board.
