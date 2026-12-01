// Profile facts. Source of truth: resume-C2. Anything new here must be
// confirmable by Jinawong before it ships.

export const profile = {
  name: "Jinawong Jino",
  title: "Senior Full-Stack Engineer",
  valueProp:
    "10+ years shipping web products end-to-end — now also building the AI-agent tooling that lets teams ship faster.",
  location: "Thailand · Remote (UTC+7)",
  email: "jinawong.jino@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/jinawong",
    github: "https://github.com/jisack",
    githubAlt: "https://github.com/0xTH0R",
  },
  languages: "Thai (native) · English (professional)",
  education: "Bachelor’s Degree, Computer Information System, RMUTL (2012–2016)",
} as const;

/** GitHub accounts for the GitHub menu, main account first. */
export const githubAccounts = [
  { href: profile.links.github, label: "@jisack", note: "Main", rel: "me noopener" },
  { href: profile.links.githubAlt, label: "@0xTH0R", note: "Secondary", rel: "me noopener" },
];

/** Impact strip on the home page. Every number is already on the resume or a case study. */
export const headlineStats = [
  { value: "10+", label: "years shipping web products" },
  { value: "Top 3", label: "GetPod contributor, ~25% of ~9.5k commits" },
  { value: "57%", label: "of desktop-app commits (main contributor)" },
  { value: "26", label: "GitHub Actions workflows built and maintained" },
  { value: "~230", label: "test files added at GetPod" },
  { value: "8+", label: "agents in my self-hosted AI fleet" },
] as const;

export interface ExperienceEntry {
  period: string;
  title: string;
  org: string;
  orgNote?: string;
  current?: boolean;
  points: string[];
}

export const experience: ExperienceEntry[] = [
  {
    period: "Jun 2022 – Present",
    title: "Senior Full-Stack Engineer",
    org: "Crown Labs",
    current: true,
    points: [
      "GetPod platform and desktop app across a TypeScript + Go monorepo.",
      "Kittycorn (DeFi): NestJS + GraphQL backend, Next.js dashboard, Uniswap V4 subgraph.",
    ],
  },
  {
    period: "Jan 2026 – Present",
    title: "AI Agent Systems",
    org: "Independent",
    current: true,
    points: [
      "Self-hosted multi-agent platform on Claude Code; video and content automation with ffmpeg, the Facebook Graph API and ElevenLabs.",
    ],
  },
  {
    period: "Dec 2021 – May 2022",
    title: "Full-stack Developer",
    org: "nuvo",
    points: [
      "Developed and maintained full-stack web applications across frontend and backend in a fast-paced product team.",
    ],
  },
  {
    period: "Mar 2016 – May 2022",
    title: "Web Developer → Senior Web Developer",
    org: "20Scoops CNX",
    orgNote: "Chiang Mai — product-engineering arm of Hamburg-based 20Scoops Venture Capital",
    points: [
      "Built web products for German startups in the venture portfolio, collaborating remotely in English with German founders and product owners.",
      "Handled architecture decisions and code reviews, and mentored developers.",
    ],
  },
];

export const toolbox = [
  { area: "Frontend", items: ["React", "TypeScript", "Next.js", "Vite", "Electron", "Astro", "Tailwind"] },
  {
    area: "Backend",
    items: ["Go", "Node.js", "NestJS", "Express", "GraphQL", "PostgreSQL", "MongoDB", "Stripe"],
  },
  { area: "Infra", items: ["Docker", "GitHub Actions", "AWS", "Cloudflare Pages", "Linux", "pm2", "systemd"] },
  { area: "AI", items: ["Claude Code", "MCP", "Multi-agent orchestration", "LLM-powered product features"] },
  { area: "Testing", items: ["Vitest", "Testing Library", "Playwright", "Jest"] },
  { area: "Earlier backend", items: ["PHP", "Laravel", "MySQL"], note: "20Scoops, 2016–2022" },
] as const satisfies readonly { area: string; items: readonly string[]; note?: string }[];

/** "How I develop" on /about. Every point maps to a case study or the resume. */
export const practices = [
  {
    title: "AI-assisted, human-owned",
    body: "I use Claude Code every day, with repo-level conventions and custom skills. I read every line before it merges, and I know where AI saves time and where it writes bloated or wrong code — so the gates catch it, not the users.",
  },
  {
    title: "Tests on the flows that matter",
    body: "Unit tests next to the code, Playwright for user flows, and CI that blocks the merge. At GetPod I added ~230 test files; on this site, every component has behavior and accessibility tests.",
  },
  {
    title: "Money paths, done carefully",
    body: "Stripe subscriptions at GetPod: billing history, tier downgrades, cancellations and refunds. In my content studio every paid AI job records its cost, and a crash never resubmits a job — so nothing is charged twice.",
  },
  {
    title: "Gates, not heroics",
    body: "26 GitHub Actions workflows at GetPod: checks, migration lint, Docker builds and per-environment deploys, with Claude Code reviewing PRs. Schemas reject bad content and bad data before it ships, so non-engineers can contribute safely.",
  },
  {
    title: "Reviews and mentoring",
    body: "As a senior at 20Scoops I owned architecture decisions and code reviews and mentored developers. I still review AI-generated and human code the same way: small diffs, clear reasons, tests attached.",
  },
  {
    title: "Production I can operate",
    body: "I run my own Linux server end to end: process supervision, resource limits for heavy jobs, log rotation, backups and security hardening. I write down what broke and what changed.",
  },
] as const;
