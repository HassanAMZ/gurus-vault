---
guru: theo-browne
id: 23BtT8P7rCA
title: "Dear Google, we need to talk."
date: 20260626
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 19:24
url: https://www.youtube.com/watch?v=23BtT8P7rCA
transcript: youtube-captions
tags: [model-choice, coding-agents, benchmarks, model-training, ai-products, agent-harnesses, usage-limits, model-cost, developer-tools, strategy, culture]
---

# Dear Google, we need to talk.

[Theo Browne](../../cards/theo-browne.md) · video · 20260626 · 19:24 · [watch](https://www.youtube.com/watch?v=23BtT8P7rCA)

Theo argues that Google is losing the AI coding race because of its culture and its data strategy, not because its models lack intelligence. Gemini models know a lot but behave badly in agent harnesses: they make broken tool calls, loop in their reasoning and lose coherence on long tasks. Good coding models come from histories of humans working with agents, not from a large codebase. He contrasts this with Anthropic and OpenAI, where internal hack projects like Claude Code and Codex were allowed to grow into core products, while Google fired the creator of the Workspace CLI.

## Lessons

- [6:06](https://www.youtube.com/watch?v=23BtT8P7rCA&t=366s) Judge models for agent work on how they behave over long tasks, not on knowledge benchmarks. Gemini tops knowledge benches but loops and wanders when used as an agent. Why: Gemini 3.1 Pro scores about 96% on his skate bench, yet it gets stuck in reasoning loops, reads irrelevant files and grows less coherent the longer it runs. #model-choice #coding-agents #benchmarks
- [6:37](https://www.youtube.com/watch?v=23BtT8P7rCA&t=397s) What makes a good coding model is code-change histories, not codebase size: human-agent back-and-forth in real repos plus before and after snapshots for RL. Why: Google has more than 2 billion lines of internal code and still lags. Cursor caught up fast because it has real usage histories to post-train on. #coding-agents #model-training #ai-products
- [8:09](https://www.youtube.com/watch?v=23BtT8P7rCA&t=489s) Expect labs to subsidize a competitor's model inside their own harness so they can harvest behavior data. Read generous free usage as data collection. Why: He believes Google gave heavy Opus 4.5 usage in Antigravity to capture how Opus behaves, so it could train Gemini to act more like it. #agent-harnesses #usage-limits #model-cost
- [9:10](https://www.youtube.com/watch?v=23BtT8P7rCA&t=550s) If you integrate Gemini into an agent, budget for heavy system-prompt and tool-shape tuning before it forms reliable tool calls. Why: He says Cursor had to do a large amount of prompt and tool shaping before Google models used tools correctly, and the strain still shows in the reasoning traces. #agent-harnesses #model-choice #developer-tools
- [10:11](https://www.youtube.com/watch?v=23BtT8P7rCA&t=611s) Turn on reasoning-trace display in your harness (for example /thinking in OpenCode) and read the traces to catch looping or irrelevant reasoning. Why: Cursor and OpenCode hid Gemini's traces by default. Once he enabled them, they showed filler reasoning about things irrelevant to the task. #coding-agents #agent-harnesses #developer-tools
- [11:12](https://www.youtube.com/watch?v=23BtT8P7rCA&t=672s) Gemini's weakness is the act, wait, read response, act-again loop that agents need to finish a task end to end, not raw smarts (*next-gen intelligence, last-gen capability*). Why: In his experience it fails to carry tasks through to completion because it is bad at using the harness and tools in sequence. #model-choice #coding-agents
- [11:42](https://www.youtube.com/watch?v=23BtT8P7rCA&t=702s) Rather than building your own model, make your product's infrastructure and tools work well with the existing models and agents. Why: He cites Cloudflare doing well by making its tools work with current models, and says Google could win the same way. #ai-products #developer-tools #strategy
- [12:12](https://www.youtube.com/watch?v=23BtT8P7rCA&t=732s) Ship an agent-friendly CLI so users can manage your product through their coding agents. There is strong pent-up demand for this. Why: The Google Workspace CLI hit #1 on Hacker News and gained thousands of GitHub stars and users in days. Developers praised not having to read API docs. #developer-tools #coding-agents #ai-products
- [14:44](https://www.youtube.com/watch?v=23BtT8P7rCA&t=884s) Let staff build and ship internal hack projects. The biggest agent products started as unsanctioned experiments that people were already using internally. Why: Claude Code began as an internal research experiment. Codex was one security engineer's side project to run o3-mini in the terminal, released after internal adoption. #coding-agents #ai-products #culture
- [16:46](https://www.youtube.com/watch?v=23BtT8P7rCA&t=1006s) Shipping your own coding agent early creates a feedback loop of user data that improves the underlying models. Why: He says the early agent investments by OpenAI and Anthropic yielded feedback and data that made their models stronger, while Google has none of that. #coding-agents #model-training #ai-products

## Quotes

- [6:37](https://www.youtube.com/watch?v=23BtT8P7rCA&t=397s) "Having a lot of code does not make you good at making coding models. Having a lot of code histories is what does."
- [11:12](https://www.youtube.com/watch?v=23BtT8P7rCA&t=672s) "Gemini models have a next generation level of intelligence and a last generation level of capability"
- [17:48](https://www.youtube.com/watch?v=23BtT8P7rCA&t=1068s) "Google had everything they needed to win, but Google itself doesn't seem capable of doing anything but losing right now."
