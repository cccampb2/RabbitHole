import { useState } from "react";
import { expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ArrayInput from "./ArrayInput";

it("edits the controlled value and submits with the button or Enter", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();

  function ExampleInput() {
    const [value, setValue] = useState("4, 1");

    return (
      <ArrayInput
        value={value}
        error={null}
        onChange={setValue}
        onSubmit={() => onSubmit(value)}
      />
    );
  }

  render(<ExampleInput />);
  const input = screen.getByRole("textbox", { name: "Numbers" });
  await user.clear(input);
  await user.type(input, "8, 3, 5");

  expect(input).toHaveValue("8, 3, 5");
  expect(onSubmit).not.toHaveBeenCalled();

  await user.click(screen.getByRole("button", { name: "Load Numbers" }));
  expect(onSubmit).toHaveBeenLastCalledWith("8, 3, 5");

  await user.type(input, "{Enter}");
  expect(onSubmit).toHaveBeenCalledTimes(2);
  expect(onSubmit).toHaveBeenLastCalledWith("8, 3, 5");
});

it("connects instructions and errors to the field as the error changes", () => {
  const props = {
    value: "4, hello",
    onChange: vi.fn(),
    onSubmit: vi.fn(),
  };
  const { rerender } = render(<ArrayInput {...props} error={null} />);
  const input = screen.getByRole("textbox", { name: "Numbers" });
  const helpText = screen.getByText(/whole numbers from/).textContent;

  expect(input).toHaveAttribute("aria-invalid", "false");
  expect(input).toHaveAccessibleDescription(helpText);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();

  const error = "Entry 2 must be a whole number.";
  rerender(<ArrayInput {...props} error={error} />);

  expect(screen.getByRole("alert")).toHaveTextContent(error);
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription(`${helpText} ${error}`);

  rerender(<ArrayInput {...props} error={null} />);

  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(input).toHaveAttribute("aria-invalid", "false");
  expect(input).toHaveAccessibleDescription(helpText);
});

it("keeps each instance linked to its own instructions and error", () => {
  render(
    <>
      <ArrayInput
        value="1,,2"
        error="First input needs a number"
        onChange={vi.fn()}
        onSubmit={vi.fn()}
      />
      <ArrayInput
        value="3,,4"
        error="Second input needs a number"
        onChange={vi.fn()}
        onSubmit={vi.fn()}
      />
    </>,
  );

  const [first, second] = screen.getAllByRole("textbox", { name: "Numbers" });
  expect(first.id).not.toBe(second.id);
  expect(first).toHaveAccessibleDescription(/First input needs a number$/);
  expect(second).toHaveAccessibleDescription(/Second input needs a number$/);
});
