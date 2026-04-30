import { TodoInput } from "./features/todos/TodoInput";
import { TodoList } from "./features/todos/TodoList";
import { useTodos } from "./features/todos/useTodos";

function App() {
  const { todos, add, edit, remove } = useTodos();
  return (
    <main className="flex min-h-full items-center justify-center bg-zinc-50 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="mb-4 text-xl font-semibold text-zinc-900">Todos</h1>
        <TodoInput onAdd={add} />
        <TodoList todos={todos} onEdit={edit} onRemove={remove} />
      </section>
    </main>
  );
}

export default App;
