---
guru: theo-browne
id: XR8DKGE-fMM
title: "/swarm is amazing (kinda)"
date: 20261219
kind: video
format: teaching
value: high
channel: @theo
duration: 26:28
url: https://www.youtube.com/watch?v=XR8DKGE-fMM
transcript: youtube-captions
tags: [sub-agents, agent-loops, coding-agents, verification, testing, infrastructure, model-choice, code-review, skills, deployment, performance, prompting]
---

# /swarm is amazing (kinda)

[Theo Browne](../../cards/theo-browne.md) · video · 20261219 · 26:28 · [watch](https://www.youtube.com/watch?v=XR8DKGE-fMM)

Theo breaks down when agent swarms actually work (unbound parallel discovery of many small wins, not single hard problems), the prerequisites you must earn first (CPU/RAM, realistic test environments, self-verification), why one model family should command itself while other families review, and the exact pr-sweep workflow that landed 138 performance PRs in T3 Code from one thread.

## Lessons

- [2:32](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=152s) Reserve swarms for unbound parallel discovery of many small wins, never single hard bugs or planning. Why: Adding chefs doesn't cook a 20-minute steak faster; less than 1–10% of Theo's work fits swarms, yet those open-ended hunts produce 1/3 to 1/2 of his merged PRs. #sub-agents #agent-loops #coding-agents
- [8:11](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=491s) Earn the right to swarms by building CPU/RAM capacity, realistic multi-OS test environments, and self-verification first. Why: Swarms bottleneck on traditional CPU/RAM and simulators—not GPUs—and without end-to-end agent verification (including video evidence on PRs) swarms only generate piles of unverified slop. #sub-agents #verification #testing #infrastructure
- [11:15](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=675s) Let one model family command its own swarm; bring other model families in read-only at the end to review. Why: Labs RL-train frontier models to orchestrate their own family, not rivals; cross-model commander/worker setups produce poor code, whereas cross-model review catches blind spots cleanly. #sub-agents #model-choice #code-review
- [15:48](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=948s) Triage bulk swarm PRs on two separate axes—Win and Shipping Risk—and auto-merge only unanimous low-risk wins across three model families (*PR Sweep (pr-sweep)*). Why: Never mix problem severity with patch risk (a critical data-loss fix can be low shipping risk; a big speedup can be high risk), define low risk as shippable as-is with zero caveats beyond green CI, and require agreement from GPT-6.3 Astra, Claude Fable 5.2, and Gemini 4 Neon. #code-review #sub-agents #skills #deployment
- [20:26](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=1226s) Re-run open-ended improvement hunts with a second model family once the first model starts tapping out. Why: Different model families explore codebases down genuinely different paths; running Gemini 4 Neon xhigh after Astra uncovered a fresh wave of performance wins. #model-choice #agent-loops #performance
- [22:30](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=1350s) Encode step-by-step workflows, not hardcoded worker counts, swarm skills, or fake persona roles. Why: Fixed worker counts contradict unbound parallelism, tools should handle spawning, and persona roles ("you are the design engineer") are outdated compared to letting frontier models spot bugs across any layer. #sub-agents #skills #prompting
- [25:31](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=1531s) Pair autonomous swarms with release-level safety nets such as nightly channels, gradual rollouts, and feature flags. Why: High-volume swarms will break things more often even with multi-model review, so you need a system above the code itself to catch regressions before all users feel them. #deployment #sub-agents #verification

## Cases

- [4:36](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=276s) **Open-source desktop coding harness (T3 Code, ~500k MAU)**: Finding and shipping dozens of real performance improvements across desktop and mobile without drowning maintainers in unreviewed PRs. → Prompt GPT-6.3 Astra Ultra with Tobi Lütke's "cracked friend found a 10x speedup" hunt, spawn full-stop worker threads across Linux/mini-PC/laptop machines, triage batches with a 3-model pr-sweep skill (Astra + Fable 5.2 + Neon) auto-merging unanimous low-risk PRs, add a Neon xhigh second pass, and run a separate visualizer dash thread—landing 138 PRs in ~6 human prompts. #sub-agents #performance #code-review #agent-loops

## Quotes

- [8:11](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=491s) "You have to earn the right to swarms... until you've built pipelines where your agents can validate their work."
- [15:48](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=948s) "Do not mix problem severity with patch risk."
