---
guru: ai-engineer
video: cYcYfM9Mvwo
date: 20261127
tags: [strategy, inference, model-cost, infrastructure]
---

# Cloudflare (Workers AI / Neolab)

**Problem:** Workers AI's distributed edge GPUs were misaligned with slow 3T-parameter LLMs, and closed-source System 1 models like TypeSafe's Jev could not run natively on Cloudflare's network.

**Advice (AI Engineer (@aiDotEngineer)):** Became a neolab—training Clef in 48 hours and shipping 4 models (including extraction model Cleric) in 3 weeks; in a live CI-triage agent on Durable Objects with GLM 5.3, Clef + Cleric cut LLM calls from 5–6 to 1, tokens by 94% (40k -> 1.8k), cost by 72%, and latency from 17.2s to 9.2s.

Source: [Why Cloudflare Became a Neolab — Michelle Chen, Cloudflare](../../videos/ai-engineer/cYcYfM9Mvwo.md) at [9:47](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=587s)
