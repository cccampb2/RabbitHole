import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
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

describe("Credits", () => {
  beforeEach(() => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders credits with author, license, and bundled notice links at /credits", () => {
    render(
      <MemoryRouter initialEntries={["/credits"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Credits" }),
    ).toBeInTheDocument();

    const hamburgerCredit = screen.getByRole("article", { name: "Game Icons" });
    expect(
      within(hamburgerCredit).getByRole("link", { name: "Delapouite" }),
    ).toHaveAttribute("href", "https://delapouite.com/");
    expect(
      within(hamburgerCredit).getByRole("link", { name: "Hamburger menu" }),
    ).toHaveAttribute(
      "href",
      "https://game-icons.net/1x1/delapouite/hamburger-menu.html",
    );
    expect(
      within(hamburgerCredit).getByRole("link", { name: "CC BY 3.0" }),
    ).toHaveAttribute("href", "https://creativecommons.org/licenses/by/3.0/");

    const githubCredit = screen.getByRole("article", {
      name: "Font Awesome Free",
    });
    expect(
      within(githubCredit).getByRole("link", { name: "Fonticons, Inc." }),
    ).toBeInTheDocument();
    expect(
      within(githubCredit).getByRole("link", { name: "CC BY 4.0" }),
    ).toHaveAttribute("href", "https://creativecommons.org/licenses/by/4.0/");
    expect(
      screen.getByRole("link", { name: "Full third-party notices" }),
    ).toHaveAttribute("href", "/THIRD_PARTY_NOTICES.txt");
  });

  it("opens credits from the shared footer", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    const footer = screen.getByRole("contentinfo");
    await user.click(within(footer).getByRole("link", { name: "Credits" }));

    expect(
      screen.getByRole("heading", { level: 1, name: "Credits" }),
    ).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  });
});
