import { FiShield } from 'react-icons/fi';

export default function PermissionModal({ onContinue, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-modal p-7 animate-scaleIn">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-white mb-4">
          <FiShield size={20} />
        </div>
        <h2 className="text-lg font-semibold text-ink-900">Everything stays on this device</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Your habit data is stored locally in this browser only. Nothing is uploaded to any
          server, and no account is required. Clearing your browser data will remove it, and
          exporting lets you keep a copy elsewhere.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg px-4 py-2 text-sm font-medium text-ink-500 hover:bg-ink-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onContinue}
            className="rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-700 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
