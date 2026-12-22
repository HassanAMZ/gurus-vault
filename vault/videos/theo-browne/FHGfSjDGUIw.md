---
guru: theo-browne
id: FHGfSjDGUIw
title: "the hard truth about token spend"
date: 20261027
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 36:07
url: https://www.youtube.com/watch?v=FHGfSjDGUIw
transcript: youtube-captions
tags: [model-cost, token-pricing, coding-agents, caching, productivity, marketing, ai-products, model-choice, inference-trends, benchmarks, agent-harnesses, developer-tools, infrastructure-cost, critical-thinking]
---

# the hard truth about token spend

[Theo Browne](../../cards/theo-browne.md) · video · 20261027 · 36:07 · [watch](https://www.youtube.com/watch?v=FHGfSjDGUIw)

Theo rebuts a viral claim that a top Cursor engineer burns $132M a year in tokens. He shows that aggregate token counts hide very cheap cache reads, that per-token prices are badly misapplied, and that the cost of a fixed level of intelligence is falling roughly 100x per year. He argues that heavy token spend by power users is R&D and marketing, explains why 'the same task costs the same' really means agents now do more of the work, and gives tips for spotting misleading AI-cost takes.

## Lessons

- [6:10](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=370s) Never price an aggregate token count by averaging input and output list prices, because it mixes four token types: cache read, cache write, normal input and output. Why: Each type is priced very differently, so a blended in/out average (about $12-15 for Opus) is wildly off. #model-cost #token-pricing
- [6:41](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=401s) Theo's real blended cost on Opus 5.5 across all token types is about $0.41 per million, not the assumed $8. Why: His own usage data shows the $8 estimate was off by about 20x. #model-cost #token-pricing
- [7:11](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=431s) In agentic coding, cache read and cache write make up nearly all of spend; plain input and output are under 8%. Why: Opus cache reads cost $0.20 per million versus $5 for normal input, and agent loops reread context constantly. #model-cost #coding-agents #caching
- [10:47](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=647s) Long, deep agentic runs hit the cache even more, which can push the effective cost toward about $0.10 per million tokens. Why: Longer sessions reuse more cached context, and a large customer's negotiated discount stacks on top. #coding-agents #caching #model-cost
- [8:13](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=493s) One engineer with unlimited tokens can out-produce a large team of senior engineers with no token budget. Why: His view is that 26 staff engineers with $0 in tokens would be comically less productive than one top agentic engineer. #coding-agents #model-cost #productivity
- [9:46](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=586s) Count the attention value when weighing a power user's token bill: about $25K a month can buy more reach than million-dollar events. Why: He knows companies whose $1M+ events get less attention than a couple of her tweets. #marketing #model-cost #ai-products
- [12:23](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=743s) At a fixed intelligence level, cost per task falls about 100x per year, and the decline is speeding up. Why: Sonnet 4.5-level scores went from 56¢ to 0.45¢ per task in a year; Sonnet 4.6 Max-level went from $2.50 to 3¢ in about 8 months. #model-cost #model-choice #inference-trends
- [14:58](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=898s) Total AI spend stays flat because people keep upgrading to the smartest model, not because intelligence isn't getting cheaper. Why: He compares it to complaining iPhones never get cheaper while refusing to buy last year's model. #model-choice #model-cost
- [15:58](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=958s) Cheap current models such as GLM-5.3 Flash beat last year's flagship GPT-5 High and are nicer to work with on long agentic tasks. Why: They match or beat it on every benchmark and reliably do what you ask; older models were also worse collaborators. #model-choice #coding-agents
- [18:32](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1112s) Compare raw prices and adjust for token count: V4 Flash input is 21x and output 55x cheaper than GPT-5, still about 20x cheaper even at 3x the tokens. Why: He ran these numbers himself; GLM-5.3 Flash came out 29x cheaper than GPT-5 in bench runs. #model-cost #model-choice
- [19:32](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1172s) Benchmarks look unreliable because cheap models now saturate them, which calls for newer, harder benchmarks rather than doubting the progress. Why: Last year's models couldn't saturate those same benches, which is why they were useful then. #benchmarks #model-choice
- [21:05](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1265s) Older models fail badly inside modern harnesses; this year's models are at least 30x more likely to finish a task in one. Why: GPT-4o in OpenCode couldn't call tools, output broken HTML, then stopped responding. #agent-harnesses #coding-agents #model-choice
- [21:35](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1295s) When a task seems to cost the same as a year ago, the agent is now doing work you used to do by hand. Why: Bug fixing went from manual navigation, Cmd-K edits and checking the browser yourself to handing over a screenshot and typing 'fix'. #coding-agents #model-cost #developer-tools
- [22:06](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1326s) Letting agents run shell commands and tools turned out to be essential, not a beginner feature. Why: Theo admits he mocked Windsurf for it and badly misjudged where agents were heading. #agent-harnesses #coding-agents
- [23:37](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1417s) Cache-read discounts are now typically 90-95% off input price, versus only 50% on early reasoning models like o1. Why: o1 cost $15 per million in and $7.50 per million cached; modern pricing would put that cached rate near $1.50. #caching #model-cost
- [24:40](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1480s) On his Skate Bench, equal-or-better scores got 58x cheaper in one year and about 680x cheaper in under two years. Why: o1 scored 67.7% at 12¢ per task; Gemini 3 Flash was 58x cheaper a year later; GLM-5.3 Flash scored 70.8% at a fraction of a cent. #model-cost #benchmarks #inference-trends
- [25:44](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1544s) Agent sandbox and VM compute may soon cost more than model inference, so budget for it. Why: Inference cost is collapsing much faster than general compute cost. #coding-agents #agent-harnesses #infrastructure-cost
- [28:48](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1728s) To test whether AI got cheaper for you, turn the real tasks you used AI for a year ago into a benchmark and rerun them on current models. Why: He offered this challenge as the fair way to measure applied cost, rather than relying on anecdote. #benchmarks #model-cost
- [30:20](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1820s) Staying at a fixed intelligence level on cheaper equivalent models could cut a ~$100K-a-month spend to ~$3K within months and ~$100 within a year. Why: This follows from the current cost-decline trend; spend stays high only because people chase the smartest models. #model-cost #model-choice
- [31:22](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1882s) Judge a frontier power user's token spend as product, engineering, research, marketing and feedback combined, not as dollars in versus code out. Why: Her runs improve the product's performance and bugs, act as user research, and earn attention. #model-cost #ai-products
- [32:56](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1976s) When a viral post cites AI cost numbers, paste it into Claude or Codex and ask the model to check the math. Why: Even weak current models can explain why numbers like these don't add up. #developer-tools #critical-thinking
- [33:26](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=2006s) Distrust sources that attack someone's motives (paid by the labs, marketing, normalizing spend) instead of engaging with their numbers. Why: People who never concede a point and steer around facts are optimizing for emotion, not information. #critical-thinking #ai-products

## Cases

- [31:22](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1882s) **AI code editor company (Cursor, owned by an AI lab) with a power-user engineer**: Her roughly 1.5 trillion tokens in 30 days was publicly framed as a $132M-a-year waste. → Real cost is likely $15-50K a month given cache pricing and discounts, and well worth it as R&D, product feedback and marketing. As CEO he would fund even $2-3M a month and offer more. #model-cost #coding-agents #ai-products

## Quotes

- [6:41](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=401s) "Spoiler, it's 41 cents. He's off by 20x."
- [26:16](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1576s) "Sure, closing that ticket on Jira costs the same amount, but I didn't do the work this time."
- [30:50](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=1850s) "Measuring her work as dollars in software out is reductive and wrong."
