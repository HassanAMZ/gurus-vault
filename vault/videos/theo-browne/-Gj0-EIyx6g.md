---
guru: theo-browne
id: -Gj0-EIyx6g
title: "Meta's Claude Code clone is INSANELY cheap"
date: 20260807
kind: video
format: other
value: high
channel: @t3dotgg
duration: 44:42
url: https://www.youtube.com/watch?v=-Gj0-EIyx6g
transcript: youtube-captions
tags: [model-cost, model-choice, data-privacy, benchmarks, coding-agents, token-efficiency, model-speed, developer-tools, evaluation, agent-workflows, ai-products, usage-limits, agent-harnesses, hallucination]
---

# Meta's Claude Code clone is INSANELY cheap

[Theo Browne](../../cards/theo-browne.md) · video · 20260807 · 44:42 · [watch](https://www.youtube.com/watch?v=-Gj0-EIyx6g)

Theo tests Meta's new terminal coding agent, Muse Code, which runs on the Muse Spark 1.2 model. He compares its benchmarks, speed, price and real results against frontier models like Fable, Opus and Soul. His conclusion is that it is very fast and extremely cheap, especially on the data-sharing contributor tier, but unreliable for big exploratory coding work. It is best used for cheap analysis tasks such as auditing pull requests, categorizing, summarizing and touch-ups.

## Lessons

- [7:07](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=427s) Muse Spark 1.2 costs $1.25 per million input tokens and $4.25 per million output tokens on the standard tier. The contributor tier drops this to $0.10 in and $0.20 out, roughly 10-20x cheaper, if you let Meta use your data. Why: Meta is effectively giving away the contributor tier because it badly needs training data. #model-cost #model-choice #data-privacy
- [8:40](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=520s) Compare models on cost per task, not just per-token price. Muse runs about 40 cents per intelligence-index task at standard pricing and about 2-3 cents on the contributor tier. Why: Artificial Analysis cost-per-task data shows this. Kimi K3 costs more than twice as much for similar work, which makes Muse among the cheapest at its intelligence level. #model-cost #benchmarks #model-choice
- [10:41](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=641s) Don't pick a coding model off leaderboard rank. Judge it by whether the code it writes survives merging. Why: Opus 5 tops the list, but the code it wrote was bad enough that he had to bring in Fable and Soul to clean up the mess. #model-choice #benchmarks #coding-agents
- [11:12](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=672s) Check output tokens per task as an efficiency measure. Muse used about 30k per task, versus about 36k for Fable 5 and about 17k for Soul. Why: Token-hungry models cost more and run slower even at the same per-token price. The GPT line and Grok 4.5 are much more efficient. #model-cost #token-efficiency #model-choice
- [12:12](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=732s) Use OpenRouter's real-world throughput numbers to compare speed. Muse averages about 191 tokens/sec (162 at the median, 316 at best), versus about 30-50 for Soul. Why: OpenRouter tracks speeds that users actually see, which differ by provider. For example, Soul runs faster on Azure than on OpenAI's own servers. #model-speed #developer-tools #model-choice
- [13:46](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=826s) Only use data-sharing cheap tiers on code you don't mind exposing, such as open-source repos. Why: He ran the contributor tier on T3 Code only because it's fully open source, so sharing that data costs nothing. #data-privacy #model-cost #coding-agents
- [16:23](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=983s) To learn models' strengths and weaknesses, give several models the same task, have each write up its results, then have each review and compare the others' write-ups (*Same task, write up, cross-compare*). Why: This is his favorite way to get a feel for models. It surfaced that Fable judged its own plan more accurate, while DeepSeek judged Muse's better. #model-choice #evaluation #coding-agents
- [18:25](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=1105s) Fast models can produce a full first draft in minutes, but expect broken details that need fixing passes. Why: Muse rebuilt his game in 2D in about 2.5 minutes and 3D in under 5, versus over an hour for Opus 5. Mouse look, fish direction and collisions were broken. #coding-agents #model-speed #model-choice
- [28:39](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=1719s) Plan review loop: have a stronger model critique a plan, then paste that critique back into the original chat of the model that wrote the plan so it revises. Why: This is what he does in his real day-to-day work. A fast model updates the plan almost instantly. #coding-agents #agent-workflows #model-choice
- [29:09](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=1749s) Route background chores like categorization and title generation to cheap small models instead of frontier ones. Why: Cheap small models are good again. Luna dropped 80% to about $0.20 in and $1.20 out per million tokens with a 1M context window, and he uses it for these tasks. #model-cost #model-choice #ai-products
- [30:41](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=1841s) Track real spend per session across tools. Price gaps between models can be around 100x for comparable work. Why: His whole Muse session cost about 40 cents. Lighter testing with Fable and Opus cost about $32 in Claude. #model-cost #usage-limits #coding-agents
- [32:16](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=1936s) Before relying on an agent that fans out many sub-agents, check the provider's rate limits. Cheap tiers can throttle parallel work hard. Why: Sub-agents hit limits constantly on the contributor tier and even on the paid tier. He says rate limits on pay-per-token usage, used as intended, are unacceptable. #usage-limits #agent-harnesses #coding-agents
- [32:46](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=1966s) Weigh cheapness against plan and code quality. A low score is only acceptable if you won't be merging the output. Why: Soul scored Muse's integration plan 4.8/10 versus Fable's 7/10. That is fair for the price, but not when you have to merge the result. #model-choice #model-cost #coding-agents
- [34:49](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2089s) Don't give cheap models exploratory, undefined tasks with no docs or SDK. They will hack around gaps or hallucinate the target. Why: Muse first researched the wrong product entirely. Its integration into T3 Code then didn't appear in settings and didn't work. #coding-agents #model-choice #hallucination
- [36:19](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2179s) For real code work, prefer a slower model you can almost certainly merge over repeated attempts with a fast one. Why: Retrying five times with a fast model can still leave a mess. Waiting 2-3x longer for a mergeable result wins. #model-choice #coding-agents #model-speed
- [28:09](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=1689s) Verify hallucination benchmarks against your own runs. Why: Muse scored well on the omniscience/hallucination bench, yet it confidently ran a whole investigation on the wrong product without confirming. #benchmarks #hallucination #model-choice
- [36:49](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2209s) Judge a lab's agent harness on stability and on whether it integrates with existing tools. A closed, standalone CLI limits adoption. Why: Muse's CLI is more stable than Claude Code, but Pi still beats it. Integrations with tools like OpenCode were the right direction, but the CLI being closed source means you can't build on it. #agent-harnesses #developer-tools #coding-agents
- [38:53](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2333s) Cheap fast models work well for code-adjacent analysis such as auditing open PRs into a prioritized, linked list with confidence scores and merge status. Why: Muse reviewed 222 PRs in under 5 minutes for 10 cents on the contributor tier, about $2 at standard pricing. The page was better than other models' versions. #coding-agents #model-cost #developer-tools
- [42:26](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2546s) Consider scheduling a cheap model to run recurring repo audits automatically, such as a daily PR triage. Why: At about 10 cents per full audit, running it every day is trivially affordable and saves review time. #agent-workflows #model-cost #developer-tools
- [43:26](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2606s) Good jobs for very cheap models: generating titles, categorizing items, summarizing reports and digging through logs for signal. Don't use them for unsupervised merges. Why: Similar work with Fable costs tens to hundreds of dollars, versus about 10 cents here. #model-choice #model-cost #ai-products
- [40:24](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2424s) Expect a model to be weaker with tools its lab doesn't use internally. Why: Meta works mostly in its internal Mercurial tooling, so Muse is less trained on GitHub. It struggled to get into the GitHub API before succeeding. #model-choice #developer-tools #coding-agents
- [44:27](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2667s) If you don't already have flat-rate subscriptions to burn, cheap pay-per-token models are the sensible default for miscellaneous work. Why: He only skips models like this because he has Claude Code and Codex accounts he can burn through. #model-cost #usage-limits #model-choice

## Quotes

- [7:38](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=458s) "They're effectively giving out the contributor version for free because they need training data so goddamn badly."
- [32:16](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=1936s) "rate limits on paid per token tiers where I am using it the way it's intended is pretty rough."
- [41:25](https://www.youtube.com/watch?v=-Gj0-EIyx6g&t=2485s) "no one should use this model as their day-to-day coding model."
