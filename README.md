# Memorit

Memorit is a browser-based memory game. Reveal cards two at a time and find all
matching emoji pairs. The game tracks moves, mistakes, success rate, and elapsed
time, then saves completed-game results in the browser.

## Features

- Five difficulty levels: 3, 6, 9, 12, or 15 pairs.
- Randomly selected and shuffled emoji cards for each game.
- Move, miss, success-rate, and elapsed-time tracking.
- A results table with the history of completed games.
- Optional vibration feedback on supported devices.
- Responsive web interface built with React and TypeScript.

Game results are stored locally in `localStorage` under the `myMemoritStats`
key. They are not synchronized between browsers or devices.

## Requirements

- Node.js and npm
- A modern web browser

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite in your browser.

## Build and checks

```bash
npm run build
npm run lint
npm run preview
```

The production files are generated in `dist/`. `npm run preview` serves that
build locally.

## Project structure

- `src/App.tsx` — routes and the main application view.
- `src/store.tsx` — game state, matching logic, timer, and saved results.
- `src/components/` — game board, cards, navigation, timer, and statistics.
- `src/config.json` — available emoji and difficulty levels.
- `dokumentacja.md` — project report and assignment-requirement checklist.

## Assignment scope

The repository currently contains the Memorit game only. It does not contain
the two separate applications described in the assignment examples (BMI and
currency conversion), nor does it use classic classes, constructors, or
destructors. These gaps are identified in [`dokumentacja.md`](./dokumentacja.md)
so the report does not claim features that are not implemented.
