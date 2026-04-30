import type { Todo } from "../../types/todo";
import { seedTodos } from "./fixtures";

type TodoListProps = {
  todos?: Todo[];
};

export function TodoList({ todos = seedTodos }: TodoListProps) {
  return (
    <ul aria-label="Todos" className="flex flex-col gap-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex items-center gap-3 rounded-md border border-zinc-200 bg-white px-3 py-2"
        >
          <input
            type="checkbox"
            checked={todo.done}
            disabled
            readOnly
            aria-label={todo.text}
            className="h-4 w-4 accent-zinc-700"
          />
          <span
            className={
              todo.done
                ? "text-zinc-400 line-through"
                : "text-zinc-900"
            }
          >
            {todo.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
