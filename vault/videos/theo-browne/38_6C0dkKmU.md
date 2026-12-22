---
guru: theo-browne
id: 38_6C0dkKmU
title: "finally a good small model"
date: 20261009
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 41:10
url: https://www.youtube.com/watch?v=38_6C0dkKmU
transcript: youtube-captions
tags: [model-cost, coding-agents, model-choice, usage-limits, ai-products, agent-harnesses, developer-tools]
---

# finally a good small model

[Theo Browne](../../cards/theo-browne.md) · video · 20261009 · 41:10 · [watch](https://www.youtube.com/watch?v=38_6C0dkKmU)

Theo reviews Anthropic's Haiku 5.5 small model. He covers its pricing tiers, benchmark value against OpenAI and other models, and live demos. His main argument is that Haiku should serve as a cheap sub-agent and in-app model for search, classification, verification and many parallel attempts, not as your main coding model, while Opus orchestrates and OpenAI's Sol audits.

## Lessons

- [5:04](https://www.youtube.com/watch?v=38_6C0dkKmU&t=304s) Check cache read prices before comparing agentic model costs. Sonnet 5.5's cache reads matched Opus's price until they were cut from 20c to 10c per million. Why: Cache reads make up roughly 30-50% of an agentic bill, so matching cache prices made Sonnet barely cheaper than Opus for agent work. #model-cost #coding-agents #model-choice
- [6:07](https://www.youtube.com/watch?v=38_6C0dkKmU&t=367s) Haiku 5.5 is priced at 1c/M cache reads, 12.5c/M cache writes, 10c/M input and 50c/M output, but only up to 100k context. Above that, every price goes up 5x. Why: He says larger contexts need more RAM to hold, and the cheap tier likely eats margin that the over-100k tier claws back. #model-cost #usage-limits #model-choice
- [7:41](https://www.youtube.com/watch?v=38_6C0dkKmU&t=461s) The sub-100k pricing is designed to win short classification and summarization calls in apps, so you don't need to spin up a separate cheap-model API. Why: He reads the pricing as steering users to quick categorization work while protecting Anthropic from heavy use inside Claude Code. #model-cost #ai-products #model-choice
- [8:12](https://www.youtube.com/watch?v=38_6C0dkKmU&t=492s) Anthropic staff suggest setting Haiku 5.5's auto-compact window to 100k so sub-agents always stay in the cheap price tier on API or Bedrock billing. Why: Theo relays an Anthropic employee's public tip that the setting is saved per model, so it only affects Haiku and its sub-agents. #usage-limits #model-cost #agent-harnesses
- [10:45](https://www.youtube.com/watch?v=38_6C0dkKmU&t=645s) Don't run Anthropic models with reasoning off. If you want no-reasoning categorization, use a cheaper dedicated option, or Luna if you need vision. Why: OpenAI trained its models to work well without reasoning and Anthropic did not. Another developer reported worse pass rates and slower runs swapping in Haiku with reasoning off. #model-choice #model-cost #ai-products
- [12:17](https://www.youtube.com/watch?v=38_6C0dkKmU&t=737s) Avoid max reasoning levels, especially Sonnet 5.5 Max at $7.60 per task versus $2.75 on X-high. Why: Sonnet 5.5 on max averaged about 200k tokens per task, 2.5x Fable, and cost more than Fable. #model-cost #model-choice
- [13:48](https://www.youtube.com/watch?v=38_6C0dkKmU&t=828s) Use a Pareto chart of cost versus intelligence and pick only models on the best-value line. On API prices that line is roughly GPT-6 Luna, then 6.1 Sol, then Opus 5.5 (*Pareto line (best performance per price point)*). Why: With Sol on the chart, Haiku is barely smarter for more money. Mimo V2.6 Pro is an underrated open-weight value pick. #model-choice #model-cost
- [17:54](https://www.youtube.com/watch?v=38_6C0dkKmU&t=1074s) Haiku 5.5 is justified when you want to stay within one provider: a spend commitment with Anthropic, only a Claude subscription, or Opus prompting a sibling model. Why: Sol and Luna are still slightly better per dollar, but staying in one family has practical benefits. Haiku 4.5 had no justification at all. #model-choice #developer-tools
- [19:56](https://www.youtube.com/watch?v=38_6C0dkKmU&t=1196s) Claude's $200 20x plan now includes $200 per month in API credit, and the 5x plan includes $100. Use it to build and share apps that call Haiku or Sonnet. Why: The credit works like a pre-loaded API key separate from your subscription usage. #usage-limits #model-cost #ai-products
- [22:00](https://www.youtube.com/watch?v=38_6C0dkKmU&t=1320s) Don't select Haiku as your chat or coding model. Let your agents call it as a sub-agent and build it into your app to audit and categorize incoming data. Why: Its value is cheap, fast exploration and checking on behalf of smarter models. #coding-agents #agent-harnesses #ai-products
- [23:00](https://www.youtube.com/watch?v=38_6C0dkKmU&t=1380s) Fan out many cheap Haiku sub-agents for tasks where most attempts fail but each result is easy to verify. Why: In Anthropic's egg-drop demo, Opus alone took 3.5 minutes, 25 attempts and $0.47. Opus with 10 Haiku sub-agents took under a minute, 86 attempts and $0.14. #agent-harnesses #coding-agents #model-cost
- [26:06](https://www.youtube.com/watch?v=38_6C0dkKmU&t=1566s) Install Claude's design skill for front-end work, because it dramatically improves output even from small models. Why: With the skill off, Haiku's sites fell back to generic LLM-looking design. #developer-tools #coding-agents
- [30:14](https://www.youtube.com/watch?v=38_6C0dkKmU&t=1814s) Long agentic builds on Haiku blow past 100k context and land in the expensive tier. Capping context saves money but hurts quality. Why: His game build cost about $1, with 9.73M cache-read tokens and 47 of 51 requests over 100k input. #model-cost #usage-limits #coding-agents
- [31:15](https://www.youtube.com/watch?v=38_6C0dkKmU&t=1875s) To land a promising PR, paste it into Opus and ask it to verify the change is worth it, fix issues, and merge only if confident (*full send*). Why: He says this 'full send' habit has changed how he builds. #coding-agents #developer-tools
- [31:46](https://www.youtube.com/watch?v=38_6C0dkKmU&t=1906s) Use the smart model to write code, and use cheap models for gathering context, research and verification. Why: Once context is cached, generating about 500 output tokens costs pennies even on top models. Context gathering, verification, tests and retries drive cost. #model-cost #coding-agents #model-choice
- [34:19](https://www.youtube.com/watch?v=38_6C0dkKmU&t=2059s) Don't let a small model orchestrate long jobs. Haiku burned his 5,000/hour GitHub quota, saved error bodies as data, and claimed it would wait but stopped. Why: Small models corner themselves and create problems for the user. It also called PRs merge-ready just because GitHub reported them clean. #coding-agents #agent-harnesses #usage-limits
- [35:20](https://www.youtube.com/watch?v=38_6C0dkKmU&t=2120s) Have Opus orchestrate and tell it to use Haiku for all sub-agents, keeping its own work to fetching data and coordinating. Why: Opus planned around the rate limits on its own, batching about 15 PRs per Haiku agent across roughly 100 agents. #agent-harnesses #coding-agents #model-choice
- [36:20](https://www.youtube.com/watch?v=38_6C0dkKmU&t=2180s) A cheap model that can't do the task often costs more than a smart one that can. Why: If Opus solves something in 100k tokens and Haiku burns 1M before failing, Haiku is pricier. Opus low versus Haiku max is only about 2x apart per task. #model-cost #model-choice
- [37:23](https://www.youtube.com/watch?v=38_6C0dkKmU&t=2243s) Within Anthropic, use only Opus and Haiku and skip Sonnet. Why: With full data, Sonnet adds almost nothing to Anthropic's Pareto line. #model-choice #model-cost
- [38:23](https://www.youtube.com/watch?v=38_6C0dkKmU&t=2303s) Use a model from a different family, such as 6.1 Sol, as a pre-PR auditor while Opus does the coding. Why: Same-family models think alike. Sol brings a different perspective and catches mistakes Opus misses, so he lands code faster. #coding-agents #agent-harnesses #model-choice

## Quotes

- [34:49](https://www.youtube.com/watch?v=38_6C0dkKmU&t=2089s) "Small models will corner themselves like this, make something harder for not just themselves, but for me."
- [36:20](https://www.youtube.com/watch?v=38_6C0dkKmU&t=2180s) "Haiku will cost more money as it fails to do it."
- [39:54](https://www.youtube.com/watch?v=38_6C0dkKmU&t=2394s) "Anthropic now has one small model that is sometimes worth using"
