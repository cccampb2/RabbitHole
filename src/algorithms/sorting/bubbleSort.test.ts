import { expect, it } from "vitest";
import { bubbleSort } from "./bubbleSort";

it("sorts numbers from smallest to largest", () => {
  expect(bubbleSort([5, 3, 8, 4, 2])).toEqual([2, 3, 4, 5, 8]);
});

it("handles an empty array", () => {
  expect(bubbleSort([])).toEqual([]);
});

it("handles an single value", () => {
  expect(bubbleSort([7])).toEqual([7]);
});

it("returns a new array when input is already sorted", () => {
  const input = [1, 2, 3, 4];
  const result = bubbleSort(input);
  expect(result).toEqual([1, 2, 3, 4]);
  expect(result).not.toBe(input);
});

it("sorts reverse-ordered values without changing the input", () => {
  const input = [5, 4, 3, 2, 1];
  const result = bubbleSort(input);
  expect(result).toEqual([1, 2, 3, 4, 5]);
  expect(result).not.toBe(input);
  expect(input).toEqual([5, 4, 3, 2, 1]);
});

it("sorts negative numbers and preserves duplicates", () => {
  expect(bubbleSort([3, -1, 0, -1, 2])).toEqual([-1, -1, 0, 2, 3]);
});
