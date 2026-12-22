---
guru: theo-browne
id: B8VvqTBBnYE
title: "The Last Model Tier List of 2026 (I hope)"
date: 20261216
kind: video
format: teaching
value: high
channel: @theo
duration: 29:40
url: https://www.youtube.com/watch?v=B8VvqTBBnYE
transcript: youtube-captions
tags: [model-choice, benchmarks, evals, coding-agents, model-cost, reasoning-tokens, reasoning-effort, code-review, performance, subscriptions, usage-limits, ai-providers]
---

# The Last Model Tier List of 2026 (I hope)

[Theo Browne](../../cards/theo-browne.md) · video · 20261216 · 29:40 · [watch](https://www.youtube.com/watch?v=B8VvqTBBnYE)

Theo's December 2026 coding-model tier list ranked by daily unique utility: GPT-6.3 Astra alone in S tier, Gemini 4 Neon in A+ as his performance workhorse and Astra reviewer, Claude Fable 5.2 and Opus 5.5 in A (best single $200 subscription), Sonnet 5.5 in C strictly for low-reasoning title gen, GPT-6.2 Sol retired, and Gemini 4 Carbon and Grok 4.7 at the bottom.

## Lessons

- [1:01](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=61s) Rank models by unique daily utility in real work rather than general leaderboard averages. Why: Public benchmarks measure isolated test peaks, whereas unique capability you reach for every day creates far more real-world leverage. #model-choice #benchmarks #evals
- [9:14](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=554s) Judge frontier models on coherency—understandable output and long-run focus—alongside raw capability (*Capability vs Coherency*). Why: Muse Wonderful and Gemini 4 Neon proved that clear, coworker-like explanations and staying on task across long runs matter as much as peak problem-solving. #model-choice #benchmarks #coding-agents
- [12:46](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=766s) Smaller models are often slower and cost more per task—restrict Sonnet 5.5 to low/medium reasoning and use code or Jev over Haiku. Why: Sonnet 5.5 on max reasoning burns ~285k tokens ($10/task) vs GPT-6.3 Astra's 45k tokens ($6.13/task); on low/medium reasoning Sonnet works well for sub-2s title generation (~$5/1,000 titles), while bulk categorization is better done by writing code or calling Jev. #model-cost #reasoning-tokens #model-choice #reasoning-effort
- [23:32](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=1412s) Use Gemini 4 Neon as a performance-optimization specialist and reviewer, not as a main builder taking long review lists. Why: Neon beats even Astra persistent mode on grueling perf hunts (database speedups, 50% storage cuts, mobile perf) and reviews Astra cleanly, but is too steerable and over-implements minor findings when reviewed by other models. #model-choice #code-review #performance
- [26:34](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=1594s) GPT-6.3 Astra + Gemini 4 Neon is the strongest multi-provider pair, while Claude ($200 Opus + Fable) is the best single subscription. Why: Anthropic is the only lab pairing a strong flagship (Fable, Theo's go-to unblocker) with a generous-limit workhorse (Opus) in one $200 sub; GPT-6.2 Sol is retired from all his skills due to low-confidence PR bloat, and Gemini 4 Carbon / Grok 4.7 sit at the bottom. #model-choice #subscriptions #usage-limits #ai-providers

## Cases

- [14:49](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=889s) **Coding harness generating thousands of thread titles (T3 Code)**: Choosing a fast, affordable model with clean English tone for automatic thread title generation. → Benchmark prompt treatments across models: Sonnet 5.5 on low/medium won (<2s, ~$5/1,000 titles, reliable tone), beating slower GPT-6 Luna (~$0.30/1,000), slower Haiku 5.5, slow/expensive GPT-6.3 Astra (~$150/1,000), and latency-bound Gemini 4 Neon. #model-cost #model-choice #benchmarks

## Quotes

- [1:01](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=61s) "unique value gets you a higher score than overall competence."
- [16:22](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=982s) "This idea that the smaller model is always cheaper needs to get out of your skulls. It's not true."
- [27:04](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=1624s) "If you're using a tool that lets you use Astra and Neon together, that is an unbeatable combo right now."
