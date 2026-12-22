---
guru: theo-browne
id: 8WbW_n95wc4
title: "OpenAI should be scared of this one"
date: 20260929
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 31:46
url: https://www.youtube.com/watch?v=8WbW_n95wc4
transcript: youtube-captions
tags: [model-cost, coding-agents, caching, model-choice, benchmarks, reasoning-effort, speed, front-end, design, agent-harnesses, sub-agents, developer-tools, code-quality, typescript, usage-limits, computer-use]
---

# OpenAI should be scared of this one

[Theo Browne](../../cards/theo-browne.md) · video · 20260929 · 31:46 · [watch](https://www.youtube.com/watch?v=8WbW_n95wc4)

Theo reviews Anthropic's Sonnet 5.5. He argues it is a poor model to pick yourself: cache-read pricing wasn't discounted, it uses many tokens per task, it is weak at front-end design, and it is often as expensive and slow as Opus in practice. It shines as a cheap, fast sub-agent that Opus or Fable can call for codebase research and analysis. He also explains why you should avoid the 'max' and 'low' reasoning settings, and compares subscription value between Claude and Codex.

## Lessons

- [8:07](https://www.youtube.com/watch?v=8WbW_n95wc4&t=487s) In agentic coding, cache reads and writes are most of your bill, so check the cache-read price before the headline input and output prices. Why: Agents mostly re-read cached context. Fresh input tokens are barely used and output is a small share of total cost. #model-cost #coding-agents #caching
- [9:39](https://www.youtube.com/watch?v=8WbW_n95wc4&t=579s) Cheaper model tiers can lose their price edge if cache reads aren't discounted. Sonnet 5.5's cache reads cost $0.20/M, the same as Opus, so they make up roughly 50%+ of Sonnet's cost versus ~20% for Opus and under 5% for Fable. Why: Input and output prices double from Sonnet to Opus to Fable, but cache-read prices barely change, so the cache share grows as you go down the tiers. #model-cost #model-choice #caching
- [10:40](https://www.youtube.com/watch?v=8WbW_n95wc4&t=640s) Compare models on like-for-like real tasks, not per-token list prices. On real code tasks Sonnet 5.5 cost as much as or more than Opus. Why: His own task comparisons showed this, and on Artificial Analysis Sonnet 5.5's run cost was roughly equal to Fable 5.1's. #model-cost #model-choice #benchmarks
- [11:41](https://www.youtube.com/watch?v=8WbW_n95wc4&t=701s) Treat reasoning effort settings as token budgets (a ceiling), not as instructions to think harder. On simple tasks, going from low to xhigh only adds about 5-8% tokens. Why: The model can stop early when a task is easy. A bigger budget only pays off on complex tasks. #reasoning-effort #model-cost #model-choice
- [12:12](https://www.youtube.com/watch?v=8WbW_n95wc4&t=732s) Never use 'max' reasoning. It raises the minimum thinking the model must do, and in his benchmarks it used about 15x (1,500%) more tokens than xhigh. Why: The model can't finish easy tasks early, so cost explodes. Forced overthinking also causes second-guessing and wrong answers; on Frontier Code, xhigh scored better than max. #reasoning-effort #model-cost #coding-agents
- [16:17](https://www.youtube.com/watch?v=8WbW_n95wc4&t=977s) Avoid 'low' reasoning on current Anthropic models. Medium is acceptable, and medium works much better on Opus than on Sonnet. Why: Anthropic dropped the no-reasoning option because these models perform badly without reasoning, and benchmarks show big drops at low. #reasoning-effort #model-choice
- [17:49](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1069s) Check tokens per task, not just score per dollar. Sonnet 5.5 used about 272K tokens per task on Cursor Bench, versus 218K for Opus and over 5x what the GPT-6 models used. Why: Vendor charts show score vs cost and hide token usage, and token-hungry models end up costing more and taking longer. #benchmarks #model-cost #model-choice
- [18:19](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1099s) Higher tokens per second doesn't mean faster completion. Sonnet ran at ~150 TPS vs Opus ~100 TPS on subscriptions, yet took 43 minutes vs 36 to finish the same game build. Why: Its much higher token usage outweighs the speed: time spent generating was 39 minutes for Sonnet vs 27 for Opus. #model-choice #coding-agents #speed
- [20:22](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1222s) For front-end and marketing-site design, use Fable 5.1 first or a well-steered Opus. Skip Sonnet 5.5 for UI work. Why: In the design showcase, Sonnet's outputs had poor readability, ugly cards and bad animations. Opus follows design instructions better, and on like-for-like work it often costs about the same. #model-choice #front-end #design
- [21:54](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1314s) Don't pick Sonnet 5.5 as your main model. Let Opus or Fable call it as a sub-agent for codebase research, deep dives and confirming hunches. Why: It is mediocre for direct coding but cheap and fast for investigation tasks. Set up properly, it should make Opus feel faster and slightly cheaper. #agent-harnesses #sub-agents #model-choice #coding-agents
- [23:56](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1436s) On a large-codebase audit (splitting a giant PR into landable pieces), Sonnet scored slightly better than Opus at about half the cost and finished in about 5 minutes. Why: His own benchmark with an automated judging panel: Opus took almost twice as long and Astra almost three times as long, though Astra wrote the best plan. #benchmarks #sub-agents #model-cost
- [5:35](https://www.youtube.com/watch?v=8WbW_n95wc4&t=335s) Be skeptical of public benchmarks. Build your own benchmarks from real tasks in your codebase to choose models. Why: Sonnet topping Terminal Bench (70.6% vs 10.3% before) looked implausible. His own tests matched his hands-on experience better. #benchmarks #model-choice #developer-tools
- [24:57](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1497s) After a big agent-driven rewrite, explicitly tell the agent to stop and delete the legacy code that earlier models left behind. Why: In his TypeScript-to-Rust compiler rewrite, Opus wasn't cleaning up millions of lines of leftover code on its own. Once told to, about 1.6M lines were deleted. #coding-agents #code-quality #typescript
- [29:32](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1772s) The $200 Claude subscription gives about $2,300 per week of API-equivalent usage, close to $10K per month, far more than the $200 Codex plan. Why: He measured this by running through real accounts (three exhausted in a few days across six accounts). Codex gives him much less usage and less real code for the same price. #usage-limits #model-cost #coding-agents
- [15:16](https://www.youtube.com/watch?v=8WbW_n95wc4&t=916s) For computer-use tasks he still uses GPT-6 Astra almost exclusively, even though Sonnet's computer-use scores improved. Why: This is his personal preference from daily use; Sonnet is roughly level with Opus on computer use. #model-choice #computer-use

## Quotes

- [11:10](https://www.youtube.com/watch?v=8WbW_n95wc4&t=670s) "Reasoning levels aren't really levels. You're not saying you should reason this much. They're budgets."
- [14:15](https://www.youtube.com/watch?v=8WbW_n95wc4&t=855s) "Pretend it doesn't exist. It'll make your life much easier."
- [31:03](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1863s) "this model is useful as long as you're not the one sending it prompts."
