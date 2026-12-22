---
guru: ai-engineer
video: AnUH-wLTizU
date: 20261207
tags: [evals, agent-harnesses, model-cost, coding-agents]
---

# Google DeepMind (Pi harness benchmark)

**Problem:** Needed to measure whether traditional 10–20-tool coding agent harnesses still helped or actively hurt newer Gemini models.

**Advice (AI Engineer (@aiDotEngineer)):** Evaluated 350 coding, knowledge-work, and terminal tasks (plus DeepSWE) comparing structured file tools against Bash-only and Bash + `view_media`; found roughly equal accuracy but ~2x lower dollar cost on Gemini 4 Argon and up to 3x fewer tokens on Gemini 4 Carbon via command chaining (2.2–3.7 commands/call) and inline Python edits.

Source: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../../videos/ai-engineer/AnUH-wLTizU.md) at [7:26](https://www.youtube.com/watch?v=AnUH-wLTizU&t=446s)
