import { it, expect } from "vitest";
import { MemoryRouter } from "react-router";
import SelectionSortPage from "./page";
import userEvent from "@testing-library/user-event";
import { render, screen, within } from "@testing-library/react";

function displayedValues() {
  return within(screen.getByRole("list", { name: "Array values" }))
    .getAllByRole("listitem")
    .map((item) => item.textContent);
}

it("compares values before swapping nonadjacent positions", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <SelectionSortPage />
    </MemoryRouter>,
  );
  const input = screen.getByRole("textbox", { name: "Numbers" });
  await user.clear(input);
  await user.type(input, "3, 2, 1");
  await user.keyboard("{Enter}");
  expect(displayedValues()).toEqual(["3", "2", "1"]);
  await user.click(screen.getByRole("button", { name: "Next" }));
  await user.click(screen.getByRole("button", { name: "Next" }));
  expect(displayedValues()).toEqual(["3", "2", "1"]);
  await user.click(screen.getByRole("button", { name: "Next" }));
  expect(displayedValues()).toEqual(["1", "2", "3"]);
});

it("preserves the trace on invalid input and resets it after a valid load", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <SelectionSortPage />
    </MemoryRouter>,
  );

  await user.click(screen.getByRole("button", { name: "Next" }));
  await user.selectOptions(
    screen.getByRole("combobox", { name: "Speed" }),
    "2",
  );
  const previousValues = displayedValues();
  const step = screen.getByText(/^Step 2 of/).textContent;
  const input = screen.getByRole("textbox", { name: "Numbers" });
  await user.clear(input);
  await user.type(input, "3,,1{Enter}");
  expect(screen.getByText(/^Step \d+ of/).textContent).toBe(step);

  expect(screen.getByRole("alert")).toHaveTextContent("Entry 2 is empty");
  expect(displayedValues()).toEqual(previousValues);
  expect(screen.getByText(/^Step 2 of/)).toBeInTheDocument();
  await user.clear(input);
  await user.type(input, "0,-2,-2{Enter}");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(displayedValues()).toEqual(["0", "-2", "-2"]);
  expect(screen.getByText(/^Step 1 of/)).toBeInTheDocument();
  expect(screen.getByRole("combobox", { name: "Speed" })).toHaveValue("1");
  expect(input).toHaveFocus();
});
