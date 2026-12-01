import type { DirectoryItem } from "../../components/topics/directoryTypes";

export const directoryItems: DirectoryItem[] = [
  {
    title: "Sorting",
    description: "Put values in order.",
    kind: "topic",
    to: "/algorithms/sorting",
  },
  {
    title: "Linear Search",
    description: "Check values one at a time.",
    kind: "algorithm",
    difficulty: "Beginner",
    hasLiveTrace: false,
    to: "/algorithms/searching/linear-search",
    complexity: "O(n) worst case",
  },
  {
    title: "Bubble Sort",
    description: "Compare neighboring values.",
    kind: "algorithm",
    difficulty: "Beginner",
    hasLiveTrace: false,
    to: "/algorithms/sorting/bubble-sort",
    complexity: "O(n²) average and worst",
  },
];
