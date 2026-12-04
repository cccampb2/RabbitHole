import type { ArrayTraceStep } from "../../trace/arrayTraceStep";
import type { ArrayFrame } from "./arrayFrameTypes";

export function createArrayFrames(steps: ArrayTraceStep[]): ArrayFrame[] {
  if (steps.length === 0) return [];

  const itemIds = steps[0].values.map((_, index) => index);

  return steps.map((step) => {
    if (step.kind === "swap") {
      const [left, right] = step.indices;

      const temp = itemIds[left];
      itemIds[left] = itemIds[right];
      itemIds[right] = temp;
    }
    return {
      ...step,
      items: step.values.map((value, index) => ({
        id: itemIds[index],
        value,
      })),
    };
  });
}
