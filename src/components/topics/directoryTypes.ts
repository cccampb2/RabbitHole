export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

type DirectoryItemBase = {
  title: string;
  description: string;
  to: string;
};

export type DirectoryItem = DirectoryItemBase &
  (
    | { kind: "topic" }
    | {
        kind: "algorithm";
        difficulty: Difficulty;
        hasLiveTrace: boolean;
        complexity: string;
      }
  );
