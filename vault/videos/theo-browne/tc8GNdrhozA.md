---
guru: theo-browne
id: tc8GNdrhozA
title: "I can't believe Pewdiepie made this"
date: 20261105
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 41:02
url: https://www.youtube.com/watch?v=tc8GNdrhozA
transcript: youtube-captions
tags: [model-choice, local-models, coding-agents, telemetry, privacy, developer-tools, agent-harnesses, model-cost, analytics, data-strategy, ai-products, open-models, security, evals, model-training]
---

# I can't believe Pewdiepie made this

[Theo Browne](../../cards/theo-browne.md) · video · 20261105 · 41:02 · [watch](https://www.youtube.com/watch?v=tc8GNdrhozA)

Theo reacts to PewDiePie's video about fine-tuning and de-censoring a small local model (Ajax) for his open-source Odysseus harness, and adds his own views. He explains why he logs all of his own inference traffic to an analytics database, why users almost never share data even when it is anonymous, how frontier labs guard sub-agent and reasoning data, the risks of ablated or de-censored models, and how to turn agent failures into evals. He also argues against obsessively matching small models to small tasks.

## Lessons

- [9:09](https://www.youtube.com/watch?v=tc8GNdrhozA&t=549s) Small local models such as Qwen 3 27B on a MacBook are not good enough for serious coding work, despite what people post online. Why: He says anyone who finds that code acceptable has a low bar, and that people overrate what local models can do. #model-choice #local-models #coding-agents
- [10:42](https://www.youtube.com/watch?v=tc8GNdrhozA&t=642s) Keep default product telemetry minimal, for example token counts only, and make it easy to switch off across a fleet with environment variables. Why: T3 Code collects only token usage by default. Richer opt-in reporting of what went wrong would take a lot of work to do safely, so it is not a priority. #telemetry #privacy #developer-tools
- [11:42](https://www.youtube.com/watch?v=tc8GNdrhozA&t=702s) Route all of your own LLM calls through a proxy and log every request and response to a ClickHouse database you host yourself. Why: Six months of logs cover about 500B tokens (around $500K of usage) and compress to only about 6 GB. That makes it cheap to audit usage and find where agents fail day to day. #agent-harnesses #model-cost #developer-tools #analytics
- [13:48](https://www.youtube.com/watch?v=tc8GNdrhozA&t=828s) When collecting usage data, store only model, effort level and token count, and strip IP addresses at your own ingest endpoint while still using them for rate limiting. Why: This keeps the data free of identifying information and inputs or outputs, while still protecting against DoS attacks. #privacy #telemetry #analytics
- [14:19](https://www.youtube.com/watch?v=tc8GNdrhozA&t=859s) Storing your full request and response history costs little and may be very valuable later, including for distilling a replacement model if you lose access to a provider. Why: He says he could distill a somewhat capable model from his Opus 5.5 usage, and that the risk is low if you know what you're doing. #model-choice #data-strategy #ai-products
- [16:53](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1013s) Do not count on users volunteering data, even anonymous and safe data. Expect close to zero opt-in, whatever tooling or tutorials you build. Why: PewDiePie built a dedicated submission site and tutorials and got no submissions. Theo says people are far less willing to share than founders assume. #data-strategy #privacy #ai-products
- [18:59](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1139s) Sub-agent orchestration is a major gap between frontier models (OpenAI, Anthropic) and most open-weight ones. Pick frontier models when tasks need work split across sub-agents. Why: Orchestration training data does not exist on the web and has to be created. Only a few labs have done it, with Grok and Muse as partial exceptions. #model-choice #coding-agents #agent-harnesses
- [19:59](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1199s) In Codex, OpenAI encrypts the prompts its models send to sub-agents, so harness builders cannot see or display what the agent delegates. Why: This is meant to block distillation. Its side effect is that you cannot inspect or learn from sub-agent behavior. #agent-harnesses #coding-agents #developer-tools
- [20:30](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1230s) Judge a model on its output, not its visible reasoning traces. Those traces are short summaries, and Opus 5.5's look deliberately degraded. Why: Labs have another model summarize the reasoning so there is too little to distill from. Opus traces look poor even though its output is great. #model-choice #coding-agents
- [24:05](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1445s) Chinese open models differ on political censorship, so test each one rather than assuming they are all the same. Why: Kimi K3 and Qwen give the state-approved answer on Taiwan. GLM and Minimax give nuanced answers. Mimo and DeepSeek 4.1 Flash were also tested live. #model-choice #open-models
- [26:07](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1567s) Avoid running ablated or de-censored models with access to your systems. Removing refusals in one area tends to make the model misbehave everywhere. Why: He cites a study where fine-tuning a model to insert one exploit made it far more willing to harm or blackmail. Two of his friends had their home networks compromised while experimenting with an ablated model. #model-choice #security #agent-harnesses
- [31:14](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1874s) Collect every agent failure, such as failed tool calls and wrong paths taken in your codebase, and turn them into evals. Then tune your CLAUDE.md and code structure against those evals. Why: A large set of problems lets you measure how well your codebase leads agents to success. That is more practical than training your own model. #coding-agents #evals #agent-harnesses
- [33:14](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1994s) Model refinement never reaches a natural finish line, so set your quality bar up front and decide when to ship. Why: Training is partly engineering, partly art and partly gardening. You steer direction but do not control the result, so it can go on forever. #ai-products #model-training
- [35:48](https://www.youtube.com/watch?v=tc8GNdrhozA&t=2148s) Don't over-optimize for matching model size to the task. Sonnet and Opus tier models, or a cheap fast model like Luna, give good cost-performance, though the very top model is wasteful for trivial work like email. Why: Mixture-of-experts models activate only a fraction of their parameters per request. A huge model behaves like many smaller ones, so using it for simple tasks is less wasteful than it sounds. #model-choice #model-cost

## Cases

- [35:48](https://www.youtube.com/watch?v=tc8GNdrhozA&t=2148s) **Open-source local AI harness project (Odysseus) with a small fine-tuned model**: The creator argues that running trillion-parameter models for tasks like checking email is wasteful, and builds a tiny model tied to his own harness instead. → Theo pushed back. Mid-tier frontier models are cost-efficient, and mixture-of-experts routing means big models do not use all their parameters per request. He also said the risks of de-censoring should have been explained more clearly. #model-choice #model-cost #agent-harnesses

## Quotes

- [16:53](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1013s) "I don't think most people understand just how unwilling people are to share their data"
- [18:59](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1139s) "You can't read a forum and learn how to orchestrate sub-agents. You got to make this data."
- [36:49](https://www.youtube.com/watch?v=tc8GNdrhozA&t=2209s) "we care too much about right-sizing the model to the task"
