import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import type { Todo } from "../../types/todo";

type TodoListProps = {
  todos: Todo[];
  onEdit: (id: string, text: string) => void;
  onRemove: (id: string) => void;
};

export function TodoList({ todos, onEdit, onRemove }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="text-sm text-zinc-500" aria-label="Empty todo list">
        No todos yet.
      </p>
    );
  }
  return (
    <ul aria-label="Todos" className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoRow
          key={todo.id}
          todo={todo}
          onEdit={onEdit}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}

type TodoRowProps = {
  todo: Todo;
  onEdit: (id: string, text: string) => void;
  onRemove: (id: string) => void;
};

export function TodoRow({ todo, onEdit, onRemove }: TodoRowProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const startEdit = () => {
    setDraft(todo.text);
    setEditing(true);
  };

  const cancel = () => {
    setDraft(todo.text);
    setEditing(false);
  };

  const save = () => {
    const next = draft.trim();
    if (!next) return;
    onEdit(todo.id, next);
    setEditing(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    save();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      cancel();
    }
  };

  if (editing) {
    return (
      <li className="flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2">
        <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-2">
          <label className="flex-1">
            <span className="sr-only">Edit todo</span>
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              className="w-full rounded-md border border-zinc-300 bg-white px-2 py-1 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500"
            />
          </label>
          <button
            type="submit"
            disabled={draft.trim().length === 0}
            className="rounded-md bg-zinc-900 px-3 py-1 text-xs font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save
          </button>
          <button
            type="button"
            onClick={cancel}
            className="rounded-md border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className="flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2">
      <button
        type="button"
        onClick={startEdit}
        className="flex-1 cursor-text text-left text-sm text-zinc-900 hover:text-zinc-700"
      >
        {todo.text}
      </button>
      <button
        type="button"
        aria-label={`Delete ${todo.text}`}
        onClick={() => onRemove(todo.id)}
        className="rounded-md border border-zinc-300 px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
      >
        Delete
      </button>
    </li>
  );
}
