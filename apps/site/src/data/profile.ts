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

/** "Core strengths" on the home page. Mirrors resume B; every claim is on the resume. */
export const coreStrengths = [
  {
    title: "Backend & APIs",
    body: "Go APIs, NestJS + GraphQL in Nx monorepos, Node (Hapi, Express) and Laravel on PostgreSQL, MySQL, MongoDB and Redis.",
    tags: ["Go", "NestJS + GraphQL", "Nx", "Hapi / Express", "Laravel"],
  },
  {
    title: "Payments",
    body: "Stripe Connect payouts and application fees, PayPal, Braintree, refunds via AWS SQS and webhooks in production; Stripe billing at GetPod.",
    tags: ["Stripe Connect", "PayPal", "Braintree", "AWS SQS", "Webhooks"],
  },
  {
    title: "CI/CD, testing & monitoring",
    body: "Built and maintained the CI/CD pipeline on GitHub Actions and drove test coverage at GetPod; Jest, Mocha, Cypress and PHPUnit; Prometheus/Grafana and Sentry.",
    tags: ["GitHub Actions", "Jest", "Cypress", "Prometheus / Grafana", "Sentry"],
  },
  {
    title: "AI-assisted engineering",
    body: "Claude Code daily, directed and reviewed: CLAUDE.md, custom test and PR-review skills. I run my own multi-agent AI platform on Linux.",
    tags: ["Claude Code", "MCP", "AI agents", "Linux"],
  },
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
    orgNote: "Foundation Labs Co., Ltd., Thailand",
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
    points: ["Built and maintained full-stack web apps, frontend and backend, in a fast-paced product team."],
  },
  {
    period: "Mar 2016 – May 2022",
    title: "Web Developer → Senior Web Developer",
    org: "20Scoops CNX",
    orgNote: "Chiang Mai — product-engineering arm of Hamburg-based 20Scoops Venture Capital",
    points: [
      "Built web products for German startups in the venture portfolio, collaborating remotely in English with German founders and product owners.",
      "Handled architecture decisions and code reviews, mentored developers, and wrote the team's Hapi boilerplate generator.",
      "Payment platform (2019–21), top contributor: Stripe Connect payouts and fees, PayPal, Braintree, an SQS refund queue, QR payments and webhooks on Hapi, PostgreSQL and Redis; Jest/Mocha, Prometheus/Grafana.",
      "Document SaaS (2021–22), backend lead: Nx, NestJS + GraphQL + MongoDB, AWS S3, React/Angular uploader SDKs, Cypress + Jest.",
      "Insurance-broker suite (2017–22), lead contributor: Express + MongoDB services, Vue + Vuex apps and a shared Vue component library, socket.io.",
      "Events platform (2017–18): Laravel + Vue + MySQL apps with PHPUnit tests.",
    ],
  },
];

export const toolbox = [
  {
    area: "Backend",
    items: ["Go", "Node.js", "NestJS", "GraphQL", "Hapi", "Express", "PHP", "Laravel", "REST / OpenAPI", "Python"],
  },
  {
    area: "Frontend",
    items: ["React", "TypeScript", "Next.js", "Vite", "Vue + Vuex", "Angular", "Electron", "Astro", "Tailwind"],
  },
  { area: "Payments", items: ["Stripe", "Stripe Connect", "PayPal", "Braintree", "Webhooks", "AWS SQS refunds"] },
  { area: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  {
    area: "Infra & DevOps",
    items: [
      "Docker",
      "GitHub Actions",
      "AWS (S3, SQS, ECR)",
      "Cloudflare Pages",
      "Nx",
      "Turborepo",
      "Linux",
      "pm2",
      "systemd",
    ],
  },
  { area: "Monitoring", items: ["Prometheus", "Grafana", "Sentry"] },
  {
    area: "Testing",
    items: ["Jest", "Mocha", "Cypress", "PHPUnit", "Vitest", "Testing Library", "Playwright"],
  },
  { area: "AI", items: ["Claude Code", "MCP", "Multi-agent orchestration", "LLM-powered product features"] },
] as const satisfies readonly { area: string; items: readonly string[]; note?: string }[];

/** "How I develop" on /about. Every point maps to a case study or the resume. */
export const practices = [
  {
    title: "AI-assisted, human-owned",
    body: "I use Claude Code every day, with repo-level conventions and custom skills. I read every line before it merges, and I know where AI saves time and where it writes bloated or wrong code — so the gates catch it, not the users.",
  },
  {
    title: "Tests on the flows that matter",
    body: "Unit tests next to the code, Playwright or Cypress for user flows, and CI that blocks the merge. I've shipped with Jest, Mocha, PHPUnit and Vitest. At GetPod I drove test coverage across the monorepo; on this site, every component has behavior and accessibility tests.",
  },
  {
    title: "Money paths, done carefully",
    body: "Stripe subscriptions at GetPod: billing history, tier downgrades, cancellations and refunds. Before that, at 20Scoops: Stripe Connect payouts and fees, PayPal, Braintree, refunds through an AWS SQS queue, and webhooks. In my content studio every paid AI job records its cost, and a crash never resubmits a job — so nothing is charged twice.",
  },
  {
    title: "Gates, not heroics",
    body: "At GetPod I built and maintain the CI/CD pipeline on GitHub Actions: checks, migration lint, Docker builds and per-environment deploys, with Claude Code reviewing PRs. Schemas reject bad content and bad data before it ships, so non-engineers can contribute safely.",
  },
  {
    title: "Reviews and mentoring",
    body: "As a senior at 20Scoops I owned architecture decisions and code reviews and mentored developers. I still review AI-generated and human code the same way: small diffs, clear reasons, tests attached.",
  },
  {
    title: "Production I can operate",
    body: "I run my own Linux server end to end: process supervision, resource limits for heavy jobs, log rotation, backups and security hardening. I write down what broke and what changed. Services I built at 20Scoops shipped with Prometheus/Grafana and Sentry.",
  },
] as const;
