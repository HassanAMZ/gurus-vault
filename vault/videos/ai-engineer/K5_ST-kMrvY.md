---
guru: ai-engineer
id: K5_ST-kMrvY
title: "Stop Paying LLM Prices for Yes-or-No Answers — Chinmay Goyal, Glean"
date: 20261127
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 16:04
url: https://www.youtube.com/watch?v=K5_ST-kMrvY
transcript: youtube-captions
tags: [model-cost, model-choice, architecture, prompting, evals, deployment, testing, benchmarks, open-source, infrastructure, ai-products, product-design, verification, enterprise, automation, productivity, hallucination, security]
---

# Stop Paying LLM Prices for Yes-or-No Answers — Chinmay Goyal, Glean

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261127 · 16:04 · [watch](https://www.youtube.com/watch?v=K5_ST-kMrvY)

Chinmay Goyal, a product engineer on Glean Assistant, explains how Glean replaced general-purpose LLMs and self-hosted GPU classifiers with Jev, a promptable decision model, across bounded AI tasks. Drawing on production experiments across query classification, expert routing, follow-up ranking, citation evals, and single-tenant security guardrails, he shares concrete latency, recall, cost, and developer-velocity wins plus a simple framework for choosing between LLMs, fine-tuning, and decision models.

## Lessons

- [0:31](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=31s) Stop paying full generative LLM latency and cost for bounded decision steps that have finite output options. Why: Intent classification, N-way suggestion ranking, citation verification, and expert routing are bounded decisions rather than free-form generation problems. #model-cost #model-choice #architecture
- [1:32](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=92s) Use promptable decision models when classification taxonomies evolve too frequently to justify fine-tuning. Why: Unlike fine-tuned models that require repeated data collection, cleaning, training compute, and hosting whenever labels change, Jev adapts immediately via prompt edits with zero text-generation overhead. #model-choice #model-cost #prompting
- [2:37](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=157s) Roll out model swaps through golden eval sets, multi-week internal employee soaks, and customer A/B tests (*Three-Phase Safe AI Rollout*). Why: Serving millions of users, Glean maintains golden evals for every intelligence step and soaks changes internally across ~1,500 employees for several weeks before external A/B testing. #evals #deployment #testing
- [3:38](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=218s) Expect a strong decision model to beat base open-source LLMs substantially without fine-tuning overhead. Why: On Glean query classification, Jev nearly doubled base open-source Llama quality and achieved 90% of a custom fine-tuned Llama's quality with zero training or hosting maintenance. #benchmarks #model-choice #open-source
- [4:40](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=280s) Accept targeted infrastructure complexity when a decision model delivers an order-of-magnitude routing speedup. Why: Replacing a general-purpose LLM with Jev for N-expert query routing yielded higher precision and an ~8x latency reduction, one of the rare cases Glean judged worth extra infra complexity. #architecture #model-choice #infrastructure
- [6:41](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=401s) Use bounded decision models for latency-sensitive UI ranking to hit tight SLAs and eliminate format violations. Why: In Glean's 'Q' follow-up ranker (1.5–2s budget over 10–15 generators), Jev met the SLA in 99.2% of requests (vs. ~90% for an LLM) and produced 0 invalid outputs (vs. ~10% LLM guardrail failures like wrong language or broken constraints). #ai-products #product-design #verification
- [8:43](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=523s) Exploit calibrated class probabilities from decision models to auto-tune per-customer thresholds. Why: Because Jev outputs exact probabilities for every candidate option instead of opaque text, Glean built self-learning threshold tuning customized to each enterprise customer's usage pattern. #enterprise #ai-products #automation
- [9:47](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=587s) Replace noisy LLM-as-a-judge steps with deterministic decision models to multiply engineering iteration speed. Why: On citation-grounding checks, Jev differed in only 1 of 28–30 runs, removing the need for multi-run averaging and speeding up developer eval loops 5x–6x across 300–500 Glean engineers. #evals #productivity #hallucination
- [12:48](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=768s) Replace per-tenant self-hosted GPU guardrail classifiers with hosted decision models to boost recall and cut ops toil. Why: Across ~1,000 single-tenant customer deployments, replacing T4 GPU Phase 1 security pre-filters with Jev lifted recall from 31.5% to 90.2%, cut resource costs by over 50%, and freed 2–3 full-time maintenance engineers. #security #model-cost #infrastructure
- [14:51](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=891s) Apply a two-question decision tree to pick between generative LLMs, decision models, and fine-tuning (*Bounded-Output Model Selection Rule*). Why: Chinmay Goyal's rule: if outputs cannot be listed in advance, use a generative LLM; if they can, fine-tune only when volume is high and labels are stable—otherwise use a decision model (or hybrid with an LLM). #model-choice #model-cost #architecture

## Cases

- [6:11](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=371s) **Glean Assistant ('System Q' Follow-Up Ranker)**: Ranking follow-up suggestions from 10–15 LLM sources with a general LLM missed the 1.5–2s latency budget ~10% of the time and violated format/language guardrails ~10% of the time. → Switched ranking to Jev, hitting 99.2% within SLA, 0 invalid outputs, and enabling self-learning per-customer probability threshold tuning. #ai-products #model-choice
- [13:19](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=799s) **Glean Single-Tenant Security Guardrails**: Maintaining dedicated T4 GPU Phase 1 security classifiers across ~1,000 isolated customer tenants achieved only 31.5% recall and consumed 2–3 full-time engineers. → Replaced the Phase 1 recall-heavy pre-filter with Jev, jumping recall to 90.2%, cutting resource costs by >50%, and eliminating GPU maintenance toil. #security #model-cost #enterprise
- [10:47](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=647s) **Glean Citation Grounding Eval Pipeline**: LLM-as-a-judge citation checks were slow, costly, and variable across runs, forcing repeated evaluation runs. → Moved citation support checks to Jev, achieving near-deterministic reproducibility (1 diff in 28–30 cases) and speeding developer iteration 5x–6x across 300–500 engineers. #evals #productivity

## Quotes

- [0:31](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=31s) "Most AI product steps are bounded decisions and not generation problems."
- [12:18](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=738s) "The impact of a good decision model is no longer linear, it is exponential."
- [14:51](https://www.youtube.com/watch?v=K5_ST-kMrvY&t=891s) "A simple rule that we have been using at Glean is: can the output be listed in advance?"
