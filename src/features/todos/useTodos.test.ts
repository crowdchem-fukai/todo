import { describe, expect, it } from "vitest";
import type { Todo } from "../../types/todo";
import { todosReducer } from "./useTodos";

const makeTodo = (overrides: Partial<Todo> = {}): Todo => ({
  id: "id-base",
  text: "base",
  done: false,
  createdAt: 1,
  ...overrides,
});

describe("todosReducer", () => {
  describe("add", () => {
    it("appends a new todo to the end of the list", () => {
      const start: Todo[] = [makeTodo({ id: "a", text: "first" })];
      const result = todosReducer(start, {
        type: "add",
        id: "b",
        text: "second",
        createdAt: 200,
      });
      expect(result).toEqual([
        makeTodo({ id: "a", text: "first" }),
        { id: "b", text: "second", done: false, createdAt: 200 },
      ]);
    });

    it("ignores empty input and returns the same state reference", () => {
      const start: Todo[] = [makeTodo({ id: "a" })];
      const result = todosReducer(start, {
        type: "add",
        id: "b",
        text: "",
        createdAt: 200,
      });
      expect(result).toBe(start);
    });

    it("ignores whitespace-only input", () => {
      const start: Todo[] = [];
      const result = todosReducer(start, {
        type: "add",
        id: "b",
        text: "   \t  ",
        createdAt: 200,
      });
      expect(result).toBe(start);
    });
  });

  describe("edit", () => {
    it("replaces text by id and leaves other todos untouched", () => {
      const start: Todo[] = [
        makeTodo({ id: "a", text: "old" }),
        makeTodo({ id: "b", text: "other" }),
      ];
      const result = todosReducer(start, {
        type: "edit",
        id: "a",
        text: "  new  ",
      });
      expect(result[0]).toEqual(makeTodo({ id: "a", text: "new" }));
      expect(result[1]).toBe(start[1]);
    });

    it("ignores empty input and returns the same state reference", () => {
      const start: Todo[] = [makeTodo({ id: "a", text: "old" })];
      const result = todosReducer(start, { type: "edit", id: "a", text: "  " });
      expect(result).toBe(start);
    });

    it("returns the same state reference when no id matches", () => {
      const start: Todo[] = [makeTodo({ id: "a", text: "old" })];
      const result = todosReducer(start, {
        type: "edit",
        id: "missing",
        text: "new",
      });
      expect(result).toBe(start);
    });
  });

  describe("remove", () => {
    it("drops the matching id", () => {
      const start: Todo[] = [
        makeTodo({ id: "a" }),
        makeTodo({ id: "b" }),
        makeTodo({ id: "c" }),
      ];
      const result = todosReducer(start, { type: "remove", id: "b" });
      expect(result.map((todo) => todo.id)).toEqual(["a", "c"]);
    });

    it("is a no-op when the id is missing", () => {
      const start: Todo[] = [makeTodo({ id: "a" })];
      const result = todosReducer(start, { type: "remove", id: "missing" });
      expect(result).toBe(start);
    });
  });
});
