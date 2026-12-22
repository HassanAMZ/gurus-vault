---
guru: theo-browne
video: 8m89zd891xo
date: 20261220
tags: [infrastructure, ci, open-source, vendor-risk]
---

# Open-source coding harness repo merging 150–400 PRs/day (T3 Code)

**Problem:** With 3,300 open PRs (closing 4+ per merge), GitHub's 5,000-point/hr API limit starved automated PR triage faster than LLM quotas, with no paid tier to raise it.

**Advice (Theo Browne):** Audit GraphQL point costs and fall back to REST where cheaper, authenticate via a GitHub App (15,000 pts/hr), and shard read traffic to GitHub mirrors like Git Cafe and TanStack Source.

Source: [Everything I Hate About T3 Code](../../videos/theo-browne/8m89zd891xo.md) at [37:16](https://www.youtube.com/watch?v=8m89zd891xo&t=2236s)
