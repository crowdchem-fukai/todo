import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TodoList } from "./TodoList";
import { seedTodos } from "./fixtures";

describe("TodoList", () => {
  it("renders one <li> per fixture item", () => {
    render(<TodoList />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(seedTodos.length);
  });

  it("marks the done item as checked via accessible state", () => {
    render(<TodoList />);
    const doneItem = screen.getByRole("checkbox", { checked: true });
    expect(doneItem).toHaveAccessibleName("Scaffold the todo list app");

    const undoneItems = screen.getAllByRole("checkbox", { checked: false });
    expect(undoneItems).toHaveLength(2);
  });

  it("renders an empty list when no todos are provided", () => {
    render(<TodoList todos={[]} />);
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });
});
