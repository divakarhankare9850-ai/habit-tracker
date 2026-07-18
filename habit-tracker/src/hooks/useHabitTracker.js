import { useCallback, useMemo, useRef, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { monthKey } from '../utils/storage';
import { currentMonthYear, getDaysInMonth } from '../utils/dateUtils';

export function useHabitTracker() {
  const [state, setState, isLoaded] = useLocalStorage();
  const [view, setView] = useState(() => currentMonthYear()); // { month, year } currently open
  const lastCheckboxAction = useRef(null); // for undo

  const key = monthKey(view.year, view.month);
  const habitsOrder = state?.habitsOrder ?? [];
  const monthData = state?.months?.[key] ?? {};
  const totalDays = getDaysInMonth(view.year, view.month);

  const openMonth = useCallback((month, year) => {
    setView({ month, year });
    setState((prev) => {
      const k = monthKey(year, month);
      if (prev.months[k]) return { ...prev, lastOpened: { month, year } };
      return {
        ...prev,
        months: { ...prev.months, [k]: {} },
        lastOpened: { month, year }
      };
    });
  }, [setState]);

  const addHabit = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return false;
    let added = false;
    setState((prev) => {
      if (prev.habitsOrder.includes(trimmed)) return prev;
      added = true;
      return { ...prev, habitsOrder: [...prev.habitsOrder, trimmed] };
    });
    return added;
  }, [setState]);

  const renameHabit = useCallback((oldName, newName) => {
    const trimmed = newName.trim();
    if (!trimmed || trimmed === oldName) return;
    setState((prev) => {
      if (prev.habitsOrder.includes(trimmed)) return prev;
      const newOrder = prev.habitsOrder.map((h) => (h === oldName ? trimmed : h));
      const newMonths = {};
      for (const [mKey, mData] of Object.entries(prev.months)) {
        const newMData = { ...mData };
        if (oldName in newMData) {
          newMData[trimmed] = newMData[oldName];
          delete newMData[oldName];
        }
        newMonths[mKey] = newMData;
      }
      return { ...prev, habitsOrder: newOrder, months: newMonths };
    });
  }, [setState]);

  const deleteHabit = useCallback((name) => {
    setState((prev) => {
      const newOrder = prev.habitsOrder.filter((h) => h !== name);
      const newMonths = {};
      for (const [mKey, mData] of Object.entries(prev.months)) {
        const newMData = { ...mData };
        delete newMData[name];
        newMonths[mKey] = newMData;
      }
      return { ...prev, habitsOrder: newOrder, months: newMonths };
    });
  }, [setState]);

  const duplicateHabit = useCallback((name) => {
    setState((prev) => {
      let copyName = `${name} copy`;
      let n = 2;
      while (prev.habitsOrder.includes(copyName)) {
        copyName = `${name} copy ${n}`;
        n += 1;
      }
      const idx = prev.habitsOrder.indexOf(name);
      const newOrder = [...prev.habitsOrder];
      newOrder.splice(idx + 1, 0, copyName);

      const newMonths = {};
      for (const [mKey, mData] of Object.entries(prev.months)) {
        const newMData = { ...mData };
        if (mData[name]) newMData[copyName] = { ...mData[name] };
        newMonths[mKey] = newMData;
      }
      return { ...prev, habitsOrder: newOrder, months: newMonths };
    });
  }, [setState]);

  const reorderHabits = useCallback((sourceIndex, destIndex) => {
    setState((prev) => {
      const newOrder = Array.from(prev.habitsOrder);
      const [moved] = newOrder.splice(sourceIndex, 1);
      newOrder.splice(destIndex, 0, moved);
      return { ...prev, habitsOrder: newOrder };
    });
  }, [setState]);

  const sortHabits = useCallback((mode) => {
    setState((prev) => {
      const newOrder = [...prev.habitsOrder];
      if (mode === 'alphabetical') {
        newOrder.sort((a, b) => a.localeCompare(b));
      } else if (mode === 'completion') {
        const mData = prev.months[key] ?? {};
        newOrder.sort((a, b) => {
          const pctA = completionPct(mData, a, totalDays);
          const pctB = completionPct(mData, b, totalDays);
          return pctB - pctA;
        });
      }
      return { ...prev, habitsOrder: newOrder };
    });
  }, [setState, key, totalDays]);

  const toggleCheckbox = useCallback((habit, day) => {
    setState((prev) => {
      const mData = prev.months[key] ?? {};
      const habitData = mData[habit] ?? {};
      const prevValue = !!habitData[day];
      lastCheckboxAction.current = { key, habit, day, prevValue };
      const newHabitData = { ...habitData, [day]: !prevValue };
      const newMData = { ...mData, [habit]: newHabitData };
      return { ...prev, months: { ...prev.months, [key]: newMData } };
    });
  }, [setState, key]);

  const undoLastCheckbox = useCallback(() => {
    const action = lastCheckboxAction.current;
    if (!action) return false;
    setState((prev) => {
      const mData = prev.months[action.key] ?? {};
      const habitData = mData[action.habit] ?? {};
      const newHabitData = { ...habitData, [action.day]: action.prevValue };
      const newMData = { ...mData, [action.habit]: newHabitData };
      return { ...prev, months: { ...prev.months, [action.key]: newMData } };
    });
    lastCheckboxAction.current = null;
    return true;
  }, [setState]);

  const clearCurrentMonth = useCallback(() => {
    setState((prev) => ({ ...prev, months: { ...prev.months, [key]: {} } }));
  }, [setState, key]);

  const deleteAllData = useCallback(() => {
    setState((prev) => ({ ...prev, habitsOrder: [], months: {} }));
  }, [setState]);

  const copyPreviousMonth = useCallback(() => {
    setState((prev) => {
      let prevMonth = view.month - 1;
      let prevYear = view.year;
      if (prevMonth < 1) { prevMonth = 12; prevYear -= 1; }
      const prevKey = monthKey(prevYear, prevMonth);
      const prevData = prev.months[prevKey];
      if (!prevData) return prev;
      return { ...prev, months: { ...prev.months, [key]: JSON.parse(JSON.stringify(prevData)) } };
    });
  }, [setState, key, view]);

  const importCSVData = useCallback((importedMonthData, importedHabitNames) => {
    setState((prev) => {
      const mergedOrder = [...prev.habitsOrder];
      for (const h of importedHabitNames) {
        if (!mergedOrder.includes(h)) mergedOrder.push(h);
      }
      const existingMData = prev.months[key] ?? {};
      const mergedMData = { ...existingMData };
      for (const [habit, days] of Object.entries(importedMonthData)) {
        mergedMData[habit] = { ...(mergedMData[habit] ?? {}), ...days };
      }
      return {
        ...prev,
        habitsOrder: mergedOrder,
        months: { ...prev.months, [key]: mergedMData }
      };
    });
  }, [setState, key]);

  const setConsented = useCallback(() => {
    setState((prev) => ({ ...prev, hasConsented: true }));
  }, [setState]);

  return {
    isLoaded,
    view,
    habitsOrder,
    monthData,
    totalDays,
    hasConsented: !!state?.hasConsented,
    openMonth,
    addHabit,
    renameHabit,
    deleteHabit,
    duplicateHabit,
    reorderHabits,
    sortHabits,
    toggleCheckbox,
    undoLastCheckbox,
    clearCurrentMonth,
    deleteAllData,
    copyPreviousMonth,
    importCSVData,
    setConsented
  };
}

function completionPct(monthData, habit, totalDays) {
  if (totalDays === 0) return 0;
  let done = 0;
  for (let day = 1; day <= totalDays; day++) {
    if (monthData?.[habit]?.[day]) done += 1;
  }
  return (done / totalDays) * 100;
}
