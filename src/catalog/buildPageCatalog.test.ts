import { expect, it } from "vitest";
import { buildPageCatalog } from "./buildPageCatalog";
import type { PageMetadata } from "./pageTypes";

it("builds a catalog entry from matching files", () => {
  const Page = () => null;

  const metadata: PageMetadata = {
    title: "Sorting",
    description: "Put values in order.",
    kind: "topic",
    published: true,
  };

  const catalog = buildPageCatalog(
    {
      "../pages/algorithms/sorting/metadata.ts": metadata,
    },
    {
      "../pages/algorithms/sorting/page.tsx": Page,
    },
  );

  expect(catalog).toEqual([
    { ...metadata, to: "/algorithms/sorting", Component: Page },
  ]);
});

it("throws when a page has no metadata", () => {
  const Page = () => null;

  expect(() => {
    buildPageCatalog(
      {},
      {
        "../pages/algorithms/sorting/page.tsx": Page,
      },
    );
  }).toThrow("Missing page metadata: ../pages/algorithms/sorting/metadata.ts");
});

it("throws when metadata has no page", () => {
  const metadata: PageMetadata = {
    title: "Sorting",
    description: "Put values in order.",
    kind: "topic",
    published: true,
  };

  expect(() => {
    buildPageCatalog(
      {
        "../pages/algorithms/sorting/metadata.ts": metadata,
      },
      {},
    );
  }).toThrow("Missing page component: ../pages/algorithms/sorting/page.tsx");
});
