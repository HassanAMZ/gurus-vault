---
guru: theo-browne
id: nYA0yASgaZI
title: "Does the $200 Codex plan suck now?"
date: 20261007
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 33:33
url: https://www.youtube.com/watch?v=nYA0yASgaZI
transcript: youtube-captions
tags: [usage-limits, model-cost, ai-products, coding-agents, agent-harnesses, developer-tools, model-choice]
---

# Does the $200 Codex plan suck now?

[Theo Browne](../../cards/theo-browne.md) · video · 20261007 · 33:33 · [watch](https://www.youtube.com/watch?v=nYA0yASgaZI)

Theo looks at OpenAI's cut to how usage is counted on the $200 Codex plan. He argues the cut matters less than it seems if you switch to the much cheaper GPT-6.1 Soul, because what counts is cost per completed task, not the dollar value of tokens. He still calls the Claude $200 plan the best value for shipping code, and he criticizes OpenAI for launching the cut, a $500 tier and the very expensive Ultrafast mode all at the same time.

## Lessons

- [0:30](https://www.youtube.com/watch?v=nYA0yASgaZI&t=30s) The $200 plans were designed to feel unlimited back when heavy users sent 10-15 short prompts a day on Sonnet. Labs kept subsidizing them more as models got pricier so the plans would still feel unlimited. Why: Neither lab wanted the bad optics of a new model making the plan suddenly feel limited, which started an arms race. #usage-limits #model-cost #ai-products
- [1:31](https://www.youtube.com/watch?v=nYA0yASgaZI&t=91s) After OpenAI's change, Theo measured only about $570 of API-equivalent usage per week on the $200 Codex plan. That is roughly $2K a month, down from about $12K. Why: His own measured weekly usage after the recalculation. #usage-limits #model-cost #coding-agents
- [4:33](https://www.youtube.com/watch?v=nYA0yASgaZI&t=273s) Treat both the subscription dollar value and the API list price as made-up numbers. Historically, API prices carried about 95% margin over compute and energy. Why: He estimates $100 of tokens costs labs roughly $2-5 in hardware and energy. The API price is just what enterprises will tolerate. #model-cost #ai-products
- [5:34](https://www.youtube.com/watch?v=nYA0yASgaZI&t=334s) Expect competition to push API prices down, which will shrink the gap between subscription subsidies and API pricing. Why: He says the Anthropic vs OpenAI price war over the biggest models has already started collapsing that gap. #model-cost #ai-products
- [6:04](https://www.youtube.com/watch?v=nYA0yASgaZI&t=364s) The Claude sub only works inside Claude Code, or in tools that call Claude Code through the Agent SDK (like T3 Code). It does not work in other harnesses such as Pi, and spoofing the system prompt fails. Why: Anthropic restricts the sub to Claude Code inference specifically. #agent-harnesses #usage-limits #coding-agents
- [6:34](https://www.youtube.com/watch?v=nYA0yASgaZI&t=394s) A Codex sub can be used almost anywhere, including CI bots that review PRs. Reselling it or serving end-user traffic is not allowed. Why: OpenAI's terms only prohibit serving user traffic, which makes the Codex plan more flexible than Claude's. #usage-limits #coding-agents #developer-tools
- [9:36](https://www.youtube.com/watch?v=nYA0yASgaZI&t=576s) Anthropic released Fable 5/Mythos 5 at $10 in / $50 out per million tokens, versus the Mythos preview's $25/$125. By his math the margin falls from about 95% to 87.5%, and profit per million output tokens falls from $118.75 to $43.75. Why: It is the same model on the same hosting, so compute cost likely stayed around $6.25 per million out while the price dropped. #model-cost #model-choice
- [12:08](https://www.youtube.com/watch?v=nYA0yASgaZI&t=728s) On the Claude sub, the biggest model (Fable) can only use half of your weekly allocation. OpenAI lets its big model (Astra) use the full weekly limit. Why: He links Anthropic's 50% cap to roughly halved profit per token on Fable. #usage-limits #model-choice
- [11:38](https://www.youtube.com/watch?v=nYA0yASgaZI&t=698s) OpenAI appears to set prices to match competitors rather than its own margins. Why: Astra launched at exactly Fable's price, and 6.1 Soul looks like it was planned to be priced near Opus. #model-cost #ai-products
- [14:12](https://www.youtube.com/watch?v=nYA0yASgaZI&t=852s) GPT-6.1 Soul costs $2 in / $10 out, and cache reads dropped to 10 cents per million (a 95% discount). Since cache reads are about half of typical OpenAI spend, effective cost may be about 5x below what was planned. Why: He estimates its margins are near 50%, not 95%, because it is far cheaper than its likely planned $5/$25 price. #model-cost #model-choice
- [16:44](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1004s) Theo's own Codex sub value fell about 10x. He used to get up to ~$24K a month by maxing every window with frequent resets; now he gets ~$2,500, and a looping agent drained an account in 29 hours. Why: His measured usage was $573.86 for a full account. #usage-limits #coding-agents
- [17:14](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1034s) Move Codex work from Astra to 6.1 Soul. Similar workloads cost $534 on Astra (~1,800 responses) versus $38.27 on Soul (~1,500 responses). Why: Roughly the same output tokens at more than 10x lower cost, so the $200 plan feels practically unlimited again on Soul. #model-choice #model-cost #usage-limits
- [18:18](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1098s) Avoid the Max reasoning setting on the sub. He thinks Soul at lower effort covers almost any real-world use case. Why: He says Max 'makes no sense at all' for subscription value. #model-choice #usage-limits
- [18:48](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1128s) For writing code you plan to ship, the $200 Claude plan with Opus 5.5 is the best value. He runs six Claude accounts and barely touches Fable. Why: He kept raising his usage instead of cancelling and still gets more value than expected, draining three of six accounts. #model-choice #coding-agents #usage-limits
- [20:50](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1250s) Judge models by cost per completed task, not price per token or the sub's dollar value. On his Terminal Bench run, 6.1 Soul at xhigh tied Opus 5.5 at $0.96 per task versus $13.11. Why: Opus at high uses about as many tokens as Soul at Max, and Soul's tokens are cheaper. A half-value sub can still complete about 5x more tasks. #model-cost #model-choice #coding-agents
- [20:50](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1250s) Run benchmarks yourself, using each model's native harness (Codex for OpenAI, Claude Code for Anthropic). Why: His native-harness runs scored better than third-party results. #agent-harnesses #model-choice
- [21:20](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1280s) If you pay API prices for Opus, make sure it is the only model that can do the job. Why: It is about 13x more expensive per task than an equivalent-scoring alternative. #model-cost #model-choice
- [24:52](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1492s) Heavy $200+ subscriptions are a marketing tool for the labs, not a profit center. Revenue comes from $8/$20 consumer plans and API sales. Why: So a new tier that hurts perception has failed even if it brings in money. #ai-products #usage-limits
- [25:54](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1554s) Do not run Astra Ultrafast casually. Its price jumps to $60 in / $300 out per million tokens, and $120 / $450 with long context. Why: Two PR reviews on Ultrafast cost him $600, about what paying an engineer would cost. #model-cost #usage-limits #coding-agents
- [28:32](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1712s) The $500 plan gives about $1,000 of Ultrafast value per week, which is only about 2.1 hours of generation. Why: His own math from using the $500 plan with Ultrafast. #usage-limits #model-cost
- [29:02](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1742s) Pricing-launch lesson: don't ship a limit cut, a pricier tier and an expensive feature at the same time. Sequence the changes so users understand each one. Why: OpenAI bundling them erased the goodwill 6.1 Soul's efficiency should have earned and made the company look insidious. #ai-products #usage-limits
- [31:35](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1895s) Use both subs together. Claude does the main coding and spins up Codex/Soul sub-agents (through T3 Code) to review its work. Why: He finds OpenAI models more thorough in analysis, catching deeper issues than Anthropic models. #coding-agents #agent-harnesses #developer-tools
- [32:37](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1957s) Expect sub subsidies to shrink as API prices fall. Even so, work done per plan should rise within a year. Why: Newer, cheaper, more capable models will complete more tasks on the same plan. #model-cost #usage-limits

## Quotes

- [21:50](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1310s) "cost per task is what we should be looking at"
- [26:26](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1586s) "We're now in the category where it would have been roughly the same cost to pay an engineer."
- [28:32](https://www.youtube.com/watch?v=nYA0yASgaZI&t=1712s) "Ultrafast is an ultrafast way to burn through your limits."
