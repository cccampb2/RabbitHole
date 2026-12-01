import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import TopicDirectory from "./TopicDirectory";
import { directoryItems } from "../../test/fixtures/directoryItems";

it("filters algorithms regardless of capitalization and surrounding spaces", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <TopicDirectory
        heading="Explore Algorithms"
        description="Choose a topic"
        items={directoryItems}
      />
    </MemoryRouter>,
  );

  const search = screen.getByRole("searchbox", {
    name: "Search topics",
  });

  await user.type(search, " LINEAR ");

  expect(
    screen.getByRole("heading", { level: 3, name: "Linear Search" }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole("heading", { level: 3, name: "Sorting" }),
  ).not.toBeInTheDocument();
});

it("searches descriptions and restores cards when the search is cleared.", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <TopicDirectory
        heading="Explore Algorithms"
        description="Choose a topic"
        items={directoryItems}
      />
    </MemoryRouter>,
  );

  const search = screen.getByRole("searchbox", {
    name: "Search topics",
  });

  await user.type(search, " neighboring ");

  expect(
    screen.getByRole("heading", { level: 3, name: "Bubble Sort" }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole("heading", { level: 3, name: "Sorting" }),
  ).not.toBeInTheDocument();

  await user.clear(search);

  expect(
    screen.getByRole("heading", { level: 3, name: "Linear Search" }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole("heading", { level: 3, name: "Sorting" }),
  ).toBeInTheDocument();
});

it("filters lessons by difficulty and restores topics at All levels.", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <TopicDirectory
        heading="Explore Algorithms"
        description="Choose a topic"
        items={directoryItems}
      />
    </MemoryRouter>,
  );

  const filter = screen.getByRole("combobox", {
    name: "Filter algorithms by difficulty",
  });

  await user.selectOptions(filter, "Beginner");

  expect(
    screen.getByRole("heading", { level: 3, name: "Linear Search" }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole("heading", { level: 3, name: "Sorting" }),
  ).not.toBeInTheDocument();

  await user.selectOptions(filter, "all");

  expect(
    screen.getByRole("heading", { level: 3, name: "Linear Search" }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole("heading", { level: 3, name: "Sorting" }),
  ).toBeInTheDocument();
});

it("combines search and difficulty and reports no matches.", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <TopicDirectory
        heading="Explore Algorithms"
        description="Choose a topic"
        items={directoryItems}
      />
    </MemoryRouter>,
  );

  const search = screen.getByRole("searchbox", {
    name: "Search topics",
  });

  await user.type(search, " Sorting ");

  expect(screen.getByText("1 result")).toBeInTheDocument();

  const filter = screen.getByRole("combobox", {
    name: "Filter algorithms by difficulty",
  });

  await user.selectOptions(filter, "Beginner");

  expect(
    screen.queryByRole("heading", { level: 3, name: "Sorting" }),
  ).not.toBeInTheDocument();

  expect(
    screen.getByText(
      "No matching results. Try a different search or difficulty.",
    ),
  ).toBeInTheDocument();

  expect(screen.getByText("0 results")).toBeInTheDocument();

  await user.selectOptions(filter, "all");

  expect(screen.getByText("1 result")).toBeInTheDocument();

  expect(
    screen.getByRole("heading", { level: 3, name: "Sorting" }),
  ).toBeInTheDocument();
});
