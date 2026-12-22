---
guru: theo-browne
id: y5TEATUDDfc
title: "Anthropic can't stop winning"
date: 20261102
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 16:46
url: https://www.youtube.com/watch?v=y5TEATUDDfc
transcript: youtube-captions
tags: [usage-limits, model-cost, coding-agents, ai-products, developer-tools, agent-harnesses, typescript, model-choice]
---

# Anthropic can't stop winning

[Theo Browne](../../cards/theo-browne.md) · video · 20261102 · 16:46 · [watch](https://www.youtube.com/watch?v=y5TEATUDDfc)

Theo breaks down Anthropic's new Claude subscription lineup, especially the $200 Ultra tier that drops the 5-hour limit for verified accounts. He explains that the 5-hour limit exists to manage peak-hour compute, not dollar cost, and why verification ties to anti-distillation fraud. He also shows how third-party apps built on the Agent SDK were burning the 5-hour window faster than the Claude Code CLI, and what T3 Code did about it.

## Lessons

- [2:32](https://www.youtube.com/watch?v=y5TEATUDDfc&t=152s) The old '5x' and '20x' plan names described only the 5-hour limit. The top plan's weekly limit is 10x Pro, not 20x. Why: Weekly limits were added after launch at 10x Pro, and Anthropic's head of product for subscriptions publicly admitted the naming misled people. #usage-limits #model-cost
- [4:05](https://www.youtube.com/watch?v=y5TEATUDDfc&t=245s) Claude plans are Free, Pro at $20, Max at $100 and Ultra at $200. Ultra is more than enough for most day-to-day dev work. Max still keeps the 5-hour limit. Why: Even as a heavy user, he struggles to use half an Ultra account once his long-running automated jobs are turned off. #usage-limits #model-cost #coding-agents
- [4:35](https://www.youtube.com/watch?v=y5TEATUDDfc&t=275s) Subscriptions have two separate caps. The weekly cap is total usage before you pay API prices. The 5-hour cap stops you from spending the week in one burst. Why: The 5-hour cap protects compute availability during peak hours, so it is about capacity rather than cost. #usage-limits #coding-agents
- [5:06](https://www.youtube.com/watch?v=y5TEATUDDfc&t=306s) At API prices, the $200 plan can deliver up to about $12,000 a month of inference, so subscriptions are far cheaper than API keys for heavy agent use. Why: Anthropic's compute is already paid for. Subscriber usage only matters when it takes capacity they could sell to enterprises. #model-cost #usage-limits
- [5:37](https://www.youtube.com/watch?v=y5TEATUDDfc&t=337s) Prompt volume peaks on weekdays between 7 and 9 a.m. Pacific and is lowest from about 6 p.m. to midnight. That is roughly a 2x swing, so heavy agent jobs fit best off-peak. Why: This comes from T3 Code's own analytics. Labs also tend to schedule limit resets late at night or on weekends, when their GPUs are idle. #usage-limits #coding-agents
- [7:39](https://www.youtube.com/watch?v=y5TEATUDDfc&t=459s) Treat $200 subscriptions as loss leaders. Labs want developers used to $12k a month of tokens so their employers end up paying API prices. Why: The $200 subscriptions make the labs little or no money. #model-cost #ai-products
- [8:09](https://www.youtube.com/watch?v=y5TEATUDDfc&t=489s) Without a 5-hour cap, a single prompt left running unattended can burn a huge share of your weekly allowance, so watch long agent runs. Why: He and others have sent prompts they expected to finish quickly and came back to massive token burn. The 5-hour cap used to soften that. #usage-limits #coding-agents
- [10:09](https://www.youtube.com/watch?v=y5TEATUDDfc&t=609s) To check whether your Ultra account is verified, go to Settings > Usage. No current-session bar means you are verified. Verifying your phone at checkout does not count, and newer accounts keep a temporary limit. Why: Anthropic says the limit lifts automatically and you get an email. It is otherwise vague about what verification means. #usage-limits #developer-tools
- [10:40](https://www.youtube.com/watch?v=y5TEATUDDfc&t=640s) Verification is opaque because it targets distillation abuse, where groups burn cheap subscriptions to harvest Claude outputs for training other models. Why: Subscriptions turn $200 into about $12k of output, and sanctioned or cost-sensitive actors who can't easily get API keys use them instead. Removing the 5-hour cap makes that easier. #ai-products #usage-limits
- [11:11](https://www.youtube.com/watch?v=y5TEATUDDfc&t=671s) He estimates one 5-hour window holds about 30% of the weekly limit, which works out to roughly three and a half full windows per week. Why: This is his own calculation. #usage-limits
- [11:43](https://www.youtube.com/watch?v=y5TEATUDDfc&t=703s) Anthropic's earlier doubling of 5-hour limits applied only to the Claude Code CLI. Apps on the Agent SDK, and 'claude -p', burned the 5-hour window about 1.8x faster per token. Why: Users reported it, it is tracked in an issue on Anthropic's repo, and he confirmed it with his own calculations. #agent-harnesses #usage-limits #coding-agents
- [13:13](https://www.youtube.com/watch?v=y5TEATUDDfc&t=793s) An app that wants to use Claude subscriptions has two options: call the Claude Code CLI directly with the terminal visible, or use the Agent SDK and take the worse 5-hour accounting. Why: Even OpenCode's Claude subscription integration runs on the Agent SDK under the hood. #agent-harnesses #developer-tools #usage-limits
- [13:43](https://www.youtube.com/watch?v=y5TEATUDDfc&t=823s) The penalty is tied to a 'Claude Code entry point' field set to the TypeScript SDK value. T3 Code is changing it to its own name after getting Anthropic's go-ahead, which should give parity with the CLI. Why: He argues the change is simply more accurate, since T3 Code really is the entry point. He warns that changing such settings yourself risks account bans. #agent-harnesses #typescript #usage-limits
- [15:16](https://www.youtube.com/watch?v=y5TEATUDDfc&t=916s) If you run several accounts, he routes inference through a CLI proxy rather than juggling them inside T3 Code. He has used this setup for over 4 months without problems. Why: The proxy already corrected the entry-point issue. He says this is his personal experience only and accepts no responsibility for bans. #developer-tools #usage-limits #agent-harnesses
- [16:18](https://www.youtube.com/watch?v=y5TEATUDDfc&t=978s) Recheck Codex versus Claude plan value whenever limits change. Codex used to be poor value next to Claude, but the new Codex limits change the math. Why: OpenAI has announced new Codex limits. He says he will cover the full comparison in an upcoming video. #model-choice #model-cost #usage-limits

## Quotes

- [0:31](https://www.youtube.com/watch?v=y5TEATUDDfc&t=31s) "You never make this easy for me, do you, Anthropic?"
- [7:39](https://www.youtube.com/watch?v=y5TEATUDDfc&t=459s) "The point's to get us addicted to using 12 grand of tokens a month"
- [10:40](https://www.youtube.com/watch?v=y5TEATUDDfc&t=640s) "$200 in, $12,000 out."
