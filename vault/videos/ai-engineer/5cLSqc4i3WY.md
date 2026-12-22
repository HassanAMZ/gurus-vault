---
guru: ai-engineer
id: 5cLSqc4i3WY
title: "What Will You Build When AI Is 10x Faster? — Natalie Serrino, Gimlet Labs"
date: 20261203
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 17:31
url: https://www.youtube.com/watch?v=5cLSqc4i3WY
transcript: youtube-captions
tags: [productivity, product-design, infrastructure, strategy, ai-products, coding-agents, model-cost, ai-industry, architecture, agent-harnesses, agent-loops, verification, security, benchmarks, developer-tools]
---

# What Will You Build When AI Is 10x Faster? — Natalie Serrino, Gimlet Labs

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261203 · 17:31 · [watch](https://www.youtube.com/watch?v=5cLSqc4i3WY)

Natalie Serrino (Co-founder, Gimlet Labs) argues that today's AI inference is far too slow for human flow state—with a 63-second median coding agent turn versus a 10-second human attention threshold—and explains how splitting models across heterogeneous accelerators (GPUs plus SRAM-centric chips) breaks the throughput-vs-latency energy Pareto frontier. She shows how 10x faster inference flips the bottleneck to tool calls and unlocks inline, real-time critical-path agents such as live zero-day web defense.

## Lessons

- [1:46](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=106s) Measure end-to-end turn wait time rather than assuming agents are 'fast enough' because they beat manual labor. Why: An agent took ~2 minutes to restyle one Figma slide (80% inference, 18% tool calls), long enough to force the user to context-switch away before the turn ended. #productivity #product-design #infrastructure
- [4:21](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=261s) Treat sub-second latency as a retention moat, not just a nice-to-have optimization. Why: Amazon, Yahoo, Google, and Bing all proved adding just 100ms of latency measurably lowered clicks, revenue, and repeat visits—and users did not fully return even after the delay was removed. #product-design #strategy #ai-products
- [5:22](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=322s) Close the 6x gap between today's coding agent latency and human flow-state psychology (*100ms / 1s / 10s Flow Thresholds*). Why: Humans perceive 100ms as instant, keep their train of thought at 1s, and switch tasks at 10s, yet June 2026 data puts the median coding agent turn at 63 seconds. #product-design #coding-agents #productivity
- [5:53](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=353s) Plan around the physical energy trade-off between faster tokens and higher total token throughput (*Token Speed-Throughput Pareto Frontier*). Why: Faster tokens consume more energy per token than slower batched tokens, creating a hard Pareto frontier under constrained datacenter power. #infrastructure #model-cost #ai-industry
- [7:56](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=476s) Split single frontier models across heterogeneous chip types to push both speed and throughput up-and-right (*Heterogeneous Inference*). Why: With free transistor scaling over, Gimlet runs parts of a model on GPUs and parts on SRAM-centric accelerators—beating homogeneous GPU clusters on latency and throughput per watt even after network overhead. #infrastructure #architecture #ai-industry
- [10:30](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=630s) Start optimizing tool-call latency now because 10x faster inference makes tool execution the dominant bottleneck. Why: In Natalie's slide-editing trace, 80% inference / 18% tool calls flips to 67% tool calls once inference speeds up 10x. #agent-harnesses #infrastructure #architecture
- [11:34](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=694s) Apply recursive self-optimization loops to full-stack verifiable infrastructure workloads (*Recursive Full-Stack Self-Optimization*). Why: Because kernel and inference outputs are deterministically verifiable, Gimlet feeds low-level datacenter telemetry through model-layer loops to continuously optimize efficiency end-to-end. #infrastructure #agent-loops #verification
- [12:36](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=756s) Design for online, critical-path agents once inference is fast enough—not only background async agents (*Online vs. Async Agents*). Why: In a live node-tar path-traversal exploit demo, an async AI defender detected the unseen attack too late after site takeover, whereas an ultra-fast inline defender blocked the malicious upload in real time. #security #ai-products #architecture
- [15:07](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=907s) Skate toward 10,000+ token/sec UX patterns like real-time voice building and 'tab-complete for everything'. Why: Just as broadband turned SquirrelMail dial-up into on-demand HD streaming, moving from low-hundreds tokens/sec to 10k-1M unlocks live security, zero-typing interactive building, and real-time robotics. #product-design #ai-products #strategy

## Cases

- [7:56](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=476s) **Gimlet Labs**: Homogeneous GPU inference forces a sharp trade-off between low per-user token latency and high aggregate throughput under fixed datacenter power. → Split frontier models across GPUs and SRAM-centric accelerators backed by recursive telemetry-driven kernel optimization, shifting the Pareto curve up-and-right and keeping a live Snake coding-agent demo in continuous flow state. #infrastructure #architecture #ai-products
- [12:36](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=756s) **Dog Club Security Demo (node-tar CVE)**: An AI security defender monitoring live traffic for an unknown node-tar file-overwrite vulnerability could not sit in the request critical path due to slow inference. → Comparing async monitoring against ultra-fast inline inference showed the async defender caught the exploit after takeover while the inline fast defender blocked the malicious upload before damage occurred. #security #infrastructure #verification
- [6:23](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=383s) **Token Mint Factory (Interactive Simulation)**: Engineers underestimate how fundamentally different optimizing for single-token latency, batch throughput, and fixed SLAs are. → Built a browser game with latency, 60-second throughput, and 20-second SLA modes and plotted company runs to illustrate how hardware upgrades shift the Pareto frontier. #infrastructure #benchmarks #developer-tools

## Quotes

- [5:22](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=322s) "From data from June, the median coding agent turn is 63 seconds."
- [14:37](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=877s) "With ultra fast inference, we can react to things and do things online much more quickly."
- [15:38](https://www.youtube.com/watch?v=5cLSqc4i3WY&t=938s) "It's important in AI to skate to where the puck is moving."
