export type ArrayTraceStep = {
  values: number[];
} & (
  | { kind: "start" | "complete" }
  | { kind: "compare" | "swap"; indices: [number, number] }
);
