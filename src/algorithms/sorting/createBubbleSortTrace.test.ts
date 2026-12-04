import { expect, it } from "vitest";
import { createBubbleSortTrace } from "./createBubbleSortTrace";

it("records a comparison and swap in order", () => {
  const trace = createBubbleSortTrace([2, 1]);

  expect(trace).toEqual([
    { kind: "start", values: [2, 1] },
    { kind: "compare", values: [2, 1], indices: [0, 1] },
    { kind: "swap", values: [1, 2], indices: [0, 1] },
    { kind: "complete", values: [1, 2] },
  ]);
});

it("stops after one pass when input is already sorted", () => {
  const trace = createBubbleSortTrace([1, 2, 3]);

  expect(trace).toEqual([
    { kind: "start", values: [1, 2, 3] },
    { kind: "compare", values: [1, 2, 3], indices: [0, 1] },
    { kind: "compare", values: [1, 2, 3], indices: [1, 2] },
    { kind: "complete", values: [1, 2, 3] },
  ]);
});

it("records start and completion for an empty array", () => {
  const trace = createBubbleSortTrace([]);
  expect(trace).toEqual([
    { kind: "start", values: [] },
    { kind: "complete", values: [] },
  ]);
});

it("records start and completion for a single value", () => {
  const trace = createBubbleSortTrace([7]);
  expect(trace).toEqual([
    { kind: "start", values: [7] },
    { kind: "complete", values: [7] },
  ]);
});

it("keeps snapshots and input independent", () => {
  const input = [2, 1];
  const trace = createBubbleSortTrace(input);

  trace[0].values[0] = 99;
  trace[2].values[0] = 88;

  expect(trace[1].values).toEqual([2, 1]);
  expect(trace[3].values).toEqual([1, 2]);
  expect(input).toEqual([2, 1]);
});
