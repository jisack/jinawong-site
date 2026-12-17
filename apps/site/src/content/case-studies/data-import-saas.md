---
# Facts from the 2022 project archive scan (commits 2021-06 → 2022-05). Screens and diagram: data/caseStudyMedia.ts.
# TODO(confirm): product and client names stay out until Jinawong confirms they may be shown.
# TODO(confirm): role title "Backend engineer" (the scan suggests a backend lead role).
# TODO(confirm): whether Jinawong also worked on the importer SDK itself — until then, backend support only.
# TODO(confirm): profile.ts already lists "Full-stack Developer · nuvo, Dec 2021 – May 2022" — reconcile org/role with that.
# TODO(confirm): exact period (commits run Jun 2021 – May 2022) before tightening "2021 – 2022".
title: Data-import SaaS
summary: A B2B platform and embeddable importer where companies collect, map and validate supplier and product data.
org: 20Scoops CNX · client work
role: Backend engineer
period: 2021 – 2022
order: 6
stack:
  - NestJS
  - GraphQL
  - MongoDB
  - Nx
  - AWS S3
  - Cypress
  - Jest
  - GitHub Actions
problem: >-
  A client's SaaS helped companies collect supplier and product data. Each company defines its own data model.
  Suppliers then upload spreadsheets through a portal or an importer embedded in the company's web app, and the
  data is mapped to the model and validated before it is accepted.
outcome:
  - Companies managed their organization and team, with invites and account verification.
  - Users signed in with GitHub; embedded importers checked in with a license key.
  - Data-pipeline activity was collected and shown in dashboards.
  - Backend changes shipped from an Nx monorepo with Cypress and Jest tests in GitHub Actions.
---

## What I built

- **NestJS + GraphQL backend** in an Nx monorepo, behind the admin console, the supplier portal and the importer.
- **Organizations and users** — organization management, team invites and account verification.
- **Auth** — GitHub login for people, license keys for embedded importers.
- **Analytics** — collecting data-pipeline events and the dashboards on top of them.
- **Soft delete** instead of hard deletes.
- **Backend support for the importer SDK** (React and Angular): license checks and receiving imported data.
- **Tests and CI** — Cypress and Jest, run in GitHub Actions.

The screens below come from a local run of the 2022 code with sample data. The column matcher was replaced by a
simple stub for that run.
