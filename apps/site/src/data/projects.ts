// Project showcase on the home page. Every claim here must already be in profile.ts or a case study.
// Previews: a high-level diagram (ProjectDiagram.astro), a screenshot of something public I own, or a
// gallery. Galleries show the real UI with sample data only, a clearly labelled illustration, or official
// screenshots the company already publishes (credited and linked). Never private employer or client
// systems, real users or real numbers (CLAUDE.md rule 2).
import type { ImageMetadata } from "astro";
import siteDark from "../assets/projects/jinawong-site-dark.png";
import siteLight from "../assets/projects/jinawong-site-light.png";
import csCanvas from "../assets/projects/content-studio-canvas.png";
import csVoice from "../assets/projects/content-studio-voice.png";
import csLibrary from "../assets/projects/content-studio-library.png";
import rosterDark from "../assets/projects/agents-roster-dark.png";
import rosterLight from "../assets/projects/agents-roster-light.png";
import flowDark from "../assets/projects/agents-task-flow-dark.png";
import flowLight from "../assets/projects/agents-task-flow-light.png";
import gpChat from "../assets/projects/getpod-chat-view.png";
import gpMenus from "../assets/projects/getpod-all-menus.png";
import gpIntro from "../assets/projects/getpod-intro-poster.png";
import gbCompare from "../assets/projects/getpod-browser-before-after.png";
import diUpload from "../assets/projects/data-import-sdk-upload.webp";
import diMatch from "../assets/projects/data-import-sdk-match.webp";
import diReview from "../assets/projects/data-import-sdk-review.webp";
import diPortal from "../assets/projects/data-import-supplier-portal.webp";
import diModel from "../assets/projects/data-import-data-model.webp";
import diGraphql from "../assets/projects/data-import-graphql.webp";

export type DiagramName = "getpod" | "content-studio" | "agents" | "payments" | "data-import" | "live-browser";

export interface GalleryImage {
  /** Short name, shown as the lightbox heading. */
  title: string;
  alt: string;
  /** Dark-theme image (or the only one). */
  src: ImageMetadata;
  /** Optional light-theme twin. */
  light?: ImageMetadata;
}

export type ProjectPreview =
  | { kind: "screenshot"; dark: ImageMetadata; light: ImageMetadata; alt: string }
  | { kind: "diagram"; name: DiagramName; alt: string }
  /** First image is the card preview; the rest are thumbnails. All open in the lightbox. */
  | { kind: "gallery"; caption: string; source?: ProjectLink; images: GalleryImage[] };

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  /** One line: what it is. */
  tagline: string;
  org: string;
  /** Optional: omitted when there is no confirmed title (the row is hidden). */
  role?: string;
  years: string;
  stack: string[];
  /** Where the card goes: a case study (or a section of one). */
  href: string;
  /** Text for the card's main action. */
  cta: string;
  /** Private work shows a "Private · case study" badge instead of public links. */
  visibility: "public" | "private";
  links?: ProjectLink[];
  /** Full-width card on wide screens (the first card always is). */
  featured?: boolean;
  preview: ProjectPreview;
}

/**
 * Data-import SaaS: re-run locally in Docker in Dec 2026 from the 2022 code with dummy config, outbound
 * network blocked, fictional data only and the product name hidden. The importer's private ML matching
 * package was not available, so a plain string-similarity stub stood in for it; the mapping shot says so.
 * Shared by the home-page card and the /work/data-import-saas/ case study.
 * TODO(confirm): Jinawong to OK showing a client product's UI (sample data, local run) under CLAUDE.md rule 2.
 */
export const dataImportShots: GalleryImage[] = [
  {
    title: "Import: upload a file",
    alt: "Embeddable importer, first step: an “Import product catalogue” drop zone for XLSX, CSV and XLS files with template downloads, and a five-step bar (Upload, Sheet Selection, Header Selection, Match Columns, Review Entries).",
    src: diUpload,
  },
  {
    title: "Import: map columns (matcher stubbed for local run)",
    alt: "Importer Match Columns step for a sample product CSV: file headers such as Item Title, Article No., Product group, Unit price (EUR), Qty on hand and Listed mapped to the target columns, with category values like “Electronic” mapped to “Electronics”. The ML matching engine was replaced by a simple stub for this local run.",
    src: diMatch,
  },
  {
    title: "Import: review and validation",
    alt: "Importer Review Entries step: a grid of ten sample products with four cells flagged, including a duplicate SKU, a missing SKU, a price written as “eur 42” and a tooltip that reads “Use the format ABC-1234”.",
    src: diReview,
  },
  {
    title: "Supplier portal",
    alt: "Supplier onboarding portal for a fictional customer: a four-step bar (Company Information, Product Information, Summary, Confirm form request), a “Fill in the partnership form” button and CSV/Excel template downloads.",
    src: diPortal,
  },
  {
    title: "Admin: data model columns",
    alt: "Admin console, product data model: six sample columns (SKU, product name, category, price, in stock, EAN) with type, internal key, label and Required validation.",
    src: diModel,
  },
  {
    title: "GraphQL API",
    alt: "GraphQL Playground on the local backend: an introspection query for the organization type, its JSON result and the schema panel listing types and inputs.",
    src: diGraphql,
  },
];

/**
 * GetPod live browser: a real encoder test run in Dec 2026 on a fictional sample page. One screen capture was
 * encoded twice at the same target bitrate, with the original and the changed picture settings. The frame is the
 * one with the median "before" score, cropped and enlarged 2x without smoothing. Not a live session.
 */
export const liveBrowserShots: GalleryImage[] = [
  {
    title: "Before and after: same frame, same target bitrate",
    alt: "The same crop of a sample order table, side by side. Before: letters and lines are smeared with blocky marks. After: item names, SKUs and table lines are sharp.",
    src: gbCompare,
  },
];

export const projects: Project[] = [
  {
    name: "GetPod",
    tagline:
      "A cloud dev-environment platform. I work across the web dashboard, the admin console and the Go APIs behind them.",
    org: "Crown Labs (Foundation Labs)",
    role: "Senior Full-Stack Engineer",
    years: "2022 – Now",
    stack: ["Next.js", "React 19", "Go", "Stripe", "Turborepo"],
    href: "/work/getpod-platform/",
    cta: "Read case study",
    visibility: "private",
    // Official screenshots published on docs.getpod.ai (Crown Labs), credited and linked.
    preview: {
      kind: "gallery",
      caption: "Official screenshots",
      source: { label: "docs.getpod.ai", href: "https://docs.getpod.ai/" },
      images: [
        {
          title: "Chat view",
          alt: "GetPod web app, chat view: a sidebar with New Chat, Agents, Files, Terminal, Providers, Connectors and Apps, recent chats and a daily usage panel with CPU, RAM and disk. The main panel shows “Start a new chat” with agent picks, a message box and sample prompts.",
          src: gpChat,
        },
        {
          title: "All Menus",
          alt: "GetPod web app with the All Menus panel open: a searchable, reorderable list of New Chat, Agents, Files, Terminal, Providers, Connectors, Apps, Ports, Skills and Cron Jobs, over the Providers page.",
          src: gpMenus,
        },
        {
          title: "Video: What is GetPod?",
          alt: "Poster for the official “What is GetPod?” introduction video: the GetPod.ai logo, the title, a “Thai narration + English captions” label and a browser window running a sample Next.js app.",
          src: gpIntro,
        },
      ],
    },
  },
  {
    name: "GetPod live browser",
    tagline:
      "A live view of an AI agent's browser, with sound. I led the work to make it steady and sharp, and to add the sound.",
    org: "Crown Labs (Foundation Labs)",
    role: "Led stability, picture quality and live sound",
    years: "2026",
    stack: ["Go", "WebRTC", "Video encoding", "Live audio", "Load testing"],
    href: "/work/getpod-browser/",
    cta: "Read case study",
    visibility: "private",
    featured: true,
    preview: { kind: "gallery", caption: "Lab test · sample page · same target bitrate", images: liveBrowserShots },
  },
  {
    name: "Content Studio",
    tagline: "An AI content and voice studio where people and agents plan, generate and track short videos.",
    org: "Independent",
    years: "2026",
    stack: ["React + Vite", "Express", "MongoDB", "ElevenLabs", "MCP"],
    href: "/work/multi-agent-ai-platform/#content-studio",
    cta: "Read case study",
    visibility: "private",
    preview: {
      kind: "gallery",
      caption: "Real UI · sample data",
      images: [
        {
          title: "Scene review canvas",
          alt: "Content Studio scene review canvas: five storyboard scenes for a sample reel, “Why does bread rise?”, each marked pass, fail or pending.",
          src: csCanvas,
        },
        {
          title: "Voice Studio",
          alt: "Content Studio Voice Studio: page, engine and voice pickers on the left, sample voice-over takes with players on the right.",
          src: csVoice,
        },
        {
          title: "Content library",
          alt: "Content Studio library: a grid of sample reels from four demo pages, each with a status badge.",
          src: csLibrary,
        },
      ],
    },
  },
  {
    name: "Multi-agent AI platform",
    tagline: "Specialized AI agents on Telegram, with background workers and MCP servers, self-hosted on Linux.",
    org: "Independent",
    role: "Builder & operator",
    years: "2026 – Now",
    stack: ["Claude Code", "MCP", "TypeScript", "Linux", "Telegram"],
    href: "/work/multi-agent-ai-platform/",
    cta: "Read case study",
    visibility: "private",
    links: [{ label: "claude-gateway", href: "https://github.com/0xTH0R/claude-gateway" }],
    preview: {
      kind: "gallery",
      caption: "Illustration · not a product screenshot",
      images: [
        {
          title: "Agent roster (illustration)",
          alt: "Illustration styled as a terminal: a status table of agents with role labels, model, channel, heartbeat and skill count. The command shown is stylised, not a real CLI.",
          src: rosterDark,
          light: rosterLight,
        },
        {
          title: "One task, end to end (illustration)",
          alt: "Illustration styled as a terminal: the event log of one sample task, from a Telegram message to a worker, a checkpoint, staged files and a summary. Sample text.",
          src: flowDark,
          light: flowLight,
        },
      ],
    },
  },
  {
    name: "Payment platform",
    tagline: "Stripe Connect payouts and fees, PayPal, Braintree, refunds through a queue, and webhooks.",
    org: "20Scoops CNX · client work",
    role: "Top contributor",
    years: "2019 – 2021",
    stack: ["Hapi", "PostgreSQL", "Redis", "Stripe Connect", "AWS SQS"],
    href: "/work/20scoops-german-startups/#payment-platform",
    cta: "Read case study",
    visibility: "private",
    preview: {
      kind: "diagram",
      name: "payments",
      alt: "Diagram: checkout calls a payment API that pays out through Stripe Connect, PayPal and Braintree, with refunds on a queue.",
    },
  },
  {
    name: "Data-import SaaS",
    tagline:
      "A B2B platform and embeddable importer where companies collect, map and validate supplier and product data. I worked on the NestJS + GraphQL backend: organizations, data models, auth and pipeline analytics.",
    org: "20Scoops CNX · client work",
    role: "Backend engineer",
    years: "2021 – 2022",
    stack: ["NestJS", "GraphQL", "MongoDB", "Nx", "AWS S3"],
    href: "/work/data-import-saas/",
    cta: "Read case study",
    visibility: "private",
    // Local run with sample data — see dataImportShots above.
    // TODO(confirm): product/client name stays hidden until Jinawong confirms it may be shown.
    preview: {
      kind: "gallery",
      caption: "Local run with sample data",
      images: dataImportShots,
    },
  },
  {
    name: "jinawong-site",
    tagline:
      "This site: an Astro monorepo with a tested component library, Lighthouse budgets in CI and safe content edits.",
    org: "Independent",
    role: "Design, build and CI",
    years: "2026",
    stack: ["Astro", "React", "TypeScript", "Storybook", "Cloudflare Pages"],
    href: "/how-this-site-is-built/",
    cta: "How it's built",
    visibility: "public",
    links: [{ label: "Repo", href: "https://github.com/jisack/jinawong-site" }],
    preview: {
      kind: "screenshot",
      dark: siteDark,
      light: siteLight,
      alt: "The “What I’ve built” section of jj.jisack.xyz: project cards with diagrams.",
    },
  },
];
