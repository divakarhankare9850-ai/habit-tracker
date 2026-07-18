import jsPDF from 'jspdf';
import { getDaysInMonth, getMonthName } from './dateUtils';
import { computeStats, habitCompletionPct } from './statistics';

export function exportMonthToPDF(monthData, habitNames, year, month) {
  const totalDays = getDaysInMonth(year, month);
  const stats = computeStats(monthData, habitNames, year, month);

  const doc = new jsPDF({ orientation: totalDays > 26 ? 'landscape' : 'portrait', unit: 'pt' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 32;
  let cursorY = 40;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('Habit Tracker Report', marginX, cursorY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  cursorY += 20;
  doc.text(`${getMonthName(month)} ${year}`, marginX, cursorY);

  cursorY += 24;
  doc.setFontSize(10);
  const statLines = [
    `Total Habits: ${stats.totalHabits}`,
    `Monthly Completion: ${stats.monthlyCompletionPct}%`,
    `Completed Days: ${stats.completedDays}`,
    `Current Streak: ${stats.currentStreak}`,
    `Longest Streak: ${stats.longestStreak}`,
    `Total Checkmarks: ${stats.totalChecks}`
  ];
  statLines.forEach((line, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    doc.text(line, marginX + col * ((pageWidth - marginX * 2) / 3), cursorY + row * 16);
  });
  cursorY += 16 * Math.ceil(statLines.length / 3) + 16;

  // Table
  const colHabitWidth = 110;
  const tableWidth = pageWidth - marginX * 2;
  const dayColWidth = (tableWidth - colHabitWidth - 50) / totalDays;
  const rowHeight = 16;

  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  let x = marginX;
  doc.text('Habit', x, cursorY);
  x += colHabitWidth;
  for (let day = 1; day <= totalDays; day++) {
    doc.text(String(day), x + dayColWidth / 2, cursorY, { align: 'center' });
    x += dayColWidth;
  }
  doc.text('%', x + 10, cursorY);

  doc.setFont('helvetica', 'normal');
  cursorY += 10;
  doc.setLineWidth(0.5);
  doc.line(marginX, cursorY - 6, pageWidth - marginX, cursorY - 6);

  habitNames.forEach((habit) => {
    if (cursorY > doc.internal.pageSize.getHeight() - 40) {
      doc.addPage();
      cursorY = 40;
    }
    let cx = marginX;
    doc.text(truncate(habit, 20), cx, cursorY);
    cx += colHabitWidth;
    for (let day = 1; day <= totalDays; day++) {
      const done = !!monthData?.[habit]?.[day];
      doc.text(done ? 'X' : '-', cx + dayColWidth / 2, cursorY, { align: 'center' });
      cx += dayColWidth;
    }
    const pct = habitCompletionPct(monthData, habit, totalDays);
    doc.text(`${pct}%`, cx + 10, cursorY);
    cursorY += rowHeight;
  });

  cursorY += 20;
  doc.setFontSize(8);
  doc.setTextColor(120);
  doc.text('Generated locally in your browser. No data leaves your device.', marginX, doc.internal.pageSize.getHeight() - 20);

  const filename = `HabitTracker_${getMonthName(month)}_${year}.pdf`;
  doc.save(filename);
}

function truncate(str, max) {
  return str.length > max ? `${str.slice(0, max - 1)}…` : str;
}
