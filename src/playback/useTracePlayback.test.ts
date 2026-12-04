import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook } from "@testing-library/react";
import { useTracePlayback } from "./useTracePlayback";

describe("automatic playback", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("advances on schedule and stops at the final step", () => {
    const { result } = renderHook(() => useTracePlayback(3));

    act(() => {
      result.current.play();
    });

    expect(result.current.isPlaying).toBe(true);
    expect(result.current.stepIndex).toBe(0);

    act(() => {
      vi.advanceTimersByTime(499);
    });

    expect(result.current.stepIndex).toBe(0);

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(result.current.stepIndex).toBe(1);
    expect(result.current.isPlaying).toBe(true);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current.stepIndex).toBe(2);
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.canNext).toBe(false);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.stepIndex).toBe(2);
  });

  it("uses the supplied delay", () => {
    const { result } = renderHook(() => useTracePlayback(3, 1000));

    act(() => {
      result.current.play();
    });

    act(() => {
      vi.advanceTimersByTime(999);
    });

    expect(result.current.stepIndex).toBe(0);

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(result.current.stepIndex).toBe(1);
  });

  it("replaces the pending timer when the delay changes during playback", () => {
    const { result, rerender } = renderHook(
      ({ delayMs }) => useTracePlayback(3, delayMs),
      { initialProps: { delayMs: 500 } },
    );

    act(() => {
      result.current.play();
    });

    act(() => {
      vi.advanceTimersByTime(200);
    });

    rerender({ delayMs: 1000 });

    expect(result.current.stepIndex).toBe(0);
    expect(result.current.isPlaying).toBe(true);

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(result.current.stepIndex).toBe(0);

    act(() => {
      vi.advanceTimersByTime(699);
    });

    expect(result.current.stepIndex).toBe(0);

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(result.current.stepIndex).toBe(1);
    expect(result.current.isPlaying).toBe(true);
  });

  it("pauses without losing position and resumes", () => {
    const { result } = renderHook(() => useTracePlayback(4));

    act(() => {
      result.current.play();
    });

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current.stepIndex).toBe(1);

    act(() => {
      result.current.pause();
    });

    expect(result.current.isPlaying).toBe(false);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current.stepIndex).toBe(1);

    act(() => {
      result.current.play();
    });

    expect(result.current.isPlaying).toBe(true);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current.stepIndex).toBe(2);
  });

  it("pauses automic playback when advancing manually", () => {
    const { result } = renderHook(() => useTracePlayback(4));

    act(() => result.current.play());
    act(() => {
      vi.advanceTimersByTime(500);
    });

    act(() => result.current.next());

    expect(result.current.stepIndex).toBe(2);
    expect(result.current.isPlaying).toBe(false);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.stepIndex).toBe(2);
  });

  it("pauses automic playback when backward manually", () => {
    const { result } = renderHook(() => useTracePlayback(4));

    act(() => result.current.play());
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current.stepIndex).toBe(1);

    act(() => result.current.previous());

    expect(result.current.stepIndex).toBe(0);
    expect(result.current.isPlaying).toBe(false);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.stepIndex).toBe(0);
  });

  it("stops automatic playback and returns to the first step when reset", () => {
    const { result } = renderHook(() => useTracePlayback(4));

    act(() => result.current.play());
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current.stepIndex).toBe(1);

    act(() => result.current.reset());

    expect(result.current.stepIndex).toBe(0);
    expect(result.current.isPlaying).toBe(false);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.stepIndex).toBe(0);
  });

  it("pauses automatic playback and cancels the pending timer when seeking", () => {
    const { result } = renderHook(() => useTracePlayback(5));

    act(() => {
      result.current.play();
    });

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current.stepIndex).toBe(1);
    expect(result.current.isPlaying).toBe(true);

    act(() => {
      result.current.seek(3);
    });

    expect(result.current.stepIndex).toBe(3);
    expect(result.current.isPlaying).toBe(false);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.stepIndex).toBe(3);
  });

  it("clears the pending timer when unmounted", () => {
    const { result, unmount } = renderHook(() => useTracePlayback(4));

    act(() => {
      result.current.play();
    });

    expect(vi.getTimerCount()).toBe(1);

    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });
});

it("starts at the first step", () => {
  const { result } = renderHook(() => useTracePlayback(3));

  expect(result.current.stepIndex).toBe(0);
  expect(result.current.canPrevious).toBe(false);
  expect(result.current.canNext).toBe(true);
});

it("advances one step at a time and stops at the end", () => {
  const { result } = renderHook(() => useTracePlayback(3));

  act(() => {
    result.current.next();
  });

  expect(result.current.stepIndex).toBe(1);
  expect(result.current.canPrevious).toBe(true);
  expect(result.current.canNext).toBe(true);

  act(() => {
    result.current.next();
    result.current.next();
  });

  expect(result.current.stepIndex).toBe(2);
  expect(result.current.canPrevious).toBe(true);
  expect(result.current.canNext).toBe(false);
});

it("moves backward one step at a time and stops at the beginning", () => {
  const { result } = renderHook(() => useTracePlayback(3));

  act(() => {
    result.current.next();
    result.current.next();
  });
  act(() => {
    result.current.previous();
  });

  expect(result.current.stepIndex).toBe(1);

  act(() => {
    result.current.previous();
    result.current.previous();
  });

  expect(result.current.stepIndex).toBe(0);
  expect(result.current.canPrevious).toBe(false);
  expect(result.current.canNext).toBe(true);
});

it("resets playback to the first step", () => {
  const { result } = renderHook(() => useTracePlayback(3));
  act(() => {
    result.current.next();
    result.current.next();
  });

  expect(result.current.stepIndex).toBe(2);
  act(() => {
    result.current.reset();
  });

  expect(result.current.stepIndex).toBe(0);
  expect(result.current.canPrevious).toBe(false);
  expect(result.current.canNext).toBe(true);
});

it("seeks to a requested step and clamps out-of-range indexes", () => {
  const { result } = renderHook(() => useTracePlayback(4));

  act(() => {
    result.current.seek(2);
  });

  expect(result.current.stepIndex).toBe(2);
  expect(result.current.canPrevious).toBe(true);
  expect(result.current.canNext).toBe(true);

  act(() => {
    result.current.seek(99);
  });

  expect(result.current.stepIndex).toBe(3);
  expect(result.current.canPrevious).toBe(true);
  expect(result.current.canNext).toBe(false);

  act(() => {
    result.current.seek(-5);
  });

  expect(result.current.stepIndex).toBe(0);
  expect(result.current.canPrevious).toBe(false);
  expect(result.current.canNext).toBe(true);
});

it("keeps index zero and navigation disabled when seeking in an empty trace", () => {
  const { result } = renderHook(() => useTracePlayback(0));

  act(() => {
    result.current.seek(99);
  });

  expect(result.current.stepIndex).toBe(0);
  expect(result.current.canPrevious).toBe(false);
  expect(result.current.canNext).toBe(false);

  act(() => {
    result.current.seek(-5);
  });

  expect(result.current.stepIndex).toBe(0);
  expect(result.current.canPrevious).toBe(false);
  expect(result.current.canNext).toBe(false);
});

it("keeps navigation disabled when there are no steps", () => {
  const { result } = renderHook(() => useTracePlayback(0));

  expect(result.current.stepIndex).toBe(0);

  act(() => {
    result.current.next();
  });

  expect(result.current.stepIndex).toBe(0);
  expect(result.current.canPrevious).toBe(false);
  expect(result.current.canNext).toBe(false);
});

it("keeps navigation disabled for a single step", () => {
  const { result } = renderHook(() => useTracePlayback(1));
  expect(result.current.stepIndex).toBe(0);
  expect(result.current.canPrevious).toBe(false);
  expect(result.current.canNext).toBe(false);

  act(() => result.current.next());
  expect(result.current.stepIndex).toBe(0);
});
