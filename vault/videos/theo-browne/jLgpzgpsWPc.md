---
guru: theo-browne
id: jLgpzgpsWPc
title: "Elon promised this one would be good..."
date: 20260922
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 27:53
url: https://www.youtube.com/watch?v=jLgpzgpsWPc
transcript: youtube-captions
tags: [model-choice, benchmarks, model-cost, coding-agents, agent-harnesses, usage-limits, ai-products, developer-tools]
---

# Elon promised this one would be good...

[Theo Browne](../../cards/theo-browne.md) · video · 20260922 · 27:53 · [watch](https://www.youtube.com/watch?v=jLgpzgpsWPc)

Theo reviews Grok 4.7 and uses it to argue that headline benchmarks and price-per-million-token figures no longer show what a model really costs or how good it is. He shows how to judge a model instead: cost per task, tokens per task (not per request), hidden pricing tiers, subscription limits, and your own benchmarks on a real codebase. His verdict is that Grok 4.7 behaves well and is thorough in real work, but it uses about 2x the tokens, so it is last-gen performance at a current-gen price and hard to justify unless Cursor is your main source of inference.

## Lessons

- [0:30](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=30s) Don't pick a model from launch benchmark numbers. Judge it on your own real work, because the published numbers have drifted away from real-world value. Why: Grok 4.7 scored below 4.6 on several benches, yet it is one of his favorite models this year in real work. #model-choice #benchmarks
- [4:05](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=245s) Compare models on tokens used and dollars spent per task, not on the listed per-token price. Why: At the same per-token price, Grok 4.7 used about 81k tokens per task versus 38k for 4.6 on Artificial Analysis, so it cost $3.74 per task, roughly double. #model-cost #benchmarks
- [6:42](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=402s) For agentic workloads, measure token usage per prompt or task, not per API request. Each tool call is a separate request, so per-request stats hide growth in total usage. Why: Cursor's CEO cited only 5% (median) to 20-30% (P99) more tokens per request. If a model makes more requests per prompt, total cost can still double. #model-cost #coding-agents #agent-harnesses
- [7:43](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=463s) Log the actual cost of every model run on your own tasks, and look at the worst case, not just the average. Why: His worst Grok 4.7 run would have cost $20 at API prices. No other model broke $10 except one Astra run at $11.44, and every Opus 5 run cost under a quarter of Grok's. #model-cost #model-choice
- [10:16](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=616s) Be skeptical when a vendor shows only price per million tokens and an unusual, hand-picked set of benchmarks. Why: The release left Astra out of its main chart and highlighted odd benches like legal and clinical work. He reads both choices as signs the cost-per-task numbers look worse. #model-choice #benchmarks #model-cost
- [12:19](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=739s) Distrust benchmarks whose scores jump around randomly across reasoning levels instead of rising smoothly. Why: On Cognition's Frontier Code bench, models spike up and down by reasoning level. For example, Fable 5.1 scored below Fable 5 at higher levels, which points to noise. #benchmarks #coding-agents
- [14:23](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=863s) Small gaps on coding-agent indexes matter. Fewer dumb mistakes means an agent can run unattended much longer, not just handle slightly harder tasks. Why: The 6-point gap (56 vs 62) on Artificial Analysis's coding agent index shows how likely a model is to do something stupid within a given time window. #coding-agents #model-choice
- [14:53](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=893s) A weaker model can still do most everyday work if you spec tasks precisely and supervise closely. The real tradeoff is how much effort you put in up front. Why: He argues even GPT-4.1 could handle most work with enough handholding. Grok 4.7 will simply need more upfront spec effort than frontier models. #model-choice #coding-agents
- [16:24](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=984s) Check for hidden pricing tiers, such as higher rates for long context or fast mode, before assuming the headline token price applies to you. Why: Grok 4.7 doubles its price above 200k tokens and charges more in fast mode, which makes normal agentic usage expensive. #model-cost #usage-limits
- [16:54](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1014s) When choosing a subscription, estimate how much API-equivalent usage each plan actually gives you per month. Why: His co-host reported $40 of usage burned 8% of his weekly limit on Grok's $300 plan. Theo contrasts this with roughly $8-12k a month of usage on other labs' $200 plans. #usage-limits #model-cost
- [17:55](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1075s) Evaluate front-end and design quality by looking at what the model actually builds, not at ELO rankings. Why: Grok 4.7's front-end designs were among the worst he has seen. Anthropic models remain the best at design, and Astra is now decent and steerable. #model-choice #ai-products
- [19:28](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1168s) Watch new models for runaway loops and leaked internal output. Tuning a model to work longer and verify more can produce endless self-talk and wasted tokens. Why: Retraining Grok 4.7 to stop giving up too early likely erased its token efficiency. Users saw it loop forever in Grok Build, and markdown instructions leaked into X's translation feature. #coding-agents #model-cost #ai-products
- [21:29](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1289s) Value a model mostly for following instructions with little intervention, a high floor, staying on task, and digging deeper than expected, not just for its peak ability. Why: Grok 4.7 isn't as good as Fable or Astra at the extremes, but its floor is higher and it has found issues those models missed. #model-choice #coding-agents
- [22:01](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1321s) Build your own benchmark: have several models audit your real codebase for improvements, then score the suggestions with strong models acting as judges. Why: His quick bench on the T3 Code codebase, judged by Fable 5.1 and Astra, revealed real strengths and weaknesses better than public benches did. #model-choice #developer-tools #benchmarks
- [23:02](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1382s) Weigh how many findings a model produces against how valid they are, since a model that verifies less can still have better precision. Why: Fable 5.1 made 5 suggestions versus 8 from the others, but all of them were valid. Grok 4.7 and Astra were more thorough at verifying. #model-choice #coding-agents
- [24:03](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1443s) Factor wall-clock time and worst-case spend into model choice. Models that over-verify trade speed and cost for marginal capability. Why: Grok 4.7's worst runs cost 2x Astra and Fable, and one build took almost an hour and a half. Grok 4.5's appeal had been that it was cheap and fast. #model-cost #model-choice #coding-agents
- [26:04](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1564s) Only switch models when the capability gain clearly outweighs the higher cost and the loss of subscription subsidies. Why: Grok 4.7 is more pleasant to work with, but it is more expensive and slower, makes more errors, and gets far less subsidy than Codex and Claude plans. He'd consider it only if Cursor is your main inference source. #model-choice #model-cost #usage-limits

## Quotes

- [0:30](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=30s) "the benchmarks no longer represent reality."
- [6:11](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=371s) "A request is not an accurate way to measure token usage"
- [27:06](https://www.youtube.com/watch?v=jLgpzgpsWPc&t=1626s) "we're getting last gen performance in various tasks at a current generation price"
