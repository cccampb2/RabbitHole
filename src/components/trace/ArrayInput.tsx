import { useId } from "react";
import {
  MAX_ARRAY_LENGTH,
  MIN_ARRAY_VALUE,
  MAX_ARRAY_VALUE,
} from "../../trace/parseArrayInput";

export type ArrayInputProps = {
  value: string;
  error: string | null;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export default function ArrayInput({
  value,
  error,
  onChange,
  onSubmit,
}: ArrayInputProps) {
  const inputId = useId();
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;

  return (
    <form
      className="mt-8 grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label
        className="grid gap-2 text-sm text-text-secondary"
        htmlFor={inputId}
      >
        Numbers
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error !== null}
          aria-describedby={error ? `${helpId} ${errorId}` : helpId}
          placeholder="For example: 8, 3, 5, 1"
          spellCheck={false}
          className="min-h-11 rounded-md border border-border bg-panel px-3 py-2 font-mono text-text-primary focus:border-brand"
        />
      </label>
      <p id={helpId} className="text-sm text-text-secondary">
        Enter 1–{MAX_ARRAY_LENGTH} whole numbers from {MIN_ARRAY_VALUE} to{" "}
        {MAX_ARRAY_VALUE}, separated by commas.
      </p>

      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="min-h-11 justify-self-start rounded-md bg-[#d9ccff] px-5 py-2 text-sm font-semibold text-[#111016] hover:bg-white cursor-pointer"
      >
        Load Numbers
      </button>
    </form>
  );
}
