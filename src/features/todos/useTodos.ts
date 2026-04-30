import { useCallback, useReducer } from "react";
import type { Todo } from "../../types/todo";

export type TodosAction =
  | { type: "add"; id: string; text: string; createdAt: number }
  | { type: "edit"; id: string; text: string }
  | { type: "remove"; id: string };

export function todosReducer(state: Todo[], action: TodosAction): Todo[] {
  switch (action.type) {
    case "add": {
      const text = action.text.trim();
      if (!text) return state;
      const todo: Todo = {
        id: action.id,
        text,
        done: false,
        createdAt: action.createdAt,
      };
      return [...state, todo];
    }
    case "edit": {
      const text = action.text.trim();
      if (!text) return state;
      let changed = false;
      const next = state.map((todo) => {
        if (todo.id !== action.id) return todo;
        changed = true;
        return { ...todo, text };
      });
      return changed ? next : state;
    }
    case "remove": {
      const next = state.filter((todo) => todo.id !== action.id);
      return next.length === state.length ? state : next;
    }
  }
}

export type UseTodos = {
  todos: Todo[];
  add: (text: string) => void;
  edit: (id: string, text: string) => void;
  remove: (id: string) => void;
};

export function useTodos(initial: Todo[] = []): UseTodos {
  const [todos, dispatch] = useReducer(todosReducer, initial);

  const add = useCallback((text: string) => {
    dispatch({
      type: "add",
      id: crypto.randomUUID(),
      text,
      createdAt: Date.now(),
    });
  }, []);

  const edit = useCallback((id: string, text: string) => {
    dispatch({ type: "edit", id, text });
  }, []);

  const remove = useCallback((id: string) => {
    dispatch({ type: "remove", id });
  }, []);

  return { todos, add, edit, remove };
}
