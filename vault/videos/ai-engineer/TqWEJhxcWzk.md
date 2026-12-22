---
guru: ai-engineer
id: TqWEJhxcWzk
title: "Agentic Code Review with Omnigent — Elise Gonzales & Bradford Chang, Databricks"
date: 20261213
kind: video
format: teaching
value: medium
channel: @aiDotEngineer
duration: 1:02:01
url: https://www.youtube.com/watch?v=TqWEJhxcWzk
transcript: youtube-captions
tags: [code-review, agent-harnesses, model-choice, ci, security, workflow, testing, automation, open-source]
---

# Agentic Code Review with Omnigent — Elise Gonzales & Bradford Chang, Databricks

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261213 · 1:02:01 · [watch](https://www.youtube.com/watch?v=TqWEJhxcWzk)

Elise Gonzales and Bradford Chang (Databricks) run a hands-on workshop with Omnigent, an open-source meta-harness over Claude Code, Codex, and Pi, showing how declarative YAML configs weave multiple harnesses and models on a single PR review, enforce cross-harness tool policies alongside OS/VM sandboxes, and automate issue reproduction and repair across ~4,400 PRs/month.

This is a 1:02:01 video. These are selected points only; watch it for the full teaching.

## Lessons

- [5:18](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=318s) Combine multiple coding harnesses and models on the same PR diff and unify their findings (*Meta-Harness Cross-Review (Polly)*). Why: Elise Gonzales and Bradford Chang (Databricks) show that running both Claude Code and Codex via Omnigent catches distinct bugs—in their demo, Claude Code flagged a missing regression test that Codex missed—just like getting a second human reviewer. #code-review #agent-harnesses #model-choice
- [36:37](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=2197s) Keep review focus prompts and model routing in declarative YAML so teams can cut style noise and swap models without rewriting CI. Why: Explicitly scoping focus to production readiness, backward compatibility, failure handling, and file/line evidence while instructing "skip style-only feedback" immediately removes noisy comments and lets teams switch Sonnet to Opus in one line. #code-review #ci #agent-harnesses
- [52:51](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=3171s) Treat harness tool policies and OS/VM sandboxes as defense in depth—policies steer across harnesses, sandboxes hard-block dangerous actions. Why: Enforcing uniform policies (like blocking secret leaks or repo-wide search) in a meta-harness stops teams from re-implementing checks per tool, while running untrusted PR repair agents in ephemeral sandboxes protects GitHub runners from prompt injection. #security #agent-harnesses #ci
- [59:00](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=3540s) Automate consistent issue reproduction before dispatching an automated fix PR on high-volume repos. Why: Managing ~4,400 PRs/month on Omnigent, Databricks pairs an auto-triage and reproduction agent with an OmniResolve fix agent so maintainers only decide whether the fix matches product direction. #workflow #testing #automation #open-source

## Quotes

- [2:45](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=165s) "At this point, I think a lot of the bottleneck we have is in human attention."
- [52:51](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=3171s) "this is not a sandbox. This is a policy... Best strategy is always defense in depth."
