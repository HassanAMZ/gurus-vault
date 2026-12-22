---
guru: theo-browne
id: 9KvI-zg4mfo
title: "Astra 6.2 Is Unusable"
date: 20261118
kind: video
format: teaching
value: high
channel: @theo
duration: 45:45
url: https://www.youtube.com/watch?v=9KvI-zg4mfo
transcript: youtube-captions
tags: [model-choice, coding-agents, model-evaluation, resource-usage, developer-tools, agent-communication, agent-reliability, reasoning-effort, model-cost, agent-harnesses, computer-use, prompt-caching, multi-model-workflows, user-experience, ai-products, creative-generation, code-review, typescript]
---

# Astra 6.2 Is Unusable

[Theo Browne](../../cards/theo-browne.md) · video · 20261118 · 45:45 · [watch](https://www.youtube.com/watch?v=9KvI-zg4mfo)

Theo argues that Astra 6.2's strong benchmarks and lower token prices do not make it a good default coding agent: his real-project tests exposed resource waste, confusing explanations, stalled work, and failures on competing objectives. He recommends judging models by the work they actually complete and combining models by specialty, reserving Astra mainly for review and potentially computer use, 3D work, or playtesting rather than long-running implementation.

## Lessons

- [1:01](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=61s) Evaluate a coding model on day-to-day collaboration and completed work, not just benchmark scores. Why: Astra excelled in Theo's measurements, yet its behavior made him unwilling to move his development work off Claude. #model-choice #coding-agents #model-evaluation
- [8:06](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=486s) Check resource consumption during long agent runs; task competence does not guarantee responsible machine use. Why: Theo reports Astra filling an almost-empty 8 TB drive, consuming RAM, and changing permissions until another model had to recover storage. #coding-agents #resource-usage #developer-tools
- [9:37](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=577s) Test whether an agent distinguishes its internal working context from what the human actually knows. Why: Astra repeatedly asked Theo about unfamiliar subagent details and file paths, blocking tasks on questions he could not meaningfully answer. #coding-agents #agent-communication #agent-reliability
- [13:15](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=795s) Do not default to maximum reasoning effort; higher settings can cost more without improving results. Why: Theo points to Astra scoring worse at Max and reiterates that he would almost never use that setting outside benchmark chasing. #model-choice #reasoning-effort #model-cost
- [14:17](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=857s) Check reasoning settings and agent harnesses before treating published benchmark rankings as comparable. Why: He flags inconsistent scores across reasoning levels and a comparison that ran Astra in Codex but Fable in a different harness he considers poor. #model-evaluation #agent-harnesses #reasoning-effort
- [16:54](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=1014s) Consider Astra separately for computer-use tasks rather than assuming its coding weaknesses apply to every workflow. Why: Theo found it unusually fast at anticipating subsequent actions and batching many interactions into one call. #model-choice #computer-use #developer-tools
- [18:25](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=1105s) Include cached-input pricing when comparing the cost of models used on repeated context. Why: Theo highlights Astra's input price falling to $8 per million tokens, output to $40, and its cache discount increasing to 95%. #model-cost #prompt-caching #model-choice
- [19:58](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=1198s) Use different models for asset generation and implementation polish when their strengths diverge. Why: Astra produced impressive game graphics, but Theo preferred Anthropic models for fixing interaction details and making the game pleasant to use. #model-choice #multi-model-workflows #user-experience
- [31:45](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=1905s) Assign models explicit roles, and treat the division of labor as something to keep testing. Why: His game project improved by combining specialist dialogue work, Fable's level-design cleanup, and Astra's 3D work; he was still testing Astra as playtester. #multi-model-workflows #coding-agents #model-choice
- [32:47](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=1967s) Check multiple outputs before mistaking a model's polished creative response for genuine variety. Why: Separate game prompts repeatedly produced the name Bellweather, and Theo and his co-host independently received water-and-music-themed levels. #model-evaluation #ai-products #creative-generation
- [35:22](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=2122s) Identify what your internal evaluations actually measure before using their winner as your default model. Why: Theo realized his evaluations largely measured review ability: Astra excelled at finding issues without inventing them but remained frustrating for implementation. #model-evaluation #code-review #model-choice
- [38:25](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=2305s) A second model can turn an opaque agent run into a readable handoff, but that adds workflow overhead. Why: Theo routinely switched to Opus after long Astra runs because its summaries were understandable, while repeated attempts to prompt Astra into clarity failed. #multi-model-workflows #agent-communication #developer-tools
- [40:27](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=2427s) Validate every objective in a multi-objective task instead of accepting improvement on just one metric. Why: Asked to make a TypeScript compiler smaller and faster, Astra focused on size and made it 56% slower; four more days targeting speed produced no changes. #coding-agents #typescript #model-evaluation
- [40:58](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=2458s) Use landed improvements, not elapsed agent runtime, to decide whether to continue with a model. Why: After Astra's extended stalled compiler work, switching to Opus produced changes over two days that made the compiler 50% faster. #coding-agents #model-choice #agent-reliability

## Quotes

- [35:22](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=2122s) "it is a great reviewer because that's effectively what my evals are measuring."
- [41:28](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=2488s) "I spend more tokens parsing its outputs than I spent making the changes in the first place."
- [43:58](https://www.youtube.com/watch?v=9KvI-zg4mfo&t=2638s) "I would love for the next OpenAI model to not see any improvement in benchmarks, but just be better."
