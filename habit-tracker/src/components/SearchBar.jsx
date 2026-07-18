import { FiSearch, FiX } from 'react-icons/fi';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:w-64">
      <FiSearch size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search habits…"
        aria-label="Search habits"
        className="w-full rounded-lg border border-ink-100 bg-white py-2 pl-9 pr-8 text-sm text-ink-900 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-900/10 focus:border-ink-300 transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-600"
        >
          <FiX size={14} />
        </button>
      )}
    </div>
  );
}
