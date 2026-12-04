import { expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ArrayVisualizer from "./ArrayVisualizer";
import type { ArrayFrame } from "./arrayFrameTypes";

it("keeps accessible values in snapshot order after a swap", () => {
  const startFrame: ArrayFrame = {
    kind: "start",
    values: [2, 1, 2],
    items: [
      { id: 0, value: 2 },
      { id: 1, value: 1 },
      { id: 2, value: 2 },
    ],
  };
  const swapFrame: ArrayFrame = {
    kind: "swap",
    values: [1, 2, 2],
    indices: [0, 1],
    items: [
      { id: 1, value: 1 },
      { id: 0, value: 2 },
      { id: 2, value: 2 },
    ],
  };

  const { rerender } = render(<ArrayVisualizer step={startFrame} />);

  let list = screen.getByRole("list", { name: "Array values" });
  expect(
    within(list)
      .getAllByRole("listitem")
      .map((item) => item.textContent),
  ).toEqual(["2", "1", "2"]);

  rerender(<ArrayVisualizer step={swapFrame} />);

  list = screen.getByRole("list", { name: "Array values" });
  expect(
    within(list)
      .getAllByRole("listitem")
      .map((item) => item.textContent),
  ).toEqual(["1", "2", "2"]);
  expect(screen.getAllByRole("list")).toHaveLength(1);
});
