import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ThemeButton } from "./shell";
import { m } from "./messages";
afterEach(() => {
  cleanup();
  document.documentElement.dataset.theme = "light";
});
it("keeps sidebar and settings theme controls synchronized", () => {
  document.documentElement.dataset.theme = "light";
  render(
    <>
      <ThemeButton />
      <ThemeButton />
    </>,
  );
  const controls = screen.getAllByRole("button", { name: m.theme });
  fireEvent.click(controls[0]!);
  expect(controls[0]).toHaveTextContent(m.light);
  expect(controls[1]).toHaveTextContent(m.light);
  fireEvent.click(controls[1]!);
  expect(document.documentElement).toHaveAttribute("data-theme", "light");
  expect(controls[0]).toHaveTextContent(m.dark);
});
