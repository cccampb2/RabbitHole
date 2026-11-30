import { it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import App from "./App";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";

it("renders the main heading", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>,
  );
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveTextContent("Go deeper");
  expect(heading).toHaveTextContent("Understand everything.");

  const homeLink = screen.getByRole("link", { name: "RabbitNotation home" });
  const brandedText = within(homeLink).getByText("bit", { exact: true });
  expect(homeLink).toHaveTextContent("RabbitNotation");
  expect(brandedText).toHaveClass("text-brand");
});

it("shows a not-found page for an unknown URL", () => {
  render(
    <MemoryRouter initialEntries={["/this-page-does-not-exist"]}>
      <App />
    </MemoryRouter>,
  );
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveTextContent("Page not found");
});

it("renders the algorithms directory at /algorithms", () => {
  render(
    <MemoryRouter initialEntries={["/algorithms"]}>
      <App />
    </MemoryRouter>,
  );

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveTextContent("Algorithms");
});

it("returns home from the not-found page", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/does-not-exist"]}>
      <App />
    </MemoryRouter>,
  );
  const goHomeLink = screen.getByRole("link", { name: "Go Home" });

  await user.click(goHomeLink);
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveTextContent("Go deeper");
});

it("opens the algorithms directory from the not-found page", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/does-not-exist"]}>
      <App />
    </MemoryRouter>,
  );
  const link = screen.getByRole("link", { name: "Explore Topics" });

  await user.click(link);

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveTextContent("Algorithms");
});
