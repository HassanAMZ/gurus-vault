---
guru: theo-browne
video: q1D90-uGvBg
date: 20260909
tags: [usage-limits, ai-products, coding-agents]
---

# open-source contributor's PR adding subscription usage-limit meters to a coding-agent app

**Problem:** The PR polls the usage endpoint every 60s with no 429 handling, shows an unlimited window the API never reports, and lacks the 7-day limit for one model.

**Advice (Theo Browne):** Probe only on usage page loads, cache server side, and show no meters on failure. Slow polling toward ~180s, add the 7-day limit as a blocker, and avoid stale cached data unless it's confidently accurate.

Source: [You're using AI agents wrong](../../videos/theo-browne/q1D90-uGvBg.md) at [22:33](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1353s)
