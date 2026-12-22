---
guru: theo-browne
id: 5BrgFY5jIn4
title: "It’s so much worse than I thought…"
date: 20261113
kind: video
format: teaching
value: high
channel: @theo
duration: 19:39
url: https://www.youtube.com/watch?v=5BrgFY5jIn4
transcript: youtube-captions
tags: [model-choice, coding-agents, benchmarks, agent-harnesses, model-latency, developer-tools, inference, tool-use, caching, ai-products, analytics, model-cost]
---

# It’s so much worse than I thought…

[Theo Browne](../../cards/theo-browne.md) · video · 20261113 · 19:39 · [watch](https://www.youtube.com/watch?v=5BrgFY5jIn4)

Theo revises his earlier assessment of Gemini 4 Carbon after finding it roughly five times slower than alternatives in his own coding-agent workflows. He explains how per-request startup delays, repeated tool steps, caching problems, and integration quirks can make a model impractical even when its capabilities look acceptable, and recommends a $20 Claude subscription instead.

## Lessons

- [5:11](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=311s) Compare models on complete, multi-step coding tasks rather than relying only on single-response speed benchmarks. Why: Theo says the benchmark he previously cited omitted important waiting time and largely tested non-agentic tasks, while his comparable real workflows showed Gemini taking roughly five times longer. #model-choice #coding-agents #benchmarks
- [5:41](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=341s) Record cancelled agent runs when comparing completion times; stopping slow runs can make the slowest model look better. Why: After three judge runs, Theo instructed parent agents to cancel Gemini when useful work remained, so his reported timings understated the full delay. #coding-agents #agent-harnesses #benchmarks
- [6:42](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=402s) Measure startup latency separately from token generation speed, then account for how often an agent makes requests. Why: Theo reports more than 11 seconds of waiting before Gemini starts work on each request; at 464 seconds, he explains that additional steps compound this overhead. #model-latency #coding-agents #developer-tools
- [11:48](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=708s) Reduce repeated conversation uploads and preserve inference state where possible, but do not assume transport changes eliminate all latency. Why: Theo explains that Codex used WebSockets to send less history and keep state warm, while explicitly acknowledging that prefill costs mean this would not immediately solve Gemini's delays. #agent-harnesses #model-latency #inference
- [12:49](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=769s) Inspect tool-use efficiency alongside model intelligence, including whether agents repeatedly read the same files. Why: Theo reports Gemini reading a file 8–16 times on average, adding unnecessary work to an already slow workflow. #coding-agents #tool-use #model-choice
- [13:20](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=800s) Verify that cache reads actually reuse the context just written instead of assuming caching is reliable. Why: Theo reports roughly a 30% chance of not reading the cache just written, including older-cache reads or complete cache misses. #caching #inference #developer-tools
- [16:22](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=982s) Check provider-specific model naming and reasoning controls before integrating them into shared tooling and analytics. Why: Theo says Gemini embeds reasoning effort in the model name rather than a separate field, which disrupts his existing analytics and integrations. #developer-tools #ai-products #analytics
- [18:55](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=1135s) For the coding workloads discussed, Theo recommends starting with a $20 Claude subscription rather than paying for Gemini. Why: He argues that Claude delivers more usable inference, better value, and more completed work; his recommendation reflects the performance problems he observed in this review. #model-choice #model-cost #coding-agents

## Quotes

- [6:42](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=402s) "The problem comes before the request even lands."
- [15:21](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=921s) "I want another player in the race."
- [18:55](https://www.youtube.com/watch?v=5BrgFY5jIn4&t=1135s) "just go get a $20 Claude sub."
