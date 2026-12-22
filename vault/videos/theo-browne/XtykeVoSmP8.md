---
guru: theo-browne
id: XtykeVoSmP8
title: "I think I figured it out"
date: 20261113
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 42:19
url: https://www.youtube.com/watch?v=XtykeVoSmP8
transcript: youtube-captions
tags: [model-choice, coding-agents, model-cost, usage-limits, agent-harnesses, developer-tools, typescript]
---

# I think I figured it out

[Theo Browne](../../cards/theo-browne.md) · video · 20261113 · 42:19 · [watch](https://www.youtube.com/watch?v=XtykeVoSmP8)

Theo argues that for coding work only two models are worth using right now, Opus 55 and Fable 52, and that a Claude subscription is the cheapest way to get tokens even on a tight budget. He covers effort levels, subscription limits, speed and the weak value of Sonnet and Haiku. His main frame: Opus is a meticulous 'teacher's pet' suited to verifiable, high-risk work, while Fable is a clever, lazier reviewer that finds unconventional fixes and tells you when code is good enough to ship.

## Lessons

- [1:01](https://www.youtube.com/watch?v=XtykeVoSmP8&t=61s) For day-to-day coding, narrow the model choice to Opus 55 or Fable 52 and ignore the rest unless you have a very specific reason. Why: He says every other current model is worse value or capability for real-world code, so considering them is 'cope'. #model-choice #coding-agents
- [3:03](https://www.youtube.com/watch?v=XtykeVoSmP8&t=183s) On a tight budget, buy the most expensive Claude subscription you can afford instead of paying per token for cheaper models. Why: Subscription subsidies mean a $100 Claude sub yields about $3-5k of API-equivalent usage, more than $300 spent on any other model. #model-cost #usage-limits
- [4:04](https://www.youtube.com/watch?v=XtykeVoSmP8&t=244s) Compare models on cost per task under the subscription you would actually pay for, not raw API price. Why: Priced against subs, Opus dominates the chart and the only open-weight model on the Pareto line is DeepSeek V41 Flash; MiniMax M31 costs more than Opus 55 on max. #model-cost #model-choice
- [7:37](https://www.youtube.com/watch?v=XtykeVoSmP8&t=457s) Run Opus 55 at high effort by default; medium and xhigh are fine, while low and max are not worth using. Why: Medium ends its turn a bit too early and skips checks. Max forces long thinking even on simple tasks, and Fable 52 consistently scores worse on max than on xhigh. #model-choice #coding-agents
- [9:42](https://www.youtube.com/watch?v=XtykeVoSmP8&t=582s) If medium effort handles everything you give it, give the agent bigger, bolder tasks. Why: Never hitting a limit means you are under-asking, not that medium is enough. #coding-agents
- [10:13](https://www.youtube.com/watch?v=XtykeVoSmP8&t=613s) Don't pick Sonnet 55 in the model picker; at most, use it as a scoped tool your agents call. Why: Without a clear path Sonnet emits huge numbers of output tokens: about $10 per task on max, and $49 at xhigh versus $65 for Opus. It is cheaper but worse and roughly comparable in cost. #model-choice #model-cost
- [11:13](https://www.youtube.com/watch?v=XtykeVoSmP8&t=673s) Use Haiku for bulk pattern-matching jobs, such as scanning every file for a bad pattern you can't detect programmatically, never for writing code or sub-agent side tasks. Why: It is fast and cheap enough to sweep large data, but not good enough to trust with code changes. #model-choice #agent-harnesses
- [12:14](https://www.youtube.com/watch?v=XtykeVoSmP8&t=734s) Once you are past high effort, try the next bigger model at lower effort instead of raising effort again. Why: He endorses the article's point that one more effort level can cost as much as a bigger model. #model-cost #model-choice
- [13:16](https://www.youtube.com/watch?v=XtykeVoSmP8&t=796s) Reserve Opus xhigh for paranoid, check-everything work: Windows development, mining large log sets for hidden errors with replay harnesses, and exploratory PRs. Why: Higher effort mainly buys more self-checking and tool calls, which pays off where many extra verifications matter. #coding-agents #developer-tools
- [15:48](https://www.youtube.com/watch?v=XtykeVoSmP8&t=948s) Opus 55 can orchestrate many sub-agents on huge migrations; you don't need Fable to be the commander. Why: He rewrote a whole compiler from scratch in Rust with Opus as both orchestrator and implementer without real problems. #agent-harnesses #coding-agents
- [16:49](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1009s) Budget Fable separately on the $200 Claude plan: it can use at most half the weekly limit, which works out to under a quarter of the Opus volume. Why: Half the weekly limit buys about $3k/month of Fable versus about $14k of pure Opus, so API cost-per-task comparisons understate Fable's real cost. #usage-limits #model-cost
- [19:28](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1168s) Don't choose between Opus and Fable on speed; they run at about the same throughput. Why: He measures Fable 52 at about 106 tokens/s versus about 112 for Opus 55; Sonnet is about 145, Haiku about 255, and Gemini 4 Carbon is 60-70 with about 10 seconds to start. #model-choice #developer-tools
- [22:01](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1321s) Watch Opus for spec bloat and feature creep; it won't stop unless explicitly told to (*Teacher's pet vs smart kid in the back*). Why: Opus is eager to please and rarely challenges the task, so it keeps expanding scope. #coding-agents
- [23:02](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1382s) For long autonomous runs, favor Anthropic models over OpenAI ones because they stay coherent. Why: After tens of millions of tokens and repeated compaction, Opus and Fable still stay on goal and explain themselves in plain English; he says OpenAI models drift and become unreadable. #coding-agents #agent-harnesses
- [23:32](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1412s) Add a line to prompts inviting Opus to push back: do it if it's a good idea, otherwise suggest something else. Why: This one change meaningfully improved his outputs, though Opus's alternative suggestions are sometimes worse. #coding-agents
- [27:05](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1625s) Use Opus when the model must absorb every detail of the task before acting, and Fable when a clever shortcut is more valuable than exhaustiveness (*Teacher's pet vs smart kid in the back*). Why: Opus would pass the 'read all instructions first' test that Fable fails; Fable is lazier but finds genius workarounds. #model-choice
- [30:05](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1805s) Pair the models: have Opus build a thorough repro and test environment, then have Fable verify it, probe the edges and propose fixes. Why: On T3 Code's long-running threads, Opus built the repro but missed an unresolved to-do list dragging the full history along. Fable spotted it immediately, and the fix cut data sent over the wire by about 150x. #coding-agents #model-choice
- [31:06](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1866s) Put limits on automated review-and-fix loops so Opus doesn't apply every nitpick. Why: Opus applies all feedback regardless of quality, so a 30-line PR can grow to 1,000+ lines. #agent-harnesses #coding-agents
- [32:43](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1963s) Use Opus like a veteran nitpicking reviewer for high-risk changes that must be perfect, and Fable like a seasoned newcomer when you want to ship (*Allen vs Brad reviewer analogy*). Why: Opus dies on the hill of nitpicks and edge cases; Fable glances for risks that are hard to fix later and approves the rest. #model-choice #coding-agents
- [35:46](https://www.youtube.com/watch?v=XtykeVoSmP8&t=2146s) Simple split: provable, verifiable work you can hill-climb (e.g. a TypeScript-to-Rust rewrite) goes to Opus; work needing taste, creativity or exploration goes to Fable (*Provable vs unprovable*). Why: Anything that can be settled by research and testing, Opus finds; novel visuals or clever infrastructure savings are where Fable shines. #model-choice #typescript
- [37:18](https://www.youtube.com/watch?v=XtykeVoSmP8&t=2238s) Default to Opus and switch only when you want more; sometimes rerun a failed Fable prompt on Opus. Why: He has had cases where Fable missed and the identical prompt on Opus succeeded. #model-choice
- [38:19](https://www.youtube.com/watch?v=XtykeVoSmP8&t=2299s) Switch to Fable when Opus's candidate solutions are too similar or too safe, not only when Opus can't solve the problem. Why: Opus regresses to the mean by design, while Fable gives a wider variety of options. #model-choice
- [39:20](https://www.youtube.com/watch?v=XtykeVoSmP8&t=2360s) For stuck branches where Opus keeps running in circles, ask Fable to audit the work and say what actually needs doing, then merge. Why: Fable is smarter and also willing to call 'good enough'. Everything it has approved so far was in fact safe to merge. #coding-agents #developer-tools
- [40:21](https://www.youtube.com/watch?v=XtykeVoSmP8&t=2421s) Audit what a reviewer model actually missed before trusting eval scores, especially when another strict model is the judge. Why: Fable scored below Sonnet and Opus on his code-review evals, partly because the 61 Soul judge penalizes any miss, but the issues it skipped didn't matter. #model-choice #developer-tools

## Quotes

- [23:32](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1412s) "If you think this is a good idea, do it. Otherwise, suggest something else."
- [25:04](https://www.youtube.com/watch?v=XtykeVoSmP8&t=1504s) "The teacher's pet is never the smartest person in the classroom."
- [36:46](https://www.youtube.com/watch?v=XtykeVoSmP8&t=2206s) "You can just use Opus until you want more from Opus."
