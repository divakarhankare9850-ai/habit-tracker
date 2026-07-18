import { memo } from 'react';
import { FiList, FiCheckSquare, FiTrendingUp, FiCalendar, FiZap, FiAward, FiHash } from 'react-icons/fi';

const CARD_DEFS = [
  { key: 'totalHabits', label: 'Total Habits', icon: FiList, suffix: '' },
  { key: 'todayCompletionPct', label: "Today's Completion", icon: FiCheckSquare, suffix: '%' },
  { key: 'monthlyCompletionPct', label: 'Monthly Completion', icon: FiTrendingUp, suffix: '%' },
  { key: 'completedDays', label: 'Completed Days', icon: FiCalendar, suffix: '' },
  { key: 'currentStreak', label: 'Current Streak', icon: FiZap, suffix: ' d' },
  { key: 'longestStreak', label: 'Longest Streak', icon: FiAward, suffix: ' d' },
  { key: 'totalChecks', label: 'Total Checkmarks', icon: FiHash, suffix: '' }
];

function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
      {CARD_DEFS.map(({ key, label, icon: Icon, suffix }) => (
        <div
          key={key}
          className="rounded-xl border border-ink-100 bg-white p-4 shadow-soft hover:shadow-card transition-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <Icon size={15} className="text-ink-300" />
          </div>
          <div className="text-xl font-semibold text-ink-900 tabular-nums">
            {stats[key]}{suffix}
          </div>
          <div className="mt-0.5 text-xs text-ink-400">{label}</div>
        </div>
      ))}
    </div>
  );
}

export default memo(StatsCards);
