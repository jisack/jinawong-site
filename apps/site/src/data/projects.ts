// Project showcase on the home page. Every claim here must already be in profile.ts or a case study.
// Previews: a real screenshot only for public things I own; everything else gets a high-level diagram
// (ProjectDiagram.astro). Never screenshots of employer, client or private systems (CLAUDE.md rule 2).
import type { ImageMetadata } from "astro";
import siteDark from "../assets/projects/jinawong-site-dark.png";
import siteLight from "../assets/projects/jinawong-site-light.png";

export type DiagramName = "getpod" | "content-studio" | "agents" | "payments";

export type ProjectPreview =
  | { kind: "screenshot"; dark: ImageMetadata; light: ImageMetadata; alt: string }
  | { kind: "diagram"; name: DiagramName; alt: string };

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
    preview: {
      kind: "diagram",
      name: "getpod",
      alt: "Diagram: a monorepo with a web dashboard and an admin console on top of Go APIs for VMs, AI models and billing.",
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
      kind: "diagram",
      name: "content-studio",
      alt: "Diagram: the web UI and agents over MCP share storyboards; job workers call voice, image and video providers.",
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
      kind: "diagram",
      name: "agents",
      alt: "Diagram: Telegram talks to claude-gateway, which routes to specialist agents backed by MCP servers and workers.",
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
