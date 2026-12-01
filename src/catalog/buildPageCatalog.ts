import type { ComponentType } from "react";
import type { PageMetadata } from "./pageTypes";

export function buildPageCatalog(
  metadataFiles: Record<string, PageMetadata>,
  pageFiles: Record<string, ComponentType>,
) {
  for (const pageFilename of Object.keys(pageFiles)) {
    const metadataFilename = pageFilename.replace("page.tsx", "metadata.ts");

    if (!metadataFiles[metadataFilename]) {
      throw new Error(`Missing page metadata: ${metadataFilename}`);
    }
  }

  return Object.entries(metadataFiles).map(([metadataFileName, metadata]) => {
    const pageFilename = metadataFileName.replace("metadata.ts", "page.tsx");
    const Component = pageFiles[pageFilename];

    if (!Component) {
      throw new Error(`Missing page component: ${pageFilename}`);
    }
    const to = metadataFileName
      .replace("../pages", "")
      .replace("/metadata.ts", "");

    return { ...metadata, to, Component };
  });
}
