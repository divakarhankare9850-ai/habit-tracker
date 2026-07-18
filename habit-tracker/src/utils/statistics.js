import { getDaysInMonth, isToday } from './dateUtils';

// monthData shape: { [habitName]: { [day]: boolean } }
export function computeStats(monthData, habitNames, year, month) {
  const totalDays = getDaysInMonth(year, month);
  const totalHabits = habitNames.length;

  let totalChecks = 0;
  let possibleChecks = totalHabits * totalDays;
  let completedDays = 0;
  let todayChecks = 0;

  for (let day = 1; day <= totalDays; day++) {
    let allDoneToday = totalHabits > 0;
    for (const habit of habitNames) {
      const done = !!monthData?.[habit]?.[day];
      if (done) totalChecks += 1;
      if (!done) allDoneToday = false;
      if (isToday(year, month, day) && done) todayChecks += 1;
    }
    if (allDoneToday) completedDays += 1;
  }

  const monthlyCompletionPct = possibleChecks > 0 ? Math.round((totalChecks / possibleChecks) * 100) : 0;
  const todayCompletionPct = totalHabits > 0 ? Math.round((todayChecks / totalHabits) * 100) : 0;

  const { current, longest } = computeStreaks(monthData, habitNames, totalDays);

  return {
    totalHabits,
    todayCompletionPct,
    monthlyCompletionPct,
    completedDays,
    currentStreak: current,
    longestStreak: longest,
    totalChecks
  };
}

// A "streak day" is a day where every habit was completed.
function computeStreaks(monthData, habitNames, totalDays) {
  if (habitNames.length === 0) return { current: 0, longest: 0 };

  const dayComplete = [];
  for (let day = 1; day <= totalDays; day++) {
    const allDone = habitNames.every((habit) => !!monthData?.[habit]?.[day]);
    dayComplete.push(allDone);
  }

  let longest = 0;
  let running = 0;
  for (const done of dayComplete) {
    running = done ? running + 1 : 0;
    longest = Math.max(longest, running);
  }

  let current = 0;
  for (let i = dayComplete.length - 1; i >= 0; i--) {
    if (dayComplete[i]) current += 1;
    else break;
  }

  return { current, longest };
}

export function habitCompletionPct(monthData, habit, totalDays) {
  if (totalDays === 0) return 0;
  let done = 0;
  for (let day = 1; day <= totalDays; day++) {
    if (monthData?.[habit]?.[day]) done += 1;
  }
  return Math.round((done / totalDays) * 100);
}
