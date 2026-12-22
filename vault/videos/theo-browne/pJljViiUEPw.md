---
guru: theo-browne
id: pJljViiUEPw
title: "I love Ultrafast (it's unusable)"
date: 20261006
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 28:17
url: https://www.youtube.com/watch?v=pJljViiUEPw
transcript: youtube-captions
tags: [model-cost, model-choice, coding-agents, usage-limits, agent-harnesses, developer-tools, ai-products]
---

# I love Ultrafast (it's unusable)

[Theo Browne](../../cards/theo-browne.md) · video · 20261006 · 28:17 · [watch](https://www.youtube.com/watch?v=pJljViiUEPw)

Theo demos OpenAI's Ultrafast mode on the Astra model (300+ tokens/sec). He shows that it creates a new tight, in-the-loop way of building, especially for UI refinement, but costs about 6x standard pricing and drains even the $500/month plan in hours. His verdict is that almost nobody should use it yet. The real value will come if a cheaper model like 61 Soul gets the same speed at the same multiplier.

## Lessons

- [1:00](https://www.youtube.com/watch?v=pJljViiUEPw&t=60s) Ultrafast raises Astra output pricing from $50 to $300 per million tokens, and to $450 per million on long-context work. Why: He shows the published price table and the 6x multiplier applied to output tokens. #model-cost #model-choice
- [3:02](https://www.youtube.com/watch?v=pJljViiUEPw&t=182s) Benchmark a premium speed tier on a trivial real task before trusting it. Two reviews of PRs under 100 lines cost $600 combined on Ultrafast. Why: His own first test on everyday PR review produced a bill far above what viewers guessed (about $100 per PR). #model-cost #coding-agents
- [3:34](https://www.youtube.com/watch?v=pJljViiUEPw&t=214s) Check cache pricing on fast tiers, not just output pricing. Ultrafast cache reads cost $6/M and cache writes $75/M. Why: At $6/M, cached reads cost more than normal uncached reads on other models, so caching stops saving money. #model-cost #usage-limits
- [4:35](https://www.youtube.com/watch?v=pJljViiUEPw&t=275s) The $500/month Ultrafast plan gives roughly $1,000 of usage per week, which Ultrafast burns in about 2.1 hours. Why: Two prompts totaling under a minute of work cost 1% of his weekly limit. A handful of small UI changes cost another 3%. #usage-limits #model-cost
- [7:07](https://www.youtube.com/watch?v=pJljViiUEPw&t=427s) When inference gets very fast, tool calls, builds and git commands become the bottleneck. Steer the agent away from slow tools, possibly with a separate system prompt. Why: Once inference drops from 10 minutes to 30 seconds, 30 seconds of tool calls goes from negligible to doubling total runtime. #agent-harnesses #coding-agents
- [6:06](https://www.youtube.com/watch?v=pJljViiUEPw&t=366s) With a very fast model, split-screen the running app and the agent and watch changes land live, instead of fire-and-forget threads. Why: Fast responses remove the habit of sending a task, losing the thread, and returning later. #coding-agents #developer-tools
- [8:39](https://www.youtube.com/watch?v=pJljViiUEPw&t=519s) Fire several small corrections at the model while it is still working. Strong models like Astra absorb mid-run steering and complete all of them. Why: He sent multiple requests (dark mode, copy fixes, image attachments, auth gating) mid-run, and all were applied within seconds. #coding-agents #model-choice
- [10:39](https://www.youtube.com/watch?v=pJljViiUEPw&t=639s) Price the same session across models before choosing. A small session cost $46.32 on Astra Ultrafast, $7.72 on standard Astra, and $1.10 on 61 Soul. Why: He had a model analyze the thread's token usage, which showed about a 40x gap for work 61 Soul could do equally well. #model-cost #model-choice
- [11:40](https://www.youtube.com/watch?v=pJljViiUEPw&t=700s) In AI products, don't expose an extremely expensive mode as a simple toggle without warnings. Users will max out any knob you give them. Why: Primeagen burned over half his $500 limit in an hour, and the same thing happened with max reasoning levels. #ai-products #usage-limits
- [12:41](https://www.youtube.com/watch?v=pJljViiUEPw&t=761s) A weaker but much faster model can beat a stronger slow one on first-pass UI work through rapid iteration. Why: Opus took 15-20 minutes for a nicer first draft. Astra Ultrafast took about 1.5 minutes and was already better after several feedback rounds by the time Opus finished. #model-choice #coding-agents
- [16:16](https://www.youtube.com/watch?v=pJljViiUEPw&t=976s) When charting model benchmarks, group by model family and let users toggle reasoning levels, rather than showing only max-reasoning numbers. Why: Max-effort figures make models like Sonnet look terribly token-inefficient, even though they are reasonable at high effort. #model-choice #model-cost
- [17:18](https://www.youtube.com/watch?v=pJljViiUEPw&t=1038s) Design quality comes from time spent in the loop judging how the UI is perceived, not just from the model's raw design skill. Why: He produced a better design with Astra, which is objectively worse at design than Anthropic models, because he could iterate constantly. Features like the hover comparison card only emerged that way. #ai-products #coding-agents
- [17:49](https://www.youtube.com/watch?v=pJljViiUEPw&t=1069s) Auto-hide running agent threads in your harness unless you are in a fast back-and-forth loop with the model. Why: With slow models he doesn't care what a thread is doing until it's done, so visible running threads are just distraction. #agent-harnesses #developer-tools
- [20:23](https://www.youtube.com/watch?v=pJljViiUEPw&t=1223s) Don't rely on models, even fast ones or parallel sub-agents, for product naming. Why: Multiple sub-agents and threads produced only names he hated. He named the app himself. #ai-products #coding-agents
- [20:53](https://www.youtube.com/watch?v=pJljViiUEPw&t=1253s) Measured throughput was about 30 tokens/sec for regular, about 60 for fast, and 320-340 for Ultrafast. Why: He ran real TPS numbers on his own usage. #model-choice #developer-tools
- [21:23](https://www.youtube.com/watch?v=pJljViiUEPw&t=1283s) Building the full app cost about $550 on Ultrafast, versus about $90 on standard Astra and about $12 on 61 Soul. Why: Thread cost totals were $306 plus $250 on Ultrafast, and 61 Soul would have been just as capable for this work. #model-cost #model-choice
- [22:23](https://www.youtube.com/watch?v=pJljViiUEPw&t=1343s) Judge speed by whether the work gets done at all, not just by token cost. Slow models push you into batching 20 changes per prompt; fast ones let you send small, frequent requests. Why: With waits between steps he would have lost context, had to rebuild it each time, and likely never finished the project. #coding-agents #model-choice
- [23:27](https://www.youtube.com/watch?v=pJljViiUEPw&t=1407s) Expect speed tiers to become worth it once they reach cheaper models. A 6x multiplier on 61 Soul would land near standard Astra pricing. Why: 61 Soul's standard cost for the project was about $12 versus $90 for Astra, so 6x Soul would be roughly a tenth of Astra Ultrafast. #model-cost #model-choice
- [24:27](https://www.youtube.com/watch?v=pJljViiUEPw&t=1467s) He uses 61 Soul on high reasoning with fast mode as the default for systems and machine-management tasks. Why: He considers it the best balance of speed, capability and cost for working on systems directly, as opposed to writing and deploying code. #model-choice #agent-harnesses
- [25:31](https://www.youtube.com/watch?v=pJljViiUEPw&t=1531s) The only justifiable work use for Ultrafast is high-severity incident response, and even then only if cost doesn't matter to you. Why: At current prices it is basically impossible to justify for normal work. #model-cost #usage-limits
- [26:01](https://www.youtube.com/watch?v=pJljViiUEPw&t=1561s) Burn expensive fast-mode quota right before a usage reset or when a manual reset is about to expire. Why: Unused limit is lost anyway. Promised resets usually arrive late, and he does serious work on another provider, so hitting zero doesn't block him. #usage-limits #model-cost
- [27:32](https://www.youtube.com/watch?v=pJljViiUEPw&t=1652s) Don't upgrade to the $500/month tier just for Ultrafast yet. Wait until a cheaper model gets the mode. Why: Current Ultrafast value doesn't justify the tier, but 61 Soul Ultrafast could change that. #usage-limits #model-cost

## Quotes

- [4:05](https://www.youtube.com/watch?v=pJljViiUEPw&t=245s) "I don't think almost anyone should be touching ultrafast right now."
- [23:57](https://www.youtube.com/watch?v=pJljViiUEPw&t=1437s) "The point of Astra ultrafast is not to be used. It is to be experimented with"
- [27:02](https://www.youtube.com/watch?v=pJljViiUEPw&t=1622s) "Use it when you don't care to lose it."
