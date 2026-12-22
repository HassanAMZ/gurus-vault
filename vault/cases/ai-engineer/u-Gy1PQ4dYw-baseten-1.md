---
guru: ai-engineer
video: u-Gy1PQ4dYw
date: 20261206
tags: [model-choice, model-cost, inference, coding-agents]
---

# Baseten

**Problem:** Coding agents running frontier models exclusively are expensive, yet naively routing tasks between frontier and flash models suffers from benchmark noise and hidden multi-turn costs.

**Advice (AI Engineer (@aiDotEngineer)):** Ran 4x Opus 5.5 and 8x GLM 5.3 Flash rollouts across cleaned coding benchmarks, combined semantic embeddings with GLM prefill activation probes to predict success/cost ratio, and achieved 72% lower cost with <1 point quality loss at <=429ms P95 latency.

Source: [Inference Engineering for Coding Agents — Philip Kiely, Baseten](../../videos/ai-engineer/u-Gy1PQ4dYw.md) at [8:00](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=480s)
