import { useRef, useState } from 'react';
import { FiCheckSquare, FiMoon, FiDownload, FiUpload, FiTrash2, FiPlus } from 'react-icons/fi';
import SearchBar from './SearchBar';
import ExportMenu from './ExportMenu';

export default function Header({
  monthInput,
  yearInput,
  onMonthInputChange,
  onYearInputChange,
  onOpenMonth,
  searchValue,
  onSearchChange,
  onExportPDF,
  onExportCSV,
  onImportCSV,
  onClearMonth,
  onAddHabit
}) {
  const fileInputRef = useRef(null);
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 text-white">
              <FiCheckSquare size={16} />
            </div>
            <h1 className="text-base font-semibold tracking-tight text-ink-900">Habit Tracker</h1>
          </div>

          <div className="flex items-center gap-1.5 text-ink-300" title="Local storage only, no account, no server">
            <FiMoon size={13} />
            <span className="text-xs">Private &amp; offline</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form
            onSubmit={(e) => { e.preventDefault(); onOpenMonth(); }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={monthInput}
              onChange={(e) => onMonthInputChange(e.target.value)}
              placeholder="Month"
              aria-label="Month"
              className="w-24 rounded-lg border border-ink-100 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ink-900/10 focus:border-ink-300"
            />
            <input
              type="text"
              value={yearInput}
              onChange={(e) => onYearInputChange(e.target.value)}
              placeholder="Year"
              aria-label="Year"
              className="w-20 rounded-lg border border-ink-100 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ink-900/10 focus:border-ink-300"
            />
            <button
              type="submit"
              className="rounded-lg bg-ink-900 px-3 py-2 text-sm font-medium text-white hover:bg-ink-700 transition-colors whitespace-nowrap"
            >
              Open month
            </button>
          </form>

          <SearchBar value={searchValue} onChange={onSearchChange} />

          <div className="flex items-center gap-1.5 ml-auto">
            <button
              onClick={onAddHabit}
              className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50 transition-colors"
            >
              <FiPlus size={14} /> Add habit
            </button>

            <div className="relative">
              <button
                onClick={() => setExportOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50 transition-colors"
              >
                <FiDownload size={14} /> Export
              </button>
              {exportOpen && (
                <ExportMenu
                  onClose={() => setExportOpen(false)}
                  onExportPDF={onExportPDF}
                  onExportCSV={onExportCSV}
                />
              )}
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50 transition-colors"
            >
              <FiUpload size={14} /> Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onImportCSV(file);
                e.target.value = '';
              }}
            />

            <button
              onClick={onClearMonth}
              className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-2 text-sm font-medium text-ink-500 hover:bg-ink-50 hover:text-red-600 transition-colors"
            >
              <FiTrash2 size={14} /> Clear month
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
