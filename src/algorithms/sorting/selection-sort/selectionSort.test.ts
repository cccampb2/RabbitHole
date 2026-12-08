import { expect, it } from "vitest";
import { selectionSort } from "./selectionSort";

it("sorts numbers from smallest to largest", () => {
  expect(selectionSort([4, 2, 3, 1])).toEqual([1, 2, 3, 4]);
});

it("handles an empty array", () => {
  expect(selectionSort([])).toEqual([]);
});

it("handles a single value", () => {
  expect(selectionSort([7])).toEqual([7]);
});

it("handles a sorted array", () => {
  const input = [1, 2, 3, 4];
  const result = selectionSort(input);
  expect(input).toEqual(result);
  expect(input).not.toBe(result);
});

it("test reverse-ordered input", () => {
  const input = [4, 3, 2, 1];
  const result = selectionSort(input);
  expect(input).toEqual([4, 3, 2, 1]);
  expect(result).toEqual([1, 2, 3, 4]);
  expect(input).not.toBe(result);
});

it("use negative numbers,zero, and duplicates", () => {
  expect(selectionSort([3, -1, 0, -1, 2])).toEqual([-1, -1, 0, 2, 3]);
});
