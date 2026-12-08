import { it, expect } from "vitest";
import { createSelectionSortTrace } from "./createSelectionSortTrace";

it("records a comparison and swap in order", () => {
  const trace = createSelectionSortTrace([3, 2, 1]);

  expect(trace).toEqual([
    { kind: "start", values: [3, 2, 1] },
    { kind: "compare", values: [3, 2, 1], indices: [0, 1] },
    { kind: "compare", values: [3, 2, 1], indices: [1, 2] },
    { kind: "swap", values: [1, 2, 3], indices: [0, 2] },
    { kind: "compare", values: [1, 2, 3], indices: [1, 2] },
    { kind: "complete", values: [1, 2, 3] },
  ]);
});

it("records comparisons without swaps for sorted input", () => {
  const trace = createSelectionSortTrace([1, 2, 3]);

  expect(trace).toEqual([
    { kind: "start", values: [1, 2, 3] },
    { kind: "compare", values: [1, 2, 3], indices: [0, 1] },
    { kind: "compare", values: [1, 2, 3], indices: [0, 2] },
    { kind: "compare", values: [1, 2, 3], indices: [1, 2] },
    { kind: "complete", values: [1, 2, 3] },
  ]);
});

it("empty array", () => {
  const trace = createSelectionSortTrace([]);

  expect(trace).toEqual([
    { kind: "start", values: [] },
    { kind: "complete", values: [] },
  ]);
});

it("test a single value", () => {
  const trace = createSelectionSortTrace([7]);

  expect(trace).toEqual([
    { kind: "start", values: [7] },
    { kind: "complete", values: [7] },
  ]);
});

it("check that snapshots and the original input are independent copies", () => {
  const input = [2, 1];
  const trace = createSelectionSortTrace(input);
  trace[0].values[0] = 99;
  expect(trace).toEqual([
    { kind: "start", values: [99, 1] },
    { kind: "compare", values: [2, 1], indices: [0, 1] },
    { kind: "swap", values: [1, 2], indices: [0, 1] },
    { kind: "complete", values: [1, 2] },
  ]);

  expect(input).toEqual([2, 1]);
});
