---
guru: ai-engineer
id: hUCn9ZnXujQ
title: "Build a Coding Agent Harness From an Empty Loop — Tejas Kumar, IBM"
date: 20261203
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 1:01:19
url: https://www.youtube.com/watch?v=hUCn9ZnXujQ
transcript: youtube-captions
tags: [agent-harnesses, architecture, coding-agents, context-management, debugging, evals, ai-products, agent-loops, ai-safety, model-cost, sub-agents, benchmarks, local-models, infrastructure, strategy, model-choice, product-design]
---

# Build a Coding Agent Harness From an Empty Loop — Tejas Kumar, IBM

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261203 · 1:01:19 · [watch](https://www.youtube.com/watch?v=hUCn9ZnXujQ)

Tejas Kumar (IBM AI R&D, builder of the Bob coding agent and Granite models) live-builds a production-capable coding agent harness in TypeScript starting from a 10-line empty loop. He walks through tools, step/token budgets, permission gates, tool-output truncation, prompt caching, 90k-token auto-compaction, clean-context subagent phases, offline local-model swaps, domain swaps to browser use, and a build-vs-buy matrix for durable agent execution.

This is a 1:01:19 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:15](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=195s) Reduce every modern agent harness to three core pillars: tools, context primitives, and guardrails (*Three-Pillar Harness Model*). Why: Whereas Tejas broke harnesses into six components in March 2026, tools (action), context management (caching/compaction/truncation), and guardrails (budgets/permissions) now encompass every real-world harness. #agent-harnesses #architecture #coding-agents
- [6:49](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=409s) Use the Canary Technique to detect silent context forgetting in raw multi-turn loops (*Canary Technique*). Why: Instructing a model to prefix every response with a sentinel word like 'Roger' immediately reveals when long conversations begin dropping early instructions. #context-management #debugging #evals
- [8:50](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=530s) Recognize that every AI product is a domain-specific harness wrapping a language-only model. Why: The LLM only emits text; the harness executes tools, manages context, and enforces domain rules—whether for coding (Claude Code, Codex, Pi), general chat (ChatGPT), computer use, or fintech. #agent-harnesses #ai-products #architecture
- [19:04](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=1144s) Structure an agent harness as two nested loops: an outer user-turn loop wrapping an inner tool-execution loop. Why: The inner agent loop calls the LLM, checks whether stop_reason is tool_use, dispatches via a tool registry lookup, and immediately appends tool_result messages until the model stops requesting tools. #agent-loops #agent-harnesses #architecture
- [27:43](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=1663s) Pair hard step/token budgets with human confirmation gates that return instructive error messages on refusal (*Budget + Gate Guardrails*). Why: Capping runs (e.g., 25 steps and 300k total tokens) prevents runaway spend, while asking permission before destructive tools and returning 'The person said no, ask them what to do instead' guides recovery. #agent-harnesses #ai-safety #model-cost
- [33:51](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=2031s) Truncate oversized tool outputs and auto-compact before provider pricing cliffs, not at the maximum context window. Why: Unbounded tool results can dump megabytes into context, and exceeding 100k input tokens triggers a 5x price jump on Claude Haiku—so Tejas auto-compacts at 90k tokens and tells the agent to request smaller slices. #context-management #model-cost #agent-harnesses
- [34:53](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=2093s) Enable ephemeral prompt caching as a non-negotiable baseline in multi-turn harnesses to cut token spend 2-3x. Why: In his live side-by-side Haiku 5.5 test, adding Anthropic ephemeral cache_control cut cost from $0.02 (28,339 uncached tokens) to $0.008 even with more tokens processed. #model-cost #context-management #agent-harnesses
- [42:33](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=2553s) Split long-horizon tasks into clean-context subagent phases coordinated by a lead agent passing summary notes (*Phases Pattern*). Why: In Tejas's own 120-step benchmark, one continuous loop succeeded only 29% of the time even with caching, whereas 10 phases of 12 steps via a runPhase tool raised completion to 85%. #sub-agents #context-management #benchmarks
- [46:06](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=2766s) Decouple your harness core from both the model provider and the domain toolset. Why: Keeping caching, context management, and guardrails generic let Tejas swap cloud Claude for offline IBM Granite 4 Tiny on Ollama and pivot from coding tools to cloud browser-use tools with minimal diff. #agent-harnesses #local-models #architecture
- [54:20](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=3260s) Build your domain tool registry, gates, phases, and budgets in-house, but buy durable execution infrastructure (*Harness Build-vs-Buy Matrix*). Why: Domain logic (like stripping huge Amazon tracking query params from browser snapshots) is your product moat, while Temporal, Inngest, Restate, or managed loops handle crash recovery, retries, and legal SLA accountability. #infrastructure #strategy #agent-harnesses
- [56:55](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=3415s) Invest in harness design and pre-deployment evals before upgrading to a more expensive model (*Super-Harness*). Why: Tejas's March 2026 demo showed a strong harness let GPT-3.5 Turbo match Claude Opus on scoped tasks, and reliable eval-backed harnesses are the prerequisite for autonomous software factories and future 'super-harnesses'. #evals #model-choice #agent-harnesses

## Quotes

- [19:04](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=1144s) "An agent is a loop and a harness is also a loop."
- [56:55](https://www.youtube.com/watch?v=hUCn9ZnXujQ&t=3415s) "You don't always need a bigger model."
