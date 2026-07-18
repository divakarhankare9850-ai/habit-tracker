import { useState } from 'react';

export default function AddHabitModal({ onAdd, onClose }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Give the habit a name.');
      return;
    }
    const ok = onAdd(name);
    if (!ok) {
      setError('A habit with that name already exists.');
      return;
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl bg-white shadow-modal p-6 animate-scaleIn"
      >
        <h2 className="text-base font-semibold text-ink-900">Add a habit</h2>
        <input
          autoFocus
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(''); }}
          placeholder="e.g. Morning run"
          className="mt-4 w-full rounded-lg border border-ink-100 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ink-900/10 focus:border-ink-300"
        />
        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-ink-500 hover:bg-ink-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-700"
          >
            Add habit
          </button>
        </div>
      </form>
    </div>
  );
}
