import { expect, test } from "@rstest/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { Counter } from "../src/Counter";

test("increments on click", () => {
  render(<Counter />);
  const button = screen.getByRole("button");
  fireEvent.click(button);
  expect(button.textContent).toBe("Count: 1");
});
