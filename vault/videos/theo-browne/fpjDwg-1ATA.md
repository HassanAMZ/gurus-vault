---
guru: theo-browne
id: fpjDwg-1ATA
title: "I think I'm addicted to Neon"
date: 20261209
kind: video
format: teaching
value: high
channel: @theo
duration: 13:30
url: https://www.youtube.com/watch?v=fpjDwg-1ATA
transcript: youtube-captions
tags: [model-choice, coding-agents, performance, prompting, agent-workflow, pull-requests, model-cost, caching, measurement, context-management, agent-harnesses, code-review, testing, code-quality, cleanup, usage-limits]
---

# I think I'm addicted to Neon

[Theo Browne](../../cards/theo-browne.md) · video · 20261209 · 13:30 · [watch](https://www.youtube.com/watch?v=fpjDwg-1ATA)

Theo explains why Gemini 4 Neon now writes most of the code he merges into T3 Code: about 87,000 merged lines against 30k for Fable and 13k for Opus. Its edge is relentless performance and cleanup work: it cut wire bytes by 69% in 3 hours across 16 PRs, made thread opening 86% faster after 12 hours, and finished a test purge that had burned through his Fable limits. He shares how he runs these long loops: hard numeric targets, a tag in PR titles, a clean context, measurement first, and reviews from a separate thread.

## Lessons

- [2:32](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=152s) Gemini 4 Neon became Theo's main source of merged code: about 87,000 lines in T3 Code since launch, against about 30,000 from Fable and 13,000 from Opus. Why: His fleet usage shows Neon took over most of his token spend and over half the PRs he lands. #model-choice #coding-agents
- [3:03](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=183s) Use Gemini 4 Neon for performance and optimization work; it keeps chasing a target for hours or days. Why: In most areas it is roughly level with Opus and Fable, but no model he has used pursues performance problems as persistently. #model-choice #performance
- [3:35](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=215s) Give a long-running agent a hard numeric target (for example cut network bytes 50%) and tell it to open PRs as it goes. Why: Neon opened 16 PRs that cut wire bytes to 69.1% less than before in about 3 hours, and he merged all of them after light refinement. #coding-agents #performance #prompting
- [4:06](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=246s) Ask the agent to put a fixed tag in every PR title and description so you can find or close the whole batch easily. Why: He used 'NBR' for neon byte reduction in case the work was bad and needed closing. #agent-workflow #pull-requests
- [5:06](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=306s) Expect Neon to be slow and to miss cache far more than OpenAI and Anthropic models, but to still finish large jobs. Why: He says it misses cache up to 100 times more often, yet still delivered the byte reductions within hours. #model-cost #caching #model-choice
- [5:36](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=336s) Have the agent measure real traffic first, map every path with workers, build a scoreboard, then split fixes into clean vertical PRs checked by verifiers. Why: Neon's own summary credited measuring real sockets first, parallel vertical PRs, and verifiers that caught real bugs before PRs opened. #performance #agent-workflow #measurement
- [6:36](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=396s) Keep a long agent loop's context clean and do side tasks such as benchmarks in a forked thread. Why: Once one unrelated thing enters the context, the model is much more likely to stop early. #context-management #agent-harnesses
- [7:37](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=457s) Feed reviews in from a separate review thread instead of reviewing inside the working thread. Why: External review helped Neon stay on task longer during overnight runs. #code-review #agent-workflow
- [8:37](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=517s) Purge low-value tests periodically and tighten contributor guidelines, because agents and contributors keep adding useless tests. Why: After deleting half the tests in October, useless tests crept back; a second purge with Neon brought total deletions to about 424,000 lines. #testing #code-quality #cleanup
- [9:37](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=577s) Watch usage limits on long swarm runs and switch models when one burns limits too fast. Why: A Fable-led cleanup nearly drained his seven Claude accounts in under a day; moving to Opus still burned too fast, and Neon finished in 1.5 hours with fewer tokens. #usage-limits #model-cost #model-choice
- [11:11](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=671s) For performance work, have the agent build a measurement environment first, then attack everything over a threshold such as 20 ms. Why: Fable stopped at 20-30% faster thread opening; Neon ran 12 hours and reached 86% faster on every platform. #performance #measurement #coding-agents
- [12:12](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=732s) Split huge agent PRs into smaller mergeable ones, and use a rough but working result as proof for a cleaner model to reimplement. Why: Neon's mobile PR was about 38,000 lines, and its code quality is below Anthropic's, but it proves what is possible. #pull-requests #code-quality #agent-workflow
- [12:43](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=763s) Point Neon at a codebase that matters and tell it not to stop until it hits an aggressive target such as 50% or 20x faster. Why: He says he has never seen a model make such large performance gains in real codebases. #performance #prompting

## Quotes

- [4:06](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=246s) "LLMs like language, so the easiest way is to add some text."
- [12:12](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=732s) "even if the Gemini code is a bit sloppy"
