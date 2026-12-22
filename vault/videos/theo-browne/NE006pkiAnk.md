---
guru: theo-browne
id: NE006pkiAnk
title: "So I've been testing Gemini 4..."
date: 20261014
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 38:30
url: https://www.youtube.com/watch?v=NE006pkiAnk
transcript: youtube-captions
tags: [model-cost, model-choice, agent-harnesses, ai-products, developer-tools, coding-agents, typescript]
---

# So I've been testing Gemini 4...

[Theo Browne](../../cards/theo-browne.md) · video · 20261014 · 38:30 · [watch](https://www.youtube.com/watch?v=NE006pkiAnk)

Theo reviews Google's Gemini 4 Argon. He argues that a low sticker price, vendor evals and hallucination benchmarks can all hide poor real-world coding performance. On his own codebase-audit benchmarks, up to 70% of Argon's claims were false, and a real PR it wrote was bloated and broken. He concludes it is only worth using for Google-exclusive data like YouTube, maybe vision work and first-pass marketing pages, and he shares practical habits for picking models, reviewing their output and budgeting cost.

## Lessons

- [4:36](https://www.youtube.com/watch?v=NE006pkiAnk&t=276s) Don't judge model cost by per-token price. Argon's $2/$10 per million looks cheap next to Opus, but it ends up costing more on real benchmarks. Why: The model is token-hungry, so total spend on the Artificial Analysis index came out higher than Opus 5.5 on high despite a lower score. #model-cost #model-choice
- [5:08](https://www.youtube.com/watch?v=NE006pkiAnk&t=308s) Track prompt cache hit rate per model. A 70-80% hit rate instead of 99%+ quietly wipes out most of the cache discount. Why: Cached reads are about 95% cheaper, so frequent cache misses mean you pay full input cost far more often. #model-cost #agent-harnesses
- [9:12](https://www.youtube.com/watch?v=NE006pkiAnk&t=552s) Discount vendor claims like '100% success in our evals' unless the eval resembles your actual workload. Why: Argon scored a perfect 100% on his skateboard-trick-naming bench, which says nothing about real coding work. #model-choice #ai-products
- [8:41](https://www.youtube.com/watch?v=NE006pkiAnk&t=521s) When testing a newly launched model API, build retry and error handling into your eval harness, because early endpoints can be unstable. Why: Argon's API errored so often during early access that he had to overhaul his benchmark just to get results. #developer-tools #model-choice
- [9:43](https://www.youtube.com/watch?v=NE006pkiAnk&t=583s) If you have complex vision or document tasks, run them against Gemini specifically before ruling it out. Why: Gemini models have historically led at tasks like labeling parts in images and reading PDFs, video and audio. #model-choice #ai-products
- [10:13](https://www.youtube.com/watch?v=NE006pkiAnk&t=613s) Budget Google models at their post-introductory price. Argon goes from $2/$10 to $4/$20 per million tokens on December 1. Why: Google regularly launches at a lower intro price and then doubles it, which makes it risky to build heavily on the launch price. #model-cost #model-choice
- [11:13](https://www.youtube.com/watch?v=NE006pkiAnk&t=673s) For more distinctive UI, alternate between models. Let one draft the design, then refine it with another. Why: He built much of the UI for his video-management product with Gemini 3.1 Pro, then refined it with Opus, and got more unique homepages that way. #coding-agents #model-choice
- [12:15](https://www.youtube.com/watch?v=NE006pkiAnk&t=735s) Turn on Anthropic's official design skill when generating front ends, and skip the 'taste' skill. Why: Without the design skill, outputs had cluttered text, bad fonts and the same awkward top nav. The taste skill brought those problems back. #coding-agents #developer-tools
- [13:17](https://www.youtube.com/watch?v=NE006pkiAnk&t=797s) For real product UX, pick a fast model you can iterate with over one that is best on the first try. Why: No model nails UI first try. He built a whole site with a fast OpenAI mode by asking for variants without waiting between them. #model-choice #coding-agents
- [13:48](https://www.youtube.com/watch?v=NE006pkiAnk&t=828s) Measure time to solve a task, not tokens per second. Why: Gemini generates tokens quickly but still took a long time to actually finish problems in his testing. #model-choice #coding-agents
- [14:19](https://www.youtube.com/watch?v=NE006pkiAnk&t=859s) Route tasks to a lab's model when that lab has exclusive data access, and have your main agent call it as a tool. Why: Grok gets Twitter data that is too expensive via the official API. Gemini has generous YouTube access and is one of the best ways to pull transcripts. #agent-harnesses #model-choice
- [20:54](https://www.youtube.com/watch?v=NE006pkiAnk&t=1254s) Judge a model on whether it understands the whole system, not just whether its code looks plausible (*big model smell*). Why: Argon added a 30-second attack power-up that expires before monsters spawn each minute. A model with 'big model smell' would have caught that. #model-choice #coding-agents
- [21:55](https://www.youtube.com/watch?v=NE006pkiAnk&t=1315s) Read hallucination benchmarks carefully: a low hallucination rate can come from frequent refusals rather than accuracy. Why: Argon had a 15% hallucination rate but dropped to fourth on the overall score because it answers 'can't help' more often. It was also wrong a lot in his real work. #model-choice #ai-products
- [22:56](https://www.youtube.com/watch?v=NE006pkiAnk&t=1376s) Benchmark models on your own codebase. Have each one audit it, verify every claim, and score the results with a panel of judge models. Why: On this test Argon scored 4.38 against roughly 8.8 for GPT 6.1 Soul and Opus 5.5, with 24 of its 36 claims false, a gap public benchmarks didn't show. #model-choice #coding-agents #developer-tools
- [23:28](https://www.youtube.com/watch?v=NE006pkiAnk&t=1408s) Avoid max reasoning levels. The level just below max often scores better. Why: 6 Astra on Max scored worse than 6 Astra on X High in his audit bench. #model-choice #model-cost
- [25:58](https://www.youtube.com/watch?v=NE006pkiAnk&t=1558s) Use a cheap, accurate model as your default code reviewer. Why: GPT 6.1 Soul reviewed a real bug for $1 in 10 minutes with zero false claims. Opus 5.5 took 20 minutes, cost $26 and made 5 wrong claims, though it did catch some high-severity issues Soul missed. #coding-agents #model-cost
- [28:00](https://www.youtube.com/watch?v=NE006pkiAnk&t=1680s) If you use a high-error model at all, always verify its output with a more reliable model before acting on it. Why: In one audit, 56 of Argon's 78 findings were wrong, so its reviews are more likely to mislead your other agents than help them. #coding-agents #agent-harnesses
- [30:35](https://www.youtube.com/watch?v=NE006pkiAnk&t=1835s) Treat diff size relative to the fix as a quality signal. Reject agent PRs that are far bigger than the problem needs. Why: Argon wrote a 1,200-line PR that ignored the repo's PR-format skills and failed CI and lint. The correct fix was 21 lines. #coding-agents #developer-tools
- [32:37](https://www.youtube.com/watch?v=NE006pkiAnk&t=1957s) When an agent's work goes wrong, hand the full thread to a stronger model for a post-mortem, and make sure agents check existing PRs before writing new code. Why: Opus showed that Argon fixed the wrong half of its own diagnosis, never tested its theory, and missed two existing PRs that already solved the problem. #coding-agents #agent-harnesses
- [34:10](https://www.youtube.com/watch?v=NE006pkiAnk&t=2050s) Weigh account-ban risk before integrating a provider whose AI account is tied to your core business accounts. Why: A Gemini ban could cost him his whole Google account, including YouTube, email, billing and saved passwords. Anthropic or OpenAI bans are easy to recover from. #developer-tools #ai-products
- [35:12](https://www.youtube.com/watch?v=NE006pkiAnk&t=2112s) Expect extra integration work for Google's agent protocol, and design for runs that can drop mid-task. Why: Google ties effort level into the model name instead of making it a separate setting. Its gateway dropped an hour-long run and lost the thread history, and Antigravity accounts for a disproportionate share of T3 Code's bugs. #agent-harnesses #developer-tools
- [36:44](https://www.youtube.com/watch?v=NE006pkiAnk&t=2204s) Consider automatically closing PRs written by models with a poor track record on your repo. Why: Vetting Argon's code cost him more time and tokens than writing it with a smarter model would have, and he merged nothing it produced. #coding-agents #developer-tools

## Cases

- [29:31](https://www.youtube.com/watch?v=NE006pkiAnk&t=1771s) **His own coding-agent desktop app (T3 Code)**: Users, especially on Windows, reported unstable connections caused by the SQLite layer. → Use read connection pools with a single writer, and check existing PRs first. Gemini produced a 1,200-line failing PR. Opus produced a 21-line fix that was merged. #coding-agents #typescript #developer-tools

## Quotes

- [7:08](https://www.youtube.com/watch?v=NE006pkiAnk&t=428s) "you'll know when Google has a good model when their software finally starts working."
- [13:48](https://www.youtube.com/watch?v=NE006pkiAnk&t=828s) "Google models are fast, but that doesn't necessarily mean they get work done quickly."
- [27:30](https://www.youtube.com/watch?v=NE006pkiAnk&t=1650s) "This model is more likely to gaslight your agents than it is to give useful feedback in reviews."
