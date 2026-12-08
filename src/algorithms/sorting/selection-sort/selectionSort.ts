import type { ArrayTraceStep } from "../../../trace/arrayTraceStep";

export function selectionSort(
  values: number[],
  onStep?: (step: ArrayTraceStep) => void,
): number[] {
  const sorted = [...values];

  onStep?.({
    kind: "start",
    values: [...sorted],
  });

  for (let left = 0; left < sorted.length - 1; left++) {
    let smallestIndex = left;
    for (let i = left + 1; i < sorted.length; i++) {
      onStep?.({
        kind: "compare",
        values: [...sorted],
        indices: [smallestIndex, i],
      });
      if (sorted[i] < sorted[smallestIndex]) {
        smallestIndex = i;
      }
    }
    if (smallestIndex !== left) {
      const temp = sorted[left];
      sorted[left] = sorted[smallestIndex];
      sorted[smallestIndex] = temp;
      onStep?.({
        kind: "swap",
        values: [...sorted],
        indices: [left, smallestIndex],
      });
    }
  }
  onStep?.({
    kind: "complete",
    values: [...sorted],
  });

  return sorted;
}
