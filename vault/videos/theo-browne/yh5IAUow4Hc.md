---
guru: theo-browne
id: yh5IAUow4Hc
title: "Nobody Is Competing With Anthropic"
date: 20261110
kind: video
format: other
value: high
channel: @t3dotgg
duration: 48:20
url: https://www.youtube.com/watch?v=yh5IAUow4Hc
transcript: youtube-captions
tags: [model-choice, ai-products, model-cost, coding-agents, developer-tools, usage-limits, agent-harnesses]
---

# Nobody Is Competing With Anthropic

[Theo Browne](../../cards/theo-browne.md) · video · 20261110 · 48:20 · [watch](https://www.youtube.com/watch?v=yh5IAUow4Hc)

A launch-day review of Anthropic's Fable/Mythos 5.2. It covers benchmarks, pricing, fast mode, how the model draws down the $200 Claude subscription's usage limits, and Theo's own evals on real agent-built codebases. His conclusion: Fable 5.2 is very capable but 'spiky' and slow at reviews, Opus 5.5 should stay the default daily driver, and combining the two works best.

## Lessons

- [4:33](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=273s) Fable and Mythos are the same underlying model. Mythos only has fewer third-party safeguards and needs approved access for cyber or bio work. Why: He compares them to one restaurant with two entrances: same food, different guards. #model-choice #ai-products
- [5:35](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=335s) Fable 5.2 costs $8 per million input tokens and $40 per million output tokens. Its optional fast mode costs 2x for about 2.5x the speed. Why: He says this is a better deal than OpenAI's fast mode, where you need ultra fast for a real speedup and the price jump isn't worth it. #model-cost #model-choice
- [7:37](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=457s) Keep Opus 5.5 as the default daily driver for coding. Escalate to Fable only for the most ambitious, open-ended technical work. Why: Anthropic recommends this, and after a full day of use he agrees strongly, citing Opus's capability for its price. #model-choice #coding-agents
- [11:49](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=709s) Don't use Max reasoning effort for coding. Use it only if the model keeps stopping early, prompting hasn't fixed that, and you are evaluating it against lower effort levels. Why: Max costs much more and overreaches into mistakes. Fable 5.2 Max scores worse on most coding benchmarks than lower efforts. #model-choice #model-cost #coding-agents
- [12:49](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=769s) Compare models one effort tier apart. Fable 5.2 High costs about the same as Opus 5.5 X High, and Fable X High about the same as Opus Max. Why: Anthropic's price/score charts show the cost curves nearly overlapping at those pairings. #model-cost #model-choice
- [10:15](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=615s) Top headline benchmarks don't guarantee wins on your own work. On his codebase-analysis and PR-review evals, Fable 5.2 trailed Opus and Sonnet. Why: He calls Fable 'spiky': it tries to be clever, which sometimes gives genius ideas and sometimes off-base claims. #model-choice #developer-tools
- [20:27](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1227s) For codebase analysis, cheaper models can beat the flagship on both accuracy and cost. Why: 61 Soul made 38 claims with none false in 29 minutes for $4.19. Fable made 61 claims with 4 wrong for about $23. #model-cost #model-choice #coding-agents
- [21:29](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1289s) Fable is a thorough but slow PR reviewer, best when you can wait. If it approves a PR, the PR is very likely fine. Why: It took about 120 minutes to review 8 PRs, versus roughly 20-30 minutes for GPT models. It skips nitpicks, so it rarely gets stuck but sometimes misses things. #coding-agents #developer-tools
- [17:22](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1042s) When using Fable for data analysis, explicitly tell it to check outside events that could explain changes in the data. Why: He found it generates novel ideas but makes unjustified leaps. He had to remind it to check model release dates when analyzing T3 Code usage data. #ai-products #model-choice
- [18:23](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1103s) Zero-data-retention (ZDR) compatibility strongly drives enterprise model adoption. Fable still lacks ZDR for enterprise use. Why: Opus 5.5 was the first top model usable under existing ZDR policies. It reached over 60% of T3 Code turns within days, and Claude models now hold about 78%. #ai-products #model-choice
- [23:31](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1411s) On the $200 Claude plan, the 7-day Fable limit sits on top of the weekly limit. Each 2 points of Fable usage cost 1 point of the weekly limit. Why: If you exhaust Fable, you still have 50% of the week left for other models such as Opus. #usage-limits
- [25:04](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1504s) Launch resets depend on account age: 1 under 6 months, 2 at 6-12 months, 3 over 12. Using one restores your Fable limit and half your weekly limit without moving the reset timer. Why: He burned a reset live and saw weekly usage drop back to 51%. Codex resets also reset the timer, which disrupts planning across accounts. #usage-limits
- [26:36](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1596s) Maxing the $200 sub on Opus 5.5 alone yields about $14.6-15k of API-equivalent usage per month, roughly 73x the price. Why: Measured by draining several accounts. He also notes API prices are inflated with big margins, which subsidize subscriptions. #usage-limits #model-cost
- [30:08](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1808s) Using all your Fable allowance, then Opus, gives about $3k of Fable plus about $7k of Opus per month. That is roughly $4k less total value; Fable-only drops the multiplier from 73x to 15x. Why: Anthropic halved its margin when cutting the price from $125 to $50 per million output tokens, and the Fable allowance was halved to match. #usage-limits #model-cost
- [31:09](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1869s) Mixing Fable and Opus costs only about 20% of turns versus all-Opus, and may yield more finished threads. Why: Fable more often finishes a thread in one turn and writes faster, though his tests were mostly one-shots. #usage-limits #coding-agents
- [28:37](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1717s) Fable 5.2 is now nearly as fast as Opus, so speed is no longer a reason to avoid it. Expect further price drops soon. Why: He measured 106 tokens/sec versus Opus's 112, up from 81-84 on Fable 5.1, and infers a smaller, cheaper-to-run model. Prices have tended to fall about 4x within a month or two. #model-cost #model-choice
- [32:42](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1962s) For frontend work, enable Anthropic's design skill, a markdown instruction file. Without it you get generic Tailwind-template output. Why: Side-by-side, the same prompts without the skill produced star-style and brutalist slop. #coding-agents #agent-harnesses #developer-tools
- [33:42](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2022s) Expect to stay in the loop more with Fable than with Opus. Have other models review its work as a 'council'. Why: It unblocks itself well but commits to unimportant decisions and spirals in ways that are obviously wrong to a human. #coding-agents #agent-harnesses
- [34:13](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2053s) To remove an unwanted output habit, ask the model what it calls the pattern and why it does it. Then add a rule to your agent instructions file. Why: He did this for unnecessary eyebrow text and subheadings, and they appeared much less afterward. #agent-harnesses #coding-agents
- [35:45](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2145s) When a small model keeps spinning on a diagnosis, switch to a bigger model for a plain root-cause answer. Why: Tara produced noisy charts six times. Fable said in one line that the slow machine was a VPS rather than physical hardware with local NVMe drives. #model-choice
- [37:48](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2268s) Give Fable the source data, such as your history, so it can verify or disprove its own claims. Why: It pushes back like a coworker and corrected its own wrong claim once it checked his history. #coding-agents #agent-harnesses
- [38:48](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2328s) Fable is more capable but not more autonomous. Audit outputs on anything needing judgment or taste. Why: Asked for a privacy 'safe mode' dashboard, it put his email in the banner announcing safe mode. #coding-agents #ai-products
- [41:19](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2479s) Explicitly name each artifact you need, such as an architecture diagram, rather than relying on 'update the previous one'. Why: Fable produced a polished explainer with no diagram until he complained. #coding-agents
- [45:26](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2726s) Use Opus for dependable execution and Fable for polish, hard problems, and long-run coherence. Why: In his game test, Opus made the more fun gameplay loop. Fable looked much better and stayed slightly more coherent over long runs. #model-choice #coding-agents

## Quotes

- [32:42](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=1962s) "this model really needs the design skill or you're going to end up with fable slop."
- [38:18](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2298s) "This model is much more capable, but it does not have much more autonomy."
- [47:28](https://www.youtube.com/watch?v=yh5IAUow4Hc&t=2848s) "This is the worst it'll ever be"
