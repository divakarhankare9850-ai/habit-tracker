# Habit Tracker

A private, offline-first monthly habit tracker built with React and Vite.
Everything runs in your browser — there is no backend, no database, and no
account. All data lives in your browser's `localStorage` and never leaves
your device.

## Features

- Monthly habit grid with a day-by-day checkbox for every habit
- Automatic saving — every change (checking a box, adding a habit,
  reordering, importing) is written to local storage instantly; there is no
  Save button
- Add, rename, duplicate, delete, drag-and-drop reorder, and sort habits
  (alphabetically or by completion %)
- Dashboard stats: total habits, today's completion, monthly completion %,
  completed days, current streak, longest streak, total checkmarks
- Month/year picker that correctly generates 28–31 days, including leap years
- Search/filter habits instantly
- Export the current month to PDF or CSV; import a previously exported CSV
  (merges into existing data, never overwrites other months)
- Copy the previous month's habits into the current month
- Undo the last checkbox change (`Ctrl/Cmd + Z`); `Ctrl/Cmd + S` confirms
  everything is already saved
- Sticky table header and sticky first (habit name) column, with
  today's and weekend columns highlighted
- Empty state, loading skeleton, and toast notifications
- Keyboard accessible, with ARIA labels and visible focus states
- Installable as a Progressive Web App (PWA) with an offline-caching
  service worker

## Tech stack

React 19, Vite, Tailwind CSS, react-icons, @hello-pangea/dnd (drag and drop),
html2canvas, jsPDF, PapaParse, date-fns.

## Project structure

```
habit-tracker/
├── public/
│   ├── manifest.json      # PWA manifest
│   ├── sw.js               # Service worker (offline caching)
│   └── icon.svg
├── src/
│   ├── components/         # UI components (Header, HabitTable, modals, ...)
│   ├── hooks/
│   │   ├── useLocalStorage.js   # Loads/saves the whole app state
│   │   └── useHabitTracker.js   # All habit/month business logic
│   ├── utils/
│   │   ├── storage.js       # localStorage read/write + schema
│   │   ├── dateUtils.js     # Month/year parsing, day counts, leap years
│   │   ├── statistics.js    # Completion %, streaks, stats
│   │   ├── exportCSV.js     # CSV export + CSV import parsing
│   │   └── exportPDF.js     # PDF export
│   ├── styles/globals.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## How local storage works

Everything is stored under a single `localStorage` key
(`habit-tracker:data:v1`) as one JSON object:

```json
{
  "habitsOrder": ["Workout", "Reading"],
  "months": {
    "2026-07": { "Workout": { "1": true, "2": false }, "Reading": { "1": false } },
    "2026-08": {}
  },
  "lastOpened": { "month": 7, "year": 2026 },
  "hasConsented": true
}
```

`useLocalStorage` reads this once on load and writes it back automatically
on every state change, so no action needs an explicit save step. Each month
is stored independently under its own `YYYY-MM` key, so opening or clearing
one month never touches another. If the stored JSON is ever missing or
corrupted, the app falls back to a fresh, empty state instead of crashing.

## How exporting works

- **CSV**: one row per habit, one column per day of the month, plus a
  completion % column and a totals row. Downloaded as
  `HabitTracker_<Month>_<Year>.csv`.
- **PDF**: a formatted report with the month, summary statistics, and the
  full habit grid, generated with jsPDF. Downloaded as
  `HabitTracker_<Month>_<Year>.pdf`.

## How importing works

Importing reads a previously exported CSV, parses it with PapaParse, and
merges the habits and checkmarks into the currently open month — it adds any
new habit names to your list and fills in day values, without deleting
existing data or touching any other month.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build      # production build to dist/
npm run preview   # preview the production build locally
```

## Deployment

The build output in `dist/` is fully static (HTML/CSS/JS) and can be hosted
on any static host — Vercel, Netlify, GitHub Pages, Cloudflare Pages, or a
plain S3/Nginx bucket. Because everything runs client-side with no API keys
or server, there's no backend configuration needed at deploy time. The
included service worker (`public/sw.js`) and manifest (`public/manifest.json`)
make the deployed app installable and usable offline after the first load.

## Privacy

No network requests are made to store or sync your data. Your habits and
history stay in `localStorage` on the device and browser you used to enter
them. Clearing your browser's site data will remove them — export to CSV or
PDF first if you want a backup.
