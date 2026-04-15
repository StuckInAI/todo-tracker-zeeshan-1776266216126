'use client';

import { FilterType } from '@/types/todo';

interface TodoFooterProps {
  activeCount: number;
  completedCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
}

export default function TodoFooter({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoFooterProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  return (
    <div className="flex items-center justify-between px-5 py-3 bg-gray-50 border-t border-gray-100 text-sm flex-wrap gap-2">
      {/* Item count */}
      <span className="text-gray-400 font-medium min-w-max">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>

      {/* Filter buttons */}
      <div className="flex items-center gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 ${
              filter === f.value
                ? 'bg-purple-100 text-purple-700 border border-purple-200'
                : 'text-gray-400 hover:text-gray-600 border border-transparent hover:border-gray-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Clear completed */}
      {completedCount > 0 ? (
        <button
          onClick={onClearCompleted}
          className="text-gray-400 hover:text-red-400 text-xs font-medium transition-colors focus:outline-none focus:underline min-w-max"
        >
          Clear completed ({completedCount})
        </button>
      ) : (
        <span className="min-w-max text-xs text-transparent select-none">placeholder</span>
      )}
    </div>
  );
}
