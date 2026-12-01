import type { Difficulty } from "../components/topics/directoryTypes";

export type PageMetadataBase = {
  title: string;
  description: string;
  published: boolean;
};

export type PageMetadata = PageMetadataBase &
  (
    | { kind: "topic" }
    | {
        kind: "algorithm";
        difficulty: Difficulty;
        complexity: string;
        hasLiveTrace: boolean;
      }
  );
