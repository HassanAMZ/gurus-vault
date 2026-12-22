---
guru: theo-browne
id: r_dw-1109Ag
title: "My New Favorite Model"
date: 20260903
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 55:06
url: https://www.youtube.com/watch?v=r_dw-1109Ag
transcript: youtube-captions
tags: [model-choice, coding-agents, ai-products, model-cost, usage-limits, agent-harnesses, developer-tools]
---

# My New Favorite Model

[Theo Browne](../../cards/theo-browne.md) · video · 20260903 · 55:06 · [watch](https://www.youtube.com/watch?v=r_dw-1109Ag)

Theo reviews Fable 5.1, Anthropic's new top coding model, after landing about 89 PRs with it in 24 hours. He explains why its 75% cheaper cache reads matter mostly for agentic work, what the benchmarks and official prompting guide say, and which prompt changes the new model needs. He ends with a self-run comparison against Fable 5 and Soul based on his own PR history, and describes handing agents more of the PR lifecycle: audit, fix, babysit reviews, merge.

## Lessons

- [1:00](https://www.youtube.com/watch?v=r_dw-1109Ag&t=60s) Judge a new model by code that actually merges over a real work window, not by quick test prompts or benchmark wins. Why: Opus 5 looked great in light testing and benchmarks but was far worse once its code was being merged. #model-choice #coding-agents
- [4:32](https://www.youtube.com/watch?v=r_dw-1109Ag&t=272s) Fable 5.1 and Mythos 5.1 share the same weights; they differ only in the safeguard filters in front of requests and responses. Why: Anthropic states they are the same model with different levels of safeguards, like a ghost-kitchen rebrand of one restaurant. #model-choice #ai-products
- [6:03](https://www.youtube.com/watch?v=r_dw-1109Ag&t=363s) Fable 5.1 keeps $10/M input and $50/M output pricing but cuts cache reads 75% to $0.25/M, about 25% cheaper on typical workloads and up to 45% on heavy agentic work. Why: Agentic runs are dominated by cached history reads, so the cache-read price drives total cost. #model-cost #coding-agents
- [6:33](https://www.youtube.com/watch?v=r_dw-1109Ag&t=393s) A $200/month Claude Code subscription can deliver roughly $8,000/month of API-equivalent usage if pushed hard. Why: His T3 Code usage tab shows about $16K of equivalent usage spread across a few subscriptions. #model-cost #usage-limits
- [7:03](https://www.youtube.com/watch?v=r_dw-1109Ag&t=423s) Every tool call in an agent loop ends generation and starts a new request, so prompt caching avoids re-ingesting the whole thread hundreds of times per turn. Why: His own data: 42.8B cached vs 710M uncached input tokens; without caching he would have paid about $135K more. #model-cost #agent-harnesses
- [8:35](https://www.youtube.com/watch?v=r_dw-1109Ag&t=515s) After the read discount, cache writes become the biggest cost line in agentic use, so watch writes rather than reads. Why: In his breakdown, cache writes were about $1,200 of $2,000, outputs $500, cache reads $264 and uncached input only $4. #model-cost
- [9:36](https://www.youtube.com/watch?v=r_dw-1109Ag&t=576s) Plain chat or one-shot calls with one or two tool calls see little of the cache savings; caches only live 5 minutes by default, and longer is much pricier. Why: Savings come from repeated history reads within long agentic turns. #model-cost #ai-products
- [10:37](https://www.youtube.com/watch?v=r_dw-1109Ag&t=637s) Companies with zero-data-retention requirements could not use Fable; Anthropic now offers 'enterprise frontier safeguards' that run the checks on your own infrastructure, such as AWS. Why: Mandatory request/response retention pushed enterprise buyers to OpenAI models or kept them on Opus. #ai-products #model-choice
- [11:38](https://www.youtube.com/watch?v=r_dw-1109Ag&t=698s) Safeguard false positives are much lower now; heavy coding use rarely trips them. Why: He drained most of five accounts' limits in 24 hours and hit only one flag; Anthropic claims 60% fewer false positives. #usage-limits #coding-agents
- [13:40](https://www.youtube.com/watch?v=r_dw-1109Ag&t=820s) Default to high effort and try low or medium for many tasks; going beyond high gives little extra. Why: Benchmarks stall after high, and on Cursor Bench the priciest 5.1 run cost $9.64/task vs $17.32 for Fable 5 while scoring higher. #model-choice #model-cost
- [32:36](https://www.youtube.com/watch?v=r_dw-1109Ag&t=1956s) Low effort misses hidden complexity in tasks that seem simple; use medium or higher when there may be a gotcha. Why: In his use, low skipped small complicating details that higher levels more often caught. #model-choice #coding-agents
- [20:19](https://www.youtube.com/watch?v=r_dw-1109Ag&t=1219s) Avoid Fable 5.1 for long one-shot, non-agentic tasks other models can handle; it outputs more tokens and can cost more per task. Why: On Artificial Analysis it used 1.7x the output tokens and cost about 20% more per task than Fable 5, vs $0.95 for Soul. #model-cost #model-choice
- [22:54](https://www.youtube.com/watch?v=r_dw-1109Ag&t=1374s) Pick Anthropic models when factual accuracy matters most and OpenAI models when you want more exploratory problem-solving. Why: Anthropic models top the hallucination-penalizing Omniscience bench, while Soul still leads physics reasoning. #model-choice
- [34:37](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2077s) If your product manages Claude chat history itself, only append to it; editing earlier turns now breaks the thread and drops its reasoning state. Why: It is an anti-distillation change for new accounts that will roll out to all accounts, and it already breaks branching features in other tools. #agent-harnesses #ai-products
- [25:27](https://www.youtube.com/watch?v=r_dw-1109Ag&t=1527s) Use Anthropic's front-end design skill with Fable 5.1 for marketing and landing pages; output without it, or with a 'taste' skill, is much plainer. Why: Side-by-side comparisons on a model-comparison site showed big quality gaps depending on which skill was loaded. #developer-tools #ai-products
- [32:05](https://www.youtube.com/watch?v=r_dw-1109Ag&t=1925s) With a new model, try deleting your whole CLAUDE.md and add rules back only as needed. Why: Behavior shifted enough that old instructions may now suppress things you want. #coding-agents #agent-harnesses
- [33:06](https://www.youtube.com/watch?v=r_dw-1109Ag&t=1986s) Fable 5.1 gives fewer progress updates on long runs; ask for them in plain language and remove old 'hold all findings for the final response' instructions. Why: One of his runs did 60+ tool calls over about 24 minutes with almost no text output. #agent-harnesses #coding-agents
- [35:38](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2138s) If its prose gets dense, add a line like 'Please remove all mannered prose'; also drop old anti-bold and anti-bullet rules, since it now rarely uses them. Why: Per the official guide, 5.1 writes longer sentences with fewer breaks but formats less than earlier models. #coding-agents #ai-products
- [36:09](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2169s) When using it to summarize sources, put a complete example of a correct response in the system prompt so it stops copying passages without quote marks. Why: The official guide notes it reproduces source text unmarked more often. #ai-products
- [36:39](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2199s) For unattended agents, state that the user is not watching: proceed on reversible actions and stop only for destructive actions or real scope changes. Why: Otherwise the model ends turns with 'Shall I?' questions that block autonomous work. #agent-harnesses #coding-agents
- [37:09](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2229s) Tell the model what to preserve in compaction summaries, either in user prompts or in your own system-level compaction. Why: It is especially useful if you run client-side compaction instead of the built-in API. #agent-harnesses
- [37:40](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2260s) Explicitly say what to leave out, such as extra test files or nearby refactors. Why: Fable 5.1 tends to fix adjacent code, extend unrequested behavior and add too many tests, but follows exclusion rules well. #coding-agents
- [39:42](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2382s) Instead of copying review feedback between agents, use a 'takeover' skill: the new agent checks out the PR branch and owns pushing and landing it. Why: Stuck PRs that looped on AI-review feedback for 30+ commits mostly landed once Fable 5.1 took them over. #coding-agents #developer-tools
- [43:16](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2596s) Run a codebase 'slop audit', have the agent plan ordered PRs (deletions first), then spawn sub-agents to file them, babysit review bots and CI, and merge simple wins. Why: On Lakebed this merged 10 PRs across 340 files, deleted 13K lines net and made later agent work smoother; it was safe because prod deploys are manual. #coding-agents #agent-harnesses
- [47:54](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2874s) Compare models with your own PR history: find each model's best 24-hour shipping window and measure merge time, review-bot findings, follow-up commits and PR size. Why: Benchmarks no longer tell the whole story; Opus 5 benched well but was bad in practice. #model-choice #developer-tools
- [49:25](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2965s) In his data, Fable 5.1 produced about 0.4 high-severity review findings per 1K lines vs 2.06 for Fable 5 and 1.02 for Soul, while touching about 11 files per PR vs 4. Why: It completes cross-package changes, and post-PR commits fell from 60+ to 24; Soul still merged faster (about 30 min vs about 50). #model-choice #coding-agents
- [52:30](https://www.youtube.com/watch?v=r_dw-1109Ag&t=3150s) Each model generation lets you hand off one more layer: from tab-complete, to directed file edits, to PR-only review, to agents that find, fix and merge PRs themselves. Why: His trust grew as models became picky enough about readiness that dozens of self-merges have not burned him. #coding-agents #developer-tools
- [54:01](https://www.youtube.com/watch?v=r_dw-1109Ag&t=3241s) Expect to hit usage limits faster with Fable 5.1, because you delegate more and it orchestrates more sub-agents, not because it is less efficient. Why: He burned most of five accounts in a day by letting it go further. #usage-limits #model-cost

## Cases

- [38:40](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2320s) **Agent-based coding app (his own, T3 Code)**: PR-to-thread auto-linking regressed; the model initially claimed no auto-linking existed. → He corrected it with a follow-up. He presents this as the rare case where 5.1 misread his intent, a matter of definitions. #coding-agents
- [40:44](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2444s) **Agent-based coding app (his own, T3 Code)**: PRs stuck in loops of AI-review fixes, growing far beyond scope without shipping. → Hand stuck PRs to Fable 5.1 via a takeover skill so it owns the branch and lands it; nearly all of them merged. #coding-agents #agent-harnesses
- [43:16](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2596s) **Cloud product (his own, Lakebed)**: Accumulated messy code and a 5.8/10 codebase quality score. → Run an audit, let the agent split cleanup into ordered PRs handled by sub-agents that clear CI and review bots and merge; result: 13K lines deleted net and some cases 85-90% faster. #coding-agents #developer-tools

## Quotes

- [4:32](https://www.youtube.com/watch?v=r_dw-1109Ag&t=272s) "Fable and Mythos are the same model. The only difference is what happens when you send a request"
- [45:21](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2721s) "This is work that just wouldn't have happened if I had to be more hands-on."
- [47:24](https://www.youtube.com/watch?v=r_dw-1109Ag&t=2844s) "Benchmarks don't tell even close to the whole story anymore."
