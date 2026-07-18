import { getDaysInMonth as dfGetDaysInMonth } from 'date-fns';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Accepts "July", "jul", "7", "07" and returns a 1-indexed month number or null.
export function parseMonthInput(input) {
  if (input === null || input === undefined || input === '') return null;
  const trimmed = String(input).trim();

  const asNumber = Number(trimmed);
  if (!Number.isNaN(asNumber) && Number.isInteger(asNumber)) {
    if (asNumber >= 1 && asNumber <= 12) return asNumber;
    return null;
  }

  const lower = trimmed.toLowerCase();
  const index = MONTH_NAMES.findIndex(
    (name) => name.toLowerCase() === lower || name.toLowerCase().startsWith(lower)
  );
  return index === -1 ? null : index + 1;
}

export function parseYearInput(input) {
  const asNumber = Number(String(input).trim());
  if (!Number.isInteger(asNumber)) return null;
  if (asNumber < 1970 || asNumber > 2200) return null;
  return asNumber;
}

export function getMonthName(month) {
  return MONTH_NAMES[month - 1] || '';
}

export function getDaysInMonth(year, month) {
  // month is 1-indexed
  return dfGetDaysInMonth(new Date(year, month - 1, 1));
}

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function isToday(year, month, day) {
  const now = new Date();
  return now.getFullYear() === year && now.getMonth() + 1 === month && now.getDate() === day;
}

export function isWeekend(year, month, day) {
  const d = new Date(year, month - 1, day);
  const dow = d.getDay();
  return dow === 0 || dow === 6;
}

export function getWeekdayLabel(year, month, day) {
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString('en-US', { weekday: 'short' });
}

export function currentMonthYear() {
  const now = new Date();
  return { month: now.getMonth() + 1, year: now.getFullYear() };
}
