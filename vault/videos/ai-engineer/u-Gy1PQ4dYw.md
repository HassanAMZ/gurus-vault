---
guru: ai-engineer
id: u-Gy1PQ4dYw
title: "Inference Engineering for Coding Agents — Philip Kiely, Baseten"
date: 20261206
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 24:31
url: https://www.youtube.com/watch?v=u-Gy1PQ4dYw
transcript: youtube-captions
tags: [inference, infrastructure, model-choice, model-cost, coding-agents, architecture, evals, benchmarks, open-source, context-management, sub-agents, agent-harnesses, verification, agent-loops]
---

# Inference Engineering for Coding Agents — Philip Kiely, Baseten

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261206 · 24:31 · [watch](https://www.youtube.com/watch?v=u-Gy1PQ4dYw)

Philip Kiely of Baseten breaks down full-stack inference engineering for coding agents across routing, KV-cache session affinity, compaction, speculative decoding, and agentic GPU kernel optimization. He details how Baseten built a coding-agent router that cuts cost 72% with under one point of quality loss and why system-level profiling beats isolated kernel micro-benchmarks.

## Lessons

- [0:45](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=45s) Inference-layer techniques turn over every few months, requiring continuous re-evaluation of serving stacks (*D-Spark*). Why: Within four months, TurboQuant faded while D-Flash was superseded by D-Spark, which adds an extra Markov head to build a sequential chain with higher speculative token acceptance rates. #inference #infrastructure
- [1:48](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=108s) Optimize model routing before spending engineering time on low-level kernel tweaks. Why: Choosing the cheapest capable model up front can cut total spend by 50–72%, whereas low-level inference micro-optimizations often chase 5% gains on the wrong model. #model-choice #model-cost #inference
- [3:20](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=200s) Keep production coding-agent routers simple with 2 to 3 tiers rather than routing across dozens of models. Why: Even with ~3 million models on Hugging Face, top harnesses like Claude Code and Codex pick between a frontier model, a fast flash model, and at most one middle tier. #model-choice #coding-agents #architecture
- [5:23](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=323s) Score routing decisions by expected probability of success minus total per-task cost, not per-million-token price. Why: A model whose tokens are 10x cheaper produces zero savings if it burns 10x more tokens to finish the task. #model-cost #model-choice #evals
- [7:28](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=448s) Run multi-sample rollouts per task when building router training sets to suppress label and selection noise. Why: Because single runs suffer from pass@k vs pass^k stochasticity and lucky random routing, Baseten ran each benchmark task 4x on Opus 5.5 and 8x on GLM 5.3 Flash to obtain high signal-to-noise labels. #evals #benchmarks #model-choice
- [9:32](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=572s) Predict success advantage and cost advantage separately from task embeddings, then route on their ratio. Why: Using lightweight embeddings (Qwen 3 Embedding or Embedding Gemma) with separate prediction heads—combined with task category—outperforms predicting success or cost alone. #model-choice #inference #architecture
- [10:33](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=633s) Probe internal activations from a prefill-only forward pass on open-weight models to estimate task difficulty before decoding. Why: Running GLM 5.3 Flash without generating tokens and fitting a probe on intermediate activations strongly predicts how many agent steps the task will require. #inference #model-choice #open-source
- [12:34](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=754s) A sub-half-second multi-signal coding router can cut inference spend by over 70% with negligible quality loss. Why: Combining structured task features, semantic embeddings, and internal activations saved 72% cost with <1 point quality reduction at <=429ms P95 routing overhead. #model-cost #inference #coding-agents
- [13:36](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=816s) Factor existing KV cache residency into multi-turn routing instead of routing every follow-up independently (*KV-aware routing*). Why: Downgrading a trivial follow-up turn (e.g., 'center the div') to a cheaper model can cost more if the expensive model already holds the hot preloaded KV cache. #inference #model-cost #context-management
- [14:39](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=879s) Always send session ID headers for prefix caching, and only spawn a new compacted sub-agent session when enough turns will amortize cache recomputation (*Sub-agent session affinity*). Why: Compaction incurs a one-time uncached prefill cost; if a sub-agent runs many turns, compaction saves money, whereas a single-turn side task is cheaper keeping the parent's affinity header uncompacted. #inference #sub-agents #context-management
- [15:40](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=940s) Let frontier models perform their own context compaction instead of building deterministic harness compactors. Why: Modern models are explicitly RL-trained inside agent environments to summarize their own state, making prompted self-compaction superior to rule-based truncation. #context-management #agent-harnesses
- [17:14](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=1034s) For code completion and revision speculation, consider simple n-gram matching or domain-scoped D-Spark speculators (*D-Spark*). Why: Code edits reuse large spans of existing text, making n-gram speculation effective without a draft model, while D-Spark speculators perform best when trained narrowly on coding-agent traffic. #inference #coding-agents
- [18:19](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=1099s) Do not let coding agents optimize GPU kernels against isolated micro-benchmarks; profile and validate end-to-end serving bottlenecks instead. Why: Cutting a GEMM from 0.03ms to 0.02ms rarely accelerates real serving due to batch-size dynamics, vLLM/SGLang/TensorRT-LLM integration friction, and larger system bottlenecks like VRAM round-trips and CPU launch overhead. #inference #verification #coding-agents
- [19:51](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=1191s) Target kernel fusion, Programmatic Dependent Launch (PDL), and host-loop graph batching in self-improving agentic optimization loops (*Programmatic Dependent Launch (PDL)*). Why: Fusion cuts VRAM bandwidth bottlenecks, PDL overlaps producer/consumer blocks at grid granularity, CUDA graphs shrink CPU launch overhead, and feeding pass/fail end-to-end telemetry back into agent memory yielded large gains on under-optimized image models (Quilt Image, Flux.2). #inference #infrastructure #agent-loops

## Cases

- [8:00](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=480s) **Baseten**: Coding agents running frontier models exclusively are expensive, yet naively routing tasks between frontier and flash models suffers from benchmark noise and hidden multi-turn costs. → Ran 4x Opus 5.5 and 8x GLM 5.3 Flash rollouts across cleaned coding benchmarks, combined semantic embeddings with GLM prefill activation probes to predict success/cost ratio, and achieved 72% lower cost with <1 point quality loss at <=429ms P95 latency. #model-choice #model-cost #inference #coding-agents
- [22:53](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=1373s) **Baseten (Agentic Kernel Optimization)**: LLM serving engines (vLLM, SGLang, TensorRT-LLM) already have heavily tuned kernels, whereas image generation models had major unoptimized end-to-end overhead. → Built a two-layer profiling + kernel-optimization agentic loop with pass/fail memory targeting kernel fusion, PDL, and host-loop reduction, letting agents autonomously propose and implement significant end-to-end speedups on Quilt Image and Flux.2. #inference #agent-loops #infrastructure

## Quotes

- [13:04](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=784s) "In this one it was 72% cheaper with a less than one point reduction in output quality."
- [15:40](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=940s) "The models are really good at compaction now. Just let them do their own summarization work."
- [23:23](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=1403s) "The end goal is that agents are making models better and faster and models are making agents better and faster."
