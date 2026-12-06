import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.localStorage.clear();
});

test("renders the task planner and adds a task", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: /your day, under control/i })).toBeInTheDocument();

  fireEvent.change(screen.getByRole("textbox", { name: /task title/i }), {
    target: { value: "Review Terraform plan" },
  });
  fireEvent.click(screen.getByRole("button", { name: /add task/i }));

  expect(screen.getByText("Review Terraform plan")).toBeInTheDocument();
});
