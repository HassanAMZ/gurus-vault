---
guru: ai-engineer
id: JNexz3Tbiu8
title: "Build the Workshop Before the Software Factory — Armin Ronacher, Earendil"
date: 20261122
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 19:56
url: https://www.youtube.com/watch?v=JNexz3Tbiu8
transcript: youtube-captions
tags: [code-quality, strategy, coding-agents, agent-harnesses, model-choice, benchmarks, productivity, technical-debt, open-source, architecture, code-review, hiring, verification, prompting, security, infrastructure, model-cost, context-management, automation]
---

# Build the Workshop Before the Software Factory — Armin Ronacher, Earendil

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261122 · 19:56 · [watch](https://www.youtube.com/watch?v=JNexz3Tbiu8)

Armin Ronacher of Earendil (creators of the Pi coding agent) argues engineers should build a high-craft workshop ('atelier') before chasing fully automated software factories. Using a year of telemetry from his own Pi sessions, he shows how model progress expanded autonomous runtimes without harness changes while human attention and maintenance stayed flat, and highlights durable suspendable agents plus Code Mode combined with fast decision models as the next harness frontier.

## Lessons

- [0:32](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=32s) Build a high-craft workshop ('atelier') before a software factory to raise ambition and quality rather than just code volume (*Atelier Before Factory*). Why: Like an artist using CNC machines and 3D printers, coding agents pay off most when used to build faster, memory-safe, more ambitious software rather than churning out bloated apps. #code-quality #strategy #coding-agents
- [1:35](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=95s) Avoid over-building brittle harness plugins because frontier model improvements absorb them automatically. Why: Earendil's Pi coding agent kept the exact same core harness and tools for a full year, yet became vastly stronger—making older plugins like PiAutoResearch unnecessary. #agent-harnesses #model-choice #coding-agents
- [2:35](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=155s) Track session telemetry to adapt your workflow to longer autonomous model trajectories. Why: Across Armin Ronacher's default Pi sessions over a year (analyzed with Jev), human corrections steadily fell, P90 run duration jumped from ~2.5 minutes (Opus 4.6) to 14+ minutes, and models shifted heavily toward Bash autonomously. #agent-harnesses #benchmarks #coding-agents
- [6:07](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=367s) Plan around human attention as a fixed ceiling: project creation got trivial, but active maintenance capacity stayed flat. Why: Armin's daily prompts stayed flat (~120–190/day) while agent runtime exploded; he created 141 Git repos in a year yet actively maintains only ~10–15, and a peer shut down a fully automated OSS repo once he stopped caring and wanted his tokens back. #productivity #technical-debt #open-source
- [8:10](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=490s) Develop the judgment to push back on agents so goal-completion rewards do not create a bloated 'Simpson car' codebase. Why: Agents are RL-rewarded for checking off immediate goals, which piles on bolted-on features and explodes internal complexity unless an experienced engineer enforces architectural cohesion. #architecture #code-quality #technical-debt
- [9:12](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=552s) Moderate shipping velocity to stay within your own comprehension rather than outsourcing understanding to agents (*True Skill vs. Agent Skill*). Why: Armin contrasts 'true skill vs. agent skill'—his non-engineer son's PRs using the exact same harness differ sharply in quality—and notes that having to query an agent during high-stakes meetings breaks engineering trust. #code-quality #code-review #hiring
- [10:14](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=614s) Hook into long agent trajectories at ~70% completion with concise typeset HTML executive summaries. Why: When you stop reading every line of code, prompting the agent before verification to generate a clean HTML summary lets you audit architecture and intent before completion. #verification #code-review #prompting
- [11:18](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=678s) Preserve shared standards and upstream collaboration instead of letting agents fork every format and library. Why: While reducing dependencies is valuable, uncontrolled agent re-implementations (like divergent tar archive parsers) break interoperability because human agreement on specs—not writing code—is the real bottleneck. #open-source #architecture #code-quality
- [13:50](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=830s) Invest agent leverage into formal verification, native performance, and memory-safe languages like Rust. Why: As frontier models find security vulnerabilities effortlessly, agents lower the adoption barrier for Rust and native apps over bloated Electron wrappers. #security #verification #architecture
- [15:20](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=920s) Design overnight agents as durable, suspendable workflows to self-restart and capture flex-tier inference discounts (*Durable Agents*). Why: Long tasks fail if they need manual restarts, and discounted flex scheduling pauses token streaming for minutes—so harnesses must suspend both the agent and sandbox to avoid paying idle compute costs. #infrastructure #model-cost #agent-harnesses
- [16:52](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=1012s) Pair Code Mode (JavaScript tool orchestration) with fast classifier/decision models to process thousands of items outside LLM context (*Code Mode + Decision Models*). Why: Inspired by Cloudflare, letting an agent write a JS workflow that invokes tools directly and routes every `if` branch to a fast, KV-cache-free decision model like Jev crunches 3,000 customer support tickets in moments instead of hours. #agent-harnesses #model-cost #context-management

## Cases

- [1:35](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=95s) **Earendil (Pi Coding Agent)**: Measuring how much real coding-agent gains come from harness churn versus underlying model progress and human attention. → Held the Pi core harness unchanged for 12 months; P90 run length grew from 2.5 min (Opus 4.6) to 14+ min, prompts stayed flat at 120–190/day, and active maintained repos stayed at 10–15 out of 141 created. #agent-harnesses #coding-agents #benchmarks
- [18:56](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=1136s) **Code Mode + Jev Support Triage Pattern**: Running 3,000 incoming customer support requests through a standard LLM agent loop takes hours and burns context/KV-cache costs. → Have the coding agent generate an on-demand JavaScript workflow in Code Mode that calls Jev for each conditional routing branch, triaging thousands of tickets in moments. #agent-harnesses #model-cost #automation

## Quotes

- [1:35](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=95s) "The Pi coding agent has not really changed in a year on the core harness."
- [8:41](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=521s) "It is very easy to basically create the Simpson car of all the features in a software."
- [19:27](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=1167s) "Now that we can build everything, maybe we should not."
