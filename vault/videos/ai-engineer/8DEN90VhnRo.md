---
guru: ai-engineer
id: 8DEN90VhnRo
title: "Warning: This Pull Request Contains Graphic Content — Stephen Chin & Cassandra Chin"
date: 20261215
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 25:32
url: https://www.youtube.com/watch?v=8DEN90VhnRo
transcript: youtube-captions
tags: [code-review, context-management, verification, hallucination, model-cost, architecture, model-choice, benchmarks]
---

# Warning: This Pull Request Contains Graphic Content — Stephen Chin & Cassandra Chin

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261215 · 25:32 · [watch](https://www.youtube.com/watch?v=8DEN90VhnRo)

Stephen Chin and Cassandra Chin show why coding agents hallucinate PR descriptions after context compaction and demonstrate TraceTune + Relate (an embedded Rust graph DB), proving that assembling a deterministic evidence graph over agent traces lets a Sonnet writer plus parallel Haiku reviewers raise PR quality while cutting costs 31%–41%.

## Lessons

- [2:45](https://www.youtube.com/watch?v=8DEN90VhnRo&t=165s) Generate PR descriptions from raw branch-scoped agent traces in a fresh pass, never from the coding agent's compacted context. Why: Cassandra Chin and Stephen Chin show that context compaction causes coding agents to forget command ordering, wrong-directory bugs, and stale test runs, producing confident but inaccurate PR claims. #code-review #context-management #verification
- [9:21](https://www.youtube.com/watch?v=8DEN90VhnRo&t=561s) Always run an explicit evidence-review pass on AI-written PR descriptions—even Opus-class models make factual and ordering errors on a single pass. Why: Unreviewed PR drafts routinely misstate whether tests ran after the final edit or concurrently with typechecking (e.g., bun test alongside bunx tsc). #code-review #verification #hallucination
- [13:27](https://www.youtube.com/watch?v=8DEN90VhnRo&t=807s) Assemble a deterministic in-memory evidence graph over traces, edits, and check receipts before calling LLMs (*Deterministic Evidence Graph Brief*). Why: Replacing LLM log-mining with an embedded Rust graph DB (Relate) using neighborhood and Louvain community grouping cut PR generation costs 31%–41% (38% on Claude, 41% on Codex) while raising quality (+2.0 pts Claude, +4.4 pts Codex across 20 benchmarked PRs). #context-management #model-cost #verification #architecture
- [16:04](https://www.youtube.com/watch?v=8DEN90VhnRo&t=964s) Once the evidence pack is structured, pair a Sonnet-class writer with parallel Haiku-class focused reviewers. Why: Models below Sonnet/Terra write rigid, bulleted prose, so keep Sonnet for writing—but split review into focused parallel Haiku passes (accuracy vs completeness) against the compact evidence brief to cut costs without losing rigor. #model-choice #model-cost #code-review

## Cases

- [19:38](https://www.youtube.com/watch?v=8DEN90VhnRo&t=1178s) **Open-source PR trace-to-description tool (TraceTune + Relate)**: LLM-generated PR descriptions hallucinated test coverage/order and burned excessive tokens mining raw agent logs. → Replace LLM log-mining with deterministic in-memory graph assembly (Relate) plus a Sonnet writer and parallel Haiku accuracy/completeness reviewers—improving quality (+2.0 pts Claude, +4.4 pts Codex) and cutting cost 31%–41% across 20 benchmarked PRs. #context-management #model-cost #code-review #benchmarks

## Quotes

- [2:45](https://www.youtube.com/watch?v=8DEN90VhnRo&t=165s) "the more it compresses its context, the more it hallucinates and forgets."
- [18:06](https://www.youtube.com/watch?v=8DEN90VhnRo&t=1086s) "The whole graph front end which builds the brief is deterministic... That saves a lot"
