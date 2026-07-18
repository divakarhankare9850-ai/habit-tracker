import { memo, useMemo } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import HabitRow from './HabitRow';
import { isToday, isWeekend, getWeekdayLabel } from '../utils/dateUtils';

function HabitTable({
  habits,
  monthData,
  year,
  month,
  totalDays,
  onToggle,
  onReorder,
  onRename,
  onDuplicate,
  onDelete
}) {
  const days = useMemo(() => Array.from({ length: totalDays }, (_, i) => i + 1), [totalDays]);

  function handleDragEnd(result) {
    if (!result.destination) return;
    if (result.destination.index === result.source.index) return;
    onReorder(result.source.index, result.destination.index);
  }

  return (
    <div className="rounded-xl border border-ink-100 bg-white overflow-hidden">
      <div className="overflow-x-auto">
        <DragDropContext onDragEnd={handleDragEnd}>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 top-0 z-20 bg-ink-50 border-b border-r border-ink-100 px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-ink-400 min-w-[200px]">
                  Habit
                </th>
                {days.map((day) => {
                  const today = isToday(year, month, day);
                  const weekend = isWeekend(year, month, day);
                  return (
                    <th
                      key={day}
                      className={`sticky top-0 z-10 border-b border-ink-100 px-1 py-2.5 text-center text-xs font-medium min-w-[34px] ${
                        today ? 'bg-ink-900 text-white' : weekend ? 'bg-ink-50 text-ink-400' : 'bg-ink-50 text-ink-400'
                      }`}
                    >
                      <div>{day}</div>
                      <div className="text-[9px] font-normal opacity-70">{getWeekdayLabel(year, month, day)[0]}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <Droppable droppableId="habit-rows">
              {(provided) => (
                <tbody ref={provided.innerRef} {...provided.droppableProps}>
                  {habits.map((habit, index) => (
                    <HabitRow
                      key={habit}
                      habit={habit}
                      index={index}
                      days={days}
                      monthData={monthData}
                      year={year}
                      month={month}
                      onToggle={onToggle}
                      onRename={onRename}
                      onDuplicate={onDuplicate}
                      onDelete={onDelete}
                    />
                  ))}
                  {provided.placeholder}
                </tbody>
              )}
            </Droppable>
          </table>
        </DragDropContext>
      </div>
    </div>
  );
}

export default memo(HabitTable);
