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

export type DiagramName = "getpod" | "content-studio" | "agents" | "payments";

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
  preview: ProjectPreview;
}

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
