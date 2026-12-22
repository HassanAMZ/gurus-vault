---
guru: ai-engineer
video: 1KedACPCONk
date: 20261208
tags: [infrastructure, architecture, agent-memory]
---

# Neon

**Problem:** Multi-agent teams needed instant, isolated forks of conversation history, application data, and proposed memories without duplicating full storage.

**Advice (AI Engineer (@aiDotEngineer)):** Separated Postgres compute from shared storage history using copy-on-write branching so forked agent computes isolate writes while sharing historical state.

Source: [The Rise of the Agent Workforce: Rethinking Agent Infrastructure — Ankit Mathur, Databricks](../../videos/ai-engineer/1KedACPCONk.md) at [7:05](https://www.youtube.com/watch?v=1KedACPCONk&t=425s)
