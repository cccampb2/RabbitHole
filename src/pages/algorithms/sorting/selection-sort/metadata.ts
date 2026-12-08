import type { PageMetadata } from "../../../../catalog/pageTypes";

export const metadata = {
  title: "Selection Sort",
  description:
    "Find the smallest remaining value and swap it into its correct position.",
  published: true,
  kind: "algorithm",
  difficulty: "Beginner",
  complexity: "O(n²) comparisons",
  hasLiveTrace: true,
} satisfies PageMetadata;
