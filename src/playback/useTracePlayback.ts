import { useState, useEffect } from "react";

export function useTracePlayback(stepCount: number, delayMs = 500) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  function play() {
    if (canNext) {
      setIsPlaying(true);
    }
  }

  function pause() {
    setIsPlaying(false);
  }

  function next() {
    pause();
    setStepIndex((current) => {
      if (current < stepCount - 1) {
        return current + 1;
      } else {
        return current;
      }
    });
  }

  function previous() {
    pause();

    setStepIndex((current) => {
      if (current > 0) {
        return current - 1;
      } else {
        return current;
      }
    });
  }

  function reset() {
    pause();

    setStepIndex(0);
  }

  function seek(targetIndex: number) {
    pause();

    const boundedIndex = Math.max(0, Math.min(targetIndex, stepCount - 1));

    setStepIndex(boundedIndex);
  }

  const canNext = stepIndex < stepCount - 1;
  const canPrevious = stepIndex > 0;

  useEffect(() => {
    if (!isPlaying || !canNext) return;

    const timer = window.setTimeout(() => {
      setStepIndex((current) => current + 1);
      if (stepIndex + 1 === stepCount - 1) {
        setIsPlaying(false);
      }
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, canNext, stepIndex, stepCount, delayMs]);

  return {
    stepIndex,
    next,
    previous,
    reset,
    canNext,
    canPrevious,
    isPlaying,
    play,
    pause,
    seek,
  };
}
