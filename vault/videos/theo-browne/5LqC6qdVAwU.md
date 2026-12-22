---
guru: theo-browne
id: 5LqC6qdVAwU
title: "You were lied to about Fable"
date: 20260704
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 23:24
url: https://www.youtube.com/watch?v=5LqC6qdVAwU
transcript: youtube-captions
tags: [model-choice, coding-agents, ai-products, model-cost, developer-tools, usage-limits, agent-harnesses]
---

# You were lied to about Fable

[Theo Browne](../../cards/theo-browne.md) · video · 20260704 · 23:24 · [watch](https://www.youtube.com/watch?v=5LqC6qdVAwU)

Theo argues that most online complaints about Anthropic's Fable 5 model are wrong: it rarely falls back to Opus 4.8 on normal coding work, the bad benchmark being shared is unreliable, and the subscription cutoff is a capacity limit rather than an upsell. He then gives practical ways to keep costs down: cap reasoning effort at high, and use Fable as an orchestrator that hands token-heavy work to cheaper models or to Codex.

## Lessons

- [4:02](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=242s) The announced 'coding falls back to Opus 4.8' only applies when safety systems flag risky content, not to routine coding. Why: In his first day and a half of real work he hit zero fallbacks. He says the announcement was badly worded. #model-choice #coding-agents #ai-products
- [4:32](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=272s) Expect reroutes on cryptography, cyber or device-rooting topics. When one happens, keep going and switch back to Fable afterward. Why: A question about an Android self-signing library rerouted mid-response. A few messages later he switched back to Fable and it worked fine. #model-choice #coding-agents
- [5:33](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=333s) Safety screening runs classifier models on both your input and the model's output, so every request costs the provider more than you are billed. Why: A harmless input can still produce a dangerous output. Billing only counts input and response tokens, not the safety-check compute. #model-cost #ai-products
- [6:04](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=364s) Type /feedback after a wrong refusal or reroute so the provider can retrain its classifiers. Why: Anthropic improves classifier accuracy largely from that feedback data. #developer-tools #ai-products
- [6:35](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=395s) Anthropic's screening is two-stage: a cheap probe watches the model's internal activations and calls an expensive classifier only when sensitive areas light up (*two-stage constitutional classifier*). Why: The original classifier cut jailbreak success from 86% to 4.4% but added 23.7% compute. The two-stage version gets harmless-query refusals to 0.05% with about 1% overhead. #ai-products #model-cost
- [8:37](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=517s) Judge a model by trying it on your own daily tasks, not by reacting to vendor wording or Twitter takes. Why: He hit only two refusals in real-world-adjacent work. He says the panic came from Anthropic's poor communication. #model-choice #ai-products
- [11:09](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=669s) If one benchmark number looks suspicious, check the rest of that benchmark's leaderboard before trusting any of it. Why: The viral benchmark ranks Sonnet 5, GLM and Qwen above Opus 4.8 on reasoning. Its method isn't documented, and many of its tasks use terms the model is currently restricted on. #model-choice #ai-products
- [11:40](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=700s) On the $200 plan, Fable has its own weekly limit capped at 50% of total usage through July 7. After that it moves to paid usage credits. Why: Anthropic measured how GPU-heavy Fable was during the earlier 3-day window. Heavy use over two days took him to only 23%. #usage-limits #model-cost
- [13:13](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=793s) Treat the subscription removal as a compute constraint, not an attempt to push individuals to a pricier tier. Why: Enterprises are the real revenue and get priority. Anthropic stated it aims to return Fable to subscriptions 'as soon as capacity allows'. #usage-limits #ai-products
- [13:43](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=823s) API token prices reflect training costs and compute scarcity more than inference cost. Fable launched at $50 per million output tokens versus a planned ~$125. Why: Cheap open-weight models show inference is inexpensive. Labs carry huge training costs and price based on projected demand and available GPUs. #model-cost #ai-products
- [15:17](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=917s) Read the one-week subscription window as marketing plus user research: it measures power-user load across weekdays, weekends and work hours to size GPU purchases. Why: Enterprises haven't ramped up yet, so there is temporary spare capacity. Developer buzz also drives company adoption at near-full rates. #usage-limits #ai-products
- [17:51](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=1071s) Never use effort levels above 'high' (xhigh, max, ultra). Also try low and medium, which are often good enough. Why: He has never seen max beat high or xhigh, but has seen it cost 10–50x more. xhigh gave only tiny quality gains. #model-cost #usage-limits #coding-agents
- [18:22](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=1102s) One Fable thread on high effort can triage a repo's PR backlog in about 5 hours for roughly $150–200 at full token price. Why: He handled about 25 open PRs in one session: closed, rewrote and merged many. It used about 40% of his Claude sub and 10–15% of his Codex sub. #coding-agents #model-cost #usage-limits
- [19:23](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=1163s) Teach Claude Code to delegate to Codex for computer use and other suitable tasks. Why: Codex usage limits are far more generous. GPT-5.5 inside Codex is better at vision, 2D manipulation and macOS computer use. #agent-harnesses #coding-agents #usage-limits
- [19:53](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=1193s) Use Fable as an orchestrator of sub-agents. Send input-heavy work (PDFs, big codebase audits, document scans, screenshot-heavy computer use) to cheaper models like Sonnet, Opus or Codex. Why: Those tasks burn huge numbers of input tokens. Fable is unusually good at managing a fleet of sub-agents once given skills and system-prompt tweaks. #agent-harnesses #model-cost #model-choice
- [21:24](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=1284s) Large savings come from prompting the way the model likes, not from custom plugins or many MCP servers. Why: His workflow has no custom plugins or fancy MCPs and still merged 15+ large PRs within his subscriptions. #coding-agents #developer-tools
- [22:26](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=1346s) A proxy that reroutes Claude Code across multiple accounts can spread usage limits across a fleet of machines. Why: He says his 'vibe proxy' has worked across all his machines and been more useful than he expected. #usage-limits #developer-tools #agent-harnesses

## Quotes

- [8:37](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=517s) "Anthropic is not good at words. Just use the thing and see if it refuses your day-to-day work."
- [14:15](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=855s) "Running the model is cheap. Making the model was expensive, and they have to charge accordingly."
- [19:53](https://www.youtube.com/watch?v=5LqC6qdVAwU&t=1193s) "things that I like doing with Fable, but not necessarily things I like Fable doing"
