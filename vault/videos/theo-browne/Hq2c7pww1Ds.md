---
guru: theo-browne
id: Hq2c7pww1Ds
title: "OpenAI is getting desperate"
date: 20261103
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 15:50
url: https://www.youtube.com/watch?v=Hq2c7pww1Ds
transcript: youtube-captions
tags: [model-cost, model-choice, coding-agents, usage-limits, ai-products, agent-harnesses, developer-tools]
---

# OpenAI is getting desperate

[Theo Browne](../../cards/theo-browne.md) · video · 20261103 · 15:50 · [watch](https://www.youtube.com/watch?v=Hq2c7pww1Ds)

Theo looks at OpenAI's doubling of Codex/ChatGPT Pro usage limits and asks whether OpenAI or Claude subscriptions give more real value for coding. He argues that per-token price is misleading. Model value depends on three things: token price, tokens used per task, and the discount built into a subscription. Once you account for subscriptions, usage resets and real review tasks, the two plans come out close, so he says Opus is the better pick for capability.

## Lessons

- [5:37](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=337s) Judge model cost on three layers: per-token price (including caching), tokens needed to solve a task, and the effective price inside a subscription (*Three ways models are priced (per token, per task, per subscription)*). Why: Teams that compare only per-token prices miss that some models use far more tokens, and subscriptions change the economics entirely. #model-cost #model-choice
- [6:39](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=399s) Check token efficiency as well as list price: OpenAI's Soul on xhigh uses fewer tokens than Opus 5.5 on medium and scores better. Why: In his token-usage chart, OpenAI models sit far to the left, and even Soul on max uses about as many tokens as Fable on medium or high. #model-cost #model-choice
- [7:12](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=432s) On a per-task API basis, Soul xhigh beat Opus 5.5 medium on both cost and quality: 52 vs 48 on the Artificial Analysis index, at $0.76 vs $2.45 per task. Why: Paying more than 2x for medium Opus gets worse results than the best Soul setting. #model-cost #model-choice
- [8:16](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=496s) Default to high reasoning effort, move to xhigh occasionally, and almost never use max on any model line. Why: Max costs much more per task, and he gets his day-to-day results from Opus high and Soul xhigh. #model-choice #model-cost #coding-agents
- [8:48](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=528s) With $200 subscription discounts factored in, Opus 5.5 high (about 5c per task) and Soul high (about 4c per task) cost nearly the same. Why: The subscription subsidy cancels out most of the API price gap between the two labs. #model-cost #usage-limits
- [9:20](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=560s) Use a cost-vs-capability Pareto line to choose models. At API prices OpenAI dominates almost everywhere except the very top, but on subscription pricing Anthropic dominates most of the curve (*Pareto line (best value at each capability level)*). Why: On API pricing Opus only wins at the top capability level; switching to subscription-adjusted prices flips most of the curve to Anthropic. #model-choice #model-cost
- [5:05](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=305s) In raw API-dollar terms, OpenAI's $500 plan is worth about $10.5k and its $200 plan about $4.3k. Claude's $200 plan is worth about $12k, or about $6k after the Fable half-limit. Why: Both providers heavily subsidize their plans, but Claude still gives more dollar value per subscription. He cautions that dollar value alone is not the right measure. #usage-limits #model-cost
- [10:54](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=654s) Count limit resets when comparing subscriptions: Codex got 52 resets vs Claude's 14 between April 16 and October 31. Why: Turning resets on or off in the comparison charts shifts the value picture significantly in OpenAI's favor. #usage-limits #model-cost
- [4:04](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=244s) When a provider cuts API prices, expect subscription allowances measured in dollars to shrink. Why: If the model gets cheaper on the API but subscribers get the same dollar allowance, the provider gives away more compute. This is why OpenAI cut the $200 plan earlier. #usage-limits #model-cost #ai-products
- [11:25](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=685s) Run a 'council' step in which 3-5 different model families review the same plan or change. This also gives you like-for-like data to compare models (*Council skill (multi-model review)*). Why: Every model gets the exact same task, which lets him analyze his real usage and blind-judge which reviews are better. #coding-agents #agent-harnesses #model-choice
- [11:55](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=715s) In blind judging of real code reviews, both models preferred Opus 5.5: Opus chose Opus 80% of the time and Soul chose Opus 65% of the time. Why: Of 83 review comparisons, Opus picked Opus 66 times and Soul picked Opus 54 times. #model-choice #coding-agents
- [12:25](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=745s) Measure subscription value as tasks per month. By his math, a $200 sub buys roughly 205 Opus reviews on Claude vs 290 Soul reviews on ChatGPT Pro. Why: Median review cost is $1.65 for Opus vs $0.36 for Soul, but different subscription values narrow the gap to a 30-50% volume advantage for Soul. He says that does not outweigh Opus's capability. #model-cost #usage-limits #model-choice
- [4:35](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=275s) OpenAI's $500 plan now gives 50x Pro-tier usage, which is realistically exhaustible only with heavy fast or ultra-fast mode. Why: He can't see how normal-speed use of the best model could burn through that tier. #usage-limits
- [13:55](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=835s) Don't worry that ChatGPT chat and work usage now counts against Codex limits; it is negligible next to coding-agent token use. Why: Chat and work use far fewer tokens than day-to-day Codex use, and the doubling more than covers both. #usage-limits #coding-agents
- [14:58](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=898s) Split subscriptions by job: he uses OpenAI subs for computer use and verification, Claude subs for daily coding, and a Grok sub for Grok bot. Why: Each provider's tools and models are strongest for a different part of his workflow. #developer-tools #model-choice #coding-agents

## Quotes

- [5:37](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=337s) "Not just per token cuz per token pricing is garbage."
- [8:16](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=496s) "I basically never recommend Max on any of the model lines"
- [15:29](https://www.youtube.com/watch?v=Hq2c7pww1Ds&t=929s) "OpenAI, I'm begging you. We need something better."
