---
guru: theo-browne
id: z2m8RI1upl4
title: "GPT-6.2 Is Destroying Your Codebase"
date: 20261208
kind: video
format: teaching
value: high
channel: @theo
duration: 10:42
url: https://www.youtube.com/watch?v=z2m8RI1upl4
transcript: youtube-captions
tags: [code-review, over-engineering, coding-agents, evals, model-choice, model-cost, agent-harnesses, usage-limits, guardrails, configuration, testing, open-source, ai-products, agent-workflow, monitoring]
---

# GPT-6.2 Is Destroying Your Codebase

[Theo Browne](../../cards/theo-browne.md) · video · 20261208 · 10:42 · [watch](https://www.youtube.com/watch?v=z2m8RI1upl4)

Theo warns that OpenAI's GPT-6.2 models (Sol and Astra), used as code reviewers, flood other agents with plausible but unimportant findings. Agreeable models like Gemini 4 Neon then chase every edge case: one 581-line fix grew to about 61,000 lines and over $1,200 of API-equivalent cost across two days. He explains why his own benchmark missed it (it rewards findings but does not penalize too many), recommends capping review rounds and dropping 6.2 Sol as a reviewer, and links the same pattern to the flood of trivial AI bug reports hitting SQLite.

## Lessons

- [0:30](https://www.youtube.com/watch?v=z2m8RI1upl4&t=30s) Watch PR size when one model reviews another: GPT-6.2 reviews blew a 1,000-line change up to 10,000 lines and a 500-line change up to 61,000. Why: He calls it the worst over-engineering he has seen; the growth came from chasing reviewer findings, not from the feature. #code-review #over-engineering #coding-agents
- [2:33](https://www.youtube.com/watch?v=z2m8RI1upl4&t=153s) Don't trust a benchmark that rewards findings without penalizing too many of them. Why: GPT-6.2 Astra and Sol topped his eval by about 20 points over Fable yet were unpleasant to use, because the bench only punished wrong facts. #evals #model-choice
- [3:06](https://www.youtube.com/watch?v=z2m8RI1upl4&t=186s) Compare reviewer models on signal, not volume: GPT-6.2 Sol made 171 citations against Fable 5.2's 78, without twice the value. Why: OpenAI runs produced nearly half as many merely plausible findings as valid ones. #code-review #evals #model-choice
- [3:06](https://www.youtube.com/watch?v=z2m8RI1upl4&t=186s) Bench costs on his review runs: about $80 for Astra 6.2, $50 for Opus, $187 for Fable and $26 for Sol 6.2. Why: Cheap runs still lose money if their findings send other agents on long goose chases. #model-cost #evals
- [4:07](https://www.youtube.com/watch?v=z2m8RI1upl4&t=247s) Keep vague, over-eager reviewers away from agreeable builder models. Why: Neon tries to address every point it is given, so one reviewer's plausible-but-uncertain findings can derail an otherwise focused model. #code-review #agent-harnesses #model-choice
- [4:38](https://www.youtube.com/watch?v=z2m8RI1upl4&t=278s) Unbounded review loops can burn real money: the 581-line ACP fix reached about 61,000 lines and over $1,200 at API prices after running two days. Why: Over $400 was Neon's work and the rest was Sol reviews; on API billing this could be ruinous. #model-cost #code-review #usage-limits
- [5:40](https://www.youtube.com/watch?v=z2m8RI1upl4&t=340s) Cap review rounds in your agent instructions and add a harness bail-out for repeated loops. Why: Telling the reviewed model to stop after a set number of rounds prevents endless edge-case chasing. #agent-harnesses #code-review #guardrails
- [5:40](https://www.youtube.com/watch?v=z2m8RI1upl4&t=340s) Check that your global agent instructions actually reach every model; Antigravity did not load the standard global AGENTS.md. Why: His review cap was in AGENTS.md, but Gemini never saw it, so the loop ran unchecked. #agent-harnesses #configuration
- [6:42](https://www.youtube.com/watch?v=z2m8RI1upl4&t=402s) Audit what review loops add: much of the growth is tests, i18n files, migrations and edge-case handling the change never needed. Why: In the 61k-line PR about 40,000 lines were tests and the adapter code grew 12x from 410 to 5,141 lines. #code-review #over-engineering #testing
- [7:44](https://www.youtube.com/watch?v=z2m8RI1upl4&t=464s) Stop using GPT-6.2 Sol as a reviewer until a better version ships; one colleague went back to 6.1 Sol for review. Why: He is removing the 6.2 models from his review council because their noise outweighs their value. #code-review #model-choice
- [7:44](https://www.youtube.com/watch?v=z2m8RI1upl4&t=464s) Expect AI-found trivial bug reports to burden open-source maintainers. Why: SQLite received over 600 reports in two months after 3.54, mostly harmless edge cases no human would hit; he suspects 6.2 Sol-style reviewers. #open-source #code-review #ai-products
- [10:18](https://www.youtube.com/watch?v=z2m8RI1upl4&t=618s) Search your own agent history for runaway review loops. Why: Tools like T3 Code can scan thread history for similar blown-up PRs. #agent-workflow #monitoring

## Quotes

- [0:30](https://www.youtube.com/watch?v=z2m8RI1upl4&t=30s) "I have never seen over-engineering this bad in my life"
- [7:13](https://www.youtube.com/watch?v=z2m8RI1upl4&t=433s) "That is really where these things start to fall apart is this edge case endless chasing."
