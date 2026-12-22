---
guru: ai-engineer
video: u-Gy1PQ4dYw
date: 20261206
tags: [inference, agent-loops, infrastructure]
---

# Baseten (Agentic Kernel Optimization)

**Problem:** LLM serving engines (vLLM, SGLang, TensorRT-LLM) already have heavily tuned kernels, whereas image generation models had major unoptimized end-to-end overhead.

**Advice (AI Engineer (@aiDotEngineer)):** Built a two-layer profiling + kernel-optimization agentic loop with pass/fail memory targeting kernel fusion, PDL, and host-loop reduction, letting agents autonomously propose and implement significant end-to-end speedups on Quilt Image and Flux.2.

Source: [Inference Engineering for Coding Agents — Philip Kiely, Baseten](../../videos/ai-engineer/u-Gy1PQ4dYw.md) at [22:53](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=1373s)
