'use client';

import { Todo, FilterType } from '@/types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  filter: FilterType;
}

export default function TodoList({ todos, onToggle, onDelete, onEdit, filter }: TodoListProps) {
  if (todos.length === 0) {
    const emptyMessages: Record<FilterType, string> = {
      all: 'No todos yet! Add one above.',
      active: 'No active todos. Great job!',
      completed: 'No completed todos yet.',
    };

    return (
      <div className="py-16 text-center">
        <div className="text-6xl mb-4">
          {filter === 'completed' ? '🎉' : filter === 'active' ? '✅' : '📝'}
        </div>
        <p className="text-gray-400 font-medium">{emptyMessages[filter]}</p>
      </div>
    );
  }

  return (
    <ul role="list" className="divide-y divide-gray-50">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
