'use client';

import { useState, useRef, useEffect } from 'react';
import { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const editRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && editRef.current) {
      editRef.current.focus();
      editRef.current.select();
    }
  }, [isEditing]);

  const handleEdit = () => {
    onEdit(todo.id, editValue);
    setIsEditing(false);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditValue(todo.text);
      setIsEditing(false);
    }
  };

  const handleDoubleClick = () => {
    setEditValue(todo.text);
    setIsEditing(true);
  };

  return (
    <li
      className={`group flex items-center gap-3 px-5 py-4 transition-colors hover:bg-gray-50/80 ${
        todo.completed ? 'opacity-70' : ''
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
        className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-1"
        style={{
          borderColor: todo.completed ? '#8b5cf6' : '#d1d5db',
          background: todo.completed
            ? 'linear-gradient(135deg, #8b5cf6, #6366f1)'
            : 'transparent',
        }}
      >
        {todo.completed && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3 h-3"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      {/* Text / Edit Input */}
      {isEditing ? (
        <input
          ref={editRef}
          type="text"
          value={editValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
          onKeyDown={handleEditKeyDown}
          onBlur={handleEdit}
          className="flex-1 text-gray-700 text-base bg-white border border-purple-300 rounded-lg px-3 py-1 outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
          aria-label="Edit todo"
        />
      ) : (
        <span
          onDoubleClick={handleDoubleClick}
          className={`flex-1 text-base cursor-default select-none transition-all ${
            todo.completed
              ? 'line-through text-gray-400'
              : 'text-gray-700'
          }`}
          title="Double-click to edit"
        >
          {todo.text}
        </span>
      )}

      {/* Delete button */}
      {!isEditing && (
        <button
          onClick={() => onDelete(todo.id)}
          aria-label={`Delete "${todo.text}"`}
          className="flex-shrink-0 w-7 h-7 text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 focus:opacity-100 flex items-center justify-center rounded-full hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-300 transition-all"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </li>
  );
}
