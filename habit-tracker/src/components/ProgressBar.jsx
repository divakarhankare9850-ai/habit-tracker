export default function ProgressBar({ percent, size = 'md' }) {
  const clamped = Math.max(0, Math.min(100, percent));
  const height = size === 'sm' ? 'h-1.5' : 'h-2';

  return (
    <div className="flex items-center gap-2 w-full">
      <div className={`flex-1 rounded-full bg-ink-100 ${height} overflow-hidden`}>
        <div
          className={`${height} rounded-full bg-ink-900 transition-all duration-300 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      <span className="text-xs font-medium text-ink-400 tabular-nums w-9 text-right">
        {clamped}%
      </span>
    </div>
  );
}
