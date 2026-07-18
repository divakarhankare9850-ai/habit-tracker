import { useCallback, useEffect, useMemo, useState } from 'react';
import { FiCopy, FiTrash } from 'react-icons/fi';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import HabitTable from './components/HabitTable';
import AddHabitModal from './components/AddHabitModal';
import EditHabitModal from './components/EditHabitModal';
import DeleteConfirmation from './components/DeleteConfirmation';
import PermissionModal from './components/PermissionModal';
import EmptyState from './components/EmptyState';
import LoadingSkeleton from './components/LoadingSkeleton';
import { ToastContainer } from './components/Toast';
import { useHabitTracker } from './hooks/useHabitTracker';
import { computeStats } from './utils/statistics';
import { parseMonthInput, parseYearInput, getMonthName } from './utils/dateUtils';
import { exportMonthToCSV, parseImportedCSV } from './utils/exportCSV';
import { exportMonthToPDF } from './utils/exportPDF';

let toastIdCounter = 0;

export default function App() {
  const tracker = useHabitTracker();
  const {
    isLoaded, view, habitsOrder, monthData, totalDays, hasConsented,
    openMonth, addHabit, renameHabit, deleteHabit, duplicateHabit,
    reorderHabits, sortHabits, toggleCheckbox, undoLastCheckbox,
    clearCurrentMonth, deleteAllData, copyPreviousMonth, importCSVData, setConsented
  } = tracker;

  const [monthInput, setMonthInput] = useState(String(view.month));
  const [yearInput, setYearInput] = useState(String(view.year));
  const [search, setSearch] = useState('');
  const [toasts, setToasts] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [deletingHabit, setDeletingHabit] = useState(null);
  const [confirmClearMonth, setConfirmClearMonth] = useState(false);
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);

  const pushToast = useCallback((message, type = 'success') => {
    toastIdCounter += 1;
    const id = toastIdCounter;
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    setMonthInput(String(view.month));
    setYearInput(String(view.year));
  }, [view.month, view.year]);

  useEffect(() => {
    function handleKeyDown(e) {
      const meta = e.ctrlKey || e.metaKey;
      if (meta && e.key.toLowerCase() === 's') {
        e.preventDefault();
        pushToast('Everything is already saved.', 'info');
      }
      if (meta && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        const undone = undoLastCheckbox();
        if (undone) pushToast('Last checkbox change undone.', 'info');
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pushToast, undoLastCheckbox]);

  const stats = useMemo(
    () => computeStats(monthData, habitsOrder, view.year, view.month),
    [monthData, habitsOrder, view.year, view.month]
  );

  const filteredHabits = useMemo(() => {
    if (!search.trim()) return habitsOrder;
    const lower = search.toLowerCase();
    return habitsOrder.filter((h) => h.toLowerCase().includes(lower));
  }, [habitsOrder, search]);

  function handleOpenMonth() {
    const month = parseMonthInput(monthInput);
    const year = parseYearInput(yearInput);
    if (!month) { pushToast('Enter a valid month, like "July" or 7.', 'error'); return; }
    if (!year) { pushToast('Enter a valid year, like 2026.', 'error'); return; }
    openMonth(month, year);
    pushToast(`Opened ${getMonthName(month)} ${year}.`);
  }

  function handleAddHabit(name) {
    const ok = addHabit(name);
    if (ok) pushToast('Habit added.');
    return ok;
  }

  function handleRename(oldName, newName) {
    renameHabit(oldName, newName);
    pushToast('Habit updated.');
  }

  function handleDuplicate(name) {
    duplicateHabit(name);
    pushToast('Habit duplicated.');
  }

  function handleDeleteConfirmed() {
    if (!deletingHabit) return;
    deleteHabit(deletingHabit);
    pushToast('Habit deleted.');
  }

  function handleExportCSV() {
    if (habitsOrder.length === 0) { pushToast('Add a habit before exporting.', 'error'); return; }
    exportMonthToCSV(monthData, habitsOrder, view.year, view.month);
    pushToast('Export complete.');
  }

  function handleExportPDF() {
    if (habitsOrder.length === 0) { pushToast('Add a habit before exporting.', 'error'); return; }
    exportMonthToPDF(monthData, habitsOrder, view.year, view.month);
    pushToast('Export complete.');
  }

  async function handleImportCSV(file) {
    try {
      const { monthData: importedData, habitNames } = await parseImportedCSV(file);
      importCSVData(importedData, habitNames);
      pushToast('Import successful.');
    } catch (err) {
      pushToast(err.message || 'Could not read that CSV file.', 'error');
    }
  }

  if (!isLoaded) return <LoadingSkeleton />;

  if (!hasConsented) {
    return (
      <>
        <PermissionModal
          onContinue={setConsented}
          onCancel={() => pushToast('You can continue whenever you\u2019re ready.', 'info')}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-ink-50">
      <Header
        monthInput={monthInput}
        yearInput={yearInput}
        onMonthInputChange={setMonthInput}
        onYearInputChange={setYearInput}
        onOpenMonth={handleOpenMonth}
        searchValue={search}
        onSearchChange={setSearch}
        onExportPDF={handleExportPDF}
        onExportCSV={handleExportCSV}
        onImportCSV={handleImportCSV}
        onClearMonth={() => setConfirmClearMonth(true)}
        onAddHabit={() => setShowAddModal(true)}
      />

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-lg font-semibold text-ink-900">
            {getMonthName(view.month)} {view.year}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => sortHabits('alphabetical')}
              className="rounded-lg border border-ink-100 px-3 py-1.5 text-xs font-medium text-ink-500 hover:bg-white"
            >
              Sort A–Z
            </button>
            <button
              onClick={() => sortHabits('completion')}
              className="rounded-lg border border-ink-100 px-3 py-1.5 text-xs font-medium text-ink-500 hover:bg-white"
            >
              Sort by completion
            </button>
            <button
              onClick={() => { copyPreviousMonth(); pushToast('Copied previous month\u2019s habits.'); }}
              className="flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-1.5 text-xs font-medium text-ink-500 hover:bg-white"
            >
              <FiCopy size={12} /> Copy previous month
            </button>
          </div>
        </div>

        <StatsCards stats={stats} />

        {habitsOrder.length === 0 ? (
          <EmptyState onAddFirst={() => setShowAddModal(true)} />
        ) : (
          <HabitTable
            habits={filteredHabits}
            monthData={monthData}
            year={view.year}
            month={view.month}
            totalDays={totalDays}
            onToggle={toggleCheckbox}
            onReorder={reorderHabits}
            onRename={(habit) => setEditingHabit(habit)}
            onDuplicate={handleDuplicate}
            onDelete={(habit) => setDeletingHabit(habit)}
          />
        )}

        <div className="flex justify-end">
          <button
            onClick={() => setConfirmDeleteAll(true)}
            className="flex items-center gap-1.5 text-xs font-medium text-ink-300 hover:text-red-600"
          >
            <FiTrash size={12} /> Delete all local data
          </button>
        </div>
      </main>

      {showAddModal && (
        <AddHabitModal onAdd={handleAddHabit} onClose={() => setShowAddModal(false)} />
      )}

      {editingHabit && (
        <EditHabitModal
          habitName={editingHabit}
          onRename={handleRename}
          onClose={() => setEditingHabit(null)}
        />
      )}

      {deletingHabit && (
        <DeleteConfirmation
          title="Delete this habit?"
          message={`"${deletingHabit}" and its history in every month will be removed. This can\u2019t be undone.`}
          onConfirm={handleDeleteConfirmed}
          onClose={() => setDeletingHabit(null)}
        />
      )}

      {confirmClearMonth && (
        <DeleteConfirmation
          title="Clear this month?"
          message={`All checkmarks for ${getMonthName(view.month)} ${view.year} will be cleared. Habits themselves are kept.`}
          confirmLabel="Clear month"
          onConfirm={() => { clearCurrentMonth(); pushToast('Month cleared.'); }}
          onClose={() => setConfirmClearMonth(false)}
        />
      )}

      {confirmDeleteAll && (
        <DeleteConfirmation
          title="Delete all local data?"
          message="Every habit and every month of history stored on this device will be permanently removed."
          confirmLabel="Delete everything"
          onConfirm={() => { deleteAllData(); pushToast('All local data deleted.'); }}
          onClose={() => setConfirmDeleteAll(false)}
        />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
