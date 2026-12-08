import type { ArrayTraceStep } from "../../../trace/arrayTraceStep";
import { selectionSort } from "./selectionSort";

export function createSelectionSortTrace(values: number[]): ArrayTraceStep[] {
  const steps: ArrayTraceStep[] = [];

  selectionSort(values, (step) => {
    steps.push(step);
  });

  return steps;
}
