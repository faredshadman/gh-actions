import { expect, test } from "@rstest/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { Counter } from "../src/Counter";

test("keeps counting after the first click", () => {
  render(<Counter />);
  const button = screen.getByRole("button");
  fireEvent.click(button);
  fireEvent.click(button);
  expect(button.textContent).toBe("Count: 2");
});
