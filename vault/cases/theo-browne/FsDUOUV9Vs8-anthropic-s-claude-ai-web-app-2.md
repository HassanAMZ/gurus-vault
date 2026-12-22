---
guru: theo-browne
video: FsDUOUV9Vs8
date: 20261005
tags: [web-performance, ai-products]
---

# Anthropic's Claude.ai web app

**Problem:** Syntax highlighting code blocks blocked the main thread for up to a second, worsened by UTF-16 strings from em dashes

**Advice (Theo Browne):** Move highlighting to a worker/WASM, lazy-load the bundle and memoize finished blocks so the main thread is never blocked

Source: [Anthropic Made Claude Even Better](../../videos/theo-browne/FsDUOUV9Vs8.md) at [47:57](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2877s)
