import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TodoInput } from "./TodoInput";
import { TodoList } from "./TodoList";
import { useTodos } from "./useTodos";

function Harness() {
  const { todos, add, edit, remove } = useTodos();
  return (
    <>
      <TodoInput onAdd={add} />
      <TodoList todos={todos} onEdit={edit} onRemove={remove} />
    </>
  );
}

const submitWithEnter = (input: HTMLElement) => {
  fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
  fireEvent.submit(input);
};

describe("Todos integration via TodoInput + TodoList", () => {
  it("adds a row when typing then pressing Enter and clears the input", () => {
    render(<Harness />);
    const input = screen.getByLabelText("New todo");
    fireEvent.change(input, { target: { value: "buy milk" } });
    submitWithEnter(input);

    expect(screen.getByRole("button", { name: "buy milk" })).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("removes a row when clicking its delete button", () => {
    render(<Harness />);
    const input = screen.getByLabelText("New todo");
    fireEvent.change(input, { target: { value: "buy milk" } });
    submitWithEnter(input);

    fireEvent.click(screen.getByRole("button", { name: "Delete buy milk" }));

    expect(
      screen.queryByRole("button", { name: "buy milk" }),
    ).not.toBeInTheDocument();
  });

  it("updates the visible text when editing then pressing Enter to Save", () => {
    render(<Harness />);
    const input = screen.getByLabelText("New todo");
    fireEvent.change(input, { target: { value: "buy milk" } });
    submitWithEnter(input);

    fireEvent.click(screen.getByRole("button", { name: "buy milk" }));
    const editInput = screen.getByLabelText("Edit todo");
    fireEvent.change(editInput, { target: { value: "buy oat milk" } });
    submitWithEnter(editInput);

    expect(
      screen.getByRole("button", { name: "buy oat milk" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "buy milk" }),
    ).not.toBeInTheDocument();
  });

  it("leaves text unchanged when pressing Escape during edit", () => {
    render(<Harness />);
    const input = screen.getByLabelText("New todo");
    fireEvent.change(input, { target: { value: "buy milk" } });
    submitWithEnter(input);

    fireEvent.click(screen.getByRole("button", { name: "buy milk" }));
    const editInput = screen.getByLabelText("Edit todo");
    fireEvent.change(editInput, { target: { value: "buy oat milk" } });
    fireEvent.keyDown(editInput, { key: "Escape", code: "Escape" });

    expect(screen.getByRole("button", { name: "buy milk" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "buy oat milk" }),
    ).not.toBeInTheDocument();
  });
});
