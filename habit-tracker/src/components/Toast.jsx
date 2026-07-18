import { useEffect } from 'react';
import { FiCheckCircle, FiXCircle, FiInfo } from 'react-icons/fi';

const ICONS = {
  success: FiCheckCircle,
  error: FiXCircle,
  info: FiInfo
};

export function ToastContainer({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-xs w-full"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3200);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const Icon = ICONS[toast.type] || ICONS.info;

  return (
    <div className="flex items-start gap-2.5 rounded-xl bg-ink-900 text-white shadow-modal px-4 py-3 animate-slideUp">
      <Icon size={16} className="mt-0.5 shrink-0 text-ink-200" />
      <p className="text-sm leading-snug">{toast.message}</p>
    </div>
  );
}
