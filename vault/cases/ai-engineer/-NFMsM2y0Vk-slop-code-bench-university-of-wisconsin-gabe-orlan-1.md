---
guru: ai-engineer
video: -NFMsM2y0Vk
date: 20261123
tags: [benchmarks, code-quality, coding-agents]
---

# Slop Code Bench (University of Wisconsin / Gabe Orlanski + Factory)

**Problem:** Measure whether frontier coding models can evolve a real codebase cleanly across sequential feature checkpoints instead of one-shot clones.

**Advice (AI Engineer (@aiDotEngineer)):** Built a checkpoint-based benchmark with 200 code-quality rules (50 classic + 150 LLM-specific); GPT-5.5 scored 15% and Astra 16.3%, revealing anti-pattern regressions like Python 2 `%s` formatting and rising complexity.

Source: [12 Rules for a Software Factory That Doesn't Ship Slop — Dex Horthy, Factory](../../videos/ai-engineer/-NFMsM2y0Vk.md) at [1:14](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=74s)
