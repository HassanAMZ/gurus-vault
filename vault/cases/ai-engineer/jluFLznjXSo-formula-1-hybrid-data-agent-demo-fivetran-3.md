---
guru: ai-engineer
video: jluFLznjXSo
date: 20261205
tags: [data-context, evals, coding-agents]
---

# Formula 1 Hybrid Data Agent Demo (Fivetran)

**Problem:** Answer hybrid questions combining race telemetry with unstructured F1 rules, glossary terms, and post-race press conference transcripts.

**Advice (AI Engineer (@aiDotEngineer)):** Ingested Open F1 API telemetry and F1 website text via Codex-generated Fivetran connectors into BigQuery, vectorized text in dbt, mapped 30 normalized tables using 3 `agents` tables (`tables`, `joins`, `columns`), and added 10-option CI evals in ~5 hours total.

Source: [The New Job of the Data Team Is Providing Context to AI — George Fraser, Fivetran](../../videos/ai-engineer/jluFLznjXSo.md) at [14:57](https://www.youtube.com/watch?v=jluFLznjXSo&t=897s)
