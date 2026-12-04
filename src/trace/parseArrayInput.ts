export const MAX_ARRAY_LENGTH = 12;
export const MIN_ARRAY_VALUE = -99;
export const MAX_ARRAY_VALUE = 99;

export type ParseArrayInputResult =
  { ok: true; values: number[] } | { ok: false; error: string };

export function parseArrayInput(input: string): ParseArrayInputResult {
  const trimmedInput = input.trim();

  if (trimmedInput === "") {
    return {
      ok: false,
      error: "Enter at least one number. For example: 4, 1, 3, 2.",
    };
  }

  const entries = trimmedInput.split(",");

  if (entries.length > MAX_ARRAY_LENGTH) {
    return {
      ok: false,
      error: `Enter up to ${MAX_ARRAY_LENGTH} numbers. You entered ${entries.length}.`,
    };
  }

  const values: number[] = [];

  for (let index = 0; index < entries.length; index++) {
    const entry = entries[index].trim();
    const entryNumber = index + 1;

    if (entry === "") {
      return {
        ok: false,
        error: `Entry ${entryNumber} is empty. Add a number or remove the extra comma.`,
      };
    }

    const value = Number(entry);

    if (!Number.isInteger(value)) {
      return {
        ok: false,
        error: `Entry ${entryNumber} must be a whole number, such as -3, 0, or 8.`,
      };
    }

    if (value < MIN_ARRAY_VALUE || value > MAX_ARRAY_VALUE) {
      return {
        ok: false,
        error: `Entry ${entryNumber} must be between ${MIN_ARRAY_VALUE} and ${MAX_ARRAY_VALUE}.`,
      };
    }

    values.push(value);
  }

  return { ok: true, values };
}
