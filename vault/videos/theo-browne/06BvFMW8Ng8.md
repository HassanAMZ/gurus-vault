---
guru: theo-browne
id: 06BvFMW8Ng8
title: "Which AI Models Are Worth Using"
date: 20260822
kind: video
format: other
value: high
channel: @t3dotgg
duration: 36:35
url: https://www.youtube.com/watch?v=06BvFMW8Ng8
transcript: youtube-captions
tags: [model-choice, model-cost, ai-products, coding-agents, developer-tools, usage-limits, agent-harnesses]
---

# Which AI Models Are Worth Using

[Theo Browne](../../cards/theo-browne.md) · video · 20260822 · 36:35 · [watch](https://www.youtube.com/watch?v=06BvFMW8Ng8)

Theo ranks the current AI models in a tier list. His main argument is that real cost per task, token efficiency, vision support, licensing and the quality of mergeable code matter more than per-token price or tokens-per-second. He puts Fable 5 alone in S tier as the best coder, uses 5.6 Soul as his daily default, uses cheap models like Luna and DeepSeek V4 Flash for background work, and dismisses current Gemini models as overpriced and token-hungry.

## Lessons

- [0:31](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=31s) Treat any single model ranking with caution, because models differ by task, real-world cost, performance and speed. Why: He says there are too many axes for a tier list to capture, even while making one. #model-choice
- [5:04](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=304s) Compare models on cost per completed task, not price per million tokens. Why: Terra is cheaper per token than Soul but uses more tokens. On Cursor Bench, Soul Max costs about $5.70 per task and Terra about $2.30, and the score gap is smaller than expected. #model-cost #model-choice
- [6:06](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=366s) Running a token-efficient model at a lower reasoning setting often beats a cheaper mid-tier model on both speed and practicality. Why: He prefers Soul on high or low over Terra because Soul generates far fewer tokens and finishes faster. He never picks Terra for real work. #model-choice #model-cost
- [7:06](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=426s) Send high-volume background chores to a cheap small model: title generation, status updates, thread categorization, summaries, and turning messy context into JSON. Why: Luna is his most-called model. It is fast, cheap and agentic enough to make tool calls and pull from GitHub for these jobs. #model-choice #ai-products #model-cost
- [7:37](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=457s) Do not let cheap small models take irreversible actions. Limit them to generating context and making decisions you can undo. Why: He trusts Luna for summarizing and categorizing but not for anything that can't be reversed. #coding-agents #ai-products
- [9:38](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=578s) Choose an open-weight model like V4 Flash when you need to self-host or want freedom of use. It runs on about two DGX Sparks. Why: Open weights let you use it where closed models can't go. Expect it to loop and get distracted more, so you will need to correct its course. #model-choice #developer-tools
- [10:38](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=638s) For background tasks, try the cheapest capable model first, and count bundled subscription access as near-free. Why: Luna costs a little under half as much as V4 Flash on the Artificial Analysis index at similar capability, and it is included in his OpenAI subscription. #model-cost #usage-limits
- [11:08](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=668s) Make image input a hard requirement when you choose a model for daily work. Why: He pastes images constantly. He demoted V4 Flash and put V4 Pro and GLM 5.3 in F and D tiers mainly for lacking vision. #model-choice
- [12:44](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=764s) Don't assume open-weight means cheap. Check the actual per-task cost against a token-efficient closed model. Why: Kimi K3 is $15 per million output tokens. For his work it came out slightly more expensive than Soul on XHigh, because Soul uses so few tokens. #model-cost #model-choice
- [14:17](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=857s) Read open-weight model licenses before betting on hosting providers driving the price down. Why: The K3 license reportedly requires companies above about $10M a year in revenue to make a deal with Moonshot, which appears to require MSRP pricing. Most hosts therefore stay at $3 in and $15 out. #model-cost #ai-products
- [18:21](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1101s) Check that a vendor's advertised low price and advertised speed apply to the same tier. Why: Composer advertises the cheap price of its slow tier. Its fast tier costs about as much as more expensive models. #model-cost #developer-tools
- [20:23](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1223s) For quick triage, such as prioritizing open PRs, a fast, accurate, cheap model can beat smarter ones even if you'd never let it write code. Why: Muse Spark does PR prioritization in under two minutes, where Grok takes 10+ minutes and Fable an hour+. Its training-data contributor tier is under a tenth of the normal price. #model-choice #model-cost #developer-tools
- [22:24](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1344s) Non-reasoning models give predictable costs because you pay only for the output you see. Reasoning modes inflate both the per-token price and the token count. Why: Gemini 2.5 Flash went from $0.60 per million output tokens with thinking off to $3.50 with it on. In real use it ended up 10 to 100 times more expensive than 2.0 Flash. #model-cost
- [23:25](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1405s) Watch out for 'cheap' tier models that cost over half as much as the pro tier and use more tokens. Also watch for introductory discounts that expire. Why: Gemini 3.5 Flash at $1.50 in and $9 out often costs more than Pro at similar quality. 3.7 Flash's half-off price ends December 31, after which the price doubles. #model-cost #model-choice
- [24:56](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1496s) Judge latency by total time to finish the task, not tokens per second (*bike wheel analogy (TPS vs total tokens)*). Why: His bike-wheel analogy: wheel spin speed means nothing if wheel sizes differ. Gemini generates tokens 2 to 3 times faster but produces about 10 times more of them. #model-choice #model-cost
- [25:26](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1526s) Default to high or extra-high reasoning, not max. Max roughly doubles tokens for a small score gain. Why: Soul uses about 60k tokens per task on max and about 28k on high at nearly the same score. Gemini 3.7 Flash scores worse on high than on medium while using 107k tokens. #model-cost #model-choice
- [29:00](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1740s) Use mid models like Sonnet 5 only inside a flat-rate subscription, for small, closely watched tasks such as testing subagents. Never pay API rates for them. Why: Sonnet 5 works and has vision, but it is not token-efficient and is overpriced over the API. #usage-limits #model-cost #coding-agents
- [30:02](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1802s) Judge a model by the code you actually merge, not by how smart its plans and reviews sound. Why: Opus 5 impresses in plans and cross-reviews with Fable, but the code it ships is bad. He calls this 'mimic' behavior. #model-choice #coding-agents
- [31:34](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1894s) Pick a default model that follows instructions and is easy to steer. Save the smartest but harder-to-control model for important code and deep reviews. Why: Fable is a genius that needs taming, and its default behavior is hard to change. Soul does exactly what you tell it and is easy to adjust, so it is his daily default. #model-choice #coding-agents
- [34:06](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=2046s) Weaker models need you in the loop: write the spec, review as it goes, verify changes. Top models can take a vague ask, plan it, build it, self-verify and open a PR. Why: With Soul and Fable, the model uses computer use to verify its changes, uses subagents to review, and follows his PR formatting instructions. He calls this a fundamentally different way of working, not a 20% gain. #coding-agents #agent-harnesses
- [35:07](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=2107s) For iOS and SwiftUI work, prefer Soul over Fable. Why: He finds Fable oddly bad at iOS. He rewrote the T3 Code mobile app in SwiftUI with Soul in a single thread. #model-choice #coding-agents
- [32:36](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1956s) Heavy users of a top model may need several subscriptions to stay within usage limits. Why: He keeps five Claude subscriptions, drains them in a normal week, and set up a proxy to bounce between accounts. #usage-limits #model-cost
- [35:38](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=2138s) Use the premium model through subscription discounts rather than full API pricing. Lean on the better value-per-dollar model for volume. Why: His Fable usage would cost thousands of dollars a week at API rates and is only viable through subscription discounts. Soul gives far more per dollar. #usage-limits #model-cost

## Quotes

- [21:54](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1314s) "token efficiency is what matters."
- [24:56](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1496s) "in the real world TPS is not the measurement."
- [30:32](https://www.youtube.com/watch?v=06BvFMW8Ng8&t=1832s) "Fable is the only S tier model right now."
