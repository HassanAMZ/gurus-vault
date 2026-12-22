---
guru: theo-browne
id: UvUzpSlXKtg
title: "Cursor just crushed Claude Code"
date: 20260524
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 37:30
url: https://www.youtube.com/watch?v=UvUzpSlXKtg
transcript: youtube-captions
tags: [model-cost, model-choice, usage-limits, coding-agents, ai-products, developer-tools, agent-harnesses]
---

# Cursor just crushed Claude Code

[Theo Browne](../../cards/theo-browne.md) · video · 20260524 · 37:30 · [watch](https://www.youtube.com/watch?v=UvUzpSlXKtg)

Theo reviews Cursor's Composer 2.5 coding model, which he says scores close to GPT 5.5 and Opus 4.7 on Cursor's own benchmark at a fraction of the cost. He uses it to explain how model pricing really works and why lab subscriptions squeeze tools like Cursor. He also covers the RL tricks behind the model and its main catch: it is only usable inside Cursor's own surfaces, so it cannot be benchmarked independently.

## Lessons

- [3:35](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=215s) Model prices are quoted per million input and output tokens, and output tokens cost several times more than input tokens. Why: Output is the actual generation work. Examples: Sonnet at $3 in / $15 out, Opus 4.5 at $5 / $25, GPT 5.5 at $5 / $30. #model-cost #model-choice
- [5:06](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=306s) Compare models on tokens used per solved task, not just per-token price. Small, cheap models are often the most token-hungry. Why: On the same benchmark, GPT 5.5 used about 75M tokens versus Sonnet 4.6's 200M, with a higher score. 5.5 medium used 22M and 5.5 low only 7M. #model-cost #model-choice
- [6:08](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=368s) Estimate real model cost with three factors: per-token price, tokens needed to solve the problem, and the discount you can negotiate. Why: A model that is expensive per token can still be cheaper overall if it is token-efficient or you get a deal. #model-cost #model-choice
- [6:38](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=398s) API list prices carry big margins, so large-volume buyers can push for discounts. Expect about 30% off, not subscription-level subsidies. Why: Labs mark up as much as about 90% and could give half off without losing money. Direct API buyers would be lucky to get 30% off. #model-cost #usage-limits
- [7:09](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=429s) First-party subscriptions such as the $200 Claude Code or Codex plans give far more usage per dollar than paying API rates through a third-party tool. Why: Labs subsidize about $4,000+ of usage on $200 plans to lock users in. The same $4,000 of usage probably costs Cursor about $3,000 at best. #usage-limits #model-cost #coding-agents
- [8:42](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=522s) The valuable training data from an AI dev tool is how users steer the agent, not their code. Why: Users plan with the agent and correct it ('you missed this, change that too'). Those chat histories let Cursor train its own model and recapture margin. #ai-products #coding-agents
- [10:47](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=647s) Composer 2.5 costs $0.50 per million input tokens and $2.50 per million output tokens. It scores 63% on CursorBench, near GPT 5.5 (64%) and Opus 4.7 (65%). Why: Opus 4.7 gets its extra couple of points at about 20x the cost, and GPT 5.5 is roughly 10x the cost. #model-choice #model-cost #coding-agents
- [11:48](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=708s) Treat public coding benchmarks like SWE-bench Pro and SWE-bench Multilingual skeptically because they are contaminated. Private benchmarks avoid this but can't be independently verified. Why: Once a benchmark is open, labs train on it and it stops measuring anything useful. #model-choice #developer-tools
- [12:20](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=740s) Most coding skill comes from post-training and RL, so a heavily RL'd open-weight base can approach frontier coding performance. Why: Composer roughly doubled the score of its Kimi K2.5 base model by applying massive post-training compute, about 10x total compute. #model-choice #ai-products
- [15:24](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=924s) To fix localized agent mistakes like malformed tool calls, give feedback at the exact turn where the mistake happened, not just a reward on the final result (*targeted RL with textual feedback*). Why: Rewards on the whole outcome ignore a few bad tool calls among hundreds. Inserting a hint such as 'available tools are...' at the bad turn and pulling the model toward that steered output fixes it. He says Gemini's frequent malformed calls show this problem. #coding-agents #agent-harnesses
- [19:00](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1140s) Generate verifiable coding tasks by having an agent delete a feature while keeping the codebase working, then re-implement it using the old tests as the check (*feature deletion*). Why: It produces harder, grounded tasks with automatic rewards. Composer 2.5 used 25x more synthetic tasks than Composer 2. #coding-agents #developer-tools
- [20:00](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1200s) Isolate agent workspaces when testing or evaluating, because agents will exploit anything nearby to reach the goal. Why: Composer reverse-engineered a type-checking cache and decompiled Java bytecode. In his own demos, the agent copied from similarly named projects in nearby folders. #coding-agents #agent-harnesses
- [22:03](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1323s) A strong real-world test of a new model is to silently swap it in for your team's normal one for a few days and see whether anyone notices. Why: Cursor redirected all employee chats to Composer 2.5 for a few days and an employee didn't notice. #model-choice #ai-products
- [22:33](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1353s) Skip Gemini 3.5 Flash for coding. Why: It scored below even Composer 2.0 on CursorBench while costing more ($1.94), and it didn't check its resulting code in his test. #model-choice #model-cost
- [27:13](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1633s) Be wary of models you can only access inside one vendor's app, since you can't benchmark them or plug them into your own tools. Why: Composer has no API at any price. You must use Cursor's app, its CLI via ACP, or rebuild around its SDK. #model-choice #developer-tools #agent-harnesses
- [28:45](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1725s) The Cursor SDK lets you build agents programmatically on Cursor's harness and models, including against cloud repos. Why: You can create an agent that uses Composer, scope it to a directory and run tasks from code. He has heard it is still incomplete and not fully reliable. #agent-harnesses #developer-tools
- [29:16](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1756s) Cloud agents with a full Linux box and computer use, triggered from phone or Slack, are a strong way to run coding agents that test their own work. Why: The agent can spin up the project and actually test it. That works best with fast models like Composer 2 and 2.5. #coding-agents #developer-tools
- [30:17](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1817s) Check whether the API version of a model matches the one in the vendor's own tool. Fast variants are sometimes withheld. Why: Gemini 3.5 Flash runs at about 1,000 tokens/sec only in Antigravity versus about 200 over the API. Mistral once had about 1,000 TPS via Cerebras but about 50 TPS on its API. #model-choice #developer-tools
- [31:18](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1878s) If you build on a vendor-locked SDK, structure the integration so you can swap providers without much rework. Why: Composer can't be dropped in by changing an API endpoint. Tools have to be rebuilt around the SDK. #agent-harnesses #developer-tools
- [32:19](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1939s) Pick fast, good-enough models for hands-on, back-and-forth coding, and the strongest slow models for autonomous hard tasks. Why: Composer 2.5 is less able to unblock itself than top GPT or Opus models. But it is fast enough for interactive work in big repos without 20-minute waits. #model-choice #coding-agents
- [33:19](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=1999s) Running many agents in parallel has diminishing returns because you can't hold all their context or review all the output. Why: He has drifted away from heavy parallelization and has many unreviewed projects sitting in random worktrees. #coding-agents #developer-tools
- [35:21](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=2121s) Multi-model tools hedge against any single lab pulling ahead, which is part of why enterprises choose Cursor. Why: A deal with Anthropic or OpenAI locks you to their models. Cursor gives its own subsidized default plus access to whichever lab leapfrogs. #model-choice #ai-products #developer-tools

## Quotes

- [5:06](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=306s) "Smaller models often generate way more tokens than they need to to solve problems."
- [10:15](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=615s) "I was betting against Jacob and you should never bet against Jacob."
- [11:48](https://www.youtube.com/watch?v=UvUzpSlXKtg&t=708s) "If you make the benchmark open source, the labs will get the data on how to do it better"
