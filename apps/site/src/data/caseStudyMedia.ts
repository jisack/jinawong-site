// Extra media for a case study page, keyed by case-study id (the file name in content/case-studies).
// Kept out of the content schema on purpose: images need Astro imports, and the frontmatter stays text-only.
// Same rules as projects.ts: high-level diagrams, sample data or official screenshots only (CLAUDE.md rule 2).
import type { DiagramName, GalleryImage } from "./projects";
import { dataImportShots, liveBrowserShots } from "./projects";

export interface LabRun {
  label: string;
  freezes: number;
  longestGap: string;
  /** Highlighted: the fixed-bitrate runs. */
  fixed?: boolean;
}

export interface CaseStudyMedia {
  /** Card image on /work/: the first gallery image unless set. */
  thumb?: GalleryImage;
  diagram?: { heading?: string; name: DiagramName; alt: string; note?: string };
  lab?: { heading: string; caption: string; note: string; runs: LabRun[] };
  gallery?: { heading?: string; caption: string; note?: string; images: GalleryImage[] };
}

export const caseStudyMedia: Record<string, CaseStudyMedia> = {
  "getpod-browser": {
    diagram: {
      heading: "Where the picture broke",
      name: "live-browser",
      alt: "Diagram: video goes from the browser to the encoder, then over WebRTC to the viewer, and mouse and keyboard input goes back. Three marked problems: 1, every frame rescaled between browser and encoder; 2, bitrate changes restarted the encoder; 3, packets too large on the way to the viewer.",
      note: "High-level only.",
    },
    // All four recorded runs, including the fixed-bitrate run that still froze twice.
    lab: {
      heading: "Measured in the lab",
      caption: "Freezes the viewer saw, by run",
      note: "One run each on a test machine, with heavy background load and a simulated, changing bandwidth estimate. Load was not identical between runs. These are not production numbers.",
      runs: [
        { label: "Changing bitrate, run 1", freezes: 5, longestGap: "3.62s" },
        { label: "Changing bitrate, run 2", freezes: 12, longestGap: "5.27s" },
        { label: "Fixed, lower bitrate", freezes: 2, longestGap: "1.18s", fixed: true },
        { label: "Fixed, higher bitrate", freezes: 0, longestGap: "0.78s", fixed: true },
      ],
    },
    gallery: {
      heading: "Before and after",
      caption: "Lab test · sample page · same target bitrate",
      note: "One capture of a scrolling sample page, encoded with the original and the changed picture settings. Same frame, enlarged 2x. This tests the encoder only, not a live session. The new settings use more CPU.",
      images: liveBrowserShots,
    },
  },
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
