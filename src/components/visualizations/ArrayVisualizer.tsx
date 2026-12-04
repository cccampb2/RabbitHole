import type { ArrayFrame } from "./arrayFrameTypes";

export type ArrayVisualizerProps = {
  step: ArrayFrame;
};

const stepLabels = {
  start: "Ready to sort these values.",
  compare: "Comparing the highlighted values.",
  swap: "The highlighted values have swapped.",
  complete: "Sorted from smallest to largest.",
};

export default function ArrayVisualizer({ step }: ArrayVisualizerProps) {
  const activeIndices: number[] =
    step.kind === "compare" || step.kind === "swap" ? step.indices : [];

  const activeCellClasses =
    step.kind === "swap"
      ? "border-amber-400 bg-amber-400/10 text-amber-300"
      : "border-brand bg-brand/10 text-brand";

  const positionedItems = step.items
    .map((item, index) => ({ ...item, index }))
    .sort((a, b) => a.id - b.id);

  return (
    <div className="relative flex flex-col items-center gap-4">
      <ol className="sr-only" role="list" aria-label="Array values">
        {step.items.map((item) => (
          <li key={item.id}>{item.value}</li>
        ))}
      </ol>
      <ol
        className="relative h-14 shrink-0"
        aria-hidden="true"
        style={{
          width: `${Math.max(0, step.items.length * 4.25 - 0.75)}rem`,
        }}
      >
        {positionedItems.map((item) => (
          <li
            key={item.id}
            style={{ transform: `translateX(${item.index * 4.25}rem)` }}
            className={`absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-md border font-mono text-xl ${
              step.kind === "complete"
                ? "border-emerald-400 bg-emerald-400/10 text-emerald-300"
                : activeIndices.includes(item.index)
                  ? activeCellClasses
                  : "border-border bg-panel text-text-primary"
            } motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out`}
          >
            {item.value}
          </li>
        ))}
      </ol>
      <p className="text-center text-sm text-text-secondary">
        {stepLabels[step.kind]}
      </p>
    </div>
  );
}
