---
title: CI/CD + Claude Code PR review
summary: Built and maintained the CI/CD pipeline on GitHub Actions — PR checks, Docker builds and AWS deploys, with Claude Code PR review built in.
org: Crown Labs (Foundation Labs)
role: CI/CD owner
period: "2026"
order: 4
stack:
  - GitHub Actions
  - Docker
  - AWS
  - Claude Code
  - Vitest
  - Playwright
problem: >-
  A fast-moving monorepo with many services and a lot of AI-assisted code. Every change needed the same
  gates — checks, builds, reviews, tests — and every service needed a repeatable path to each environment.
outcome:
  - A CI/CD pipeline covering PR gates, Docker builds and per-environment deploys.
  - Claude Code reviews pull requests as part of CI.
  - Drove test coverage across the monorepo.
metrics:
  - value: Owner
    label: CI/CD pipeline on GitHub Actions
---

## What I built

- **PR gates**: Go checks, formatting, migration linting, web and docs checks, and Docker builds — run on every pull request.
- **Deploy workflows** per service and environment to AWS (container registry and S3).
- **Claude Code PR review** in CI, plus repo-level `CLAUDE.md` and custom skills for unit tests, e2e tests and review — so AI-assisted changes follow the same conventions as hand-written ones.
- **Tests** across the stack — I drove test coverage across the monorepo.

## Architecture

```text
pull request
    │
    ├─▶ checks: Go · format · migration lint · web · docs
    ├─▶ docker build
    ├─▶ Claude Code review ──▶ comments on the PR
    │
 merge
    │
    └─▶ deploy per service ──▶ develop ──▶ production   (AWS)
```

The same idea runs this site: see [How this site is built](/how-this-site-is-built/).
