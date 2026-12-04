import { useState, type ReactNode } from "react";
import {
  LuPause,
  LuPlay,
  LuRotateCcw,
  LuStepBack,
  LuStepForward,
} from "react-icons/lu";
import { useTracePlayback } from "../../playback/useTracePlayback";

export type TraceWindowProps<TStep> = {
  title: string;
  steps: TStep[];
  renderStep: (step: TStep) => ReactNode;
};

const controlButtonClasses =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-border bg-panel px-4 py-2 text-sm text-text-primary transition-colors enabled:cursor-pointer enabled:hover:border-brand enabled:hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none";

export default function TraceWindow<TStep>({
  title,
  steps,
  renderStep,
}: TraceWindowProps<TStep>) {
  const [speed, setSpeed] = useState(1);
  const {
    stepIndex,
    next,
    canNext,
    canPrevious,
    previous,
    reset,
    pause,
    play,
    isPlaying,
    seek,
  } = useTracePlayback(steps.length, 500 / speed);
  const currentStep = steps[stepIndex];

  return (
    <section className="mt-8 border border-border bg-section p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-medium tracking-tight">{title}</h2>

        <p
          className="font-mono text-xs text-text-secondary"
          aria-live={isPlaying ? "off" : "polite"}
          aria-atomic="true"
        >
          Step {steps.length > 0 ? stepIndex + 1 : 0} of {steps.length}
        </p>
      </div>
      {currentStep !== undefined ? (
        <>
          <div className="mt-6 flex min-h-[160px] items-center justify-center-safe overflow-x-auto rounded-md border border-border bg-page p-4">
            {renderStep(currentStep)}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 items-center">
            <button
              className={controlButtonClasses}
              type="button"
              onClick={previous}
              disabled={!canPrevious}
            >
              <LuStepBack
                aria-hidden="true"
                focusable="false"
                className="size-4 shrink-0"
              />
              Previous
            </button>
            <button
              className={controlButtonClasses}
              type="button"
              onClick={next}
              disabled={!canNext}
            >
              <LuStepForward
                aria-hidden="true"
                focusable="false"
                className="size-4 shrink-0"
              />
              Next
            </button>
            <button
              className={controlButtonClasses}
              type="button"
              onClick={isPlaying ? pause : play}
              disabled={!isPlaying && !canNext}
            >
              {isPlaying ? (
                <LuPause
                  aria-hidden="true"
                  focusable="false"
                  className="size-4 shrink-0"
                />
              ) : (
                <LuPlay
                  aria-hidden="true"
                  focusable="false"
                  className="size-4 shrink-0"
                />
              )}
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              className={controlButtonClasses}
              type="button"
              onClick={reset}
              disabled={stepIndex === 0 && !isPlaying}
            >
              <LuRotateCcw
                aria-hidden="true"
                focusable="false"
                className="size-4 shrink-0"
              />
              Reset
            </button>
            <label className="flex items-center gap-2 text-sm text-text-secondary">
              Speed
              <select
                className="min-h-10 rounded-md border border-border bg-panel px-3 text-text-primary"
                value={speed}
                onChange={(event) => setSpeed(Number(event.target.value))}
              >
                <option value={0.5}>0.5×</option>
                <option value={1}>1×</option>
                <option value={2}>2×</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-text-secondary m-0">
              Timeline
              <input
                type="range"
                min={0}
                max={Math.max(0, steps.length - 1)}
                step={1}
                value={stepIndex}
                onChange={(event) => seek(Number(event.target.value))}
                disabled={steps.length < 2}
                aria-valuetext={`Step ${stepIndex + 1} of ${steps.length}`}
                className="w-32 accent-brand"
              />
            </label>
          </div>
        </>
      ) : (
        <p>No steps recorded yet.</p>
      )}
    </section>
  );
}
