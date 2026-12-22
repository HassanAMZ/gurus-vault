---
guru: ai-engineer
video: wrfbI5eyLAI
date: 20261125
tags: [sub-agents, verification, agent-harnesses, security]
---

# Anthropic (Fermat's Last Theorem Lean Formalization)

**Problem:** Formalizing Andrew Wiles' proof in Lean previously required ~12 agents, a bespoke proof-orchestration harness, and heavy researcher guidance.

**Advice (AI Engineer (@aiDotEngineer)):** Deployed 1,000 Fable 5.2 agents (1 lead + 999 helpers) in network-restricted sandboxes with only Git and a SQL database plus safety monitors; the lead created its own SQL coordination tables within 5 minutes and the swarm autonomously formalized all 60 statements in ~30 hours.

Source: [1,000 Claude Agents Formalized Fermat's Last Theorem — Lance Martin, Anthropic](../../videos/ai-engineer/wrfbI5eyLAI.md) at [1:45](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=105s)
