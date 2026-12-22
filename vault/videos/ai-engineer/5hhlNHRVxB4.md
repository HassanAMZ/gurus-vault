---
guru: ai-engineer
id: 5hhlNHRVxB4
title: "Autocomplete for Actions: System One from the UI to the DB — Scott Roberts, Workday"
date: 20261128
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 12:26
url: https://www.youtube.com/watch?v=5hhlNHRVxB4
transcript: youtube-captions
tags: [model-choice, model-cost, agent-loops, architecture, ai-products, evals, product-design, productivity, enterprise, testing, ci, infrastructure, debugging, strategy, automation]
---

# Autocomplete for Actions: System One from the UI to the DB — Scott Roberts, Workday

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261128 · 12:26 · [watch](https://www.youtube.com/watch?v=5hhlNHRVxB4)

Scott Roberts from Workday explains how lightweight, zero-shot decision models (Jev) bring fast, cheap 'System One' intelligence to both real-time user interfaces and SQL database queries. He demos 'autocomplete for actions'—rendering interactive HR/finance UI cards live on keystroke cadence at ~$20 per million judgments—and shows how inline DuckDB scoring functions can replace embedding, vector DB, and reranker pipelines.

## Lessons

- [1:12](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=72s) Stop invoking full System-2 LLMs for every routing, branching, and judgment step inside agentic loops (*System One vs. System Two Agents*). Why: Scott Roberts argues full LLMs bring 'too much intelligence'—slow, expensive deliberation—when most loop steps are simple conditional branches needing fast, cheap, general System-1 decisions. #model-choice #model-cost #agent-loops #architecture
- [2:14](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=134s) Replace bespoke trained classifiers with zero-shot decision models exposing probability, classification, and scoring primitives. Why: Traditional classifiers require curating golden datasets and constant retraining on drift; zero-shot decision models (Jev) work immediately out of the box and adapt in ~20ms as context changes (e.g., 'is a fish a pet?' shifts from 50/50 to yes 'in a bowl' and no 'on my plate'). #model-choice #ai-products #evals #architecture
- [4:47](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=287s) Upgrade search bars from text autocomplete to 'autocomplete for actions' that renders interactive task UIs live as users type (*Autocomplete for Actions*). Why: At ~$20 per million judgments, Jev runs on typeahead cadence to predict intent and surface ready-to-act cards (PTO requests, payslip unhide, boss meeting booking, org-owner lookup) without making users converse with a slow chatbot. #product-design #ai-products #model-cost #productivity
- [7:21](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=441s) Split intent-driven UIs into a two-step card architecture: central card routing plus domain-owned progressive slot filling (*Two-Step Card Architecture*). Why: Separating Step 1 (picking the right card or falling back to plain chat) from Step 2 (domain teams defining follow-up questions to fill card fields) lets independent teams ship action cards without coupling. #product-design #architecture #enterprise #ai-products
- [7:52](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=472s) Gate every new intent card behind a pre-merge collision eval against all existing cards and the chat fallback. Why: Running collision evals before merge ensures new cards do not hijack overlapping intents; Workday achieved 96% routing accuracy across 7 action cards plus chat fallback in initial experiments. #evals #testing #ci #product-design
- [8:23](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=503s) Eliminate embeddings, vector databases, and separate rerankers on medium datasets by calling a decision model directly inside SQL. Why: Calling Jev as a scalar scoring function inside DuckDB SELECT ... ORDER BY score removes index synchronization and training overhead while scoring every record against arbitrary natural-language criteria. #architecture #infrastructure #model-cost #ai-products
- [10:27](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=627s) Verify semantic database filters with adversarial lexical overlap tests where keyword search would fail. Why: Querying 117 synthetic ML resumes packed with 'data pipeline' and 'AI pipeline' for 'qualified to do plumbing' returned near-zero probabilities in 2.3 seconds wall time at negligible cost. #testing #evals #ai-products #debugging
- [11:29](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=689s) Audit existing pipelines for places previously dismissed as 'too slow or too expensive' for AI and insert System-1 pre-filters. Why: Fast, cheap decision models unlock both real-time UI intent acceleration and heavy upfront filtering before expensive human or System-2 LLM deep work. #strategy #model-cost #ai-products #automation

## Cases

- [5:19](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=319s) **Workday (HR & Finance quick-action UI prototype)**: Employees across 11,000+ organizations need quick actions (PTO, payslips, booking meetings, finding owners), where full LLM chat agents are too slow and expensive → Built a two-step Jev-powered typeahead card router (~$20 per million judgments) gated by pre-merge card-collision evals, achieving 96% accuracy across 7 interactive cards plus chat fallback. #ai-products #product-design #enterprise #evals
- [8:23](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=503s) **Workday (Recruiting resume screening prototype)**: Screening piles of resumes traditionally required maintaining embeddings, vector databases, retrieval pipelines, and rerankers → Replaced the vector stack with an inline Jev scoring function in DuckDB SQL, scanning and scoring 117 resumes in 2.3 seconds with strong resistance to lexical traps ('pipeline' vs. 'plumbing'). #architecture #ai-products #model-cost #enterprise

## Quotes

- [1:43](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=103s) "We're doing a lot of slow, deliberate, very expensive thought processes at each one of those steps."
- [5:19](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=319s) "We go from predicting what you want to say to predicting what you want to do."
- [9:25](https://www.youtube.com/watch?v=5hhlNHRVxB4&t=565s) "With Jev, we basically take out all the embedding steps."
