---
guru: theo-browne
id: eTZygkJLmqs
title: "Anthropic and OpenAI are terrified of Kimi"
date: 20260726
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 36:00
url: https://www.youtube.com/watch?v=eTZygkJLmqs
transcript: youtube-captions
tags: [model-choice, ai-products, model-cost, coding-agents, agent-harnesses, developer-tools, usage-limits]
---

# Anthropic and OpenAI are terrified of Kimi

[Theo Browne](../../cards/theo-browne.md) · video · 20260726 · 36:00 · [watch](https://www.youtube.com/watch?v=eTZygkJLmqs)

Theo reacts to the Kimi K3 open-weight model launch and the US government and OpenAI responses to it. He explains how distillation works, why he doubts the distillation accusations, and why K3 is strong but not actually cheaper per task than OpenAI's top model. He also covers when an open-weight model makes sense: getting around frontier-lab restrictions, security work, and a few unique capabilities.

## Lessons

- [6:37](https://www.youtube.com/watch?v=eTZygkJLmqs&t=397s) Distillation means sending hard prompts the cheap model fails on to a stronger model, then training the cheap model on the strong model's answers (*senior dev / junior dev distillation analogy*). Why: His analogy: a junior dev who keeps comparing his wrong answers with a senior dev's right ones slowly builds a sense of what good looks like. #model-choice #ai-products #model-cost
- [9:09](https://www.youtube.com/watch?v=eTZygkJLmqs&t=549s) A small model retrained on a frontier model's outputs can beat a bigger, older model at specific behaviors such as orchestration. Why: He says Sonnet 5 was retrained on Mythos data and now orchestrates better than Opus 4.8, which was trained before that data existed. It gained the behavior more than the knowledge. #model-choice #coding-agents #agent-harnesses
- [10:11](https://www.youtube.com/watch?v=eTZygkJLmqs&t=611s) A company can take an open-weight base model and add its own code data and RL environments to get a near-frontier coding model at much lower cost. Why: Cursor's Composer 2.5 was built on Kimi K2.5 and ran roughly neck and neck with Opus 4.7. Only 15% of its total compute came from Moonshot's pretraining; 85% was Cursor's own post-training. #model-choice #model-cost #coding-agents
- [12:13](https://www.youtube.com/watch?v=eTZygkJLmqs&t=733s) Your own paid frontier-API usage logs are a training asset: they can be used to RL a cheaper open model for your specific use case. Why: Cursor had huge Fable volume running through its product to use as reference. Theo calls distilling from outputs you paid for fair and reasonable. #model-cost #ai-products #model-choice
- [13:44](https://www.youtube.com/watch?v=eTZygkJLmqs&t=824s) Distilling from a closed model only captures its final outputs, not its reasoning, which limits how much you can copy. Why: Anthropic doesn't serve reasoning traces, so anything the model does in its hidden thinking can't be learned. It is like seeing a senior dev's code but not their thought process. #model-choice #ai-products
- [18:48](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1128s) For security work, an open-weight model like K3 can be the practical choice because frontier models often refuse those requests. Why: Per Vercel's CEO, internal evals rated K3 top-tier at cybersecurity while Fable refused every attempt. Theo adds that GPT-4 Soul is stronger but much more expensive. #model-choice #model-cost #developer-tools
- [20:51](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1251s) Harden important infrastructure now, before capable unrestricted open-weight models are widely downloadable. Why: He cites K3 finding a zero-day in the latest Redis server in 27 minutes with 32 sub-agents. He also notes Hugging Face had to use an open model for forensics because major-lab models blocked security questions. #coding-agents #developer-tools #ai-products
- [21:52](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1312s) Open-weight Chinese models win US business adoption mainly because they can be hosted on American infrastructure, not through Chinese APIs. Why: Theo argues US companies won't send their data to China if they can avoid it, so open weights are what make these models usable for them. #model-choice #ai-products
- [30:31](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1831s) Compare models on cost per completed task, not price per token. Why: K3's tokens are about half the price, but it uses roughly 2x the tokens of OpenAI's model, so per-task cost ends up similar or higher. #model-cost #model-choice
- [31:02](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1862s) Include speed in model evaluation: on the official APIs, K3 takes about 4x longer per task. Why: It uses twice the tokens at half the speed. Theo bets per-task cost won't improve more than about 20% over the next few months. #model-choice #model-cost #coding-agents
- [31:33](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1893s) Choose K3 to get around frontier-lab restrictions or for its unique strengths, such as 3D work, not to save money against OpenAI's top model. Why: Its price-to-performance doesn't beat GPT 5.6. Its edge is unrestricted, downloadable use and a few capabilities where it leads, like 3D. #model-choice #model-cost
- [32:34](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1954s) Theo's current coding ranking: Fable first, GPT 5.6 second, then K3 or Grok 4.5 depending on the task. Why: This is his own day-to-day judgment. He says faster K3 serving would push him to use it much more. #model-choice #coding-agents
- [33:34](https://www.youtube.com/watch?v=eTZygkJLmqs&t=2014s) Treat the long delays of Opus 5 as a possible signal that it benchmarks poorly, though Theo admits this is speculation. Why: His theory, with no inside info: Anthropic kept Fable in the $100 and $200 Max plans because Opus 5, distilled from Fable, may bench behind K3. #model-choice #usage-limits
- [35:07](https://www.youtube.com/watch?v=eTZygkJLmqs&t=2107s) Don't plan on running a frontier-scale open model like K3 on local hardware. Why: OpenAI's Dean noted it needs 64 high-tier accelerators, and Theo calls claims of running it at home stupid. #model-cost #model-choice

## Quotes

- [26:58](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1618s) "I'm tired of living in unprecedented times, but it is also really cool."
- [30:31](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1831s) "It doesn't matter the tokens are half the price if you do twice as many of them."
- [32:04](https://www.youtube.com/watch?v=eTZygkJLmqs&t=1924s) "cost efficiency when compared to 5/6 is not a great reason to use this model."
