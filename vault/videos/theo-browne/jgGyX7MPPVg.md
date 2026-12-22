---
guru: theo-browne
id: jgGyX7MPPVg
title: "My new favorite model."
date: 20260923
kind: video
format: other
value: high
channel: @t3dotgg
duration: 40:14
url: https://www.youtube.com/watch?v=jgGyX7MPPVg
transcript: youtube-captions
tags: [model-cost, model-choice, coding-agents, ai-products, agent-harnesses, usage-limits, developer-tools, typescript]
---

# My new favorite model.

[Theo Browne](../../cards/theo-browne.md) · video · 20260923 · 40:14 · [watch](https://www.youtube.com/watch?v=jgGyX7MPPVg)

Theo reviews Anthropic's Opus 5.5 after one day of heavy use. He argues that it is the new sensible default for coding: it is cheaper per token, writes more clearly, has zero-data-retention support for businesses, and is very generous inside Claude subscriptions. He also warns that it burns far more tokens than rivals, that the low and max effort settings are traps, and that it still has quirks and dumb spikes on long jobs.

## Lessons

- [4:36](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=276s) When a model's price changes, check input, output and cache-read prices separately. Opus 5.5 is $4/M in, $20/M out and $0.20/M cache reads (60% cheaper reads). Why: Anthropic's figures, which he quotes; he says his own use confirms it is about 30% faster. #model-cost #model-choice
- [8:38](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=518s) On Opus 5.5, use medium, high or xhigh effort, and avoid both low and max. Why: In his testing, low is not capable enough for its price, and max is costly and unreliable. #model-choice #model-cost #coding-agents
- [13:43](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=823s) A cheaper per-token price does not mean a cheaper task. Compare tokens used per task too. Why: On Artificial Analysis, Opus 5.5 max used about 120k tokens per task, against 73k for Opus 5 and 27k for GPT-6 Astra. That 4x gap cancels out the speed and price gains. #model-cost #model-choice
- [14:47](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=887s) Compare models at several effort levels, not only at max. Cost gaps shrink or flip at lower settings. Why: Per task, Opus 5.5 costs about $6 on max and about $1.34 on medium, against $3.26 for Astra on max. On high it is about half Astra's max cost. #model-cost #model-choice
- [15:49](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=949s) Choose models using the Pareto frontier: the cheapest option at each performance level, not the top score (*Pareto frontier (price vs performance)*). Why: By his chart, Opus 5.5 is the best-priced option at every score above 50 on Artificial Analysis's index. Older Grok models sit below the frontier: worse and more expensive. #model-choice #model-cost
- [17:22](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=1042s) Max effort can loop for hours without finishing. If a run stalls, stop it, drop to xhigh and ask for a status update. Why: One of his max runs spent 6.5 hours writing a markdown plan and was only halfway done. #coding-agents #model-cost
- [18:23](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=1103s) Measure reasoning tokens per question across effort settings before choosing a default. Why: On Skatebench, xhigh used about 330 reasoning tokens per question and max used about 5,000. That is a more than 10x cost increase for about a 1% score gain. #model-cost #model-choice
- [10:11](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=611s) Data-retention terms can decide which models a company is allowed to use. Check zero-data-retention (ZDR) support before choosing a vendor. Why: Fable does not offer proper ZDR, so companies that require it cannot enable Fable. Opus allows ZDR, which he expects to make it the most-used coding model. #model-choice #ai-products
- [12:42](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=762s) Changing the reasoning level midway through an Opus 5.5 session no longer invalidates the prompt cache. Why: Earlier Anthropic models put the effort level at the top of the system prompt. Changing it therefore broke the cache and raised costs. #model-cost #agent-harnesses
- [9:41](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=581s) When a new model ships, remove your old corrective prompt instructions and see how it behaves without them before adding them back. Why: He deleted his anti-slop rules from CLAUDE.md. He found Opus 5.5's writing clear enough that he won't add them back. #coding-agents #agent-harnesses
- [19:26](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=1166s) For heavy daily coding, a $200 Claude subscription running Opus 5.5 now gives more usable work than Codex plans. Why: A full day of hard use took about 20% of his weekly limit. Finding a repo, updating it, opening a worktree, fixing a bug and merging the PR took about 1%. He says Codex plans are easy to burn through. #usage-limits #model-cost #coding-agents
- [21:29](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=1289s) For a deep audit of a codebase, use a model that is strong at review (Grok 4.7, GPT-6 Soul). Opus and Fable are weaker at this. Why: On his own code-review bench, Opus 5.5 nearly doubled Opus 5's score but still trails OpenAI's best. He thinks Grok's strength comes from Cursor's code-review data. He only runs this kind of audit every two weeks or so. #model-choice #developer-tools #coding-agents
- [26:02](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=1562s) Use Opus 5.5 as the default, but switch to Fable for front-end design work such as marketing pages or big redesigns. Why: Fable showed better taste in animation and layout in his comparisons. Opus output looked like Tailwind templates or a pastel big-shadow style, even with the design skill turned off. #model-choice #ai-products
- [30:09](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=1809s) For 3D work, the model does better with three.js in the browser than with native code. Why: In the 3D demos he shows (built by others), the browser three.js results looked stronger than a native C++ game. In his testing, the model could sometimes use computer use to find and fix visual glitches. #typescript #coding-agents
- [31:14](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=1874s) Check which effort level a harness uses by default before judging output. Opus 5.5 defaults to medium. Why: His first game demo was accidentally run on medium. Refining it on xhigh produced a far better result. #agent-harnesses #model-choice
- [33:46](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=2026s) When auditing a slow agent run, watch for Anthropic models worrying needlessly about the context window and compaction. Why: Older models were trained on tasks that fit inside the context window, so they learned to fear the limit. OpenAI has trained this out, while Opus still flags things like being near autocompaction. In his case, it also worried that a crash would lose work on a real machine. #coding-agents #agent-harnesses
- [37:17](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=2237s) Don't replace Fable entirely with Opus 5.5 for long jobs, because the risk of hitting a dumb failure grows with job length. Why: In his first five or so PRs, Opus 5.5 had similar or fewer serious issues and slightly more nitpicks than Fable. But it is a smaller model with deeper low spikes, such as needless repair loops. #model-choice #coding-agents
- [38:49](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=2329s) The five-hour usage limit on Claude plans was raised with this release. OpenAI's top plans still have no weekly limit. Why: He hasn't come close to the new five-hour limit despite heavy use. #usage-limits
- [38:49](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=2329s) Expect OpenAI's small models to be better value than Anthropic's. Why: He argues OpenAI is better at fitting big-model capability into small, cheap models (post-training), while Anthropic is stronger at pre-training. He also notes Anthropic hasn't shipped a Haiku in a year. #model-choice #model-cost

## Quotes

- [0:32](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=32s) "the model felt more like a liability than an actual thing you could rely on"
- [18:55](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=1135s) "So yeah, don't use Max on this model. It's not worth it"
- [37:17](https://www.youtube.com/watch?v=jgGyX7MPPVg&t=2237s) "this model is smaller. It is dumber. It will make mistakes. So will Fable, just less so."
