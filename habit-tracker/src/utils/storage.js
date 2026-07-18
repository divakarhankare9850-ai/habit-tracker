// storage.js
// A single localStorage key holds the entire app's data as one JSON object.
// Shape:
// {
//   habitsOrder: ["Workout", "Reading", ...],   // display order, shared across months
//   months: {
//     "2026-07": {
//       "Workout": { "1": true, "2": false, ... },
//       "Reading": { "1": false }
//     },
//     "2026-08": {}
//   },
//   lastOpened: { month: 7, year: 2026 },
//   hasConsented: true
// }

export const STORAGE_KEY = 'habit-tracker:data:v1';

const EMPTY_STATE = {
  habitsOrder: [],
  months: {},
  lastOpened: null,
  hasConsented: false
};

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_STATE };
    const parsed = JSON.parse(raw);
    // Defensive merge in case of a corrupt or partial object.
    return {
      habitsOrder: Array.isArray(parsed.habitsOrder) ? parsed.habitsOrder : [],
      months: parsed.months && typeof parsed.months === 'object' ? parsed.months : {},
      lastOpened: parsed.lastOpened || null,
      hasConsented: !!parsed.hasConsented
    };
  } catch (err) {
    console.error('Local storage appears corrupted, starting fresh.', err);
    return { ...EMPTY_STATE };
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    console.error('Failed to save to local storage.', err);
    return false;
  }
}

export function monthKey(year, month) {
  // month is 1-indexed
  return `${year}-${String(month).padStart(2, '0')}`;
}
