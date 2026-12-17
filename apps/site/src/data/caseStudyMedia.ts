// Extra media for a case study page, keyed by case-study id (the file name in content/case-studies).
// Kept out of the content schema on purpose: images need Astro imports, and the frontmatter stays text-only.
// Same rules as projects.ts: high-level diagrams, sample data or official screenshots only (CLAUDE.md rule 2).
import type { DiagramName, GalleryImage } from "./projects";
import { dataImportShots } from "./projects";

export interface CaseStudyMedia {
  /** Card image on /work/: the first gallery image unless set. */
  thumb?: GalleryImage;
  diagram?: { name: DiagramName; alt: string; note?: string };
  gallery?: { caption: string; images: GalleryImage[] };
}

export const caseStudyMedia: Record<string, CaseStudyMedia> = {
  "data-import-saas": {
    // TODO(confirm): diagram is from the 2022 code layout; Jinawong to confirm it matches what shipped.
    diagram: {
      name: "data-import",
      alt: "Diagram: the importer SDK for React and Angular talks to a NestJS GraphQL API, which stores data in MongoDB and uploaded files in S3.",
      note: "High-level only. Admin console and supplier portal use the same API.",
    },
    gallery: { caption: "Local run with sample data", images: dataImportShots },
  },
};

export const mediaFor = (id: string): CaseStudyMedia | undefined => caseStudyMedia[id];

export const thumbFor = (id: string): GalleryImage | undefined => {
  const m = caseStudyMedia[id];
  return m?.thumb ?? m?.gallery?.images[0];
};
