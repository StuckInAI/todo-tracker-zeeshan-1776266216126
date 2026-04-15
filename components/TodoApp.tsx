'use client';

import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { FilterType } from '@/types/todo';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import TodoFooter from './TodoFooter';

export default function TodoApp() {
  const {
    todos,
    hydrated,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    editTodo,
    activeCount,
    completedCount,
  } = useTodos();

  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white tracking-widest uppercase mb-2 drop-shadow-lg">
            todos
          </h1>
          <p className="text-purple-200 text-sm font-medium tracking-wide">
            Stay organized, stay productive
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          {/* Input */}
          <TodoInput onAdd={addTodo} />

          {/* List */}
          {!hydrated ? (
            <div className="py-16 text-center text-gray-400">
              <div className="inline-block w-6 h-6 border-2 border-purple-300 border-t-purple-600 rounded-full animate-spin" />
            </div>
          ) : (
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
              filter={filter}
            />
          )}

          {/* Footer */}
          {hydrated && todos.length > 0 && (
            <TodoFooter
              activeCount={activeCount}
              completedCount={completedCount}
              filter={filter}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
            />
          )}
        </div>

        <p className="text-center text-purple-300 text-xs mt-6">
          Double-click a todo to edit &bull; Data saved locally
        </p>
      </div>
    </div>
  );
}
