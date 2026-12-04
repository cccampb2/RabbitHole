import { expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useArrayTrace } from "./useArrayTrace";
import type { ArrayTraceStep } from "../trace/arrayTraceStep";

function recordStart(values: number[]): ArrayTraceStep[] {
  return [{ kind: "start", values: [...values] }];
}

it("initializes input and frames using the supplied trace generator", () => {
  const createTrace = vi.fn(recordStart);
  const { result } = renderHook(() => useArrayTrace(createTrace, [3, 1]));

  expect(result.current.inputText).toBe("3, 1");
  expect(result.current.inputError).toBeNull();
  expect(result.current.traceRun.id).toBe(0);
  expect(createTrace).toHaveBeenCalledWith([3, 1]);
  expect(result.current.traceRun.steps).toEqual([
    {
      kind: "start",
      values: [3, 1],
      items: [
        { id: 0, value: 3 },
        { id: 1, value: 1 },
      ],
    },
  ]);
});

it("keeps the recording unchanged while editing or rerendering", () => {
  const createTrace = vi.fn(recordStart);
  const { result, rerender } = renderHook(() =>
    useArrayTrace(createTrace, [4, 2]),
  );
  const initialRun = result.current.traceRun;
  const initialCallCount = createTrace.mock.calls.length;

  act(() => {
    result.current.setInputText("9, 3");
  });

  expect(result.current.inputText).toBe("9, 3");
  expect(result.current.inputError).toBeNull();
  expect(result.current.traceRun).toBe(initialRun);
  expect(createTrace).toHaveBeenCalledTimes(initialCallCount);

  rerender();

  expect(result.current.inputText).toBe("9, 3");
  expect(result.current.traceRun).toBe(initialRun);
  expect(createTrace).toHaveBeenCalledTimes(initialCallCount);
});

it("loads parsed values into fresh frames and increments the ID on every valid load", () => {
  const createTrace = vi.fn(recordStart);
  const { result } = renderHook(() => useArrayTrace(createTrace, [7, 6]));
  createTrace.mockClear();

  act(() => {
    result.current.setInputText(" 0, -2, -2 ");
  });

  act(() => {
    result.current.handleLoadNumbers();
  });

  expect(createTrace).toHaveBeenCalledTimes(1);
  expect(createTrace).toHaveBeenLastCalledWith([0, -2, -2]);
  expect(result.current.inputError).toBeNull();
  expect(result.current.traceRun.id).toBe(1);
  expect(result.current.traceRun.steps).toEqual([
    {
      kind: "start",
      values: [0, -2, -2],
      items: [
        { id: 0, value: 0 },
        { id: 1, value: -2 },
        { id: 2, value: -2 },
      ],
    },
  ]);

  act(() => {
    result.current.handleLoadNumbers();
  });

  expect(result.current.traceRun.id).toBe(2);
  expect(createTrace).toHaveBeenCalledTimes(2);
  expect(createTrace).toHaveBeenLastCalledWith([0, -2, -2]);
});

it("preserves the recording on invalid input and clears the error after a valid correction", () => {
  const createTrace = vi.fn(recordStart);
  const { result } = renderHook(() => useArrayTrace(createTrace, [4, 1]));
  const initialRun = result.current.traceRun;
  createTrace.mockClear();

  act(() => {
    result.current.setInputText("1,,2");
  });

  act(() => {
    result.current.handleLoadNumbers();
  });

  expect(result.current.inputError).toMatch(/Entry 2 is empty/);
  expect(result.current.inputText).toBe("1,,2");
  expect(result.current.traceRun).toBe(initialRun);
  expect(createTrace).not.toHaveBeenCalled();

  act(() => {
    result.current.setInputText("5, 1");
  });

  act(() => {
    result.current.handleLoadNumbers();
  });

  expect(result.current.inputError).toBeNull();
  expect(result.current.traceRun.id).toBe(1);
  expect(createTrace).toHaveBeenCalledTimes(1);
  expect(createTrace).toHaveBeenLastCalledWith([5, 1]);
  expect(result.current.traceRun.steps[0].values).toEqual([5, 1]);
});
