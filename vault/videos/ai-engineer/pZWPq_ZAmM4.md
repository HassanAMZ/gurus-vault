---
guru: ai-engineer
id: pZWPq_ZAmM4
title: "What it takes to set intelligence free — Fabian Hedin, CTO, Lovable"
date: 20261119
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 22:25
url: https://www.youtube.com/watch?v=pZWPq_ZAmM4
transcript: youtube-captions
tags: [sub-agents, strategy, model-choice, ai-products, product-design, gtm, agent-harnesses, infrastructure, verification, architecture, agent-loops, debugging, context-management, deployment, security, model-cost, developer-tools, productivity, evals]
---

# What it takes to set intelligence free — Fabian Hedin, CTO, Lovable

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261119 · 22:25 · [watch](https://www.youtube.com/watch?v=pZWPq_ZAmM4)

Fabian Hedin, co-founder and CTO of Lovable, walks through how Lovable went from an early 2023 multi-agent failure to running unbounded 10+ hour agents at over 1 billion tokens per minute. He details Lovable's three-pillar architecture: a Git-like append-only event trajectory with stateless workers surviving 700 deploys/day, 230ms checkpointed forkable VMs with copy-on-write RAM and a Rust-rewritten JS dev server, and inner/outer verification loops tied to live business metrics.

## Lessons

- [0:32](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=32s) Match multi-agent complexity to current model intelligence—building elaborate agent societies too early breaks products. Why: Lovable almost died in 2023 building a multi-agent front-end/back-end framework on GPT-4; retreating in late 2024 to one responsive main LLM plus small retrieval models saved the company until frontier models matured enough to run multi-agent systems at 1B+ tokens/min. #sub-agents #strategy #model-choice #ai-products
- [5:13](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=313s) Design agent platforms around business outcomes rather than code generation by bundling cloud and growth primitives. Why: Lovable exposes hosting (DB, auth, storage, security scanners, backups, logs) and business capabilities (payments, email, SEO, Google/Meta ads, conversion analytics) directly to the agent so users build monetizable businesses, not just repositories. #ai-products #product-design #strategy #gtm
- [7:49](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=469s) Enable unbounded 10+ hour agent runs by engineering three pillars together: durable runtime, checkpointed compute, and dual-loop verification (*Runtime-Compute-Verification Architecture*). Why: Lovable removed its historical 30-minute agent cap only after solving persistent task state, fast forkable sandboxes, and continuous error/outcome feedback loops. #agent-harnesses #infrastructure #verification #architecture
- [8:50](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=530s) Give each always-on agent an inbox feeding a Git-inspired append-only trajectory of parent-linked events (*Git-Inspired Agent Trajectory*). Why: Humans, other agents, and cron schedules drop messages into the inbox while parent pointers let Lovable fork parallel agents at any historical step with zero history duplication and replay any UI state deterministically for debugging. #architecture #agent-loops #debugging #sub-agents
- [11:23](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=683s) Decouple raw task history from LLM prompt rendering so compaction and formatting adapt per model. Why: Persisting every tool call, failure, and platform event in an immutable log separate from prompt construction lets Lovable render optimal compacted prompts dynamically for different models and context lengths. #context-management #agent-harnesses #model-choice #architecture
- [12:55](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=775s) Keep agent worker processes stateless between tool calls so continuous production deploys never interrupt long-horizon tasks. Why: Lovable deploys ~700 times per day (every 2 minutes, including urgent Linux kernel patches); persisting state to the event log after each turn lets new deploy processes seamlessly pick up 10-hour customer tasks mid-flight. #deployment #infrastructure #architecture #security
- [14:58](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=898s) Checkpoint entire agent VMs (disk, RAM, and running processes) after every turn to unlock 230ms starts and seamless spin-down (*Golden Checkpoints*). Why: Cloning a golden checkpoint with OS, tools, and ready dev server takes ~230ms; per-turn checkpoints let Lovable sleep idle sandboxes after 10 minutes and wake them sub-second without dropping in-transit HTTP requests. #infrastructure #deployment #model-cost #developer-tools
- [16:29](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=989s) Combine copy-on-write RAM with lazy memory streaming so forking hundreds of parallel agent sandboxes costs almost nothing. Why: CoW RAM allocates pages only on write when spawning parallel drafts/experiments, while streaming OS memory first from cold object storage boots VMs before hundreds of megabytes of memory finish loading. #infrastructure #architecture #sub-agents #deployment
- [18:03](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=1083s) Rewrite heavy sandbox bottlenecks like the Node.js dev server in Rust to cut startup latency and multiply VM density. Why: Forking and rewriting their JS dev server in Rust to drop Node.js made cold starts 2x faster, cut preview startup from 40s to 3s, shrank memory footprint 6.5x, and gave explicit write control to maximize copy-on-write RAM savings. #infrastructure #architecture #developer-tools #productivity
- [19:34](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=1174s) Pair inner-loop technical verification with an outer production loop driven by live user behavior, A/B tests, and payment conversions (*Inner-Loop and Outer-Loop Verification*). Why: Inner-loop checks (build, lint, types, runtime errors, headless browser) keep single turns valid, while outer-loop business telemetry between turns lets agents optimize copy, conversions, and business strategy. #verification #evals #ai-products #gtm

## Cases

- [0:32](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=32s) **Lovable (formerly GPT Engineer)**: Early 2023 multi-agent architecture degraded reliability on GPT-4, and later scaling to 10+ hour autonomous agents faced 40s preview cold starts, high VM RAM cost, and interruptions from 700 daily deploys → Simplified to a single LLM in late 2024 to survive, then re-architected for modern models with Git-like append-only trajectories, stateless workers, 230ms CoW-RAM VM checkpoints, and a Rust dev server (40s→3s preview, 6.5x less RAM), now running 1B+ tokens/minute. #ai-products #infrastructure #architecture #deployment

## Quotes

- [5:13](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=313s) "In the end what matters is actually not the code. What matters is the outcomes."
- [13:25](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=805s) "At Lovable this system we deploy to it 700 times per day. So that's about once every two minutes."
- [18:03](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=1083s) "We rewrote it in Rust. We went from getting this preview from 40 seconds to three seconds."
