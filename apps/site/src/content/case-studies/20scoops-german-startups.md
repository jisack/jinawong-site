---
title: "20Scoops: products for German startups"
summary: Five years building web products for startups in a Hamburg-based venture portfolio, from Chiang Mai.
org: 20Scoops CNX
role: Web Developer → Senior Web Developer
period: Mar 2017 – Mar 2022
order: 6
stack:
  - React
  - Node.js
  - JavaScript
  - Laravel
  - MySQL
  - MongoDB
problem: >-
  20Scoops Venture Capital in Hamburg backed early-stage startups; 20Scoops CNX in Chiang Mai built their
  products. Founders and product owners were in Germany, the engineers in Thailand — so the work had to
  run remotely, in English, across time zones.
outcome:
  - Built web products for German startups in the venture portfolio.
  - Grew from web developer to senior, owning architecture decisions and code reviews.
  - Mentored developers on the team.
metrics:
  - value: "5"
    label: years building for German startups
---

## What I built

- **Web products for portfolio startups**, working directly with German founders and product owners.
- **Remote collaboration in English** across the Hamburg ↔ Chiang Mai split and the time-zone gap.
- **Engineering standards** as a senior: architecture decisions, code reviews and mentoring developers.

## Payment platform

From 2019 to 2021 I was the top contributor on a client's payment platform. The client stays unnamed.

- **Stripe Connect** payouts and application fees, plus **PayPal** and **Braintree**.
- **Refunds through an AWS SQS queue**, QR payments and webhooks.
- Built on **Hapi, PostgreSQL and Redis**, with Jest/Mocha tests and Prometheus/Grafana monitoring.

## Data-import SaaS

From 2021 to 2022 I worked on the NestJS + GraphQL backend of a client's data-import platform.
[Read the case study](/work/data-import-saas/).

## Architecture

```text
  Hamburg, Germany                       Chiang Mai, Thailand
┌──────────────────────────┐          ┌──────────────────────────┐
│ 20Scoops Venture Capital │  remote, │ 20Scoops CNX             │
│ founders · product owners│◀────────▶│ product engineering team │
└──────────────────────────┘  English └────────────┬─────────────┘
                                                   ▼
                                   web products for portfolio startups
```
