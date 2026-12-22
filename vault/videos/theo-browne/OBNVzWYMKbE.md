---
guru: theo-browne
id: OBNVzWYMKbE
title: "Progress?"
date: 20261111
kind: video
format: other
value: high
channel: @t3dotgg
duration: 29:37
url: https://www.youtube.com/watch?v=OBNVzWYMKbE
transcript: youtube-captions
tags: [model-choice, evals, coding-agents, hallucination, developer-tools, latency, model-cost, caching, api-design, ui-design, ai-products, code-review, agent-harnesses, usage-limits, debugging, security, product-tradeoffs]
---

# Progress?

[Theo Browne](../../cards/theo-browne.md) · video · 20261111 · 29:37 · [watch](https://www.youtube.com/watch?v=OBNVzWYMKbE)

Theo reviews Google's Gemini 4 Carbon. He finds it slow, prone to hallucination in code analysis, misleadingly priced and unreliable at caching. It still beat other models at proposing a sensible fix for a real security report on T3 Code. The durable lessons are to judge models by cost per task and end-to-end task time rather than sticker price or tokens per second, to run your own false-claim evals, and to pick niche models only for their niche strengths.

## Lessons

- [3:35](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=215s) Don't trust public leaderboard wins for coding. Run your own evals on the work you actually do, like codebase analysis and PR review. Why: Carbon got the best-ever Cursor Bench 4 score but made 23 false claims in his Rust architecture review, where most models make 0-1. #model-choice #evals #coding-agents
- [4:38](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=278s) Track the share of a model's claims about your code that are false. Treat anything far above zero as disqualifying for review work. Why: Carbon cut false claims from 36% to 18% versus its predecessor. Official hallucination benchmarks miss this failure, and top models sit near zero. #evals #model-choice #hallucination
- [5:40](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=340s) Measure model speed as average end-to-end task time, not tokens per second. Why: Carbon averaged 22 min (low effort) and 27 min (high) per task, versus about 3 min for Opus on low, despite being marketed as fast. #model-choice #developer-tools #latency
- [6:40](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=400s) Check whether launch pricing is introductory before you build cost projections or commit a product to a model. Why: Carbon's $2/$10 per million tokens doubles to $4/$20 (cache reads 10c to 20c) after under a month. He suspects the goal is lock-in before the higher price. #model-cost #model-choice
- [8:10](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=490s) Prefer APIs with explicit cache writes and configurable TTLs. Test cache hit rates at your real request gaps before trusting cached pricing. Why: Gemini's implicit caching missed 20% of the time within 5 seconds and 34% within 30 seconds, adding up to 50% more requests. Claude and now OpenAI let you control caching. #model-cost #caching #api-design
- [8:40](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=520s) Compare models on cost per completed task, including how many tokens they burn and how often they hit the cache, not on per-token price (*cost per task*). Why: Carbon looks cheap per token but burns tokens heavily, misses cache and will double in price, so its effective cost is around Opus level. #model-cost #model-choice
- [10:12](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=612s) Expect some models to produce templated landing-page UIs. Review several generations before trusting a model for front-end design. Why: Most of Carbon's front ends shared the same pill header, centered two-line hero, four links and cut-off screenshot, with only colors changed. #ui-design #model-choice #ai-products
- [15:20](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=920s) Keep hallucination-prone models away from code review and codebase analysis. Why: Carbon invented database column names, line numbers and architecture facts that weren't true, which makes its output hard to trust. #coding-agents #code-review #model-choice
- [15:50](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=950s) Only use a lab's subscription inference inside a third-party harness when the provider explicitly permits it, for example through sanctioned ACP bindings. Why: Google doesn't want subscriptions piped into arbitrary harnesses but allows control via ACP bindings, which T3 Code uses with DeepMind's help. #agent-harnesses #usage-limits #developer-tools
- [16:51](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1011s) Before blaming a model for hallucinations in your tool, audit the harness integration for missing context. Why: Some of Gemini's errors in T3 Code came from the old ACP setup not sending line numbers to the model. DeepMind audited and fixed it. #agent-harnesses #coding-agents #debugging
- [20:57](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1257s) Push back when a model's security fix destroys a feature's usefulness. Negotiate a scoped fix that targets only the risky path. Why: Mythos wanted a six-digit cross-machine approval code that would gut remote linking. After back-and-forth he got it to trust links coming through T3's authenticated layer. #security #coding-agents #product-tradeoffs
- [21:27](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1287s) For security incident response, try a different model if your usual one refuses or silently routes you to a weaker model. Why: OpenAI and SpaceX AI refused or downgraded him on the vulnerability report. Carbon proposed the separation fix he wanted plus two extra issues, though his early access may have reduced flagging. #security #model-choice #coding-agents
- [23:29](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1409s) After an agent's first pass, have several other models review and score the change before you accept it (*council review*). Why: Carbon's security fix scored 9/10 from Opus 5.5 and Muse, and 7-7.5 from others, giving him confidence that it matched the Mythos version. #coding-agents #agent-harnesses #code-review
- [26:00](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1560s) Keep Opus as the default coding model, especially on the $200 plan, and treat other models as situational. Why: Opus stays the best mix of value, experience and engineering, and feels near-unlimited on $200. Carbon hits limits faster, is slower and will rise in price. #model-choice #usage-limits #coding-agents
- [26:31](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1591s) Test candidate models on your real, large codebase. Performance on simple repos doesn't carry over. Why: Even codebases he built quickly with Opus were too big for Carbon to understand properly, while other models handle them. #coding-agents #model-choice #evals
- [28:34](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1714s) Use a niche model only for its proven strength (here, security dev work) and pick better models for 3D and general coding. Why: Carbon's 3D fish demo was broken even after 25 minutes of prompting to make it beautiful, but it shone on the security fix. #model-choice #ai-products

## Quotes

- [8:40](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=520s) "the token cost does not matter. The cost per task is what matters"
- [20:57](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1257s) "That takes the whole value of the feature and makes it worse."
- [26:00](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1560s) "Opus is such a good value. Opus is such a good experience. Opus is such a good engineer."
