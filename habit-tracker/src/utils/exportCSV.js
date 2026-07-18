import Papa from 'papaparse';
import { getDaysInMonth, getMonthName } from './dateUtils';
import { habitCompletionPct } from './statistics';

export function exportMonthToCSV(monthData, habitNames, year, month) {
  const totalDays = getDaysInMonth(year, month);
  const header = ['Habit', ...Array.from({ length: totalDays }, (_, i) => String(i + 1)), 'Completion %'];

  const rows = habitNames.map((habit) => {
    const dayValues = Array.from({ length: totalDays }, (_, i) => (monthData?.[habit]?.[i + 1] ? '1' : '0'));
    const pct = habitCompletionPct(monthData, habit, totalDays);
    return [habit, ...dayValues, `${pct}%`];
  });

  const totalsRow = ['Totals'];
  for (let day = 1; day <= totalDays; day++) {
    const count = habitNames.reduce((acc, habit) => acc + (monthData?.[habit]?.[day] ? 1 : 0), 0);
    totalsRow.push(String(count));
  }
  totalsRow.push('');

  const csv = Papa.unparse([header, ...rows, totalsRow]);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const filename = `HabitTracker_${getMonthName(month)}_${year}.csv`;
  downloadBlob(blob, filename);
}

// Returns { monthData, habitNames } parsed from a previously exported CSV,
// or throws a descriptive error for the caller to surface as a toast.
export function parseImportedCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      complete: (result) => {
        try {
          const rows = result.data.filter((r) => r.length > 1 && r[0] !== '');
          if (rows.length < 2) throw new Error('This file has no habit rows to import.');

          const header = rows[0];
          const dayColumnCount = header.length - 2; // minus "Habit" and "Completion %"
          if (dayColumnCount < 1) throw new Error('This file is missing daily columns.');

          const monthData = {};
          const habitNames = [];

          for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row[0] || row[0] === 'Totals') continue;
            const habitName = String(row[0]).trim();
            habitNames.push(habitName);
            monthData[habitName] = {};
            for (let day = 1; day <= dayColumnCount; day++) {
              const cell = row[day];
              monthData[habitName][day] = cell === '1' || cell === 1 || cell === true;
            }
          }

          if (habitNames.length === 0) throw new Error('No valid habits were found in this file.');

          resolve({ monthData, habitNames });
        } catch (err) {
          reject(err);
        }
      },
      error: (err) => reject(err)
    });
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
