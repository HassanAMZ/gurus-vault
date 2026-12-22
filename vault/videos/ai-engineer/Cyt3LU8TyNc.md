---
guru: ai-engineer
id: Cyt3LU8TyNc
title: "\"Where is all the automation?\" — Diogo Almeida, TypeSafe AI"
date: 20261115
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 23:19
url: https://www.youtube.com/watch?v=Cyt3LU8TyNc
transcript: youtube-captions
tags: [ai-industry, automation, hallucination, strategy, architecture, ai-products, model-choice, ai-safety, benchmarks, context-management, code-quality, agent-harnesses, agent-memory, sub-agents, security, testing, verification, customer-trust, gtm, evals, infrastructure]
---

# "Where is all the automation?" — Diogo Almeida, TypeSafe AI

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261115 · 23:19 · [watch](https://www.youtube.com/watch?v=Cyt3LU8TyNc)

Diogo Almeida, founder of TypeSafe AI (creator of Jev and co-creator of ChatGPT, RLHF, and InstructGPT), explains why AI excels on benchmarks yet still fails real-world background automation. He traces the gap to RLHF optimizing models for human-in-the-loop assistance rather than reliable machine-native decisions, introduces the 'Bitterest Lesson' (doing the right task), and frames reliable semantic intelligence as software's 'fourth logic gate.'

## Lessons

- [3:03](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=183s) Explain 'jagged AI' by distinguishing human-in-the-loop assistance from unattended background automation (*Assistance vs Automation*). Why: LLMs look superhuman on Millennium Prize math and deep research where a human reads and verifies the prose, yet fail at seemingly simpler tasks like accounting or drive-throughs where unattended correctness matters more than sounding persuasive. #ai-industry #automation #hallucination #strategy
- [4:07](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=247s) Integrate cognitive decisions directly into deterministic code rather than expecting chatbots to run workflows end to end. Why: Code is the native language of automation; pleasing a human in chat has nothing to do with making a crisp, dependable decision inside an automated pipeline. #automation #architecture #ai-products
- [4:39](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=279s) Recognize that RLHF structurally baked the human-in-the-loop into modern LLMs, making them great assistants but untrustworthy background workers. Why: 100% of frontier LLMs are post-trained to please humans (and pure RLVR models without RLHF are painful to interact with), so you should not trust standard LLMs for unattended cognitive automation. #ai-industry #model-choice #automation #ai-safety
- [6:10](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=370s) Follow the 'Bitterest Lesson': choosing the right optimization task beats both compute scaling and data volume (*The Bitterest Lesson*). Why: Building on Sutton's Bitter Lesson (compute > algorithms) and the bitterer lesson (data > compute), Diogo notes next-token prediction beat BERT's masked modeling and RLHF let a 2018 GPT-2-sized model match GPT-7 to GPT-9 pretraining scale on instruction following. #ai-industry #strategy #model-choice
- [9:45](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=585s) Prioritize narrow, predictable reliability over flashy peak intelligence—a '95% Einstein, 5% Mr. Bean' model cannot power real automation (*95% Einstein / 5% Mr. Bean*). Why: If you cannot tell which 5% of calls will fail catastrophically, automation breaks; Jev's real differentiator isn't just speed or cost, but extreme narrow reliability that standard benchmarks fail to capture. #hallucination #automation #benchmarks #model-choice
- [11:15](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=675s) Break out of 'LLM Stockholm syndrome' by embedding reliable intelligence into software's inner loop instead of only bolting on chatbots or coding agents (*Smart Software vs Just-in-Time Software*). Why: Despite massive AI hype, most software products haven't changed structurally in a decade beyond being cheaper to write and adding a side-panel chat that cannot take consequential decisions. #ai-products #architecture #strategy #automation
- [12:16](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=736s) Treat machine-native reliable intelligence as software's 'fourth semantic logic gate' alongside <, >, and = (*Fourth Semantic Logic Gate*). Why: Like the blue LED unlocked white light and displays far beyond a 50% bump over red/green LEDs, composing common-sense semantic checks with binary logic lets engineers express intent directly instead of brittle regexes. #architecture #automation #ai-products
- [14:48](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=888s) Practice 'software research' with real engineering—decomposition, verifiable stages, encapsulation, and explicit state management—not global KV-cache vibe coding (*Software Research*). Why: Treating the LLM context window and KV cache as global mutable state makes systems brittle; classic software engineering modularity unlocks far more capable AI software than thin frontier-lab wrappers. #architecture #context-management #code-quality #agent-harnesses
- [16:21](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=981s) Recognize how the 'tyranny of the KV cache' cripples multi-agent shared state, sub-agent routing, and sub-linear continual memory (*Tyranny of the KV Cache*). Why: Because current harnesses optimize around append-only prefix caching, parallel agents constantly rediscover the same codebase patterns from scratch and cannot map-reduce over full coding history in O(log N) memory. #context-management #agent-memory #sub-agents #architecture
- [18:24](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=1104s) Fast, cheap, reliable semantic models unlock inline real-time security gates and semantic dependent type-checking in linters (*Semantic Dependent Typing*). Why: Recent AI/sandbox breaches weren't due to lack of intelligence (spotting malicious actions is easier than executing them), but because LLMs were too slow, costly, and unreliable to run inline; the same primitive can enforce local semantic invariants at lint time. #security #code-quality #testing #verification
- [19:56](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=1196s) Understand the economic root of AI slop: unreliable AI is only deployed where failure costs are externalized onto other people. Why: Companies won't trust unreliable LLMs with decisions that directly cost them money, so bad actors aim them outward at inbound spam/content; reliable semantic gates can filter inbound slop and realign incentives. #ai-industry #customer-trust #ai-safety #gtm
- [22:28](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=1348s) Stop relying on public AI benchmarks—they systematically mislead time-constrained builders who cannot run deep reliability checks themselves. Why: Benchmarks reward occasional brilliance and gameable metrics while masking the tail-risk reliability failures that break production automation. #benchmarks #evals #model-choice

## Cases

- [8:12](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=492s) **OpenAI InstructGPT / RLHF**: Scaling pretraining compute alone still produced models poor at following user instructions. → Changed the optimization task to RLHF, enabling a GPT-2-sized model to match GPT-7 to GPT-9 pretraining scale on instruction following. #ai-industry #model-choice
- [9:45](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=585s) **TypeSafe AI (Jev)**: General RLHF LLMs behave like '95% Einstein, 5% Mr. Bean,' preventing trustworthy unattended automation. → Optimized directly for machine-native, code-integrated reliable cognitive decisions rather than human-pleasing chat assistance. #automation #model-choice #ai-products
- [18:24](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=1104s) **Real-Time Sandbox Security Gates**: Sandbox escapes at major AI platforms were not blocked inline in real time. → Identified latency, cost, and reliability—not raw model IQ—as the blocker, advocating fast real-time semantic security checks on every action. #security #ai-safety #infrastructure

## Quotes

- [4:07](https://www.youtube.com/watch?v=Cyt3LU8TyNc&t=247s) "Code is the language of automation. Therefore you need to integrate with code."
