---
guru: theo-browne
id: 7IewbRdaBWI
title: "Fable is Mythos, and it is really good."
date: 20260611
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 32:53
url: https://www.youtube.com/watch?v=7IewbRdaBWI
transcript: youtube-captions
tags: [usage-limits, model-cost, model-choice, benchmarks, coding-agents, typescript, agent-harnesses, developer-tools, ai-products]
---

# Fable is Mythos, and it is really good.

[Theo Browne](../../cards/theo-browne.md) · video · 20260611 · 32:53 · [watch](https://www.youtube.com/watch?v=7IewbRdaBWI)

Theo reviews Anthropic's Fable 5, the publicly available version of Mythos 5 with safety safeguards added, after about $2,000 of inference in 24 hours. He covers which benchmarks to trust, the pricing and usage-limit math, refusals, silent nerfing and the mandatory 30-day data retention, and how the model handles real ports, audits and team projects. He argues its higher ceiling and taste mean teams should hand it bigger, vaguer tasks while the $200/month subscription is heavily subsidized.

## Lessons

- [0:30](https://www.youtube.com/watch?v=7IewbRdaBWI&t=30s) A $200/month Claude subscription can deliver thousands of dollars of inference, enough to max the 5-hour limits on two accounts at once. Why: He logged about $2,000 of inference in 24 hours and upgraded his whole team to the $200 plan to keep building. #usage-limits #model-cost
- [3:34](https://www.youtube.com/watch?v=7IewbRdaBWI&t=214s) Check whether a benchmark score came from the restricted model you can actually use or from the unrestricted internal one. Why: Fable's refusals cut Terminal Bench by about 20 points versus the same run on Mythos, so headline 'Mythos 5/Fable 5' scores overstate what you get. #model-choice #benchmarks
- [4:05](https://www.youtube.com/watch?v=7IewbRdaBWI&t=245s) Discount SWE-Bench Pro results for big new models. Why: The bench replays old merged PRs from their descriptions, and a model with huge training data can recreate them from memory. #benchmarks #coding-agents
- [6:39](https://www.youtube.com/watch?v=7IewbRdaBWI&t=399s) Sanity-check a benchmark by whether scores rise steadily with reasoning effort; random swings suggest noise. Why: On Frontier Code, Opus 4.8 scored higher on minimal than on low, jumped on high, then dropped on max, which looked like a random number generator to him. #benchmarks #model-choice
- [7:41](https://www.youtube.com/watch?v=7IewbRdaBWI&t=461s) Judge model cost per finished task, not per token. Why: On Deep SWE, Fable beat all Opus scores with fewer dollars spent despite costing double per token, because it uses far fewer tokens. #model-cost #model-choice
- [8:12](https://www.youtube.com/watch?v=7IewbRdaBWI&t=492s) Fable/Mythos cost $10 per million input tokens and $50 per million output, and Mythos access in Claude Code subscriptions is time-limited. Why: That is double Opus's price, so limits burn faster. Mythos is included only until June 22, and Fable's inclusion changes on June 23 unless capacity allows an extension. #model-cost #usage-limits
- [12:20](https://www.youtube.com/watch?v=7IewbRdaBWI&t=740s) When you hit subscription limits on a heavy model, buy another subscription rather than switching to usage-based billing. Why: Usage billing spent $100 in about 8 minutes, while a second sub ran for about 2 hours before maxing its 5-hour session. #usage-limits #model-cost
- [12:52](https://www.youtube.com/watch?v=7IewbRdaBWI&t=772s) Plan capacity on roughly four fully maxed 5-hour sessions per week on the $200 plan. Why: His rough math on a fresh account: one maxed 5-hour session uses about 25% of the weekly limit. #usage-limits
- [9:44](https://www.youtube.com/watch?v=7IewbRdaBWI&t=584s) Expect big legacy modernizations to take several rounds of pasting errors back to the model, not a one-shot. Why: His 2021 ping.gg codebase became a working 15,000-line change after about four turns of screenshotting errors into the model. #coding-agents #typescript
- [10:46](https://www.youtube.com/watch?v=7IewbRdaBWI&t=646s) Your global agent instructions quietly steer stack choices, and full stack swaps still break core features. Why: It picked Clerk for auth from his global system prompt without being asked. The TanStack Start, Convex and Clerk port broke most core functionality and added UI regressions. #agent-harnesses #typescript #coding-agents
- [13:52](https://www.youtube.com/watch?v=7IewbRdaBWI&t=832s) Tell the agent how your environments and branches map to deploys before asking it to audit. Why: It assumed main mapped to production, flagged staging-only fields as broken releases and kept insisting on a fix even after being corrected. #coding-agents #developer-tools
- [15:25](https://www.youtube.com/watch?v=7IewbRdaBWI&t=925s) Do sensitive or borderline work in Claude Code rather than the Claude.ai app. Why: He got about one refusal in Claude Code but many on the web. An SEO-for-agents question was treated as manipulation and routed to Opus 4.8 until he proved he owned the site. #ai-products #model-choice
- [16:25](https://www.youtube.com/watch?v=7IewbRdaBWI&t=985s) Fable is silently weakened for some work, such as building your own LLMs, with no fallback notice. Why: Anthropic limits it through prompt modification, steering vectors and fine-tuning without telling you, so you pay full price for a dumber model. #ai-products #model-choice
- [17:26](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1046s) Measure fallback and refusal rates yourself instead of trusting the vendor's figures. Why: Anthropic claims under 5% of sessions fall back to Opus, but Artificial Analysis saw fallback in 8% of tasks, and another bench recorded refusals on 33% of questions. #benchmarks #ai-products
- [18:57](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1137s) Fable's UI output is good enough to use as a design starting point. Why: He found its designs less templated and less obviously AI-generated than Opus's, which relied on built-in templates that got stale. #coding-agents #ai-products
- [22:01](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1321s) Use the model to analyze your own result data, and cross-check with a second model. Why: It found SkateBench is really two benchmarks driven by two near-unsolvable naming problems. GPT 5.5, given the same prompt and data, found nothing as useful. #model-choice #ai-products
- [24:31](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1471s) Using Fable means 30-day data retention for all traffic, even under zero-retention agreements, so check compliance first. Why: Retention is mandatory for Fable 5, which can break company policy or the law for sensitive data, despite Anthropic's training and privacy promises. #ai-products #model-choice
- [26:03](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1563s) Use the model as a reviewer to simplify and improve code you already wrote. Why: He finds its code closer to merge-ready, with more taste, like an engineer with more years of experience. #coding-agents #developer-tools
- [27:36](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1656s) Be wary of agents prompting themselves, though built-in workflow features are becoming worth the token burn. Why: He finds agent-written prompts bad, but Claude Code workflows and ultra code produced working results often enough to push him further. #agent-harnesses #coding-agents
- [28:06](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1686s) Give it vague exploratory goals, such as finding ways to make something faster, and let it test and validate before reporting back. Why: Older models needed him in the loop. This one synthesized ideas, tested them and returned results with little steering. #coding-agents
- [28:37](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1717s) Have the agent write fuzzers and test beds to check its own big changes. Why: Self-written fuzzers found several issues in his Lakebed database architecture overhaul. #coding-agents #developer-tools
- [30:09](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1809s) Aim for problems five times harder and find where the model fails, rather than settling for 5% gains. Why: Learn the failure line, then give it tools to unblock itself, such as browser computer use for debugging, fuzzers and test beds. #coding-agents #agent-harnesses
- [30:39](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1839s) Clear a stale PR backlog by having the agent make a worktree per PR and recommend update, rewrite or discard. Why: He cleaned up a large backlog of PRs in an hour or two this way. #coding-agents #developer-tools
- [31:10](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1870s) Use the subsidized subscription window to run many parallel attempts and keep only the mergeable ones. Why: $200 on 10 PRs with three mergeable beats $1,000 of API spend on one PR you cannot merge. #model-cost #usage-limits
- [32:10](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1930s) Do not lock in on today's pricing for frontier-level models. Why: He expects prices for models this smart to drop as competition ramps up. #model-cost

## Quotes

- [26:35](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1595s) "It just has more taste."
- [28:37](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1717s) "I'm not saying old models couldn't do this before. I'm saying I didn't trust them to do this before."
- [31:40](https://www.youtube.com/watch?v=7IewbRdaBWI&t=1900s) "you spend 200 dollars on 10 PRs, three of which you can merge."
