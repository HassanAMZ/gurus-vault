---
guru: ai-engineer
video: 8qaJcrhTraA
date: 20261213
tags: [local-models, open-source, agent-harnesses, infrastructure]
---

# Open-source inference stack driving official coding harnesses (Baseten / vLLM SIG Agentic API)

**Problem:** Teams wanting to keep Claude Code and Codex harnesses while running self-hosted open-weight models lacked stateful server-side compaction, web/file search, and observability.

**Advice (AI Engineer (@aiDotEngineer)):** Run vLLM Agentic API with SQLite/Postgres state and Milvus hybrid search in front of vLLM/SGLang (tested on a 128GB DGX Spark and M5 Mac)—matching OpenAI retrieval benchmarks (NFCorpus, SciFact, ArguAna) and running real Codex/Claude Code bug-fix loops.

Source: [Keep the Harness, Own Your Inference — Francisco Javier Arceo, Baseten](../../videos/ai-engineer/8qaJcrhTraA.md) at [25:08](https://www.youtube.com/watch?v=8qaJcrhTraA&t=1508s)
