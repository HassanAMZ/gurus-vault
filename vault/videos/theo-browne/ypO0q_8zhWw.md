---
guru: theo-browne
id: ypO0q_8zhWw
title: "Why is OpenAI so much more efficient?"
date: 20260630
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 31:30
url: https://www.youtube.com/watch?v=ypO0q_8zhWw
transcript: youtube-captions
tags: [model-choice, model-cost, coding-agents, agent-harnesses, usage-limits, ai-products]
---

# Why is OpenAI so much more efficient?

[Theo Browne](../../cards/theo-browne.md) · video · 20260630 · 31:30 · [watch](https://www.youtube.com/watch?v=ypO0q_8zhWw)

Theo explains why OpenAI's GPT-5.5 reaches strong coding-benchmark scores on far fewer tokens than Gemini, Opus or Fable. He walks through input tokens (cached and uncached), output tokens (reasoning and answer), compaction and caching, and shows that reasoning tokens drive total cost because they are re-read on every agent step. He argues that leaked terse 'grug-speak' reasoning traces explain OpenAI's efficiency, and that the same choice shapes context-window behavior, Claude's feel, and how you should compare model cost.

## Lessons

- [0:30](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=30s) On Deep SWE, GPT-5.5 medium beat Opus 4.8 while using about 20K tokens versus Opus's 50K, and even GPT-5.5 xhigh used only about 46K. Why: He cites the Deep SWE chart that plots score against tokens used per task. #model-choice #model-cost #coding-agents
- [3:01](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=181s) Judge models by score per token spent: the best Gemini models used about 270K tokens to score roughly half of what OpenAI scored with 20K. Why: That is a 12 to 14x token gap for a much worse result, so a cheap per-token price can still mean a costly task. #model-choice #model-cost
- [6:06](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=366s) In an agent loop, every earlier prompt, model output and tool-call result is sent back as input on the next step, so a two-sentence prompt can still cost many input tokens. Why: The model generates each step from the entire history, not just your latest message. #coding-agents #agent-harnesses #model-cost
- [7:07](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=427s) Compaction cuts history cost by having the model summarize earlier context into a short version, but specific details can get lost and the agent may lose track of its task. Why: The summary only roughly captures intent, so precise details from the long history disappear. #agent-harnesses #coding-agents
- [8:07](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=487s) Structure agent calls so the history prefix stays cacheable: GPT-5.5 input costs $5 per million tokens uncached but $0.50 cached, while output stays expensive. Why: The provider saves the model state up to a point and only computes the newly added content. #model-cost #agent-harnesses
- [9:39](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=579s) Reasoning improves answer quality but multiplies tokens. In his skateboard-trick example, a model used 1,307 tokens with reasoning versus 745 in instant mode, for an answer of only a few words. Why: Reasoning lets the model catch mistakes and explore options before answering, which boosted capability starting with o1, but every one of those tokens is billed. #model-cost #model-choice
- [15:47](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=947s) The biggest efficiency lever is less reasoning, not shorter answers or better prompts. Why: Reasoning tokens are generated once and then re-read on every later step, so cutting them reduces total usage far more than linearly. #model-cost #coding-agents #usage-limits
- [17:20](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1040s) Compare model cost at a fixed intelligence level rather than by list price. Why: GPT-5.5 doubled prices over 5.4 ($2.50/$15 to $5/$30 per million), yet 5.5 medium beat 5.4 xhigh at under half the tokens and about half the cost. At max effort 5.5 xhigh did cost more: $723 versus $565. #model-cost #model-choice
- [13:13](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=793s) Frontier labs (OpenAI, Anthropic, Google) return only summaries of reasoning, so you cannot audit token counts or debug why an agent went down a wrong path. Why: Raw traces would let competitors copy model behavior, so the labs hide them and the reported reasoning-token counts must be taken on trust. #ai-products #model-choice
- [19:55](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1195s) OpenAI appears to train its models to reason in terse, broken 'grug' shorthand while still writing polished final answers, which cuts reasoning tokens a lot (*Grug brain developer (from Carson Gross, the creator of HTMX)*). Why: Leaked traces show fragments like 'Need add VAE encode for images. Try.', and users never see the raw reasoning anyway, so its style does not matter. #model-cost #model-choice
- [23:59](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1439s) His opinion: Claude feels nicer to talk to partly because it likely reasons in plain English, and Anthropic has less incentive to cut tokens since fewer tokens means less revenue. Why: Claude's reasoning traces are visibly much longer, and labs earn per token generated. #model-choice #ai-products
- [25:00](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1500s) Expect Claude's long contexts to need compaction when resuming old threads: its 1M context exists to hold long reasoning, and its reasoning traces are discarded after about 10 to 20 minutes. Why: Its verbose reasoning needs room, it is weak at compaction, and keeping the traces would make costs absurd. #coding-agents #agent-harnesses #usage-limits
- [25:31](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1531s) OpenAI models hold more work in a context of about 200K, but by his untested assumption they degrade sooner as context fills, which is likely why Codex does not enable 1M context by default. Why: A long history of shorthand is harder to track than formatted text with headers and lists. #coding-agents #model-choice #usage-limits
- [26:33](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1593s) Codex includes fast mode in its subscription while Claude Code charges API prices for it. Why: He reads this as a sign that OpenAI has more spare compute than Anthropic. #usage-limits #coding-agents #model-cost
- [29:04](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1744s) Open-weight models still show raw reasoning: GLM 5 rambles with 'wait, actually' (1,516 tokens), while GLM 5.2 reaches the same correct answer in about 600. Why: Reinforcement learning is inventing new, more compact reasoning styles that replace the old self-correcting monologue. #model-choice #model-cost
- [30:35](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1835s) Open-weight models still lag on efficiency: on Artificial Analysis tasks GLM-5.2 averaged 42,790 tokens per task versus about 5K for GPT-5.5 medium. Why: That is roughly 10x the tokens for similar intelligence. #model-choice #model-cost

## Quotes

- [16:18](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=978s) "Reducing the number of tokens in reasoning is an exponential decrease in the amount of tokens used overall."
- [22:28](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1348s) "It's silly, but it works."
- [27:03](https://www.youtube.com/watch?v=ypO0q_8zhWw&t=1623s) "When a model provider tells us a certain number of reasoning tokens were generated, we can't see them."
