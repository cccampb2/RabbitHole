import type { ArrayTraceStep } from "../trace/arrayTraceStep";
import { useState } from "react";
import { createArrayFrames } from "../components/visualizations/createArrayFrames";
import { parseArrayInput } from "../trace/parseArrayInput";

export type ArrayTraceGenerator = (values: number[]) => ArrayTraceStep[];

export function useArrayTrace(
  createTrace: ArrayTraceGenerator,
  initialValues: number[],
) {
  const [inputText, setInputText] = useState(() => initialValues.join(", "));

  const [inputError, setInputError] = useState<string | null>(null);

  const [traceRun, setTraceRun] = useState(() => ({
    id: 0,
    steps: createArrayFrames(createTrace(initialValues)),
  }));

  function handleLoadNumbers() {
    const result = parseArrayInput(inputText);

    if (!result.ok) {
      setInputError(result.error);
      return;
    }

    setInputError(null);

    const steps = createArrayFrames(createTrace(result.values));

    setTraceRun((current) => ({
      id: current.id + 1,
      steps,
    }));
  }

  return {
    inputText,
    setInputText,
    inputError,
    traceRun,
    handleLoadNumbers,
  };
}
