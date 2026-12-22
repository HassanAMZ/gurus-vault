---
guru: theo-browne
id: Q4LoxsIwriA
title: "Kimi K3 is the best model ever made (sometimes)"
date: 20260717
kind: video
format: other
value: high
channel: @t3dotgg
duration: 41:35
url: https://www.youtube.com/watch?v=Q4LoxsIwriA
transcript: youtube-captions
tags: [model-choice, model-cost, open-weight, data-security, ai-products, coding-agents, benchmarks, agent-harnesses, usage-limits, developer-tools, frontend, security, typescript]
---

# Kimi K3 is the best model ever made (sometimes)

[Theo Browne](../../cards/theo-browne.md) · video · 20260717 · 41:35 · [watch](https://www.youtube.com/watch?v=Q4LoxsIwriA)

Theo reviews Kimi K3, Moonshot's 2.8-trillion-parameter model whose weights are due to be released. He tested it for a day on long coding-agent runs, UI and 3D work, and a security audit. He covers benchmarks, real cost per task versus frontier models, usability quirks and workarounds, how to access it today (subscription vs API, data-sensitivity caveats), and the security risk of releasing a model this capable with open weights.

## Lessons

- [4:03](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=243s) Open-weight does not mean local. By his math K3 is about 1.4 TB at FP8, and Moonshot recommends 64+ accelerators (about $2.6M in H100s) to serve it. Why: No home or office machine has terabytes of memory, so in practice you still rent it from a hosted provider. #model-choice #model-cost #open-weight
- [5:34](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=334s) Until the weights are released (planned July 27), the only access is Moonshot's own China-based API or subscription. Don't send important or sensitive data or code through it yet. Why: Unlike Anthropic and OpenAI, there are no US-hosted options such as Bedrock, GCP or Azure, so the provider sees your code. #model-choice #data-security #ai-products
- [9:40](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=580s) K3 list price is $3 per million input tokens, $15 per million output tokens, and $0.30 per cache hit, which is roughly Sonnet-level pricing. Why: This matches standard Sonnet API rates, and Anthropic is temporarily discounting to $2/$10. #model-cost #model-choice
- [10:12](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=612s) At launch K3 has no reasoning-effort control and always runs at max thinking. Budget for the extra latency and cost. Why: Moonshot says low and high effort modes come in later updates. #model-cost #model-choice
- [6:35](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=395s) When comparing coding models, weight benchmarks that score how mergeable the code is, not just whether it solves the task. Why: On Frontier SWE, K3 lands between Fable and Soul with a 10-point lead on Soul. He reads that as more 'tasteful' code, and it matches his experience that Fable writes the most mergeable code. #model-choice #coding-agents #benchmarks
- [12:45](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=765s) Kimi Code subscriptions don't include the full 1M-token context. When running K3 inside Claude Code, set the max context size manually, and plan to compact with a different model. Why: His 3+ hour port stalled at a smaller context limit, and K3 would not answer the compaction request, so he compacted with Fable to keep the run going. #agent-harnesses #coding-agents #usage-limits
- [13:15](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=795s) K3 can sustain very long agent runs: 122 tasks of a real codebase migration from a prompt of about a paragraph and a half, with no extra input. Why: He says no open-weight model he has seen stayed coherent for even half that length. #coding-agents #model-choice
- [15:45](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=945s) Use a vision-capable model in a screenshot loop for UI work: it runs the app, captures a screenshot, critiques it, and revises (*vision in the loop*). Why: He watched K3 do this live on T3 Code and on a 3D web game, catching and fixing visual problems by itself. #coding-agents #developer-tools #frontend
- [24:30](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1470s) Don't pick K3 just to save money. Compare cost per task, not per-token price. Why: The $15/M output price plus roughly twice Soul's tokens cancels out the discount. Artificial Analysis puts its cost per task near GPT-5.6 Soul, though about half of Opus. #model-cost #model-choice
- [24:00](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1440s) Check a model's hallucination or abstention score, not just its accuracy, if wrong answers are costly (*AA Omniscience*). Why: On AA Omniscience, K3 is the best open-weight model at saying 'I don't know', while Soul and Luna lose points for confidently making things up. #model-choice #ai-products
- [25:00](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1500s) Expect a usability gap with K3 versus top closed models. After long workflows, check whether it actually reported back to you. Why: It ended a big planning workflow replying to a sub-agent status ping instead of summarizing for him. Moonshot itself admits a UX gap, and it gets little user telemetry. #coding-agents #agent-harnesses
- [28:03](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1683s) Judge a model's UI skill on a real redesign of your own app, not on marketing-page demos. Why: K3's landing pages were only between OpenAI and Claude in quality, but its dark sidebar redesign beat his existing design at about a third of the price of Claude models. #model-choice #frontend #model-cost
- [30:34](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1834s) Tell agents explicitly not to open a browser when they run dev servers (use a no-browser flag or Puppeteer). Otherwise they can trigger auth side effects. Why: K3 kept opening his browser, which burned T3 Code's one-time login token and locked it out. It got unstuck once he steered it. #coding-agents #developer-tools
- [31:05](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1865s) Prefer agents that admit and clean up their own mistakes, such as stray processes or broad kills. Why: K3 told him it had accidentally killed parallel dev servers and restarted them with their original flags. He says other models often don't disclose such mistakes. #coding-agents #agent-harnesses
- [33:05](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1985s) K3 will run full security audits that Fable and Soul often refuse: parallel discovery agents, then 25 verification agents, then a synthesis. Why: It gave him useful hardening feedback, but he warns attackers get the same capability, which weakens closed labs' offense-blocking. #coding-agents #security #open-weight
- [35:07](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=2107s) Read a model's visible reasoning to spot wasted effort. K3's slow output makes that waste costly in time. Why: It spent reasoning on not writing TypeScript 'any' inside a markdown plan. At about 20 tokens/sec output (under half of other labs), it feels slow. #model-cost #typescript #coding-agents
- [36:40](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=2200s) K3 works in Claude Code via /model. It breaks large jobs into a separate workflow per phase and lets sub-agents check off the parent to-do list. Why: He saw this on a Paint-to-modern-stack port. He had not seen any model do it before, Fable included. #agent-harnesses #coding-agents
- [38:12](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=2292s) Kimi plans are $20/$40/$100/$200. The $40 five-hour window ran out in about 30 minutes of heavy use, while the $200 tier stayed under 50% of the 5-hour and 10% of the weekly limit. Why: His total measured usage was about $63, versus $300–400 a day he spends on Fable for similar work. #usage-limits #model-cost
- [39:43](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=2383s) To try K3, start with the $40 subscription. Plug the Kimi key into OpenCode, or route Claude Code through a CLI proxy, to use it in your existing harness. Why: He accidentally spent $100 on the API before noticing he already had a subscription. The API is reasonable, but the subscription is the cheaper way to explore. #agent-harnesses #developer-tools #model-cost
- [40:14](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=2414s) Don't wait for third-party hosts in the hope of much lower prices. Wait only if data residency is the reason. Why: Earlier Kimi models were only 11–15% cheaper elsewhere, and a model this large stays expensive to serve unless it is heavily quantized. #model-cost #model-choice
- [40:44](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=2444s) Expect strong open-weight releases to push frontier prices down. Factor that into long-term model-cost plans. Why: He predicts Anthropic will have to rethink pricing for its upcoming Opus if Kimi matches it for less. #model-cost #ai-products

## Quotes

- [31:05](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1865s) "Other models will make similar mistakes, but they don't necessarily tell you when they do."
- [37:42](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=2262s) "I would not use either of these methods for real important sensitive data at all yet."
- [41:15](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=2475s) "It no longer feels like it's good for open weight. It now feels frontier-class in many different ways."
