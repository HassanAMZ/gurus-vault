---
guru: theo-browne
id: jB2iKoBSPyo
title: "Elon won after all"
date: 20260609
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 23:21
url: https://www.youtube.com/watch?v=jB2iKoBSPyo
transcript: youtube-captions
tags: [compute-supply, ai-providers, usage-limits, model-cost, coding-agents, agent-harnesses, developer-tools, prompting, hardware, model-choice, self-hosting, infrastructure-cost, power, strategy]
---

# Elon won after all

[Theo Browne](../../cards/theo-browne.md) · video · 20260609 · 23:21 · [watch](https://www.youtube.com/watch?v=jB2iKoBSPyo)

Theo argues that AI compute is far scarcer than most people realize. Microsoft, Google and Anthropic all say they are capacity-constrained, and Anthropic and Google are now renting spare GPUs from SpaceX/xAI. He walks through the supply chain (TSMC fabs, high-bandwidth memory, hard drives, power) to show that each layer is a separate bottleneck that takes years to expand. He concludes that tight usage limits, especially Anthropic's compared with OpenAI's, come from early compute bets rather than greed.

## Lessons

- [0:00](https://www.youtube.com/watch?v=jB2iKoBSPyo) Major AI providers are openly saying they cannot sell more because they lack compute, even while adding data center capacity. Why: Microsoft's CEO expects to stay capacity-constrained through the first half of the fiscal year, and Google's CEO says it is supply-constrained despite making its own chips. #compute-supply #ai-providers #usage-limits
- [0:31](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=31s) Compute is so scarce that rivals now rent from each other: Anthropic reportedly pays SpaceX about $1B/month, and Google about $920M-$1B/month. Why: Anthropic banned xAI from its models over distillation fears, yet still buys SpaceX's spare compute. Standard PCIe H100s are effectively unavailable. #compute-supply #ai-providers #model-cost
- [2:32](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=152s) Keep long agent skill prompts (e.g. a 'grill me' skill) as dictation or text snippets you paste on demand, not as skills stored in the repo. Why: When skills sit in the project, agents reach for them when you don't want them to. Pasting on demand keeps it deliberate. (Said during a sponsor read for a voice-dictation tool.). #coding-agents #agent-harnesses #developer-tools
- [2:02](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=122s) Dictating prompts by voice tends to produce longer, more detailed prompts than typing, even for a fast typist. Why: He finds he talks through more context aloud than he would type. (Sponsor segment.). #prompting #developer-tools
- [7:09](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=429s) GPU output is capped by the scarcest of several independent inputs: TSMC fab allocation, high-bandwidth memory, storage, and power (*stacked supply-chain bottlenecks (sand to prompt)*). Why: Each layer acts as a filter. Plenty of GPUs are useless without enough memory, drives or electricity to run them. #compute-supply #hardware
- [8:12](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=492s) Only three companies (SK Hynix, Samsung, Micron) make high-bandwidth memory, and they are shifting capacity from consumer products to AI. Why: Micron shut down its Crucial consumer brand. AI models need huge amounts of RAM, so memory prices have skyrocketed. #hardware #compute-supply
- [9:12](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=552s) Even 'small' open models are memory-heavy: DeepSeek V4 Flash needs over 100 GB of RAM to run. Why: He cites this to explain why AI demand dominates memory supply. #model-choice #hardware #self-hosting
- [10:45](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=645s) Storage prices have roughly doubled: refurbished 16 TB drives went from about $170 in 2024 to about $360 now, and 28 TB drives cost $600+. Why: These are his own recent purchases. Western Digital sold out of hard drives for all of 2026 by February. #hardware #infrastructure-cost
- [11:47](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=707s) Power is an underrated bottleneck: US commercial electricity demand is expected to pass residential demand in 2027 for the first time on record. Why: Hyperscalers like Microsoft are now funding power plants and nuclear. China has added more grid capacity each year since 2016 than the US has since the 90s. #compute-supply #power
- [13:51](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=831s) Don't expect supply to catch up soon: new chip fabs take 8-10 years to build, and their capacity is sold 6-8 years in advance. Why: TSMC's revenue grows only about 40% a year despite exploding demand, because it physically cannot supply more. #compute-supply #hardware
- [17:25](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1045s) Scaling one layer alone fails: every bottleneck has to grow together, so whoever overbets on a single piece loses money. Why: If TSMC 10x'd output, the industry would just hit memory, drive and power limits. Microsoft would pay 3x for 2x compute if it could, but it can't. #compute-supply #strategy
- [17:57](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1077s) A provider's capacity today reflects compute bets made a year or more ago. Anthropic bought conservatively and is now constrained. Why: Capacity it could have bought last year is gone. Elon overbought compute for xAI, which now resells it profitably. #ai-providers #usage-limits #compute-supply
- [18:58](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1138s) Spare GPU capacity is extremely lucrative right now: xAI's Colossus 1 cost about $3-4B and rents for about $1B/month, paying back in roughly 4 months. Why: He cites the reported build cost against the rental deals with Anthropic and Google. #compute-supply #model-cost
- [20:30](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1230s) When providers tighten limits or pricing, assume a real compute shortage before assuming they are squeezing customers. Why: Demand outstrips available compute even for companies that make their own chips. #usage-limits #ai-providers #model-cost
- [21:00](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1260s) Expect more generous usage limits from OpenAI than from Anthropic, because OpenAI bought compute aggressively years ago. Why: OpenAI bet early on scaling laws and bought all the compute it could. He says this is the real reason Anthropic's rate limits are tighter. #model-choice #usage-limits #coding-agents
- [22:33](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1353s) If you need RAM, SSDs or GPUs, don't wait for prices to fall. He expects them to get worse before they get better. Why: Demand is too high and supply takes years to expand (he notes this is not financial advice). #hardware #infrastructure-cost

## Quotes

- [15:55](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=955s) "So the Xbox failed so Nvidia could win."
- [20:30](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1230s) "however bad you think the compute crisis is, it is probably worse."
- [21:00](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1260s) "right now, the winner is whoever has the GPUs."
