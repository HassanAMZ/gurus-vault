---
guru: theo-browne
id: F3YXg7AaKWE
title: "Jev is incredible"
date: 20260921
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 30:29
url: https://www.youtube.com/watch?v=F3YXg7AaKWE
transcript: youtube-captions
tags: [model-choice, model-cost, ai-products, developer-tools, typescript, coding-agents, agent-harnesses]
---

# Jev is incredible

[Theo Browne](../../cards/theo-browne.md) · video · 20260921 · 30:29 · [watch](https://www.youtube.com/watch?v=F3YXg7AaKWE)

Theo reviews Jev, a 'system 1' classification model from Typesafe AI. It returns schema-guaranteed JSON with confidence scores in under 500ms at a tiny fraction of normal LLM cost. He argues it should be used like a smart if-statement or a function call inside code for classification, routing, ranking and triage. It should not replace reasoning models, judge LLM outputs, or do context compaction for coding agents.

## Lessons

- [4:02](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=242s) Expect cheap fast classification models to grow total AI usage, not replace big models; they make existing tasks affordable enough to run everywhere (*Jevons paradox*). Why: Named after Jevons paradox: when steam engines got more efficient, coal use went up because cheaper power found more uses. #model-choice #model-cost #ai-products
- [4:32](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=272s) Good fits for a classifier model: tagging content by topic, sorting email by importance and category, and safety or moderation labeling. Why: These tasks only need organizing and classifying data, not generating text or reasoning. #model-choice #ai-products
- [5:34](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=334s) Speed is not intelligence; a system-1 model makes instant but shallow decisions on tasks that need planning (*System 1 vs System 2 (Thinking, Fast and Slow)*). Why: In his checkers demo it responded almost instantly, but he beat it while barely paying attention. #model-choice #ai-products
- [6:36](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=396s) Wire classifier models into code paths triggered by events, not into human chat; code passes data in and gets typed JSON back. Why: He says the model is basically useless when a human triggers it directly; its value comes from acting like a function in the codebase. #ai-products #developer-tools #typescript
- [8:37](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=517s) If you rely on open models for structured output, put a schema-repair layer such as BAML between them and your code (*BAML*). Why: His sponsor-comment classifier worked fine through BAML, but without it GPT-OSS-120B returned malformed JSON about half the time; BAML's runtime fixes the formatting. #developer-tools #typescript #model-choice
- [10:41](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=641s) Separate shape determinism from content determinism: a typed-output model guarantees the format, not the answer. Why: LLMs are non-deterministic. Jev always honors the schema, but its classifications are only 'quite reliable', not fixed. #ai-products #typescript
- [10:10](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=610s) For high-volume classification, price per input token is the number that matters: about $0.04 per million input tokens versus about $10 per million on a frontier model, with output free. Why: Output tokens are often the majority of cost for this kind of work on normal LLMs, and Jev doesn't meter them. #model-cost #model-choice
- [11:12](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=672s) Only automate a task when the model reports its own confidence, so you can route low-confidence cases elsewhere. Why: From Typesafe's announcement as he reads it: a model right 95% of the time that can't flag its 5% can't be automated, and LLM self-reported confidence tends to be overconfident. #ai-products #model-choice
- [11:42](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=702s) Use a fast classifier as a smart if-statement between program states, or to map-reduce insights out of large piles of data (*smart if statement*). Why: It decides which path to take in well under 500ms worst case, which also makes it usable as a tool inside real-time apps. #ai-products #developer-tools
- [12:42](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=762s) Don't use a non-reasoning classifier to judge or pick between outputs from several LLMs. Why: Generating the candidates is already expensive. The judge can't reason, explore the codebase or hold enough context (only 32k tokens) to choose well. #model-choice #coding-agents
- [15:16](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=916s) Treat vendor speed and cost multipliers as upper bounds, and check how the reference answers were produced. Why: Typesafe's 193.6x faster and 444.6x cheaper figures are self-described as the high end. Accuracy was scored against an average of two frontier models' answers, which can themselves be wrong. #model-choice #model-cost
- [16:47](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1007s) Schema errors matter most when a model call is buried deep in a dependency chain or inside a system with latency guarantees. Why: He agrees with Typesafe that a hallucinated tool call is an inconvenience for an agent but a dealbreaker inside a pipeline. #ai-products #typescript
- [17:17](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1037s) Stop using Claude Haiku for structured-output work. Why: The chart he shows gives Haiku a 45.5% structured-output error rate, and he says Anthropic itself treats it as dead. #model-choice
- [18:19](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1099s) A per-call classifier is stateless; any continuity across decisions has to be carried in the state you pass in each time. Why: In the Doom demo it jittered left and right because every frame was a fresh decision with no memory. He concludes it suits quick decisions, not long-running jobs. #ai-products #agent-harnesses
- [21:24](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1284s) Use a cheap classifier as a first-pass triage, such as spam filtering, before sending the remainder to an expensive LLM. Why: In a viewer's demo of 100 emails with 8 workers: about 200ms average, 240ms p95, 38 emails per second. It suits tasks too frequent or too cheap to justify an LLM. #model-cost #ai-products
- [23:26](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1406s) Don't use a classifier model to compact a coding agent's context; keep the harness's built-in compaction. Why: Compaction is synthesis, not filtering. A 32k context can't see enough, labs don't expose reasoning traces, and models are trained via RL on their own compaction. People who benchmarked the classifier approach found it performed poorly. #coding-agents #agent-harnesses
- [24:59](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1499s) Deleting early messages from an agent's history invalidates the prompt cache for everything after that point. Why: The cache is prefix-based: removing message 2 of 6 forces messages 3 to 6 to be rewritten, and cache writes cost much more than reads. #coding-agents #model-cost #agent-harnesses
- [26:31](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1591s) Don't tinker with agent harness internals; lean on the defaults. Why: Billions of dollars are being spent making harnesses good, so reinventing them usually loses. #agent-harnesses #coding-agents
- [27:01](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1621s) Batch-classify your own AI chat history to see where your agent time actually goes. Why: He classified 32,311 messages across 1,118 threads for a cost of 37 (units not stated). Nearly half was bug fixing, and about 20% of threads were PR review and management. #coding-agents #developer-tools #model-cost
- [27:31](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1651s) Classification outputs are 0 to 1 scores per label, so pick and tune a confidence threshold instead of accepting raw tags. Why: At an 80% threshold, 22% of his threads counted as 'expanding scope'; at 90% that dropped to 6.8%. #ai-products
- [28:02](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1682s) Don't use a classifier for judgment calls such as 'is this worth making content about'. Why: Even after several prompt revisions it flagged about half of his threads as content-worthy, which shows it can't do that kind of reasoning. #model-choice
- [28:32](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1712s) Rule of thumb: if a human could answer within 10 seconds of seeing all the information, a system-1 model probably fits; if it takes longer, use a reasoning model (*10-second rule / System 1 vs System 2*). Why: System-1 tasks are perception-like reflexes, such as naming a shirt's color, not deliberation. #model-choice
- [29:34](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1774s) Adopt a classifier model like a library or function in your product, not as a tool inside your coding agent or terminal. Why: Its value is making structured-output work cheap and fast inside software. It only replaces an LLM if you were misusing the LLM. #ai-products #developer-tools #model-choice

## Cases

- [22:26](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1346s) **agent observability and eval platform**: Publicly suggested replacing LLM judges for scoring agent responses with a fast classifier model, to save on prompting effort → Theo called it a bad recommendation that made him trust them less: judging agent outputs needs reasoning, and writing a judge prompt takes under 30 seconds #model-choice #coding-agents

## Quotes

- [13:44](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=824s) "This is a model that works like a switch statement. It is roughly as intelligent as a switch statement."
- [26:31](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1591s) "The harnesses are pretty dang good now."
- [29:34](https://www.youtube.com/watch?v=F3YXg7AaKWE&t=1774s) "You should see this like a new library you install or a function that you call."
