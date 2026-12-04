import { expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import BubbleSort from "./page";

function displayedValues() {
  return within(screen.getByRole("list", { name: "Array values" }))
    .getAllByRole("listitem")
    .map((item) => item.textContent);
}

it("loads a fresh recording and resets playback without recreating the input", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <BubbleSort />
    </MemoryRouter>,
  );

  await user.click(screen.getByRole("button", { name: "Next" }));
  await user.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByText(/^Step 3 of/)).toBeInTheDocument();
  expect(displayedValues()).toEqual(["1", "4", "3", "2"]);
  await user.selectOptions(
    screen.getByRole("combobox", { name: "Speed" }),
    "2",
  );

  const input = screen.getByRole("textbox", { name: "Numbers" });
  await user.clear(input);
  await user.type(input, "8, 3, 5");
  expect(displayedValues()).toEqual(["1", "4", "3", "2"]);

  await user.keyboard("{Enter}");

  expect(displayedValues()).toEqual(["8", "3", "5"]);
  expect(screen.getByText(/^Step 1 of/)).toBeInTheDocument();
  expect(screen.getByRole("combobox", { name: "Speed" })).toHaveValue("1");
  expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Play" })).toBeEnabled();
  expect(input).toHaveFocus();

  await user.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByText(/^Step 2 of/)).toBeInTheDocument();
  await user.click(input);
  await user.keyboard("{Enter}");

  expect(screen.getByText(/^Step 1 of/)).toBeInTheDocument();
  expect(input).toHaveFocus();
});

it("preserves the current recording on invalid input and clears errors after a valid load", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <BubbleSort />
    </MemoryRouter>,
  );

  await user.click(screen.getByRole("button", { name: "Next" }));
  await user.click(screen.getByRole("button", { name: "Next" }));
  const previousValues = displayedValues();
  const input = screen.getByRole("textbox", { name: "Numbers" });
  await user.clear(input);
  await user.type(input, "3,,1{Enter}");

  expect(screen.getByRole("alert")).toHaveTextContent("Entry 2 is empty");
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription(/Entry 2 is empty/);
  expect(displayedValues()).toEqual(previousValues);
  expect(screen.getByText(/^Step 3 of/)).toBeInTheDocument();

  await user.clear(input);
  await user.type(input, "0, -2, -2{Enter}");

  expect(displayedValues()).toEqual(["0", "-2", "-2"]);
  expect(screen.getByText(/^Step 1 of/)).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(input).toHaveAttribute("aria-invalid", "false");
});
