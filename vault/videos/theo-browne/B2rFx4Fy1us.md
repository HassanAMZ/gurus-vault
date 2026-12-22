---
guru: theo-browne
id: B2rFx4Fy1us
title: "If you like Open Models, I'm sorry"
date: 20261122
kind: video
format: teaching
value: high
channel: @theo
duration: 40:19
url: https://www.youtube.com/watch?v=B2rFx4Fy1us
transcript: youtube-captions
tags: [model-choice, model-cost, ai-products, coding-agents, ci, developer-tools, agent-harnesses, product-analytics, model-evaluation, benchmarks, test-design, compute-scaling, open-weights, model-training, tool-use, distillation, ai-research, productivity, model-capabilities, api-access]
---

# If you like Open Models, I'm sorry

[Theo Browne](../../cards/theo-browne.md) · video · 20261122 · 40:19 · [watch](https://www.youtube.com/watch?v=B2rFx4Fy1us)

Theo Browne explains why he thinks open-weight models can look competitive on benchmarks yet fall behind closed models on long coding jobs that require coordinating subagents. He shows how to test whether benchmark gains hold up on unfamiliar tasks, then argues that unequal access to compute, tighter restrictions on distillation, and AI-assisted model research will widen the gap.

## Lessons

- [1:34](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=94s) For a chat product, test inexpensive models against your actual latency and quality targets before choosing a default. Why: Early T3 Chat used DeepSeek because it was fast, cheap, and good enough that an early tester assumed it was GPT-4o mini. #model-choice #model-cost #ai-products
- [4:06](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=246s) If coding agents are waiting on local CPU or PR checks, let them run tests on remote workers before opening a PR. Why: In the sponsored example, local compute capped him at three or four agents; after moving tests off-machine, one workflow went from two or three parallel tasks to 15 or more. #coding-agents #ci #developer-tools
- [8:47](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=527s) Evaluate coding models on whether they can split up a messy task, coordinate subagents, and stay on track over a long run. Why: Fable 5 crossed that threshold in his work, while Kimi K3.1 Pro could score well on benchmarks without showing the same capability. #model-choice #coding-agents #agent-harnesses
- [12:20](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=740s) Measure model adoption using actual turns and repeat usage, not just whether an install has tried a model. Why: In T3 Code, open-weight models accounted for 0.5% of turns and 0.7% of tokens, while the share of installs that had tried one fell from 16% to 6%. #model-choice #product-analytics #coding-agents
- [14:54](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=894s) Rerun public coding benchmarks with small changes to the requirements or starter code to see whether results generalize (*Max Bench*). Why: Max Bench modified 89 public tasks; Opus 5.5 held its score, while DeepSeek V4.1 Flash dropped almost 30 points. #model-evaluation #benchmarks #coding-agents
- [16:57](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=1017s) Keep fresh benchmark items private and score them separately from public ones. Why: An unnamed model that aced his public Skate Bench questions got none of the newly added questions right. #model-evaluation #benchmarks #test-design
- [21:02](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=1262s) Compare how quickly labs can add training compute, not just how many GPUs each has today (*Power scaling*). Why: Theo argues that compute still improves models and that closed US labs can expand GPU capacity faster, widening the gap even as open-weight labs gain capacity. #compute-scaling #open-weights #model-training
- [22:35](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=1355s) Train agents in environments where outcomes can be checked automatically, so they can learn workflows missing from human examples (*Reinforcement learning with verifiable rewards*). Why: Theo says newer agents learned to batch operations into throwaway scripts; he reports that Opus 5.5 and Fable 5.2 used dedicated file tools for less than 1% of their reads and edits. #model-training #coding-agents #tool-use
- [24:40](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=1480s) For agent training, judge distillation by whether it captures useful workflows, not just whether it reproduces final answers (*Distillation*). Why: Theo describes turning real sessions into improved synthetic histories for reinforcement learning, and says newer frontier models make useful traces harder to collect. #distillation #model-training #coding-agents
- [33:55](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=2035s) Treat AI-assisted research as a potential speed advantage without mistaking it for autonomous self-improvement (*Recursive self-improvement*). Why: Theo cites Anthropic staff reporting roughly 5× productivity with the released Mythos model and 12× with an internal model, while stressing that these are self-reports and not evidence of autonomous takeoff. #ai-research #productivity #model-capabilities
- [35:27](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=2127s) Do not assume an API can teach a competitor capabilities it does not expose to customers (*Distillation*). Why: Theo distinguishes ordinary coding tasks, which can generate usable examples for distillation, from AI research tasks that he says Anthropic blocks in its public tools. #distillation #api-access #ai-research

## Quotes

- [9:17](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=557s) "Fable 5 was a tier up, a new set of capabilities."
- [23:37](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=1417s) "Models need different behaviors to use our tools correctly, so more data does not get you there."
- [38:33](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=2313s) "And once the exponential hits for one, the linear growth of the other starts to look like regressions."
