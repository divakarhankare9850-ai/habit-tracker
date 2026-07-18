import { memo, useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { FiMoreVertical, FiEdit2, FiCopy, FiTrash2, FiMenu } from 'react-icons/fi';
import { habitCompletionPct } from '../utils/statistics';
import { isToday, isWeekend } from '../utils/dateUtils';

function HabitRow({
  habit,
  index,
  days,
  monthData,
  year,
  month,
  onToggle,
  onRename,
  onDuplicate,
  onDelete
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pct = habitCompletionPct(monthData, habit, days.length);

  return (
    <Draggable draggableId={habit} index={index}>
      {(provided, snapshot) => (
        <tr
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`group ${snapshot.isDragging ? 'bg-ink-50 shadow-card' : ''}`}
        >
          <td className="sticky left-0 z-10 bg-white group-hover:bg-ink-50 border-b border-r border-ink-100 px-3 py-2.5 min-w-[200px] max-w-[220px]">
            <div className="flex items-center gap-2">
              <span
                {...provided.dragHandleProps}
                className="cursor-grab text-ink-200 hover:text-ink-400 shrink-0"
                aria-label={`Reorder ${habit}`}
              >
                <FiMenu size={13} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium text-ink-800">{habit}</div>
                <div className="mt-1 w-32">
                  <ProgressMini percent={pct} />
                </div>
              </div>
              <div className="relative shrink-0">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-label={`Options for ${habit}`}
                  className="text-ink-300 hover:text-ink-600 p-1 rounded"
                >
                  <FiMoreVertical size={14} />
                </button>
                {menuOpen && (
                  <RowMenu
                    onClose={() => setMenuOpen(false)}
                    onRename={() => onRename(habit)}
                    onDuplicate={() => onDuplicate(habit)}
                    onDelete={() => onDelete(habit)}
                  />
                )}
              </div>
            </div>
          </td>

          {days.map((day) => {
            const checked = !!monthData?.[habit]?.[day];
            const today = isToday(year, month, day);
            const weekend = isWeekend(year, month, day);
            return (
              <td
                key={day}
                className={`border-b border-ink-100 text-center px-0 py-2.5 ${
                  today ? 'bg-ink-50' : weekend ? 'bg-ink-50/50' : ''
                }`}
              >
                <button
                  role="checkbox"
                  aria-checked={checked}
                  aria-label={`${habit}, day ${day}`}
                  onClick={() => onToggle(habit, day)}
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-md border transition-all ${
                    checked
                      ? 'bg-ink-900 border-ink-900 animate-popCheck'
                      : 'border-ink-200 hover:border-ink-400'
                  }`}
                >
                  {checked && (
                    <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8.5L6.5 12L13 4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </td>
            );
          })}
        </tr>
      )}
    </Draggable>
  );
}

function ProgressMini({ percent }) {
  return (
    <div className="h-1 w-full rounded-full bg-ink-100 overflow-hidden">
      <div className="h-1 rounded-full bg-ink-400 transition-all" style={{ width: `${percent}%` }} />
    </div>
  );
}

function RowMenu({ onClose, onRename, onDuplicate, onDelete }) {
  return (
    <div
      onMouseLeave={onClose}
      className="absolute right-0 top-full mt-1 w-36 rounded-lg border border-ink-100 bg-white shadow-card py-1 z-20 animate-scaleIn"
    >
      <button onClick={() => { onRename(); onClose(); }} className="flex w-full items-center gap-2 px-3 py-1.5 text-xs text-ink-700 hover:bg-ink-50">
        <FiEdit2 size={12} /> Rename
      </button>
      <button onClick={() => { onDuplicate(); onClose(); }} className="flex w-full items-center gap-2 px-3 py-1.5 text-xs text-ink-700 hover:bg-ink-50">
        <FiCopy size={12} /> Duplicate
      </button>
      <button onClick={() => { onDelete(); onClose(); }} className="flex w-full items-center gap-2 px-3 py-1.5 text-xs text-red-600 hover:bg-ink-50">
        <FiTrash2 size={12} /> Delete
      </button>
    </div>
  );
}

export default memo(HabitRow);
