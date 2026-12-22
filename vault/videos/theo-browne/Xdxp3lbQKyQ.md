---
guru: theo-browne
id: Xdxp3lbQKyQ
title: "Ox Alpha is INSANE"
date: 20260827
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 43:14
url: https://www.youtube.com/watch?v=Xdxp3lbQKyQ
transcript: youtube-captions
tags: [model-choice, model-cost, benchmarks, coding-agents, evaluation, agent-harnesses, developer-tools, usage-limits, ai-products, prompting]
---

# Ox Alpha is INSANE

[Theo Browne](../../cards/theo-browne.md) · video · 20260827 · 43:14 · [watch](https://www.youtube.com/watch?v=Xdxp3lbQKyQ)

Theo reviews GLM 5.3 Flash, a model first released anonymously as 'Aux Alpha'. He argues that a model's 'behavior' (following instructions, staying on task, accepting new steering, unblocking itself) is separate from its raw intelligence. A small, cheap, well-behaved model can do real agentic work, such as auditing 1,000+ pull requests, for cents. He also covers token efficiency, provider speed and price differences, why vision is a must-have for cheap utility models, and how he ranks models by the unique value they offer rather than by how smart they are.

## Lessons

- [1:32](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=92s) Treat early leaderboard numbers for a new model with suspicion, but test it yourself: a small 'flash' model can match frontier models like Opus 4.8 on everyday work at 1/10 to 1/100 the price. Why: A colleague's public-subset bench showed an inflated 80%. Theo calls the numbers misleading, yet the model still became one of his most-used. #model-choice #model-cost #benchmarks
- [4:34](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=274s) Make your first test of any new model a real task on existing work, e.g. 'prioritize all open PRs by ease of merge and user value'. Why: It exercises tool use, GitHub access and judgment on work you already understand, so the output is easy to grade. #model-choice #coding-agents #evaluation
- [5:04](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=304s) Expect models to work best in the harness they were RL-trained on. A model not tuned for your harness may fail some tool calls, but a good one falls back to plain shell commands and keeps working. Why: GLM 5.3 Flash's file-system MCP read failed inside Codex, and it switched to commands without derailing. #agent-harnesses #coding-agents
- [5:35](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=335s) Test mid-task steering: while the agent is deep in a task, add a filter or a new output format and check that it keeps going. Why: Many open-weight agentic models acknowledge the new instruction, send a stop signal and wait to be told to resume. #coding-agents #model-choice #evaluation
- [7:37](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=457s) Value agents that debug their own workflow. When sub-agent delegation kept failing, the good model noticed the pattern and did the audit directly instead of waiting. Why: Three of six sub-agents hit auth failures. The model recovered and finished a review of hundreds of PRs in about 20 minutes. #coding-agents #agent-harnesses
- [8:39](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=519s) Judge models on small output details, such as giving clickable PR links instead of bare numbers. They save follow-up prompts at scale. Why: Even frontier models often output only PR numbers, so he has to ask for a redo. #model-choice #developer-tools
- [12:45](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=765s) If your product exposes low/medium/high/extra-high reasoning selectors, expect many users to always pick the most expensive option, burn their usage, then complain. Most would be fine on a cheaper model. Why: This happened far more than expected on T3 Chat. #usage-limits #ai-products #model-cost
- [14:17](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=857s) Don't sort models by topic (math model, front-end model). Rate them on two axes instead: intelligence (baked-in knowledge) and behavior (how well they apply what they're told) (*Intelligence vs. Behavior*). Why: Topic buckets don't hold up. The two-axis view explains why huge knowledgeable models can be poor agents and small ones can be great. #model-choice #coding-agents
- [15:19](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=919s) A model must clear a minimum behavior floor before its intelligence is useful for agentic coding (*Intelligence vs. Behavior*). Why: GPT-4.5 had huge knowledge but no agentic ability. Gemini 3.1 Pro scores 95-97% on his Skatebench (others top out at 88%), yet when told to fix code it loses track and tries to rebuild the codebase. #model-choice #coding-agents
- [17:54](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1074s) Define 'behavior' concretely by four checks: does it stay on task, absorb newly inserted instructions, unblock itself, and avoid going off the rails? (*Intelligence vs. Behavior*). Why: He credits heavy RL post-training in provisioned environments where the model does real work. #coding-agents #agent-harnesses
- [18:54](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1134s) With a well-behaved model, check your prompt's scope carefully, because it will do literally what you asked. Why: He asked for 'all open PRs in the repo' when he meant only his own, and the model correctly audited everything. #coding-agents #prompting
- [22:26](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1346s) Ask the agent to calculate its own run cost from input, output and cached tokens, and make sure cache pricing is included. Why: The first estimate was 50 cents. With caching it was 12 cents for about 6B input tokens (mostly cached) and 300k output tokens, auditing 1,000+ PRs. A similar run on Fable for only his own PRs cost over $100. #model-cost #coding-agents
- [22:26](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1346s) Very cheap, well-behaved models make recurring background agents viable, e.g. a bot that scans PRs every 3 hours and pings you when one is ready to merge. Why: At about 12 cents per full audit, frequent runs are effectively free, and the test run surfaced a real performance-fix PR he would have missed. #coding-agents #model-cost #developer-tools
- [22:56](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1376s) Recheck flat monthly subscriptions against pay-per-token pricing when cheap models arrive. Why: He considers cancelling his $80/month Z.ai plan and using OpenRouter instead, because per-token costs round to zero. #model-cost #usage-limits
- [10:41](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=641s) Compare hosting providers for the same open-weight model on speed and price before routing traffic to one. Why: Base 10 served it at about 114 tokens/sec while Z.ai degraded to 33 TPS and 4.4s time-to-first-token under load. Discounted pricing was 7.5¢ per million input and 25¢ per million output tokens. #model-cost #developer-tools #model-choice
- [23:57](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1437s) For cheap utility models (checking web pages, one-off questions, codebase audits), require vision and long-task focus. Without them the model is useless for many jobs. Why: DeepSeek V4 Flash lacks vision in its open weights and gets distracted on longer runs, so he replaces it entirely. #model-choice #ai-products
- [25:57](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1557s) Check whether a model's pricing jumps past a context-length threshold. Architectures with sparse plus linear attention can keep long-context price flat. Why: GLM 5.3 Flash costs the same regardless of context size thanks to its hybrid attention. #model-cost #model-choice
- [27:00](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1620s) Read cost-vs-intelligence charts carefully, because log-scale cost axes make small price gaps look big (*Pareto frontier (cost vs intelligence)*). Why: 9¢ vs 5¢ per task against Luna looks like a wide gap on the chart but is only 4 cents. #model-cost #benchmarks
- [27:31](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1651s) AI isn't getting more expensive overall. Higher intelligence costs more, while the price of a fixed level of capability keeps falling fast. Why: A flash model now matches Opus 4.8 / Terra-class results at under a tenth of the price. #model-cost #model-choice
- [31:36](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1896s) Weigh token efficiency even when per-token prices are tiny, because more tokens means slower tasks and faster context exhaustion. Why: GLM 5.3 Flash averages about 47k tokens per task versus 20k for Luna max. Bloated runs are less likely to finish before the context fills. #model-cost #coding-agents
- [33:42](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=2022s) To get decent UI and copy from a cheap model, give it a design or taste skill markdown file that forces better design choices. Why: On a design bench, its default output was generic Tailwind-template style, while the skill-guided versions were among the best he had seen. #coding-agents #developer-tools
- [40:46](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=2446s) Rank models by the unique value they bring, not raw smarts. A few models (Fable, Soul, GLM 5.3 Flash) can make the rest redundant (*Tier list by unique value*). Why: 5.3 Flash isn't smarter than K3 or Opus 5, but it covers the cheap, well-behaved niche, so DeepSeek V4 Flash drops a tier. #model-choice
- [41:16](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=2476s) Watch for hidden data-sharing tradeoffs in cheap pricing tiers, and prefer open weights when privacy matters. Why: Muse Spark is cheap only on the contributor tier where you give away your code, and about 10x pricier otherwise. GLM 5.3 Flash is similarly priced and can be self-hosted. #model-cost #model-choice

## Quotes

- [16:21](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=981s) "Behavior models are the ones that apply what they're told to the best."
- [23:26](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1406s) "it will solve easy problems comically cheaper and it will do real agentic work for you"
- [30:34](https://www.youtube.com/watch?v=Xdxp3lbQKyQ&t=1834s) "is the first small cheap model that I've used that is just a pleasure to use."
