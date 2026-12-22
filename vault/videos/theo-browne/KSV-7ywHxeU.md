---
guru: theo-browne
id: KSV-7ywHxeU
title: "FABLE IS BACK! (And Sonnet 5 is here too)"
date: 20260701
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 28:37
url: https://www.youtube.com/watch?v=KSV-7ywHxeU
transcript: youtube-captions
tags: [ai-products, model-choice, model-cost, coding-agents, usage-limits, developer-tools, agent-harnesses]
---

# FABLE IS BACK! (And Sonnet 5 is here too)

[Theo Browne](../../cards/theo-browne.md) · video · 20260701 · 28:37 · [watch](https://www.youtube.com/watch?v=KSV-7ywHxeU)

Theo reviews Anthropic's Sonnet 5 using his own runs and public benchmarks. He argues that it costs more per task than Opus 4.8 or GPT-5.5 despite cheaper per-token pricing, because it uses far more tokens and runs in circles on hard tasks. Its real value is that it spawns and coordinates sub-agents on its own, so he thinks it belongs as a cheap worker that smarter models call inside routed, orchestrated workflows, not as a daily coding model. He also covers the lifting of US export controls on Fable 5 and Mythos 5.

## Lessons

- [3:34](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=214s) The withdrawn export controls also cover re-export, so products that host Fable or Mythos over API for their own users are allowed again. Why: He reads the Commerce letter: a license is no longer needed for export, re-export or in-country transfer. #ai-products #model-choice
- [4:35](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=275s) Expect Anthropic's tiers to have shifted up one level: Haiku jobs now go to Sonnet, Sonnet jobs to Opus, and Opus jobs to Fable. Why: Anthropic itself says the clearest agentic gains are in the Opus tier, so the default spend moves up a tier. #model-choice #model-cost
- [5:37](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=337s) Weigh Terminal Bench and knowledge-work gains, and don't count on Anthropic models for computer use. Why: Terminal Bench rose from the high 60s to the 80% range, while in his experience Anthropic now lags even Google on computer use. #model-choice #coding-agents
- [8:13](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=493s) Compare models by cost per task and total benchmark cost, not by per-token price. Why: Sonnet 5 was the most expensive model Artificial Analysis has run at $6,000 total, above Fable 5 at $5,600. GPT-5.5 medium and low cost about 1/6 and 1/12 of that, with a smaller intelligence gap than a 10x cost difference suggests. #model-cost #model-choice
- [9:13](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=553s) Sonnet 5 costs $2/$10 per million input/output tokens until August 31, then $3/$15. On subscriptions it now draws from general usage, and it can eat a big share even of the $200 plan. Why: The separate Sonnet limit was removed, and the model is token-inefficient, so people are burning surprising amounts of quota in Claude Code. #usage-limits #model-cost
- [9:43](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=583s) Check token efficiency before you adopt a model. Sonnet 5 used about 69k tokens on a task where GPT-5.5 medium used about 5k. Why: It used roughly 2x Opus's tokens and up to about 5x GPT-5.5 xhigh's, which makes it both slow and expensive in real work. #model-cost #model-choice
- [10:15](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=615s) Run the same real project prompt across several models in parallel and compare time, cost and playable quality. He had each model rebuild his web game from scratch. Why: Opus 4.8 produced a workable, well-balanced game in about 27 minutes. GLM 5.2 cost $8.30, took 35-40 minutes and was poor. Sonnet 5 took 2+ hours and made a buggy mess. #model-choice #coding-agents
- [11:47](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=707s) Avoid models without vision, such as GLM, for UI and game work where the agent needs to look at the browser. Why: With no vision they can't use the browser to check what the page actually shows, which hurt GLM's result. #model-choice #coding-agents #developer-tools
- [13:19](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=799s) Sonnet 5 sets up its own orchestration without being asked: sub-agents for research, planning, plan review and implementation, plus a to-do list and good scoping questions up front. Why: Opus, given the identical prompt, asked no questions and spawned no sub-agents. #coding-agents #agent-harnesses
- [14:21](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=861s) Sub-agent orchestration only pays off if the model is smart enough. A weaker orchestrator splits work that shouldn't be split and loops, which raises time and cost. Why: Sonnet shows Fable-like orchestration behavior but often runs in circles, which explains its slow, costly runs. #agent-harnesses #coding-agents #model-cost
- [14:51](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=891s) When a model is too slow on a bug-fixing job, drop it and switch to a faster, efficient one. He went back to GPT-5.5 medium on fast mode. Why: Sonnet 5 max was so slow it kept hitting internal timeouts in Bun's fetch implementation while he fixed Skate Bench bugs. #model-choice #developer-tools
- [15:23](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=923s) Keep your own eval questions private to avoid contamination. He doubled Skate Bench's questions in a private repo after it leaked. Why: Public benches get contaminated. On the private set Sonnet 5 xhigh scored the worst of any model he tests, 37%, versus Gemini 3.1 Pro's 95%. #model-choice #developer-tools
- [15:54](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=954s) Be careful giving a weaker model max effort. It mostly grants permission to loop, and cost can explode without much accuracy gain. Why: Sonnet 5 went from about 1,600 to 6,000 average tokens moving from xhigh to max, cost 15 cents per question, and some wrong answers cost up to $1. #model-cost #usage-limits
- [16:55](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1015s) Think of model cost as an hourly rate times hours. A cheap model that takes far longer can cost more than an expensive one (*Senior vs junior engineer cost analogy*). Why: A $100/hr senior taking 10 hours costs $1,000. A $20/hr junior taking 100 hours with no check-ins costs $2,000, and the extra time usually means the task is beyond them. #model-cost #model-choice
- [18:28](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1108s) In multi-model workflows, have the orchestrator route small, cheap tasks to Sonnet and harder ones to Opus or Fable. Why: Good routing saves real money, but misrouting makes Sonnet more expensive than using the top model for everything. #agent-harnesses #model-cost #model-choice
- [19:29](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1169s) Use Sonnet 5 only at low or medium effort. At high effort and above, Fable is both cheaper and smarter. Why: Frontier coding data shows Sonnet rising from about $0.75 to $12 per task. Sonnet 5 high scores about 2/3 of Fable 5 low at roughly the same cost. #model-cost #model-choice
- [20:29](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1229s) His default stack: GPT-5.5 when it can do the task, Fable when you need the best result at 2x+ the cost. Treat Sonnet 5 as something agents, tools and APIs call, not something you pick by hand. Why: On Cursor Bench, GPT-5.5 and Fable 5 together form the best price-performance line, and Sonnet doesn't fit his daily coding. #model-choice #coding-agents #model-cost
- [22:00](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1320s) Expect Sonnet 5 to over-refuse legitimate dual-use requests, such as security work that merely sounds suspicious. Why: In Anthropic's own data its pass rate on benign dual-use requests dropped below 92%, from 97% for Sonnet 4.6, while it refuses 92.3% of malicious ones. #model-choice #ai-products
- [23:02](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1382s) Read leaked reasoning traces to see where tokens go. Much of Sonnet 5's thinking is about which tools it may use, not about solving the problem. Why: A viewer's leaked traces showed long self-talk about shell and tool boundaries, 'let me' repeated 21 times, and overthinking a MacBook color question. #model-cost #ai-products
- [26:33](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1593s) Ignore SWE-bench scores when choosing a model. Why: It asks models to recreate years-old merged PRs from their descriptions, so it mainly measures contamination. #model-choice #developer-tools
- [27:33](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1653s) Don't swap Sonnet 5 in for Opus in daily coding. Its likely value is as an isolated-task sub-agent under smarter orchestrators like Fable 5, Mythos 5 or a future GPT-5.6. Why: It's a medium-sized model that understands sub-agents, but it isn't smart enough to exploit them alone. He is staying on GPT-5.5 and Opus and returning to Fable. #agent-harnesses #model-choice #coding-agents

## Quotes

- [5:37](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=337s) "Sonnet 5 is too dumb to be a particular safety risk."
- [17:56](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1076s) "they built it to go and go until it gets an answer even if it's not smart enough"
- [20:29](https://www.youtube.com/watch?v=KSV-7ywHxeU&t=1229s) "The point of Sonnet is to be a thing your agents call, your tools call, your APIs call."
