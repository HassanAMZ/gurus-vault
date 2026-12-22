---
guru: ai-engineer
id: OU0iA4Xo3Xw
title: "Stop Prompting, Start Delegating — Ross Cefalu & Dex Horthy, Factory"
date: 20261204
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 1:01:25
url: https://www.youtube.com/watch?v=OU0iA4Xo3Xw
transcript: youtube-captions
tags: [coding-agents, sub-agents, developer-tools, automation, architecture, prompting, agent-loops, model-choice, context-management, agent-memory, ci, code-review, code-quality, product-design, productivity, verification, agent-skills, infrastructure, testing, gtm, ai-products, open-source]
---

# Stop Prompting, Start Delegating — Ross Cefalu & Dex Horthy, Factory

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261204 · 1:01:25 · [watch](https://www.youtube.com/watch?v=OU0iA4Xo3Xw)

Ross Cefalu and Dex Horthy of Factory present Work Streams, an evolution of long-running agent orchestration built around an always-on orchestrator, a shared filesystem, embedded cron/webhook automations, and ephemeral cloud sandboxes. Through live demos and Q&A, they share hard-won practices for scaling to dozens of concurrent agents, eliminating PR review bottlenecks with semantic walkthroughs, and compiling recurring human code-review critiques into strict Oxlint rules.

This is a 1:01:25 video. These are selected points only; watch it for the full teaching.

## Lessons

- [1:45](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=105s) Delegate directional work to an always-on Orchestrator rather than manually prompting one-off coding sessions (*Work Streams*). Why: Treating the orchestrator like an engineering manager lets it break down specs, spin up workers, and slice PRs while keeping the human free to steer high-level goals without interrupting execution. #coding-agents #sub-agents #developer-tools
- [3:46](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=226s) Structure autonomous engineering around five proven long-running workflows: dev partner, vulnerability remediation, migrations, metric hill-climbing, and personalized review (*Work Streams*). Why: Each pattern balances planning depth and autonomy differently—from weeks-long hands-off legacy migrations with validation loops to daily vulnerability sweeps and custom performance-regression reviewers. #coding-agents #automation #architecture
- [10:20](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=620s) Give long-running agents clear goals and guardrails instead of micromanaging step-by-step implementation details. Why: Over-prescriptive upfront prompts lock agents into the human's biases and prevent autonomous systems from discovering cleaner solutions. #prompting #coding-agents #agent-loops
- [13:53](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=833s) Keep the orchestrator focused strictly on coordination and cascade model tiers down to workers. Why: When the orchestrator delegates work instead of executing directly, it remains instantly responsive to human questions; Factory recommends putting the strongest SOTA model on the orchestrator and cheaper models on simpler worker tasks. #sub-agents #model-choice #architecture
- [16:23](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=983s) Maintain multi-week coherence across subjective product work using a shared filesystem for humans, orchestrator, and workers (*Shared folder / RPI*). Why: Objective metrics are easy to hill-climb, but subjective taste, PRDs, RPI docs, handoffs, and per-teammate review preferences drift unless persisted in a shared source-of-truth workspace. #context-management #agent-memory #sub-agents
- [19:28](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=1168s) Embed cron and webhook automations inside agent workstreams and allow the orchestrator to propose new ones. Why: Event triggers (e.g., PR change-request webhooks, 15-minute PR status checks, automatic merge-conflict fixes, auto-merge on green) eliminate repetitive human babysitting of multi-PR stacks. #automation #agent-loops #ci
- [26:54](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=1614s) Cap the number of simultaneously open PRs an agent swarm can hold to avoid thrashing CI and review bots. Why: After 10–30 concurrent open PRs overwhelmed Factory's CI team, Dex configured his orchestrator to keep only 2 open PRs at a time and promote queued drafts only after a merge. #ci #code-review #automation
- [31:10](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=1870s) Keep specialized planning agents long-lived alongside disposable implementation workers so specs stay synchronized with code. Why: Keeping the PRD agent alive lets the orchestrator automatically route implementation surprises back to it to update requirements docs without human prompting. #sub-agents #context-management #code-quality
- [37:48](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=2268s) Invest more heavily in upfront PRDs and technical designs as team size and agent parallelism grow. Why: On a 50-engineer high-agency team building many features simultaneously, shared specs align pods early—and a zero-backend static HTML doc saving review comments to `localStorage` with copy-to-clipboard streamlines pasting human critiques straight to agents. #product-design #developer-tools #productivity
- [39:28](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=2368s) Redesign PR review around semantic walkthroughs and automated UI verification videos instead of alphabetical file diffs (*PR Walkthroughs*). Why: When swarms open 37 to 100+ PRs a day, PR review is the #1 bottleneck; AI-restructured walkthroughs ordered by intent (product change -> DB schema -> API -> UI) plus agent-recorded UI walkthrough videos maximize human comprehension speed. #code-review #verification #developer-tools
- [42:30](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=2550s) Close the loop from human code review into detection files, skills, and deterministic linter rules so you never repeat feedback. Why: Periodic automations can mine repeated PR review comments and compile them into updated repo skills or deterministic Oxlint rules (including natural-language rules via Oxlint's Jev plugin), continuously reducing human review load. #code-review #code-quality #agent-skills
- [46:02](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=2762s) Use strict linters to enforce architectural bans that humans previously found too tedious to follow. Why: Both Factory and HumanLayer banned React `useEffect` hooks codebase-wide with an Oxlint rule; agents cleanly obey hard lint failures and rewrite better patterns without complaining or slowing velocity. #code-quality #coding-agents #architecture
- [51:55](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=3115s) Move from local git worktrees to pre-baked ephemeral cloud sandboxes once agent swarms scale past a handful of workers. Why: At 30–50 parallel agents, local worktrees suffer port conflicts, agents killing sibling services, Mac OOMs from concurrent compilers (`tsgo`), and noisy performance benchmarks, whereas per-agent cloud VMs run full stacks (even local `k3d` Kubernetes clusters) cleanly in isolation. #infrastructure #coding-agents #testing
- [55:00](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=3300s) General-purpose coding-agent orchestration already delivers high leverage for non-engineering teams. Why: At Factory, sales runs one workstream per customer account to maintain living context, and the head of finance is the company's second-highest token spender running books and spreadsheets. #productivity #gtm #ai-products

## Quotes

- [43:30](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=2610s) "We never have to say the same thing twice, right?"
- [47:36](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=2856s) "In general, my take is like linters are necessary but not sufficient."
- [55:00](https://www.youtube.com/watch?v=OU0iA4Xo3Xw&t=3300s) "I also have the opinion that like the best coding agents are just the best agents."
