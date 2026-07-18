import { FiTarget } from 'react-icons/fi';

export default function EmptyState({ onAddFirst }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4 animate-fadeIn">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-100 text-ink-400 mb-5">
        <FiTarget size={28} />
      </div>
      <h3 className="text-base font-semibold text-ink-900">No habits yet</h3>
      <p className="mt-1 text-sm text-ink-400 max-w-xs">
        Add your first habit to start tracking your days. Everything saves automatically.
      </p>
      <button
        onClick={onAddFirst}
        className="mt-5 rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-700 transition-colors"
      >
        Add first habit
      </button>
    </div>
  );
}
