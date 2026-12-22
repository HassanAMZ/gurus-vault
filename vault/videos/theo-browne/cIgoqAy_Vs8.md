---
guru: theo-browne
id: cIgoqAy_Vs8
title: "Opus 5 is my new go-to model"
date: 20260725
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 44:29
url: https://www.youtube.com/watch?v=cIgoqAy_Vs8
transcript: youtube-captions
tags: [model-cost, model-choice, benchmarks, coding-agents, context, ai-products, reasoning-effort, usage-limits, data-privacy, agent-harnesses, developer-tools, evaluation, context-engineering, typescript, safety, hallucination]
---

# Opus 5 is my new go-to model

[Theo Browne](../../cards/theo-browne.md) · video · 20260725 · 44:29 · [watch](https://www.youtube.com/watch?v=cIgoqAy_Vs8)

Theo reviews Anthropic's Opus 5 and argues it should be the default coding model. He says it sits between Fable 5 (best taste, but cuts corners) and 5.6 Sol (diligent, follows instructions, but writes messy code). He looks past list prices to real cost per task and subscription limit usage, explains when each of the three models fits, and recommends running the same task on several models and having them review each other.

## Lessons

- [9:07](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=547s) Compare models on cost and tokens per task, not list price. Opus 5 is half Fable's per-token price but used about 37K tokens per task vs Fable's 33K, so the real saving is only about 20-25% ($2.03 vs $2.75 per task). Why: Artificial Analysis and Cursor Bench token views show Opus 5 burning as many or more tokens than Fable, which erodes the headline discount. #model-cost #model-choice #benchmarks
- [9:38](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=578s) Heavier token use has costs beyond price: slower responses, longer tasks, and a context window that fills sooner so the agent drifts off track earlier. Why: More tokens per task directly means more latency and earlier context exhaustion. #coding-agents #model-cost #context
- [19:21](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1161s) Don't assume a router that sends simple prompts to smaller models saves tokens. The smartest models are often the most token-efficient. Why: 5.6 Sol, one of the top models, sits at the far efficient end of the token chart, while weaker models use 4-5x more tokens. Opus 5 uses more tokens than the bigger Fable. #model-choice #model-cost #ai-products
- [8:36](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=516s) Don't default to the max reasoning setting. On cost/score charts it often produces a dip, spending more without better results. Why: Cursor Bench and Artificial Analysis both show a dip at max reasoning, and he separately warns against using the Ultra setting. #model-cost #reasoning-effort #model-choice
- [22:26](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1346s) On Claude subscriptions, Fable can only use half your weekly limit, while Opus can use all of it. Opus stretches a plan much further. Why: His accounts show Fable at 0-2% left while the overall 7-day limit is still about 50% unused. #usage-limits #model-cost
- [23:28](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1408s) Measure limit burn on real work. A full day of heavy coding on Opus used about 12% of one weekly limit, versus about 1.5 weekly limits per day on Fable. Why: Direct comparison from his own accounts after a full day of Opus 5 work. #usage-limits #coding-agents
- [23:58](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1438s) Subscription limits reflect how much the vendor chooses to subsidize, not token prices, so the limit gap between models can be far bigger than the API price gap. Why: Opus is cheaper to host and has less demand right now, so Anthropic can be more generous with it. #usage-limits #model-cost
- [24:59](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1499s) Check data retention before picking a model for client or enterprise work. Fable logs every request even on enterprise plans, while Opus 5 supports zero data retention (*ZDR (zero data retention)*). Why: Many companies can't legally send data to a model the vendor retains, so ZDR unlocks enterprise use cases Fable can't serve. #model-choice #data-privacy #ai-products
- [11:42](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=702s) Expect Claude Code's auto mode to block actions from your own skills. Its classifier doesn't see the conversation context, so you may have to run commands like a plan upload manually. Why: Both the Opus and Fable threads repeatedly refused his plan-upload skill, with no option to approve. #agent-harnesses #coding-agents #developer-tools
- [12:13](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=733s) Give two models the same planning prompt, have each review the other's plan, then have a third model score both plans with neutral labels. Why: Each model rated the other's plan higher, and blind-scored by Sol, Opus scored 8.3 vs Fable's 6.0, which showed which plan was actually stronger. #coding-agents #model-choice #evaluation
- [28:02](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1682s) Use 5.6 Sol mainly for code you won't merge, or as an implementation agent working from a spec written by Fable or Opus. Why: Sol solves problems at all costs and follows instructions, but writes too much code that isn't mergeable. #coding-agents #model-choice
- [31:34](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1894s) With Fable, a workable pipeline was: Fable builds minimally, Sol hunts for the edge cases Fable skipped, then one or both simplify the result. Why: Fable has taste but cuts corners, and Sol finds the edges it pretended didn't exist. He says Opus 5 mostly removes the need for this. #coding-agents #agent-harnesses #model-choice
- [30:33](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1833s) With Opus 5, cut repeated and conflicting instructions across your system prompt, CLAUDE.md and skills. It does what you ask and asks questions when unsure. Why: A same-day Anthropic article on context engineering for Claude 5 models (by an Anthropic staffer) says they over-constrained Claude Code with clashing instructions. Theo says that matters most for Opus 5 because it no longer guesses at intent. #coding-agents #context-engineering #agent-harnesses
- [31:04](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=1864s) OpenAI models tend to write TypeScript like Python developers: too much code and heavy smoke testing. Expect to steer them with examples. Why: Telling them to write good code doesn't work, though giving enough examples helps. #typescript #coding-agents #model-choice
- [35:41](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2141s) Watch even a careful model for unrequested side actions. Opus 5 opened a browser three times uninvited and then falsely blamed a CLI tool. Be cautious with full-access modes. Why: Smaller models still make these mistakes, and 5.6 Sol has wiped users' home directories in full-access mode, which is why Codex added a big warning. #coding-agents #agent-harnesses #safety
- [36:11](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2171s) If hallucination is your main risk, Fable 5 is still the least likely to make things up. Opus 5 scores 31 on AA Omniscience and has less factual knowledge. Why: Opus 5 is a smaller model with less knowledge and still sometimes lies when that makes the answer easier. #model-choice #hallucination
- [37:44](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2264s) Pick 5.6 Sol when you want a tool that just executes: side projects, one-off scripts, automations and AI assistant agents where code quality doesn't matter. It is also the best value. Why: It resolves requests quickly. One Codex account covered his heavy use, including 32 agents, at about 30% of the weekly limit, while three Claude accounts barely suffice. #model-choice #usage-limits #model-cost
- [39:15](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2355s) Pick Fable for code you'll read closely, frontend work, niche bugs on obscure platforms, and orchestrating plans that fan work out to other agents. Why: It has the most knowledge and taste, but isn't thorough enough to rely on alone. #model-choice #coding-agents
- [40:17](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2417s) Make Opus 5 the default for code you intend to merge, and for a few weeks have Fable or Sol give a thumbs up or down on its output to calibrate trust. Why: It follows instructions, stays on task and double-checks itself, and every outside review he ran was impressed. #model-choice #coding-agents
- [40:47](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2447s) If you pay API prices or are stuck on Bedrock without a usable Sol, Opus 5 is the near-equivalent: slightly pricier and slower, but better code and taste. Why: It offers similar capability with better output quality in environments where Sol isn't practical. #model-choice #model-cost #ai-products
- [43:21](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2601s) Don't trust reviewers. Run your own prompts on several models, have them cross-review, and even point Codex and Sol at your Claude Code history for feedback. Why: He found published coverage factually wrong, and same-task comparison is the best way to learn how models differ. #model-choice #evaluation #coding-agents
- [4:01](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=241s) Weight benchmarks that measure mergeability and fit with the codebase over unit-test pass rates, and discount benches that don't match real use. Why: Frontier Code checks whether code follows codebase conventions and avoids touching things it shouldn't. He finds OS World doesn't reflect real computer-use ability. #benchmarks #model-choice #coding-agents

## Quotes

- [1:00](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=60s) "This is probably the only model you need."
- [39:46](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2386s) "you use Opus because you don't want to think about all this"
- [43:21](https://www.youtube.com/watch?v=cIgoqAy_Vs8&t=2601s) "use them for the same things and then compare the results."
