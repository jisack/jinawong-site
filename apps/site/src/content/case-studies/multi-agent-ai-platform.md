---
title: Multi-agent AI platform
summary: My self-hosted fleet of 8+ specialized agents on Telegram, with background workers, MCP servers, a content studio and a video pipeline.
org: Independent
role: Builder & operator
period: Jan 2026 – Present
order: 3
stack:
  - Claude Code
  - MCP
  - TypeScript
  - React + Vite
  - Express
  - MongoDB
  - ffmpeg + Remotion
  - Linux
  - Telegram
problem: >-
  One general assistant is not enough for real work. I wanted specialists — each with its own memory,
  tools and permissions — that I can reach from my phone, that hand long jobs to background workers, and
  that share real tools: a content studio, a video pipeline and publishing. All of it on one self-hosted
  Linux server that has to stay up while heavy renders run.
outcome:
  - 8+ specialized agents running day to day on a self-hosted gateway.
  - A content studio with 60+ MCP tools that agents use to plan, generate and publish short videos.
  - A shared ffmpeg + Remotion toolkit with Thai captions, run one render at a time behind a memory guard.
  - A hardened server — key-only SSH, default-deny firewall, databases bound to localhost with auth.
  - Contributor to claude-gateway — 53 commits on computer use, MCP and orchestration.
metrics:
  - value: 8+
    label: specialized agents
  - value: 60+
    label: MCP tools in the content studio
  - value: "53"
    label: commits to claude-gateway
---

## What I built

- **An agent fleet on Telegram.** Each agent has its own workspace, memory, skills and scoped credentials — content, trading, research and operations each get a specialist.
- **Background workers.** The orchestrator hands long tasks to workers, which report progress and return a verified result to the chat. Workers can't send messages or touch other agents' files.
- **Searchable long-term memory.** Durable facts stay small and load into every session; task history lives in topic files that agents search on demand.
- **MCP servers and custom skills** that give agents real tools — media generation, video assembly, publishing and a cloud browser.
- **Upstream contributions** to claude-gateway, the multi-agent gateway the fleet runs on: computer use, MCP tools and orchestration.

## Content studio

A web app where people and agents plan, generate and track short-form videos across several Facebook pages.

- **React + Vite** front end with TanStack Query; **Express + MongoDB** back end; installable as a PWA.
- **Background job workers** for video, image, voice, music and sound effects. Each job records its provider, credential and cost, and a job still running at boot is marked failed — never resubmitted — so a crash can't charge twice.
- **Agent API + MCP server.** A key-authenticated machine API, wrapped as an MCP server with 60+ tools, so agents create projects, generate scenes and manage characters the same way a person does in the UI.
- **Facebook sync and dashboard** — published posts link back to their projects, with views and watch time from the Graph API.

## Video toolkit

- **Remotion templates** (Thai captions, product card, intro/outro, ranking chart) rendered as transparent overlays, composited with **ffmpeg**: trim, concat, 9:16, music ducking and −14 LUFS loudness.
- **One CLI and one MCP server** shared by every content agent, so they all build videos the same way.
- **Render safety.** Heavy renders take a shared lock and run as a separate systemd unit with memory and CPU limits, outside the process manager, so one render can't restart the whole fleet. Before any restart, a check confirms nothing is rendering.

## Operations

- **Self-hosted on one Linux server**: Node services under pm2, databases in Docker, log rotation and disk-capacity checks.
- **Hardening**: key-only SSH, a default-deny firewall with fail2ban, databases bound to localhost with authentication, and secrets in owner-only files — never in a repo.
- **Incident habits**: a written audit before any change, backups before every edit, and a short note on what happened and what to watch next.

## Architecture

```text
Telegram
   │
   ▼
claude-gateway        routing · memory · sessions · cron
   │
   ▼
agent (Claude Code)
   ├── skills
   ├── MCP servers ──▶ content studio · video toolkit · browser
   └── background workers
          │
          └──▶ verified result back to the chat

content studio        React + Vite  ─▶  Express + MongoDB
                                         └─▶ job workers ─▶ AI providers · Drive · Facebook
```

High-level only — hostnames, ports and internal endpoints are left out on purpose.
