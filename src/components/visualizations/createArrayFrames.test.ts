import { expect, it } from "vitest";
import { createArrayFrames } from "./createArrayFrames";
import { createBubbleSortTrace } from "../../algorithms/sorting/bubble-sort/createBubbleSortTrace";

it("preserves item identities when values repeat", () => {
  const frames = createArrayFrames(createBubbleSortTrace([2, 1, 2]));

  expect(frames[0].items).toEqual([
    { id: 0, value: 2 },
    { id: 1, value: 1 },
    { id: 2, value: 2 },
  ]);

  const swapFrame = frames.find((frame) => frame.kind === "swap");
  const sortedItems = [
    { id: 1, value: 1 },
    { id: 0, value: 2 },
    { id: 2, value: 2 },
  ];

  expect(swapFrame?.items).toEqual(sortedItems);
  expect(frames.at(-1)?.items).toEqual(sortedItems);
});

it("tracks nonadjacent swaps without moving the items between them", () => {
  const frames = createArrayFrames([
    { kind: "start", values: [4, 2, 3, 1] },
    { kind: "compare", values: [4, 2, 3, 1], indices: [0, 3] },
    { kind: "swap", values: [1, 2, 3, 4], indices: [0, 3] },
    { kind: "complete", values: [1, 2, 3, 4] },
  ]);

  const startingItems = [
    { id: 0, value: 4 },
    { id: 1, value: 2 },
    { id: 2, value: 3 },
    { id: 3, value: 1 },
  ];
  const sortedItems = [
    { id: 3, value: 1 },
    { id: 1, value: 2 },
    { id: 2, value: 3 },
    { id: 0, value: 4 },
  ];

  expect(frames[0].items).toEqual(startingItems);
  expect(frames[1].items).toEqual(startingItems);
  expect(frames[2].items).toEqual(sortedItems);
  expect(frames[3].items).toEqual(sortedItems);
});
