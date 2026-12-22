---
guru: theo-browne
id: 3A4y_Iw_gpU
title: "Why Copilot's Billing Had To Change"
date: 20260519
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 39:05
url: https://www.youtube.com/watch?v=3A4y_Iw_gpU
transcript: youtube-captions
tags: [model-cost, ai-products, pricing, usage-limits, coding-agents, tokens, infrastructure, model-choice, developer-tools, agent-harnesses, caching]
---

# Why Copilot's Billing Had To Change

[Theo Browne](../../cards/theo-browne.md) · video · 20260519 · 39:05 · [watch](https://www.youtube.com/watch?v=3A4y_Iw_gpU)

Theo explains why GitHub Copilot had to move from per-message billing to token-based credits. He compares the main ways AI inference gets billed and uses T3 Chat's own pricing mistakes to show why per-message pricing breaks once agents can run many steps per message. He then demonstrates the loophole by getting single Copilot messages to run for hours and burn far more inference than the $40 plan costs.

## Lessons

- [4:37](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=277s) There are distinct ways to bill for inference: subscriptions with rate limits, with message limits, with dollar spend limits, per-token API billing, and dedicated compute. Pick one deliberately (*Four billing methods for inference*). Why: Each model carries different cost risk for the seller and different clarity for the buyer. #model-cost #ai-products #pricing
- [5:08](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=308s) Rate-limited subscriptions (5-hour windows plus weekly caps) are opaque. Vendors don't document the token amounts and change them, including throttling harder at peak hours. Why: Anthropic burned usage faster during US work hours to free GPUs for API customers, so users can't tell what they actually get. #usage-limits #coding-agents #pricing
- [8:14](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=494s) Spend-limit subscriptions, such as $20 that buys $20 of inference shown in a dashboard with paid overage, are the more transparent middle ground. Why: Users see real dollar amounts, limits reset less often, and going over is easy to understand. #pricing #usage-limits #ai-products
- [8:44](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=524s) Input tokens dominate cost on big-context requests. A message with a pasted million-token PDF costs vastly more than a simple question. Why: The model must read and process every input token, priced per million. #model-cost #tokens
- [9:46](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=586s) Dedicated compute means renting provisioned GPUs and running as much as the box can handle. It is how labs and very large businesses think, but rarely makes sense for small ones. Why: Labs allocate the same GPUs across API customers and subscription users. #model-cost #infrastructure
- [10:49](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=649s) Expect a backlash on any pricing change, worst from your heaviest users, even when most users come out ahead. Why: People anchor on how they used the product, and the more they used it the angrier they get. #pricing #ai-products
- [11:49](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=709s) Don't set launch pricing on today's cheap models. Adding one expensive model can blow up your unit economics. Why: Sonnet got about a third of T3 Chat's traffic but cost 10x everything else combined. #model-cost #pricing #model-choice
- [12:49](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=769s) Splitting quotas into cheap and premium tiers, plus selling top-up packs, only stops the bleeding. It doesn't fix the underlying billing flaw. Why: T3 Chat kept seeing users cost $200+ a month even after capping premium messages at 100. #pricing #usage-limits
- [13:20](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=800s) Never sell a fixed number of messages. One message can cost a penny or over $10, so a message is not a unit of cost. Why: He has had single Opus messages cost over $10; it's like paying a fixed price for 'five cars' that could be Ferraris or junk. #pricing #model-cost #ai-products
- [14:22](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=862s) Per-message quotas let a small share of users drive losses. Cutting quotas to protect against them punishes normal users. Why: About 1% of T3 Chat users spent premium messages at $1-3 each, and safe quotas would have left good-faith users with about 10 messages. #pricing #usage-limits
- [15:23](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=923s) Tools that pack a whole codebase into one prompt turn message quotas into huge input-token bills. Plan for that in any flat-rate offering. Why: He estimates RepoMix-style usage cost T3 Chat about half a million dollars. #model-cost #developer-tools
- [17:25](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=1045s) In agentic flows, every tool call ends the request and starts a new API call over the full history. Cost grows with the number of steps, so cap them or bill for them. Why: T3 Chat hard-limits search steps and warns that higher search counts use more usage. #coding-agents #agent-harnesses #model-cost
- [18:57](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=1137s) Coding agents like Claude Code, Codex, Cursor and Copilot have no hard step limit, so one message can range from 1 cent to $30 or more. Why: T3 Chat's spread is about 1 cent to $2 because steps are capped; uncapped agents keep calling tools. #coding-agents #model-cost #agent-harnesses
- [20:27](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=1227s) Prompt caching makes reused input tokens about 10x cheaper, which matters most in multi-step tool loops. Why: One 16-hour run with 111M input and 1.6M output tokens would cost $163 uncached versus about $62 with caching. #model-cost #caching #coding-agents
- [30:06](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=1806s) If you charge per-model multipliers, also account for reasoning effort, or users will pick maximum effort for free. Why: Copilot charged the same multiplier whether reasoning was set high or not. #pricing #model-choice #usage-limits
- [35:09](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=2109s) Change your billing at the moment the product goes agentic, not later. Why: Agentic flows took Copilot from one API request per message to potentially hundreds or thousands. #pricing #coding-agents #ai-products
- [36:41](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=2201s) Subsidized heavy usage also eats compute you could sell to enterprise customers, on top of the direct cost. Why: Copilot even disabled sign-ups because it lacked compute amid an industry-wide shortage. #model-cost #usage-limits #infrastructure

## Cases

- [11:49](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=709s) **AI chat app subscription (T3 Chat), $8/month**: Generous per-message quotas set when only cheap models existed; adding Sonnet let heavy users cost $200+ in days and $2,000 in five days overall. → Capped premium models at 100 messages and sold $8 top-ups as a stopgap. Accepted that per-message billing was the real problem, at the cost of lost revenue and churn of heavy users. #pricing #model-cost #usage-limits
- [35:40](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=2140s) **AI coding assistant (GitHub Copilot)**: Kept per-message 'premium request' billing after adding agents, so a $40 plan could burn tens of thousands of dollars of inference. → Moving to token-based credits at API rates is correct. The only mistake was waiting months or years too long instead of switching when agents shipped. #pricing #coding-agents #usage-limits

## Quotes

- [13:51](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=831s) "A message has as much variety in cost as a car does, if not a wider range."
- [35:09](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=2109s) "Every company doing inference that moved to agents should have changed billing when they moved to agents."
- [38:42](https://www.youtube.com/watch?v=3A4y_Iw_gpU&t=2322s) "those subscription plans have rotted our brains and nobody gets how this stuff actually works anymore."
