---
guru: ai-engineer
id: PEkRWqhBbl4
title: "Earning Autonomy: From Missions to Workstreams — Luke Alvoeiro, Factory"
date: 20261212
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 15:47
url: https://www.youtube.com/watch?v=PEkRWqhBbl4
transcript: youtube-captions
tags: [coding-agents, automation, enterprise, machine-trust, sub-agents, agent-harnesses, code-review, model-cost, context-management, agent-loops, infrastructure, deployment, security, architecture, product-design, debugging, ci, agent-memory, agent-skills, verification, evals, code-quality, strategy, productivity]
---

# Earning Autonomy: From Missions to Workstreams — Luke Alvoeiro, Factory

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261212 · 15:47 · [watch](https://www.youtube.com/watch?v=PEkRWqhBbl4)

Luke Alvoeiro, who leads Factory's core agent team, explains how Factory evolved from one-shot multi-agent Missions into continuous, human-governed Workstreams that run like an operating system for software engineering. He details how programmatic tool calling, pluggable VPC sandboxes, shared workstream memory, mainline-enforced risk judges, and graduated L1-to-L4 autonomy let Factory's Droid agent write 99% of ~800 weekly PRs while earning auto-merge privileges via regret-free merge rate.

## Lessons

- [0:01](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=1s) Ramp coding-agent autonomy one checkpoint at a time instead of handing over full lights-out control on day one (*Software Factory Loop*). Why: Luke Alvoeiro observes across Nvidia, T-Mobile, and Adobe that the strongest software factories are built around humans who standardize the signal-to-validation loop and raise agent trust only as output quality proves itself. #coding-agents #automation #enterprise #machine-trust
- [2:34](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=154s) Avoid upfront-only multi-agent specs that discourage mid-run interruption or silo context to one user. Why: Factory's Missions product worked for clear migrations but failed most daily work because it lacked interactive feedback mid-run, suffered scope creep from ~60 to 200+ features when adversarial review ran at every milestone, and hid learned context from teammates. #sub-agents #agent-harnesses #code-review #model-cost
- [4:38](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=278s) Use programmatic tool calling (code mode) so long-horizon agents batch tool calls in one script instead of looping per call (*Programmatic Tool Calling (Code Mode)*). Why: Moving 150 Linear tickets dropped from ~30 inference requests and 1 million tokens to a single model-generated script using ~60k tokens, running faster while returning only success status to context. #agent-harnesses #model-cost #context-management #agent-loops
- [6:09](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=369s) Separate compute into reusable, governable sandbox environments rather than running parallel agents on one shared machine (*Environments*). Why: Single-machine execution caused file and resource contention; Factory's Environments package repos, tools, and dependencies under one control plane running inside the customer's own VPC on EC2 or Kubernetes. #infrastructure #deployment #security #enterprise
- [6:40](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=400s) Replace rigid multi-agent DAGs with a lightweight OS-scheduler orchestrator that assigns areas of ownership (*Workstreams*). Why: Hard-coded agent DAGs proved too rigid, expensive, and brittle; Workstreams use short instructions ('delegate first', assign ownership, route matching tasks to owners) and can graduate from a user's credentials to an org-controlled service account. #sub-agents #architecture #agent-harnesses #automation
- [8:42](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=522s) Deduplicate multi-source engineering signals into a single spec before writing any code. Why: A workstream triage listener polls Slack channels every 30 minutes, deduplicates complaints against Linear issues and Sentry alerts, weighs them against the workstream goal, and merges a Slack report and customer error into one change spec. #automation #product-design #debugging #agent-loops
- [9:13](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=553s) Map each delivery stage to explicit L1-to-L4 autonomy checkpoints unlocked only by observed reliability (*L1-L4 Autonomy Levels*). Why: At L1 the workstream pauses for human approval at spec, PR, and merge; teams dial up toward L4 auto-merge only after seeing consistently accurate specs and clean PRs rather than making an all-or-nothing trust bet. #machine-trust #automation #code-review #ci
- [10:14](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=614s) Give workstreams a shared filesystem for memory and versioned skills, and proactively mine teammates' PRs. Why: Shared folders prevent cold starts across agents and let parallel investigators write findings to one place for the orchestrator to merge, while automated jobs pull recent human PRs and review comments into team memory and skills. #agent-memory #agent-skills #sub-agents #context-management
- [11:15](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=675s) Enforce platform-level validation with a risk judge that reads its policy strictly from the mainline branch (*Risk Judge*). Why: After code review, security review, and live-preview QA resolve every thread, the risk judge checks out and tests the diff against mainline policy so a malicious or sloppy PR cannot rewrite the rules judging it. #verification #security #code-review #ci
- [11:46](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=706s) Close the validation feedback loop with weekly review-comment mining and daily revert/Sentry root-cause tracing. Why: Weekly Droids promote only review comments that authors actually acted on into review guidelines, while daily Droids trace reverts, hotfixes, and new Sentry errors back to the culprit PRs. #code-review #debugging #evals #agent-loops
- [12:16](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=736s) Gate L4 auto-merge on regret-free merge rate beating the human baseline side by side (*Regret-Free Merge Rate*). Why: Like self-driving cars needing fewer crashes than human drivers, Factory tracks the share of PRs requiring zero reverts or follow-up fixes for Droid vs. humans and turns on L4 only when Droid outperforms humans. #evals #code-quality #machine-trust #automation
- [14:47](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=887s) Audit whether you have a software factory or just faster engineers by asking if you can name and track your signals. Why: Most teams let Slack bugs, failing CI, error spikes, and stale tickets wait on a human to notice; picking the single biggest time-sink signal and assigning an L1 workstream starts the shift to engineers regulating a self-improving system. #strategy #automation #productivity #ci

## Cases

- [13:16](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=796s) **Factory (internal engineering on Droid Workstreams)**: Scaling software delivery and recurring maintenance (Slack bug reports, flaky tests) without drowning engineers in manual triage and PR reviews → Ran Factory on its own Workstreams with L1-L4 checkpoints and platform validation: shipped ~800 dev-branch PRs in an October week (99% written by Droid, 100% reviewed by Droid, 52% initiated by Workstreams), with autonomous workstreams merging 53 Slack-bug PRs/week and ~40 flaky-test PRs/week. #coding-agents #automation #ci #productivity
- [4:38](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=278s) **Factory Droid Harness (Linear bulk migration benchmark)**: Long-horizon multi-tool tasks multiplied inference latency, prompt-cache misses, and bloated tool outputs across thousands of turns → Switched the harness to programmatic tool calling (code mode), cutting a 150-ticket Linear project migration from ~30 inference requests and 1M tokens down to one script and ~60k tokens. #agent-harnesses #model-cost #context-management

## Quotes

- [1:01](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=61s) "Every signal goes through the same stages, so you standardize the process, not the output."
- [11:46](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=706s) "It reads its policy from our mainline branch so that the change can't rewrite the rules."
- [14:16](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=856s) "As more work flows unrestricted, your engineers become the regulators of this system."
