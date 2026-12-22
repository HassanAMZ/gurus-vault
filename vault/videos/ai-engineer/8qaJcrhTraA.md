---
guru: ai-engineer
id: 8qaJcrhTraA
title: "Keep the Harness, Own Your Inference — Francisco Javier Arceo, Baseten"
date: 20261213
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 39:43
url: https://www.youtube.com/watch?v=8qaJcrhTraA
transcript: youtube-captions
tags: [agent-harnesses, infrastructure, caching, local-models, open-source, context-management, architecture, sub-agents, hardware]
---

# Keep the Harness, Own Your Inference — Francisco Javier Arceo, Baseten

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261213 · 39:43 · [watch](https://www.youtube.com/watch?v=8qaJcrhTraA)

Francisco Javier Arceo (Baseten / vLLM SIG Agentic API) demystifies the stateful server runtime behind Claude Code and Codex (Responses API, Messages Threads, server-side compaction, file search, containers, and skills) and demonstrates vLLM Agentic API for running those official harnesses against self-hosted open-weight models with disaggregated CPU/GPU serving.

## Lessons

- [3:39](https://www.youtube.com/watch?v=8qaJcrhTraA&t=219s) Modern coding agent loops span two runtimes—local client harness plus stateful server API sending only marginal turns. Why: Francisco Javier Arceo (Baseten) explains how OpenAI's Responses API (WebSockets) and Anthropic's Messages Threads persist state server-side so clients send only marginal updates, cutting network overhead and improving KV/prompt cache hits. #agent-harnesses #infrastructure #caching
- [10:18](https://www.youtube.com/watch?v=8qaJcrhTraA&t=618s) Server APIs are absorbing compaction, file-search RAG, containers, and memory because labs can RL-train models on them—use open-source protocol layers like vLLM Agentic API to keep your harness while owning inference (*Keep the Harness, Own Your Inference*). Why: Implementing OpenAI Responses and Anthropic Messages contracts over SQLite/Postgres + vLLM/SGLang lets you drive official Claude Code and Codex clients against open-weight models with full observability and zero vendor lock-in. #local-models #open-source #agent-harnesses #infrastructure
- [28:43](https://www.youtube.com/watch?v=8qaJcrhTraA&t=1723s) During server-side auto-compaction, preserve task constraints, unfinished work, retrieved docs, and tool calls while compressing noisy logs—and keep full uncompacted history for audits. Why: Retaining the full execution log server-side enables enterprise auditability and traceability while compacted working state prevents context degradation on billion-token sessions. #context-management #agent-harnesses #architecture
- [31:15](https://www.youtube.com/watch?v=8qaJcrhTraA&t=1875s) Disaggregate CPU-bound agentic API orchestration from GPU-bound prefill/decode pods, and branch swarms from shared checkpoints to reuse KV cache prefixes (*Disaggregated Agentic Serving*). Why: State hydration and tool routing are CPU-bound and waste expensive GPUs if colocated; separating them (e.g., via llm-d) and branching swarms from common checkpoints saves major compute and latency. #infrastructure #caching #sub-agents #hardware

## Cases

- [25:08](https://www.youtube.com/watch?v=8qaJcrhTraA&t=1508s) **Open-source inference stack driving official coding harnesses (Baseten / vLLM SIG Agentic API)**: Teams wanting to keep Claude Code and Codex harnesses while running self-hosted open-weight models lacked stateful server-side compaction, web/file search, and observability. → Run vLLM Agentic API with SQLite/Postgres state and Milvus hybrid search in front of vLLM/SGLang (tested on a 128GB DGX Spark and M5 Mac)—matching OpenAI retrieval benchmarks (NFCorpus, SciFact, ArguAna) and running real Codex/Claude Code bug-fix loops. #local-models #open-source #agent-harnesses #infrastructure

## Quotes

- [15:27](https://www.youtube.com/watch?v=8qaJcrhTraA&t=927s) "the API is becoming the runtime... increasingly that's moving to the server because the models can RL on them"
- [31:46](https://www.youtube.com/watch?v=8qaJcrhTraA&t=1906s) "the agentic API server is only CPU necessary... than wasting GPU cycles on any of that stuff."
- [36:27](https://www.youtube.com/watch?v=8qaJcrhTraA&t=2187s) "AI is too important to be opaque."
