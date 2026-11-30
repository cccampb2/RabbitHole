import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import HomePage from "./HomePage";

it("links Start Exploring to an existing sections", () => {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

  const link = screen.getByRole("link", { name: "Start Exploring" });

  expect(link).toHaveAttribute("href", "#explore");

  expect(document.getElementById("explore")).toBeInTheDocument();
});

it("links homepage categories to the correct directories", () => {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

  const algorithmsLink = screen.getByRole("link", { name: /Algorithms/ });

  expect(algorithmsLink).toHaveAttribute("href", "/algorithms");

  const dataStructuresLink = screen.getByRole("link", {
    name: /Data Structures/,
  });

  expect(dataStructuresLink).toHaveAttribute("href", "/data-structures");

  const patternsLink = screen.getByRole("link", {
    name: /Problem-solving Patterns/,
  });

  expect(patternsLink).toHaveAttribute("href", "/patterns");

  const conceptsLink = screen.getByRole("link", {
    name: /Core Concepts/,
  });

  expect(conceptsLink).toHaveAttribute("href", "/concepts");
});

it("links both contribution actions to the project repository", () => {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

  const links = screen.getAllByRole("link", { name: "Contribute on GitHub" });

  expect(links).toHaveLength(2);

  links.forEach((link) => {
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/cccampb2/RabbitHole",
    );
  });
});
