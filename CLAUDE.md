# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

An interactive exam simulator for the German **Sachkundenachweis Hund** (dog ownership competency certificate) required under the Hundegesetz Sachsen-Anhalt (HundeG LSA); the official question catalog was published in MBl. LSA 38-2009. The UI and all content are in German.

## Running the App

No build step, no server, no dependencies. Open `index.html` directly in a browser (or serve via GitHub Pages).

## Syntax Checking JavaScript

```powershell
node --check pruefung-simulation.js
```

## Architecture

Two source files:
- **`index.html`** (~585 lines) — CSS and HTML only. All styles are inline in a `<style>` block. References JS via `<script src="pruefung-simulation.js"></script>`.
- **`pruefung-simulation.js`** (~1,027 lines) — All application logic.

**Screens** (shown/hidden via the `.active` CSS class):

| ID | Description |
|---|---|
| `screen-start` | Landing page with mode selection |
| `screen-quiz` | Exam mode with timer |
| `screen-results` | Score and per-section breakdown |
| `screen-learn` | Learn mode (weighted random, tracks per-question stats) |
| `screen-progress` | Full question-list with learn stats |

**Question schema** (each entry in `ALL_QUESTIONS`):
```js
{ id: "1.1", sec: "Sozialverhalten & Kommunikation", q: "...", a: [{ t: "answer text", c: true|false }] }
```
- `id` — section.question number (e.g. `"3.4"`)
- `sec` — section name (used for display and grouping)
- `q` — question text
- `a` — answer options; `c: true` marks a correct option. Multiple correct answers per question are supported.

**Key state variables:**
- `examQuestions` — shuffled array of 35 questions for the current session (answers also shuffled)
- `userAnswers` — `Array<Set<number>>`, one Set per question holding selected answer indices
- `currentIdx` — currently displayed question index
- `timerSeconds` / `timerHandle` — 60-minute countdown (3600 s)

**Key functions:**
- `selectQuestions()` — proportionally samples 35 questions from the 101-question bank
- `renderQuestion()` / `toggleAnswer()` — question display and answer selection
- `submitExam()` / `isCorrect()` / `renderResults()` — scoring and results
- `startLearn()` / `nextLearnQuestion()` / `checkLearnAnswer()` — learn mode
- `showProgress()` — progress screen

**Learn mode persistence:** Uses `localStorage` key `sachkunde_learn` — a plain object mapping question `id` to `{ c: number, w: number }` (correct/wrong counts).

**Exam rules:** 35 questions from 101 total, 60-minute time limit, 80% correct (≥28/35) required to pass.

**Question bank sections** (7 sections, 101 questions total):
1. Sozialverhalten & Kommunikation
2. Angst & Aggression
3. Haltung & Pflege
4. Ernährung & Gesundheit
5. Gefahrensituationen
6. Lerntheorie & Erziehung
7. Hund & Recht

The official source document is `Fragenkatalog_MBl__LSA_38-2009.pdf`.
