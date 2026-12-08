import { bubbleSort } from "./bubbleSort";
import type { ArrayTraceStep } from "../../../trace/arrayTraceStep";

export function createBubbleSortTrace(values: number[]): ArrayTraceStep[] {
  const steps: ArrayTraceStep[] = [];

  bubbleSort(values, (step) => {
    steps.push(step);
  });

  return steps;
}
