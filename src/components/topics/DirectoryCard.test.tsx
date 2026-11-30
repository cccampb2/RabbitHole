import { expect, it } from "vitest";
import { MemoryRouter } from "react-router";
import DirectoryCard from "./DirectoryCard";
import type { DirectoryItem } from "./directoryTypes";
import { render, screen } from "@testing-library/react";

const algorithm: DirectoryItem = {
  kind: "algorithm",
  title: "Bubble Sort",
  description: "Compare neighboring values.",
  to: "/algorithms/sorting/bubble-sort",
  difficulty: "Beginner",
  complexity: "O(n²) average and worst",
  hasLiveTrace: false,
};

it("shows algorithm details and updates trace availability", () => {
  const { rerender } = render(
    <MemoryRouter>
      <DirectoryCard {...algorithm} />
    </MemoryRouter>,
  );

  expect(screen.getByText("Beginner")).toBeInTheDocument();

  expect(screen.getByText("O(n²) average and worst")).toBeInTheDocument();

  expect(screen.queryByText("Live trace")).not.toBeInTheDocument();

  rerender(
    <MemoryRouter>
      <DirectoryCard {...algorithm} hasLiveTrace={true} />
    </MemoryRouter>,
  );

  expect(screen.getByText("Live trace")).toBeInTheDocument();
});
