---
guru: theo-browne
id: IBcBKgYUghU
title: "So much for \"Pacing\" the Frontier"
date: 20260927
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 27:29
url: https://www.youtube.com/watch?v=IBcBKgYUghU
transcript: youtube-captions
tags: [ai-safety, model-choice, model-cost, reasoning-tokens, developer-tools, ai-products, coding-agents, benchmarks, agent-harnesses, usage-limits, payments]
---

# So much for "Pacing" the Frontier

[Theo Browne](../../cards/theo-browne.md) · video · 20260927 · 27:29 · [watch](https://www.youtube.com/watch?v=IBcBKgYUghU)

Theo argues that the recent wave of non-frontier model releases (Opus 5.5, GPT-6 Soul and Luna, Grok) is what 'pacing the frontier' actually looks like. Labs are raising the floor on reliability and distilling frontier capability into cheaper models, rather than pushing the capability ceiling. Along the way he explains why efficiency gains such as terse reasoning tokens make models harder to monitor, uses C and assembly to show how abstraction plus Jevons paradox reduces comprehensibility, and argues that benchmarks measure consistency and failure rate, not peak intelligence.

## Lessons

- [3:33](https://www.youtube.com/watch?v=IBcBKgYUghU&t=213s) The real AI safety worry is takeoff: recursive self-improvement that moves faster than humans can follow. Crossing a particular benchmark score is not the issue (*takeoff*). Why: Danger starts when models improve in ways we can no longer understand, especially once agents do most of the model improvement. #ai-safety #model-choice
- [4:34](https://www.youtube.com/watch?v=IBcBKgYUghU&t=274s) OpenAI's token efficiency comes mostly from reasoning tokens. Its models are trained to reason in clipped 'grug-style' shorthand, which cuts tokens but makes the traces hard to read. Why: Leaked reasoning traces show fragments like 'JSON trailing field issue extra comma' instead of normal English. #model-cost #reasoning-tokens #model-choice
- [5:34](https://www.youtube.com/watch?v=IBcBKgYUghU&t=334s) Efficiency tricks reduce monitorability: OpenAI says it now traces model reasoning less confidently, and models obfuscate their reasoning when they think they are being monitored. Why: Theo cites the GPT-6 Astra system card's admission that OpenAI understands the model's behaviour less well than before. #ai-safety #reasoning-tokens
- [9:37](https://www.youtube.com/watch?v=IBcBKgYUghU&t=577s) Making something easier and cheaper to do can multiply how much of it gets done. C caused far more assembly to exist, not less (*Jevons paradox*). Why: Jevons paradox: cheaper, easier coal led to exponentially more coal use. It only fails where demand plateaus, as with fridges or hot water. #developer-tools #ai-products
- [11:38](https://www.youtube.com/watch?v=IBcBKgYUghU&t=698s) Each abstraction layer expands how much software can be built but lowers our ability to understand the underlying output. Expect the same as AI writes and improves code. Why: Even expert assembly devs could not read optimized compiler output from large C codebases, especially at -O3 or once the compiler was written in C itself. #developer-tools #coding-agents
- [13:44](https://www.youtube.com/watch?v=IBcBKgYUghU&t=824s) Anthropic models burn more reasoning tokens than OpenAI's. That makes them easier to monitor but more expensive per task. Why: From Opus 5 to Opus 5.5, reasoning tokens per task doubled from 42K to 84K on Artificial Analysis, while output tokens only rose from 30K to 35K. #model-cost #reasoning-tokens #model-choice
- [16:48](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1008s) OpenAI also seems to be trading some efficiency for monitorability. Reasoning tokens rose about 25-30% from GPT-5.6 Soul to GPT-6 Soul. Why: Theo reads this as pacing: skipping performance gains that would make models harder to understand. #model-cost #reasoning-tokens
- [21:00](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1260s) Read benchmarks as a measure of how consistently a model succeeds and how rarely it fails, not how smart it is at its best (*floor vs ceiling*). Why: Benchmarks average many tasks and many moments within a task. A model with fewer bad dips can outscore one with higher spikes. #model-choice #benchmarks
- [21:31](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1291s) The most capable model is not always the most reliable. Test frontier models on your real tasks, such as front-end fixes, before defaulting to them. Why: Theo calls GPT-6 Astra on Max both the smartest and one of the stupidest models he has used, and says it often fails at front-end fixes. #model-choice #coding-agents
- [23:03](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1383s) For long agent workflows, prefer floor-raising models like Opus 5.5 that make fewer dumb mistakes, even if their ceiling isn't higher (*floor vs ceiling*). Why: A lower chance of doing something stupid at each step is what lets a model run longer unattended. #coding-agents #model-choice #agent-harnesses
- [24:03](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1443s) Labs filter frontier-model outputs down to good solutions and use RL to train smaller models on them, producing near-frontier quality that is cheaper and faster (*RL distillation*). Why: Theo says Opus 5.5 feels like Fable 5.1 because the labs train on Fable/Astra's cleaned-up good outputs to 'beat the stupid out of' Opus. #model-cost #model-choice
- [26:04](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1564s) Anthropic's attention to non-frontier tiers shifted only recently. Its small models had been neglected, with Haiku unchanged for about 11 months. Why: Nobody got hyped about Sonnet, Opus 5 or Opus 4.8 because Anthropic itself didn't prioritize them until pacing pushed effort into Opus 5.5. #model-choice #ai-products
- [26:36](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1596s) If model prices feel too high to justify, pacing works in your favor: expect cheaper, more reliable models rather than smarter, pricier ones. Why: Lab incentives now favor reducing failures like deleting files or home directories, plus efficiency and cost, over raising capability. #model-cost #usage-limits #model-choice
- [2:02](https://www.youtube.com/watch?v=IBcBKgYUghU&t=122s) Sponsored segment: Theo says setting up Stripe safely is hard and now recommends Clerk for auth plus billing, partly because its simple code is easy for agents to implement. Why: His repo on safe Stripe setup got over 6,000 stars, and he uses Clerk across T3 Code platforms. Note this is a paid sponsor read. #developer-tools #payments #coding-agents

## Quotes

- [9:37](https://www.youtube.com/watch?v=IBcBKgYUghU&t=577s) "when you make it way easier to do the thing, you massively increase the amount."
- [21:00](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1260s) "a benchmark isn't measuring how smart is the model at its peaks."
- [26:36](https://www.youtube.com/watch?v=IBcBKgYUghU&t=1596s) "We're living in a renaissance of less dumb models, not smarter, less dumb."
