import type { ArrayTraceStep } from "../../trace/arrayTraceStep";

export type ArrayItem = {
  id: number;
  value: number;
};

export type ArrayFrame = ArrayTraceStep & {
  items: ArrayItem[];
};
