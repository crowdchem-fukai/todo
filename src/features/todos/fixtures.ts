import type { Todo } from "../../types/todo";

export const seedTodos: Todo[] = [
  {
    id: "todo-1",
    text: "Read the project README",
    done: false,
    createdAt: 1714000000000,
  },
  {
    id: "todo-2",
    text: "Scaffold the todo list app",
    done: true,
    createdAt: 1714000060000,
  },
  {
    id: "todo-3",
    text: "Plan the next feature ticket",
    done: false,
    createdAt: 1714000120000,
  },
];
