---
guru: ai-engineer
id: ENfIOhcxbWg
title: "Build a Personal Agent with Exa Search — Jakub Hojsan, Exa"
date: 20261217
kind: video
format: teaching
value: medium
channel: @aiDotEngineer
duration: 1:01:45
url: https://www.youtube.com/watch?v=ENfIOhcxbWg
transcript: youtube-captions
tags: [ai-products, agent-loops, context-management, agent-harnesses, developer-tools, model-cost, product-design, agent-memory]
---

# Build a Personal Agent with Exa Search — Jakub Hojsan, Exa

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261217 · 1:01:45 · [watch](https://www.youtube.com/watch?v=ENfIOhcxbWg)

Jakub Hojsan (Exa) runs a hands-on workshop building a personal messaging agent with OpenRouter, Exa Search, Kernel browser infrastructure, Mem0, and Linq, explaining how extractive highlights save context tokens and why proactivity—deciding what actually deserves an alert—is the real 20% differentiator in personal agents.

This is a 1:01:45 video. These are selected points only; watch it for the full teaching.

## Lessons

- [8:24](https://www.youtube.com/watch?v=ENfIOhcxbWg&t=504s) 80% of a personal agent is commodity plumbing (memory, model, search, browser); the real 20% moat is proactivity without spamming. Why: Jakub Hojsan (Exa) notes that connecting email/calendar plus monitors that score importance against user memory—and capping unprompted pings to 1–2/day unless urgent—separates useful personal agents from noisy chatbots. #ai-products #agent-loops #context-management
- [11:26](https://www.youtube.com/watch?v=ENfIOhcxbWg&t=686s) Split web access into three tiers: static contents/search APIs, headless browsers for JS-heavy pages, and an orchestrated search agent for deep multi-step objectives. Why: Exa's search/contents endpoints handle static pages cheaply, browser runtimes like Kernel handle dynamic JavaScript, and Exa's Agent endpoint handles multi-query research with inline citations when users supply LLM-style objectives rather than search queries. #agent-harnesses #ai-products #developer-tools
- [13:26](https://www.youtube.com/watch?v=ENfIOhcxbWg&t=806s) Use query-conditioned extractive highlights instead of full page dumps or LLM summaries to preserve context window. Why: Extractive highlights pull exact relevant passages from long pages (e.g., spark-plug intervals from a 50-page manual) using rich natural-language queries, fitting far more conversation before compaction without summary hallucination. #context-management #model-cost #developer-tools
- [17:32](https://www.youtube.com/watch?v=ENfIOhcxbWg&t=1052s) Inject memory at the start of every turn (not only as an optional tool), and simulate streaming in messaging apps with typing bubbles, reactions, and rich OG cards. Why: Pre-loading memory ensures recall on every turn, and because iMessage/RCS cannot stream tokens, emoji reactions and typing bubbles keep chat UX responsive while the agent thinks. #product-design #ai-products #agent-memory

## Quotes

- [8:24](https://www.youtube.com/watch?v=ENfIOhcxbWg&t=504s) "80% of the personal agent market is just a few things: memory, model, search and browser use."
- [13:56](https://www.youtube.com/watch?v=ENfIOhcxbWg&t=836s) "with fewer tokens, you can fit a lot more conversation without compaction."
