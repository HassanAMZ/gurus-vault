---
guru: ai-engineer
id: GKSQYbELDzw
title: "What Runs Where? Local AI in Production — Ahmad Osman, Osmantic"
date: 20261121
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 56:08
url: https://www.youtube.com/watch?v=GKSQYbELDzw
transcript: youtube-captions
tags: [local-models, open-source, infrastructure, product-design, ai-industry, model-cost, agent-swarms, coding-agents, benchmarks, evals, model-choice, automation, productivity, context-management, agent-harnesses, customer-trust, strategy, agent-memory, agent-skills, debugging]
---

# What Runs Where? Local AI in Production — Ahmad Osman, Osmantic

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261121 · 56:08 · [watch](https://www.youtube.com/watch?v=GKSQYbELDzw)

Ahmad Osman, CEO and founder of Osmantic (creator of ODS and the Portal harness), delivers a deep technical tour of local and open-source AI in production. Covering quantization, hardware bottlenecks, per-chip inference engines, specialist model distillation, cloud-vs-local economics, and KV-cache breakthroughs, he argues that small specialized local models plus continual learning will replace bloated Markdown harnesses.

## Lessons

- [1:15](https://www.youtube.com/watch?v=GKSQYbELDzw&t=75s) Treat open-source AI as a per-chip, per-model, per-workflow optimization problem and local AI as a user-experience problem. Why: Universal engines like llama.cpp make compromises to support Raspberry Pis and NPUs; extracting real performance requires hardware-specific mega-kernels and engines abstracted behind a turnkey UX (like Osmantic's ODS). #local-models #open-source #infrastructure #product-design
- [4:20](https://www.youtube.com/watch?v=GKSQYbELDzw&t=260s) Architect for an agent-dominated token economy where open-source models already serve most token volume. Why: Per October 2026 OpenRouter data, long-horizon task length doubles every 4 months, agents permanently surpassed humans in token generation in February 2026, and while closed models capture most spend, open models (DeepSeek V4.1 Flash, Jev) drive most tokens. #ai-industry #open-source #model-cost #agent-swarms
- [7:28](https://www.youtube.com/watch?v=GKSQYbELDzw&t=448s) Don't overestimate raw tokens-per-second for coding agents—tool and shell execution time is usually the real bottleneck. Why: Because agents spend most wall-clock time waiting on shell commands and test runs, even a single RTX 3090 is highly productive, while tuned local 27B decoding (51 tok/s) already outpaces cloud GPT-5.5 (34 tok/s). #local-models #coding-agents #infrastructure
- [7:58](https://www.youtube.com/watch?v=GKSQYbELDzw&t=478s) Distrust public leaderboards and evaluate models strictly on your own production traces, corrections, and target hardware. Why: Benchmarks contradict each other and suffer from reward hacking—Artificial Analysis V5 ranked Haiku 5.5 above DeepSeek V4.1 Flash, HLE Diamond shows a >30% closed-model lead, yet Terminal-Bench puts open models 2 points ahead. #benchmarks #evals #model-choice
- [10:31](https://www.youtube.com/watch?v=GKSQYbELDzw&t=631s) Distill frontier agent traces into small specialized models instead of paying frontier prices at every workflow step (*Small Specialized Models*). Why: Airbnb matched frontier intelligence on a 2B model at 1% of the cost (99% savings) using frontier traces, eval pipelines, synthetic data, and RL; even Opus 5.5 acts like a distilled coding specialist that underperforms larger reasoning models on out-of-distribution research. #model-cost #model-choice #local-models #evals
- [11:02](https://www.youtube.com/watch?v=GKSQYbELDzw&t=662s) Combine a frontier orchestrator with local GPUs for heavy media and batch subtasks to get fast, cheap end-to-end production (*Hybrid Cloud-Local Orchestration*). Why: Ahmad produced his full conference trailer in 6 hours (9pm–3am) by letting Claude Opus 5.5 direct clip selection/overlays while offloading photo tagging and audio/video upscaling to two local RTX Pro 6000 GPUs and A/B editing to his MacBook. #local-models #model-choice #automation #productivity
- [16:42](https://www.youtube.com/watch?v=GKSQYbELDzw&t=1002s) Use quantization-aware training (QAT) and dynamic layer-wise quantization rather than uniform 4-bit compression (*Dynamic Layer-Wise Quantization*). Why: Uniformly crushing every layer to 4 bits destroys capability, whereas keeping active layers at 16/8-bit and compressing <0.01%-used layers to 1-bit lifted 4-bit recall from 76.1% (DeepSeek-V3.1) to ~94% (GLM 5.3). #local-models #open-source #infrastructure
- [18:47](https://www.youtube.com/watch?v=GKSQYbELDzw&t=1127s) Match hardware to prefill (compute-bound), decode (bandwidth-bound), and parallel batching needs—favor NVIDIA GPUs for multi-agent concurrency. Why: At 50 concurrent requests, an RTX Pro 6000 reached ~1,300 tok/s while unified-memory Macs ran sequentially due to immature Apple AI software (two 273 GB/s DGX Sparks even beat an M5 with 1.2 TB/s bandwidth on decode). #local-models #infrastructure #agent-swarms
- [28:28](https://www.youtube.com/watch?v=GKSQYbELDzw&t=1708s) Optimize the whole inference pipeline—KV-cache compression and turn-boundary scheduling deliver orders-of-magnitude larger wins than isolated micro-optimizations. Why: A 100x faster tokenizer improved total request speed by only 1.1%, whereas turn-boundary scheduling boosted prefill throughput 1.5x–3.14x and DeepSeek V4.1 Flash shrunk KV-cache memory 437x (13 GB for 400k tokens down to 29 MB per 1k tokens). #infrastructure #local-models #open-source #context-management
- [33:01](https://www.youtube.com/watch?v=GKSQYbELDzw&t=1981s) Give local coding models the same harness tools (especially web search) that cloud agents ship with before judging model quality. Why: A local Qwen 3.5 27B model failed to change RTX 5090 fan RGB where Claude Code succeeded solely because Claude Code had web search to look up post-cutoff GPU tooling; adding search fixed it immediately. #agent-harnesses #local-models #coding-agents
- [39:48](https://www.youtube.com/watch?v=GKSQYbELDzw&t=2388s) Rent GPUs on demand via CLI for bursty workloads instead of buying idle hardware, and audit cheap third-party inference APIs for silent model swaps. Why: Owned GPUs cost the same idle or busy and require maintenance/redundancy; meanwhile, cut-rate API hosts advertising frontier open models (e.g., Kimi K3.1 Pro at $0.30/M) sometimes secretly route requests to smaller models like Qwen 3.5 35B MoE. #model-cost #infrastructure #customer-trust #local-models
- [44:25](https://www.youtube.com/watch?v=GKSQYbELDzw&t=2665s) Buy local hardware for next year's intelligence-per-parameter density, not today's giant models. Why: Intelligence density is compounding rapidly: Qwen 3.5 on an iPhone beats GPT-4o, Qwen 3.6 27B dense beat a 15x-larger 397B MoE released a month earlier, and a single RTX Pro 6000 already surpassed Opus 4.5 by April. #local-models #open-source #strategy
- [48:00](https://www.youtube.com/watch?v=GKSQYbELDzw&t=2880s) Plan for local continual learning (n-gram lookup tables + decision models + weight edits) to replace bloated Markdown skill and memory files (*N-Grams + Decision Models + Weight Edits*). Why: Cloud labs train for their global user distribution and won't continuously adapt weights to one customer, leaving today's harnesses cluttered with conflicting Markdown files that cause context mistakes. #agent-memory #agent-skills #local-models #context-management

## Cases

- [1:45](https://www.youtube.com/watch?v=GKSQYbELDzw&t=105s) **Osmantic & NVIDIA RTX Spark Launch**: Local AI suffers from poor out-of-the-box UX and sluggish generic inference engines. → Built a hardware-tuned inference engine and Portal harness running Qwen 3.8 Flash Next at 72 tok/s on a 128 GB Windows RTX Spark, shipping a full game locally with public traces at odspark.com. #local-models #infrastructure #agent-harnesses
- [11:02](https://www.youtube.com/watch?v=GKSQYbELDzw&t=662s) **Conference Trailer Video Production (Osmantic)**: Creating a polished promo trailer normally requires hiring a dedicated video editor. → Used Claude Opus 5.5 to orchestrate clip selection and overlays while delegating media tagging/upscaling to two local RTX Pro 6000 GPUs and editing/A-B selection to a MacBook, finishing in 6 hours. #local-models #automation #model-choice
- [37:17](https://www.youtube.com/watch?v=GKSQYbELDzw&t=2237s) **Airbnb Specialized Model Distillation**: Running frontier cloud models across high-volume workflows was prohibitively expensive. → Distilled frontier traces through evals, synthetic data pipelines, and RL into a specialized 2B parameter model achieving frontier quality at 1% of the cost (99% savings). #model-cost #local-models #evals
- [33:01](https://www.youtube.com/watch?v=GKSQYbELDzw&t=1981s) **RTX 5090 RGB Fan Configuration Test**: Local Qwen 3.5 27B hooked into Claude Code failed a hardware config task that Opus solved. → Exposed a search engine API to the local model so it could look up post-training-cutoff GPU tools, immediately resolving the failure. #agent-harnesses #local-models #debugging

## Quotes

- [12:35](https://www.youtube.com/watch?v=GKSQYbELDzw&t=755s) "The cloud is pretty much someone's else's basement."
- [48:00](https://www.youtube.com/watch?v=GKSQYbELDzw&t=2880s) "Continual learning will not happen from cloud platforms."
- [51:40](https://www.youtube.com/watch?v=GKSQYbELDzw&t=3100s) "Plan for the model you will run next year."
