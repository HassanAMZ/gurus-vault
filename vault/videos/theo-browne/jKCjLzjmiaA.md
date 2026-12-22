---
guru: theo-browne
id: jKCjLzjmiaA
title: "Well This Was Unexpected..."
date: 20260830
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 27:05
url: https://www.youtube.com/watch?v=jKCjLzjmiaA
transcript: youtube-captions
tags: [model-choice, ai-products, vendor-risk, model-cost, usage-limits, coding-agents, data, metrics, agent-harnesses, developer-tools, communications]
---

# Well This Was Unexpected...

[Theo Browne](../../cards/theo-browne.md) · video · 20260830 · 27:05 · [watch](https://www.youtube.com/watch?v=jKCjLzjmiaA)

Theo breaks down OpenAI's decision to cut Cursor off from OpenAI models by November 12 after SpaceX acquired Cursor, citing distillation and terms-of-service fears around its upcoming Astra model. He uses the story to teach how vendor access, subsidized lab subscriptions and token-efficiency metrics actually work. His advice is to subscribe directly to the labs, use an open harness UI, and avoid depending on model access routed through intermediaries.

## Lessons

- [8:44](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=524s) Access to third-party models can disappear after an acquisition or a competitor tie-up. Labs have repeatedly cut off parties they suspect of distilling their models (Windsurf, xAI, OpenAI itself). Why: He lists precedents: Anthropic blocked Windsurf over a rumored OpenAI deal, blocked xAI via Cursor, and revoked OpenAI's API access. #model-choice #ai-products #vendor-risk
- [12:17](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=737s) Custom enterprise contracts with labs can include a short cancellation window after a change of control. Read your contract for that clause and plan for the notice period. Why: OpenAI used exactly that clause, giving maximum notice but withholding future models like Astra. #vendor-risk #ai-products #model-cost
- [7:41](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=461s) Direct lab subscriptions are far more subsidized than negotiated API deals. A $200/month Codex plan can yield roughly $8k of inference. Why: He estimates big resellers like Cursor get only a 20-30% discount, versus 80-95% effective savings through subscriptions. #model-cost #usage-limits #coding-agents
- [13:20](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=800s) A reseller of model access gets paid by customers and also keeps their outputs as training data unless users opt out. That data is a strategic asset, and a threat to the model provider. Why: He says Cursor's usage data powered its Composer models and, after the acquisition, helped improve Grok. #ai-products #model-choice #data
- [18:24](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1104s) When reporting model usage share, state the metric: users, prompts, code written or tokens. Token counts make token-efficient models look smaller than they are. Why: He argues Cursor's '5% of traffic' claim is likely tokens, and a 3x token-efficiency gap would make it closer to 15%. #model-choice #metrics #ai-products
- [19:25](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1165s) Compare models on tokens and cost per task, not just benchmark score. A slightly lower-scoring model can be 3x cheaper per task. Why: Artificial Analysis shows Soul at about 17k tokens per task versus Fable at 36k. Cursor Bench shows 28k vs 103k tokens for 67.2% vs 70.5%. Cost is under $1 vs over $3 per run. #model-cost #model-choice #coding-agents
- [18:55](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1135s) Pick models by what actually lands code in real projects, not only by leaderboard rank. Theo still prefers Fable 5 for shipping code despite its cost. Why: In his day-to-day use the quality gap between Fable and Soul feels larger than the benchmarks show. #model-choice #coding-agents
- [21:58](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1318s) Don't expect one all-in-one subscription to give frontier models at good rates. Subscribe directly to each lab for heavy coding-agent use. Why: Rumored 70-90% lab inference margins let labs serve the same prompt far cheaper than resellers like T3 Chat can. #model-cost #usage-limits #ai-products
- [22:58](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1378s) Falling back to non-frontier models (e.g. Grok 4.5/4.6) is workable for many coding tasks. Expect to split up the work, route it and audit the output yourself. Why: Frontier models like Fable and Soul removed much of that manual orchestration from his workflow. #model-choice #coding-agents
- [24:01](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1441s) Heavy users get roughly 100x value from lab subscriptions. Theo pays about $1k/month across subs and uses upwards of $100k/month in inference. Why: These are his own usage numbers, shared to show why the $200 Claude Code or Codex subs beat alternatives. #model-cost #usage-limits #coding-agents
- [24:31](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1471s) To get one interface across multiple subscriptions, use an open-source harness UI on top of the lab subs (T3 Code, Superset, Herder and similar). Why: Switching between Claude Code and Codex is obnoxious, and open-source tools are less likely to get banned. #agent-harnesses #developer-tools #coding-agents
- [25:01](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1501s) Own your tools and keep your relationships with critical vendors direct, not routed through intermediary products. Why: He expects more access cutoffs from Anthropic, OpenAI, Google and SpaceX, calling this the start of a trend. #vendor-risk #developer-tools #ai-products
- [25:31](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1531s) Using a Google AI subscription inside third-party tools can put your whole Google account at risk of a ban. Weigh this before relying on it. Why: He says Google is the most aggressive at banning off-platform subscription use, so T3 Code won't integrate it. #usage-limits #agent-harnesses #vendor-risk
- [21:28](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1288s) In a public vendor dispute, executives shouldn't trade jabs over metrics. Focus communications on what customers can do next. Why: The changes hurt customers, not the executives, so public beefing reads as childish and sours the situation. #ai-products #communications

## Cases

- [16:53](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1013s) **AI code editor acquired by a larger company**: Losing access to a major model provider, and responding publicly with a combative post. → Theo says the post was unnecessarily dunky and its wording misleading, since users can still use OpenAI models via the API. It should either have stayed quiet or shared the full math behind the '5% of traffic' figure. #ai-products #communications #vendor-risk

## Quotes

- [21:58](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1318s) "We can't provide the same level of subsidization that the labs do."
- [22:58](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1378s) "Fable and Soul have changed how I work."
- [25:01](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1501s) "make sure you own your tools and that your relations with the products that you rely on are direct"
