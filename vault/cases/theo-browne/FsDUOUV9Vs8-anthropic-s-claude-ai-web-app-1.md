---
guru: theo-browne
video: FsDUOUV9Vs8
date: 20261005
tags: [caching, web-performance, ai-products]
---

# Anthropic's Claude.ai web app

**Problem:** Sidebar threads are cached in IndexedDB but never revalidated; deleted threads linger and new threads vanish on refresh

**Advice (Theo Browne):** They are caching too aggressively; revalidate against the server, show cached data in a faded state until confirmed, or use a sync engine like Convex

Source: [Anthropic Made Claude Even Better](../../videos/theo-browne/FsDUOUV9Vs8.md) at [9:43](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=583s)
