---
guru: ai-engineer
id: IPh9YsWvDQk
title: "New Ways of Working with Codex — Dominik Kundel & Charlie Guo, OpenAI"
date: 20261117
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 58:03
url: https://www.youtube.com/watch?v=IPh9YsWvDQk
transcript: youtube-captions
tags: [agents-md, mcp, context-management, developer-tools, product-design, coding-agents, agent-memory, security, automation, reasoning-effort, model-cost, infrastructure, deployment, ai-products, productivity, sub-agents, agent-harnesses, model-choice, architecture, prompting]
---

# New Ways of Working with Codex — Dominik Kundel & Charlie Guo, OpenAI

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261117 · 58:03 · [watch](https://www.youtube.com/watch?v=IPh9YsWvDQk)

Dominik Kundel and Charlie Guo from OpenAI's developer experience team walk through major Codex and ChatGPT Work advances across context gathering, ultra-fast UI iteration, cloud execution, full-stack ChatGPT Sites, and multi-agent delegation. They share concrete internal workflows—from autonomous midnight launches and DaVinci Resolve video editing to voice control planes, ambient Dots, peer sub-agents, and reasoning-effort tuning.

## Lessons

- [4:16](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=256s) Keep repo coding standards in AGENTS.md and linters, then rely on cross-tool plugins to enable 'vague prompting' (*Vague Prompting*). Why: Unifying the open-source Codex harness across CLI, desktop, ChatGPT Work, and Slack lets remote MCP plugins share Slack and Drive context across every surface so users can prompt like talking to a colleague. #agents-md #mcp #context-management
- [9:55](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=595s) Build custom plugin UI extensions to surface internal design systems and workflows directly inside the agent composer. Why: Plugin extensions add sidebar pages and `@`-mention composer autocompletes (e.g., Dom's one-shot Design System browser) so exact component specs are injected natively without manual copy-paste or search. #developer-tools #context-management #product-design
- [13:00](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=780s) Send App Shots (screenshot plus OS accessibility tree) instead of plain screenshots to coding agents (*App Shots*). Why: App Shots (double-Command on Mac, double-Alt on Windows) include off-screen/below-the-fold text, numbers, and UI structure from the accessibility tree alongside the visual image. #context-management #developer-tools #coding-agents
- [15:35](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=935s) Use OS event-stream history rather than continuous screenshots to capture user workflow habits into agent memory (*Computer History*). Why: macOS Computer History tracks lightweight event streams (far faster and more token-efficient than screenshots) to learn habits like switching blog drafts from Google Docs to ChatGPT Space, with pause and retroactive clear controls. #agent-memory #context-management #security
- [19:12](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=1152s) Collaborate on specs and runbooks in agent-editable pages with per-page auto-update instructions (*AGENTS.md for Pages*). Why: ChatGPT Space avoids PR-markdown and Google Doc copy-paste loops by letting humans and agents co-edit rich pages with live cursors and scheduled assistant instructions ('AGENTS.md for individual pages') so runbooks stay current. #agents-md #context-management #automation
- [21:44](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=1304s) Reserve Ultra Fast inference (8x speed at 6x cost) for hot-reloading interactive UI exploration on light reasoning, not compile-bound tasks. Why: Compile times and E2E tests erase inference speedups; Ultra Fast shines when paired with a hot-reloading dev server, `light` reasoning, and in-app browser Annotations (plus custom Annotations API for selectable regions). #reasoning-effort #model-cost #product-design
- [31:27](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=1887s) Replace home-grown Mac Mini and VPS agent fleets with snapshotted multi-repo cloud VMs connected via Tailscale or OIDC. Why: Codex Cloud V2 auto-discovers dependencies and scripts across multiple repos, snapshots and refreshes `main` in the background for instant starts, and reaches private internal services via Tailscale/OIDC without public exposure. #infrastructure #deployment #security
- [37:36](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=2256s) Use full-stack micro-apps (DB, storage, auth, plugins) to automate internal media pipelines and replace static status decks. Why: ChatGPT Sites bundle D1 database, R2 storage, Sign in with ChatGPT auth, and plugins—powering OpenAI's internal Cut Room (automated DaVinci Resolve video editing) and interactive 8-bit/iPhone-viewer internal recaps. #ai-products #automation #developer-tools
- [45:43](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=2743s) Treat agent voice mode as a multi-thread control plane rather than single-thread dictation (*Voice Control Plane*). Why: Charlie Guo uses Codex Voice (often muted with no talk-back) to check PR reviews, query Slack, spin up new threads, pin critiques, and drive background computer use across apps simultaneously. #developer-tools #productivity #sub-agents
- [49:17](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=2957s) Deploy ambient proactive agents ('Dots') as a cross-channel safety net and Slack delegation sink (*Ambient Safety Net & Delegation Sink*). Why: Unlike interactive coding threads, Dots proactively surface PR bugs, merge conflicts, cross-channel team misalignments, calendar overlaps, and commute hazards, while accepting forwarded Slack messages like a direct report. #automation #productivity #agent-harnesses
- [51:51](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=3111s) Dial reasoning effort down when new models ship and delegate selectively across model tiers via a coordinator skill (*Tiered Model Delegation*). Why: Maxing out extra-high reasoning often wastes cost and causes overthinking; start at `high` (or run Sol on `medium` delegating hard problems to Astra-high and tedious work to Luna-high), testing lower tiers each generation. #reasoning-effort #model-choice #model-cost
- [53:55](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=3235s) Use communicating peer sub-agents for interdependent parallel tracks and independent thread-of-threads when you want steerable lanes (*Peer Sub-Agents*). Why: Instead of forcing one rigid upfront plan for coupled web and mobile work, peer sub-agents coordinate backend/client contract changes live, while spawning independent top-level threads preserves direct human steering. #sub-agents #architecture #coding-agents
- [56:59](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=3419s) Periodically abandon legacy prompt scaffolding whenever a new model launches and only restore what still breaks. Why: Model capabilities shift rapidly, so keeping old workarounds by habit can hurt performance; test raw first and add back only the guardrails that still solve real failures. #prompting #model-choice #agent-harnesses

## Cases

- [8:24](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=504s) **OpenAI Developer Experience (Midnight Docs Launch)**: Coordinating a Sunday midnight documentation launch required monitoring PR approval, Slack changes, and deployment timing over the weekend. → Instructed Codex with Slack/GitHub plugins to shepherd approval, watch Slack for changes, answer a Saturday colleague asking for the preview URL, and trigger deployment 20 minutes early—going live at 12:04 AM with zero human intervention. #automation #deployment #mcp
- [38:07](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=2287s) **OpenAI Developer Experience ('Cut Room' Video Pipeline)**: Manual editing of launch and secondary product videos slowed down DevEx launches. → Built an internal ChatGPT Site (D1 + R2 + auth) where teammates upload footage/B-roll and leave comments, handing off to a remote Codex agent with DaVinci Resolve skills that autonomously cut secondary GPT-6 Astra launch videos. #automation #ai-products
- [49:48](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=2988s) **OpenAI Internal Dots Deployment**: Interactive coding agents miss passive cross-channel risks until a human explicitly asks. → Ran Dots connected to GitHub, Slack, and calendars as an ambient safety net, catching a PR bug, a merge conflict, a teammate working on stale context in another Slack channel, a double-booked meeting, and a local wildfire affecting commute. #automation #productivity

## Quotes

- [4:16](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=256s) "We're increasingly getting into this world of vague prompting."
- [20:43](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=1243s) "You can think of this as like AGENTS.md for your individual pages."
- [56:59](https://www.youtube.com/watch?v=IPh9YsWvDQk&t=3419s) "Every time a new model comes out, consider abandoning the things that you've been doing so far."
