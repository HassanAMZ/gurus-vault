---
guru: ai-engineer
id: cYcYfM9Mvwo
title: "Why Cloudflare Became a Neolab — Michelle Chen, Cloudflare"
date: 20261127
kind: video
format: story
value: high
channel: @aiDotEngineer
duration: 20:05
url: https://www.youtube.com/watch?v=cYcYfM9Mvwo
transcript: youtube-captions
tags: [strategy, infrastructure, ai-industry, architecture, deployment, product-design, model-choice, inference, model-cost, agent-loops, automation, hallucination, context-management, debugging, benchmarks, ai-products]
---

# Why Cloudflare Became a Neolab — Michelle Chen, Cloudflare

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261127 · 20:05 · [watch](https://www.youtube.com/watch?v=cYcYfM9Mvwo)

Michelle Chen, Group PM at Cloudflare, tells the story of how Cloudflare pivoted from distributed edge CDN infrastructure to becoming a 'neolab' training its own System 1 models—Clef (decisions) and Cleric (structured extraction). She demonstrates live how front-loading a coding/CI-triage agent with System 1 tool pruning and log extraction slashes LLM tokens by 94%, cuts cost by 72%, and doubles speed without sacrificing answer quality.

## Lessons

- [4:37](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=277s) Adapt your platform when scaling laws contradict your original infrastructure thesis rather than fighting market reality. Why: Cloudflare launched Workers AI in 2023 betting models would shrink to fit distributed edge GPUs; when frontier models grew from 7B to 3T parameters, Cloudflare pivoted in March 2026 to host serverless large models (Kimi, GLM, DeepSeek) to complete its developer platform. #strategy #infrastructure #ai-industry
- [6:42](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=402s) Combine stateless millisecond compute, sleepable stateful actors, containers, and edge storage to host 24/7 agents economically (*Agent Cloud*). Why: Cloudflare's 'agent cloud' stacks Workers (ms cold starts), Durable Objects (stateful agents that sleep between tasks), Containers (VM workloads), and KV/R2/D1 storage alongside hosted models. #infrastructure #architecture #deployment
- [7:44](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=464s) Build foundational primitives early so you can ship aggressively the moment a paradigm shift ('east wind') hits. Why: Three days after TypeSafe launched Jev on Sep 15, 2026, Cloudflare started experimenting, trained its own decision model (Clef) in 48 hours over a weekend, and shipped 4 models in 3 weeks. #strategy #ai-industry #product-design
- [8:15](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=495s) Use single-forward-pass System 1 models alongside System 2 LLMs to break autoregressive latency and cost bottlenecks (*System 1 + System 2 Tandem*). Why: Unlike quadratic autoregressive LLMs that waste minutes and tokens reasoning over routine steps, System 1 models execute one forward pass to produce fast, cheap, non-hallucinating outputs that offload work from giant LLMs. #model-choice #inference #model-cost
- [9:16](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=556s) Fast System 1 models make edge network latency matter again. Why: When inference drops to a single fast forward pass rather than multi-second reasoning traces, running GPUs close to users on Cloudflare's distributed edge network becomes a primary latency advantage again. #inference #infrastructure #strategy
- [10:18](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=618s) Replace slow LLM decision calls and human sleep-schedule bottlenecks with programmatic decision models (*Clef*). Why: Cloudflare's Clef model lets 24/7 autonomous agents make fast intuitive routing and gating decisions in milliseconds, reserving expensive LLMs for genuinely complex reasoning. #agent-loops #automation #model-choice
- [11:49](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=709s) Use single-forward-pass extraction models to convert messy real-world inputs into strictly typed JSON without LLM hallucination (*Cleric*). Why: Cloudflare's Cleric takes unstructured emails, tweets, Slack messages, logs, or images and extracts, computes, estimates, or forecasts typed JSON values in one forward pass before passing clean inputs to Clef and LLMs. #model-choice #hallucination #context-management
- [13:19](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=799s) Owning specialized model training ('neolab' capability) eliminates closed-source lock-in on critical infrastructure primitives (*Neolab*). Why: Because TypeSafe's Jev was closed source, Cloudflare could not run it on its own edge network; training Clef and Cleric in-house unlocked full vertical integration and resilience against vendor or regulatory risk. #strategy #ai-industry #infrastructure
- [14:19](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=859s) Front-load agent loops with System 1 tool pruning and log extraction before invoking a reasoning LLM (*System 1 + System 2 Tandem*). Why: In Cloudflare's CI-triage demo (40 tools + 300–600 lines of logs), Clef Flash prunes 40 tools down to 10, Cleric extracts the PR number and exact failing error lines from raw logs, and the LLM runs only once at the end to act. #context-management #agent-loops #debugging
- [16:51](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=1011s) Pairing Clef and Cleric with a single LLM call cuts agent token burn by over 90% and cost by over 70% at double the speed. Why: In Cloudflare's benchmark (Pi Durable on Durable Objects with GLM 5.3), System 1 + 2 reduced LLM calls from 5–6 to 1, tokens by 94% (40,000 -> 1,800), cost by 72%, and latency nearly 2x (17.2s -> 9.2s) with identical answer quality. #model-cost #inference #benchmarks #context-management
- [17:52](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=1072s) Target high-concurrency routing, abuse detection, and messy-text extraction first with System 1 models. Why: Production Cloudflare users deploy Clef for routers and spam/phishing/fraud decisions and Cleric for scraping web pages and parsing unstructured support tickets at much higher concurrency than LLMs allow. #ai-products #model-choice #automation

## Cases

- [9:47](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=587s) **Cloudflare (Workers AI / Neolab)**: Workers AI's distributed edge GPUs were misaligned with slow 3T-parameter LLMs, and closed-source System 1 models like TypeSafe's Jev could not run natively on Cloudflare's network. → Became a neolab—training Clef in 48 hours and shipping 4 models (including extraction model Cleric) in 3 weeks; in a live CI-triage agent on Durable Objects with GLM 5.3, Clef + Cleric cut LLM calls from 5–6 to 1, tokens by 94% (40k -> 1.8k), cost by 72%, and latency from 17.2s to 9.2s. #strategy #inference #model-cost #infrastructure

## Quotes

- [9:16](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=556s) "So Cloudflare was not wrong here. We actually were just early."
- [11:49](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=709s) "We actually ended up launching four models in the span of three weeks."
- [17:22](https://www.youtube.com/watch?v=cYcYfM9Mvwo&t=1042s) "It was almost two times faster. It was 72% less expensive."
