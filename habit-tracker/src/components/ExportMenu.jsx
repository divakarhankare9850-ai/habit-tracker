import { useEffect, useRef } from 'react';
import { FiFileText, FiTable } from 'react-icons/fi';

export default function ExportMenu({ onClose, onExportPDF, onExportCSV }) {
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="absolute right-0 mt-2 w-44 rounded-lg border border-ink-100 bg-white shadow-card py-1 animate-scaleIn z-50"
    >
      <button
        onClick={() => { onExportPDF(); onClose(); }}
        className="flex w-full items-center gap-2 px-3 py-2 text-sm text-ink-700 hover:bg-ink-50"
      >
        <FiFileText size={14} /> Export as PDF
      </button>
      <button
        onClick={() => { onExportCSV(); onClose(); }}
        className="flex w-full items-center gap-2 px-3 py-2 text-sm text-ink-700 hover:bg-ink-50"
      >
        <FiTable size={14} /> Export as CSV
      </button>
    </div>
  );
}
