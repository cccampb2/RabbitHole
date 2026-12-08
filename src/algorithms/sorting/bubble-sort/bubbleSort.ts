import type { ArrayTraceStep } from "../../../trace/arrayTraceStep";

export function bubbleSort(
  values: number[],
  onStep?: (step: ArrayTraceStep) => void,
): number[] {
  const sorted = [...values];
  onStep?.({
    kind: "start",
    values: [...sorted],
  });

  for (let i = 0; i < sorted.length; i++) {
    let swapped: boolean = false;
    for (let j = 0; j < sorted.length - 1 - i; j++) {
      onStep?.({
        kind: "compare",
        values: [...sorted],
        indices: [j, j + 1],
      });
      if (sorted[j] > sorted[j + 1]) {
        const temp = sorted[j];
        sorted[j] = sorted[j + 1];
        sorted[j + 1] = temp;
        swapped = true;
        onStep?.({
          kind: "swap",
          values: [...sorted],
          indices: [j, j + 1],
        });
      }
    }
    if (!swapped) break;
  }

  onStep?.({
    kind: "complete",
    values: [...sorted],
  });

  return sorted;
}
