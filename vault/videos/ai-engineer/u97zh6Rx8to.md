---
guru: ai-engineer
id: u97zh6Rx8to
title: "Should This Merge? — Itamar Friedman, Qodo"
date: 20261204
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 11:42
url: https://www.youtube.com/watch?v=u97zh6Rx8to
transcript: youtube-captions
tags: [code-review, automation, ci, architecture, verification, deployment, migrations, code-quality, debugging, coding-agents, agent-loops, strategy, evals, ai-safety, security, ai-products]
---

# Should This Merge? — Itamar Friedman, Qodo

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261204 · 11:42 · [watch](https://www.youtube.com/watch?v=u97zh6Rx8to)

Itamar Friedman (Qodo) explains how to automate the PR approval bottleneck when AI agents generate bursts of pull requests across repositories by introducing an independent, composable 'merge risk' signal. He breaks merge risk into three orthogonal dimensions—potential damage, blast radius, and behavioral complexity—and outlines a three-lane approval policy for reaching Level 4 software-factory automation.

## Lessons

- [0:31](https://www.youtube.com/watch?v=u97zh6Rx8to&t=31s) Build merge-decision automation on top of AI review findings, because findings alone still leave humans as the SLA bottleneck (*Merge Risk*). Why: When agents open bursts like 9 PRs across 4 repos simultaneously, pointing out code issues doesn't restore throughput unless the system also estimates whether a PR can safely auto-merge. #code-review #automation #ci
- [2:36](https://www.youtube.com/watch?v=u97zh6Rx8to&t=156s) Decompose merge risk into three orthogonal dimensions instead of a single opaque score (*Orthogonal Merge Risk (Potential Damage, Blast Radius, Behavioral Complexity)*). Why: Separating potential damage (business criticality + reversibility), blast radius (implicit reach across components/user flows), and behavioral complexity (concurrency/ordering/algorithmic difficulty) makes risk explainable and actionable. #code-review #architecture #verification
- [3:06](https://www.youtube.com/watch?v=u97zh6Rx8to&t=186s) Distinguish one-way doors from two-way doors inside potential damage. Why: Irreversible changes like database migrations or shared transaction libraries carry far higher failure cost than easily revertible docs or isolated edits. #deployment #architecture #migrations
- [3:36](https://www.youtube.com/watch?v=u97zh6Rx8to&t=216s) Never equate diff size with behavioral complexity. Why: Small changes touching algorithms, concurrency, or execution ordering are hard for both humans and AI to reason about and demand stricter review policies than large mechanical diffs. #code-review #code-quality #debugging
- [4:40](https://www.youtube.com/watch?v=u97zh6Rx8to&t=280s) Deliver merge risk as orthogonal labels plus senior-reviewer one-line justifications and an agent mitigation prompt. Why: Structured labels power automation while concise explanations, linked evidence reports, and a ready-to-run prompt let a coding agent refactor a medium-risk PR down to low risk. #code-review #coding-agents #automation
- [5:40](https://www.youtube.com/watch?v=u97zh6Rx8to&t=340s) Keep merge-risk scoring independent from defect-finding reviews and re-runnable in a mitigation loop. Why: Treating risk estimation as a standalone, composable unit encourages developers and agents to hit the same spec with lower risk and re-score until eligible for auto-merge. #agent-loops #ci #code-review
- [6:41](https://www.youtube.com/watch?v=u97zh6Rx8to&t=401s) Adopt a three-lane approval policy—auto-approve low risk, review medium PRs, and deeply audit high-risk specs and plans (*Three-Lane L4 Automation Policy*). Why: Auto-approving even 30% of PRs in a green lane unlocks major throughput toward L4 software-factory automation while focusing scarce human judgment on yellow and red lanes. #deployment #automation #strategy
- [8:14](https://www.youtube.com/watch?v=u97zh6Rx8to&t=494s) Treat unknown risk as high risk and evaluate both individual PRs and multi-PR work packages. Why: Keeping PR units preserves rollback/blame, while package-level scoring prevents merging orphaned PRs when dependent changes stall and fight software drift. #deployment #architecture #verification
- [9:16](https://www.youtube.com/watch?v=u97zh6Rx8to&t=556s) Never let the coding agent self-score its own merge risk in the same session or harness. Why: Same-session self-evaluation suffers from compliance bias and harness-level bias, so risk scoring must come from an independent reviewer system. #evals #code-review #ai-safety
- [10:17](https://www.youtube.com/watch?v=u97zh6Rx8to&t=617s) Require all security and review findings to be addressed in addition to passing the merge-risk threshold. Why: Two PRs with identical aggregate risk can have different approval eligibility; potential damage is the heaviest axis, and unresolved findings must still block auto-approval. #security #code-review #verification

## Cases

- [10:47](https://www.youtube.com/watch?v=u97zh6Rx8to&t=647s) **Qodo**: AI code-review users still suffered worsening PR review SLAs because finding defects did not tell teams which PRs could safely auto-approve. → Built an independent merge-risk evaluator outputting orthogonal labels (blast radius, behavioral complexity, potential damage), concise explanations, drill-down reports, and agent mitigation prompts gated alongside security/review findings. #code-review #ai-products #automation

## Quotes

- [3:36](https://www.youtube.com/watch?v=u97zh6Rx8to&t=216s) "Size doesn't mean complexity."
- [6:41](https://www.youtube.com/watch?v=u97zh6Rx8to&t=401s) "Even if it's just 30% by the way, you want to auto approve."
- [8:14](https://www.youtube.com/watch?v=u97zh6Rx8to&t=494s) "Do not allow unknown. That's high risk."
