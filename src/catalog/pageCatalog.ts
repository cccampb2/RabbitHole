import { buildPageCatalog } from "./buildPageCatalog";
import type { PageMetadata } from "./pageTypes";
import type { ComponentType } from "react";

export const metadataFiles = import.meta.glob<PageMetadata>(
  "../pages/**/metadata.ts",
  {
    eager: true,
    import: "metadata",
  },
);

export const pageFiles = import.meta.glob<ComponentType>(
  "../pages/**/page.tsx",
  {
    eager: true,
    import: "default",
  },
);

export const pageCatalog = buildPageCatalog(metadataFiles, pageFiles);

export const publishedPages = pageCatalog.filter((page) => page.published);
