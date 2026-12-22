---
guru: theo-browne
id: wnfxSxP8pGs
title: "I need to rant about local models"
date: 20260707
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 28:11
url: https://www.youtube.com/watch?v=wnfxSxP8pGs
transcript: youtube-captions
tags: [model-choice, local-models, open-weight, hardware, model-cost, benchmarks, coding-agents, agent-harnesses, ai-products, privacy, developer-tools]
---

# I need to rant about local models

[Theo Browne](../../cards/theo-browne.md) · video · 20260707 · 28:11 · [watch](https://www.youtube.com/watch?v=wnfxSxP8pGs)

Theo argues that open-weight models are essential for the AI ecosystem, but that running strong ones locally is unrealistic. Consumer hardware lacks the VRAM, the money to buy enough of it is huge, parallel agent workloads do not fit, power costs add up, and the models burn more tokens. The real win of open weights is competition among cloud hosts. Teams should judge models on cost per completed task, not on price per token.

## Lessons

- [1:01](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=61s) Being able to download a model is not the same as being able to run it. GLM 5.2 is about 400GB, 1.5TB at full BF16, and even quantized versions are around 200GB. Why: No consumer machine has that much memory, so 'local' in practice means a heavily quantized small model like Gemma 4. #model-choice #local-models #open-weight
- [5:05](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=305s) For inference, GPU VRAM is what counts, not system RAM. A 5080 has 16GB and a 5090 has 32GB, so 128GB of desktop RAM does not help. Why: Once VRAM is full, extra system RAM does not speed up inference. #local-models #hardware #model-cost
- [5:36](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=336s) The only consumer routes to big unified memory are a high-RAM Mac, a DGX Spark or a Strix Halo machine like the Framework desktop. Each comes with heavy compromises. Why: 128GB on a Mac now costs about $3,000 extra. His DGX Spark manages about 12 tokens/sec at best and sits unused. #local-models #hardware
- [6:37](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=397s) Local setups force a choice between memory and compute. A model that fits in a 5090 runs 3x+ faster there, but bigger models only fit on slower unified-memory boxes. Why: His Mac runs DeepSeek V4 Flash okay, while his 5090 desktop runs it terribly because it lacks the VRAM. #local-models #hardware #model-choice
- [8:41](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=521s) Getting more VRAM gets very expensive fast. An RTX Pro 6000 (96GB) costs about $13k for roughly 5090-level compute, and a $75k box with four of them can barely run GLM 5.2. Why: Nvidia segments on VRAM, and splitting a model across GPUs is hard. #model-cost #hardware #local-models
- [10:43](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=643s) Be skeptical of new open models that claim frontier parity on SWE-bench Verified. Check harder benchmarks like Deep SWE instead. Why: He calls SWE-bench Verified saturated and compromised. On Deep SWE, Kimi scored 30% against GPT 5.4's 52%, and Opus on low scored 41 while costing less to run. #model-choice #benchmarks
- [12:16](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=736s) Agentic work needs elastic parallelism: anywhere from 1 to 40 concurrent agents and subagents. Fixed local hardware cannot provide that. Why: Hardware sized for 5 agents sits idle most of the time and blocks the 6th. Mixing a big orchestrator with small worker models multiplies the VRAM needed, and caching or batching does not solve this. #coding-agents #agent-harnesses #local-models
- [14:20](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=860s) Check that a model has vision before using it for UI or computer-use workflows. GLM 5.2 has none, so it cannot check screenshots of what it built. Why: State-of-the-art agent loops include computer use and visual feedback, not just passing coding benchmarks. #model-choice #coding-agents
- [15:21](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=921s) Include electricity in the cost of owning hardware. One 5090 running 24/7 in San Francisco costs about $5/day, or about $2k/year. Why: Owning the hardware does not make inference free, and bigger models need several GPUs. #model-cost #local-models
- [16:23](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=983s) Expect token spend to grow on frontier models, not small ones. Small cheap models already solved the tasks they can handle. Why: Each better model opens up longer, multi-million-token workflows. His own spend rises every time a better model ships. #model-choice #model-cost #ai-products
- [17:55](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=1075s) On-device models are worthwhile for narrow, private tasks like message or weather summaries. Their capability is limited by power and battery. Why: Data stays off unencrypted servers, but phones overheat and drain the battery running heavier models. #local-models #ai-products #privacy
- [18:57](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=1137s) Do not count on cheap devices getting powerful enough for local AI. Budget phone CPUs have not meaningfully improved since 2022. Why: He shows benchmark charts where budget phones are flat or slightly worse, and RAM price hikes will make 2026 worse. #local-models #hardware
- [20:29](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=1229s) Use open-weight models through competing cloud hosts, such as the providers listed on OpenRouter, and pick the price, speed and reliability trade-off you want. Why: Closed models have near-identical pricing across hosts. GLM 5.2 ranges from about 30 tokens/sec at a lower price (DeepInfra) to more than 115 tokens/sec at higher prices (Wafer, Fireworks, Friendli). Renting avoids the hardware, parallelism and power problems. #model-cost #model-choice #developer-tools
- [23:02](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=1382s) Move a workload from Opus or Sonnet to GLM 5.2 if its failure rate there is not meaningfully worse. Why: When the task fits, it can be much faster and cheaper. #model-choice #model-cost
- [23:33](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=1413s) Compare models on cost per completed run, not price per token. Why: GLM 5.2 is $3/M output tokens against $25 for Opus 4.8, but on Deep SWE it costs about $4 per run against $8, so only 2x cheaper. GPT 5.5 medium comes out cheaper than GLM 5.2 at similar intelligence. #model-cost #model-choice
- [24:34](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=1474s) High token usage also slows a model down in practice. A model that is 20% faster per token but needs 3x the tokens is slower overall. Why: Open-weight models (and Gemini 3.5 Flash) burn far more tokens per answer than frontier models. #model-choice #model-cost

## Quotes

- [9:42](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=582s) "Just because a model is open weight does not mean that you can run it at home."
- [12:47](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=767s) "Those boxes sitting idle are just money wasted."
- [17:24](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=1044s) "I can send a single prompt that does 10 million tokens. No consumer can."
