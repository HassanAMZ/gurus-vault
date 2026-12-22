---
guru: ai-engineer
video: pZWPq_ZAmM4
date: 20261119
tags: [ai-products, infrastructure, architecture, deployment]
---

# Lovable (formerly GPT Engineer)

**Problem:** Early 2023 multi-agent architecture degraded reliability on GPT-4, and later scaling to 10+ hour autonomous agents faced 40s preview cold starts, high VM RAM cost, and interruptions from 700 daily deploys

**Advice (AI Engineer (@aiDotEngineer)):** Simplified to a single LLM in late 2024 to survive, then re-architected for modern models with Git-like append-only trajectories, stateless workers, 230ms CoW-RAM VM checkpoints, and a Rust dev server (40s→3s preview, 6.5x less RAM), now running 1B+ tokens/minute.

Source: [What it takes to set intelligence free — Fabian Hedin, CTO, Lovable](../../videos/ai-engineer/pZWPq_ZAmM4.md) at [0:32](https://www.youtube.com/watch?v=pZWPq_ZAmM4&t=32s)
