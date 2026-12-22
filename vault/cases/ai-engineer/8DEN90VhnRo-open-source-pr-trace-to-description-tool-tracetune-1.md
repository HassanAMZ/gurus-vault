---
guru: ai-engineer
video: 8DEN90VhnRo
date: 20261215
tags: [context-management, model-cost, code-review, benchmarks]
---

# Open-source PR trace-to-description tool (TraceTune + Relate)

**Problem:** LLM-generated PR descriptions hallucinated test coverage/order and burned excessive tokens mining raw agent logs.

**Advice (AI Engineer (@aiDotEngineer)):** Replace LLM log-mining with deterministic in-memory graph assembly (Relate) plus a Sonnet writer and parallel Haiku accuracy/completeness reviewers—improving quality (+2.0 pts Claude, +4.4 pts Codex) and cutting cost 31%–41% across 20 benchmarked PRs.

Source: [Warning: This Pull Request Contains Graphic Content — Stephen Chin & Cassandra Chin](../../videos/ai-engineer/8DEN90VhnRo.md) at [19:38](https://www.youtube.com/watch?v=8DEN90VhnRo&t=1178s)
