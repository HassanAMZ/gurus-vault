---
guru: theo-browne
id: q88yYhLSPC0
title: "Holy sh*t I think Anthropic is profitable now"
date: 20260528
kind: video
format: other
value: high
channel: @t3dotgg
duration: 27:55
url: https://www.youtube.com/watch?v=q88yYhLSPC0
transcript: youtube-captions
tags: [model-choice, cloud, enterprise, ai-products, model-cost, usage-limits, coding-agents, tokens, agent-harnesses, developer-tools, business-strategy]
---

# Holy sh*t I think Anthropic is profitable now

[Theo Browne](../../cards/theo-browne.md) · video · 20260528 · 27:55 · [watch](https://www.youtube.com/watch?v=q88yYhLSPC0)

Theo examines reports that Anthropic is heading for its first profitable quarter. He attributes it to Claude being available on all three major clouds, a model-tier shift and a new tokenizer that raised real per-task costs, enterprise plans moving to API pricing, and limited compute that capped spending. For teams building on these models, the practical point is to measure cost per finished task rather than list price per token: newer or pricier models can multiply spend through token usage and failed agent loops.

## Lessons

- [4:36](https://www.youtube.com/watch?v=q88yYhLSPC0&t=276s) If you run on AWS or GCP, Anthropic models are the only strong frontier option hosted inside your cloud. OpenAI models are only on Azure. Why: AWS dominates Fortune 500 and serious engineering shops. Its other options are weak open-weight models or Amazon Nova, so Anthropic wins enterprise AI spend there by default. #model-choice #cloud #enterprise
- [7:09](https://www.youtube.com/watch?v=q88yYhLSPC0&t=429s) Anthropic hands its model weights to AWS and Google, who host them, and reportedly keeps about 50% of the revenue on every token without supplying any compute. Why: It is almost pure margin and leaves Anthropic's own GPUs free for research. #ai-products #model-cost #cloud
- [8:11](https://www.youtube.com/watch?v=q88yYhLSPC0&t=491s) Claude Code subscription traffic runs on Anthropic's own GPUs, so tighter usage limits on subscriptions and integrations are partly about protecting compute for research. Why: Unlike cloud-routed traffic, personal Claude Code use competes directly with researchers, who strongly prefer Nvidia GPUs over Trainium or TPUs. #usage-limits #coding-agents #model-cost
- [11:47](https://www.youtube.com/watch?v=q88yYhLSPC0&t=707s) Opus 4.5 dropping to $25 per million output tokens was really a price increase, because it replaced Sonnet ($15 per million) as the default everyday model. Why: The tiers shifted up one level when Mythos was added above Opus, so most usage moved to a pricier tier. #model-cost #model-choice
- [12:17](https://www.youtube.com/watch?v=q88yYhLSPC0&t=737s) Skip Haiku for cheap bulk tasks. Use mini models or open-weight models instead. Why: He finds them faster, much cheaper and more accurate on real tasks than Haiku. #model-choice #model-cost
- [13:19](https://www.youtube.com/watch?v=q88yYhLSPC0&t=799s) Opus 4.7's new tokenizer splits the same text into 30-50% more tokens, so your bill rises by that much before any change in behavior. Why: Billing is per token, and the tokenizer had been unchanged from Sonnet 4 through Opus 4.6. #model-cost #tokens
- [13:49](https://www.youtube.com/watch?v=q88yYhLSPC0&t=829s) Budget for failure cases. An agent that can't solve a task can loop through millions of tokens, while a correct solve may take only a few thousand. Why: At $25 per million output tokens, one wrong answer can cost hundreds of dollars. #coding-agents #model-cost #agent-harnesses
- [14:21](https://www.youtube.com/watch?v=q88yYhLSPC0&t=861s) Compare models on cost per task and score, not on per-token price. Why: On the Deep SWE benchmark, GPT-5.4 beat Opus 4.7 using 67k vs 100k tokens, and GPT-5.5 scored higher using 47k. Per run, that was $3.30 (5.4) and $5.80 (5.5) vs $16 for Opus 4.7. #model-choice #model-cost #coding-agents
- [14:52](https://www.youtube.com/watch?v=q88yYhLSPC0&t=892s) Benchmark a model upgrade on your own workload before switching, even when the per-token price is unchanged. Why: Moving from Opus 4.6 to 4.7 more than doubled token usage at the same price. Per run, cost went from $4.70 to $16. #model-choice #model-cost #coding-agents
- [15:54](https://www.youtube.com/watch?v=q88yYhLSPC0&t=954s) Expect total token spend to keep rising even as models get more efficient, because teams find more uses for them. Why: His own monthly token use keeps climbing. More users times more usage times higher per-task cost multiplies revenue for the provider and spend for you, e.g. 2x × 2x × 3x = 12x. #model-cost #ai-products
- [16:56](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1016s) Good agentic coding tools are a step change over older autocomplete assistants. Differences between the top agents are small. Why: He rates Claude Code about 10x better than Copilot-era tools, and Codex only about 10% better than Claude Code. #coding-agents #developer-tools
- [18:27](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1107s) Profitability requires revenue to grow faster than costs. For AI labs, cost growth is capped by how much compute actually exists. Why: If Nvidia output is sold out until 2028, extra money can't buy more GPUs. Anthropic's conservative compute bets kept its spending lower than OpenAI's. #ai-products #model-cost
- [19:59](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1199s) Product-market fit means demand is so strong that growth continues as long as you keep putting out fires (*Product-market fit (Marc Andreessen)*). Why: Neither a great product without a market nor a great market with a bad product works. #ai-products #business-strategy
- [21:01](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1261s) Personal $100-$200 subscriptions are heavily subsidized compared with API pricing, so they are the cheapest way for individuals to run agents. Why: His $200 Codex plan delivered $553 of inference, and teammates exceeded $3,000. Simon Willison reported roughly $1,000-$1,200 of tokens on $100 plans. #usage-limits #model-cost #coding-agents
- [21:31](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1291s) Check enterprise AI contracts at renewal. Per Simon Willison, Anthropic and OpenAI enterprise plans have moved from usage-inclusive seats to seat fee plus API-rate usage. Why: Anthropic now charges $20 per seat per month plus API pricing, and OpenAI's enterprise credits match API token costs. Customers are seeing big jumps on renewal. #model-cost #usage-limits #enterprise
- [22:01](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1321s) Don't expect meaningful volume discounts from the labs, even with large committed spend. Why: In his experience, committing around $40k a month got barely 5% off, despite rumored 90% margins on inference. #model-cost #enterprise
- [22:32](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1352s) Higher per-token list prices don't always mean higher cost per task. Model efficiency can offset the price change, or make a modest one much worse. Why: GPT-5.5 is 2x the API price of 5.4 but far more efficient. Opus 4.7 is about 1.4x Opus 4.6 from the tokenizer alone but about 3x in real-world cost. #model-cost #model-choice
- [23:33](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1413s) AI money comes from businesses paying $200+ per user per month, not from consumer chat subscriptions. Why: Only about 50 million of ChatGPT's 900 million weekly users (5%) pay, and the labs are now staffing about 27-30% of their open roles in enterprise sales. #ai-products #enterprise
- [26:05](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1565s) Opus 4.5 was the turning point that made it reasonable to hand AI whole complex problems instead of single-file edits. Why: He says it reshaped expectations across AI. Enterprises took about 3 months to start spending on it, and they typically take 3 months to 2 years to adjust. #coding-agents #model-choice
- [27:35](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1655s) Anthropic's pricing power on cloud platforms rests on missing competition, so prices may fall once OpenAI models reach AWS. Why: Enterprises on AWS currently have no comparable alternative model to negotiate with. #model-cost #model-choice #cloud

## Cases

- [25:03](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1503s) **Large software company (Microsoft)**: Reports said it cancelled Claude Code licenses, read as reduced spend on Anthropic. → He calls the reporting misleading: usage moved to the GitHub Copilot CLI running the same Claude models, so payments to Anthropic continue. #coding-agents #developer-tools #ai-products
- [25:34](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1534s) **Ride-hailing company (Uber)**: Burned through its full-year AI budget in the first 3 months. → He says the cause was moving from autocomplete-grade models to pricier end-to-end agentic models like Opus 4.5 without re-budgeting. Budgets need resetting when model capability jumps. #model-cost #coding-agents #enterprise

## Quotes

- [11:47](https://www.youtube.com/watch?v=q88yYhLSPC0&t=707s) "So what's Haiku for now? It's for wasting money on wrong answers."
- [13:49](https://www.youtube.com/watch?v=q88yYhLSPC0&t=829s) "Wrong answers cost more than right ones."
- [18:27](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1107s) "It does not matter how much money Anthropic wants to spend on compute if the compute doesn't exist."
