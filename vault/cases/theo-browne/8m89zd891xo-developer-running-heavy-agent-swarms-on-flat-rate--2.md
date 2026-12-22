---
guru: theo-browne
video: 8m89zd891xo
date: 20261220
tags: [infrastructure, agent-harnesses, subscriptions]
---

# Developer running heavy agent swarms on flat-rate LLM subscriptions

**Problem:** Cloud sandboxes either violate subscription ToS (by cloning setup tokens) or drop thread history when the sandbox sleeps.

**Advice (Theo Browne):** Keep agent harnesses running on an always-on local machine and use skills to SSH into Boat VMs on demand—Theo ran 8,000+ XL-runner hours (~$1,600, 55 concurrent VMs / 1.8 TB RAM) cleanly this way.

Source: [Everything I Hate About T3 Code](../../videos/theo-browne/8m89zd891xo.md) at [45:25](https://www.youtube.com/watch?v=8m89zd891xo&t=2725s)
