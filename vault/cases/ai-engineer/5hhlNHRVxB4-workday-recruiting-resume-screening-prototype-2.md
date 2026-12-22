---
guru: ai-engineer
video: 5hhlNHRVxB4
date: 20261128
tags: [architecture, ai-products, model-cost, enterprise]
---

# Workday (Recruiting resume screening prototype)

**Problem:** Screening piles of resumes traditionally required maintaining embeddings, vector databases, retrieval pipelines, and rerankers

**Advice (AI Engineer (@aiDotEngineer)):** Replaced the vector stack with an inline Jev scoring function in DuckDB SQL, scanning and scoring 117 resumes in 2.3 seconds with strong resistance to lexical traps ('pipeline' vs. 'plumbing').

Source: [Autocomplete for Actions: System One from the UI to the DB — Scott Roberts, Workday](../../videos/ai-engineer/5hhlNHRVxB4.md) at [8:23](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=503s)
