# SpeakUp AI

A communication skill practice platform — speaking practice, impromptu challenges, and mock interviews, with a dashboard that tracks progress.

## Stack

- React 19 + Vite
- React Router (sidebar navigation across all modules)
- Tailwind CSS (dark navy theme with violet/blue gradient accents, matching the original design)
- Recharts (weekly progress area chart, skill distribution radar chart)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
```

## What's fully built

- **Dashboard** — stat cards, quick actions, weekly progress chart, skill radar chart, recent sessions/achievements, placement readiness banner.
- **Speaking Practice** — topic picker (preset chips + custom topic), a working record/stop flow with a timer, and a mock AI feedback panel (confidence, pronunciation, fluency, filler word count).
- **Spin & Speak** — an animated spinning wheel that lands on a random topic with a category tag.
- **Mock Interview** — HR / Technical / Managerial tracks, each with an 8-question flow, progress bar, and a completion summary.
- **Vocabulary** — 4 topic-based word sets with a flip-to-reveal flashcard mode and an auto-generated multiple-choice quiz mode with scoring.
- **Grammar** — 5 categories (Tenses, Articles, Prepositions, Subject-Verb Agreement, Common Mistakes), each a multiple-choice drill with per-question explanations and a final score.
- **Debate Arena** — pick a topic and a stance (For/Against), then a 3-round turn-based exchange against canned AI rebuttals.
- **Story Challenge** — random story-starter prompts with a shuffle button, plus the same record/stop/feedback flow as Speaking Practice (structure, creativity, vocabulary scores).
- **Pronunciation** — a word list with phonetic spellings; recording a word returns an overall score and a syllable-by-syllable accuracy breakdown.
- **Resume Interview** — drag-and-drop or browse upload, a simulated "reading" step, then a generated question flow with progress tracking.

## What's still scaffolded (routing + nav done, content stubbed)

Placement Score, Leaderboard, and Analytics have routes and sidebar entries with a consistent "in progress" placeholder, so the app stays fully navigable.

## Where real AI integration plugs in

Several flows currently use timers and randomized mock scores standing in for real analysis: Speaking Practice, Story Challenge, and Pronunciation recordings; Debate Arena's rebuttals; and Resume Interview's question generation. To make these real:

1. Capture audio with the MediaRecorder API.
2. Send the audio blob to a speech-to-text service (e.g. OpenAI Whisper) on a backend endpoint.
3. Run the transcript through a scoring step (filler word detection, pacing, grammar) and return structured feedback to replace the mocked result objects in each page.
4. For Debate Arena, replace `getRandomRebuttal()` in `mockData.js` with a real LLM call that responds to the user's actual argument.
5. For Resume Interview, parse the uploaded file server-side and generate questions from its content instead of `generateQuestions()`'s random sampling.

## Project structure

```
src/
  components/
    layout/       Sidebar, mobile nav, page shell
    dashboard/     StatCard, QuickActionCard, charts
    common/        PageHeader, EmptyState, ComingSoon
  data/            navItems.js (sidebar + router source of truth), mockData.js
  pages/           One file per route
  App.jsx          Route definitions
  main.jsx         Entry point
```
