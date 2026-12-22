---
guru: theo-browne
id: vRS2leJLAI0
title: "I thought AI was gonna get cheaper?"
date: 20261012
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 18:18
url: https://www.youtube.com/watch?v=vRS2leJLAI0
transcript: youtube-captions
tags: [model-cost, model-choice, coding-agents, ai-products, usage-limits, agent-harnesses, developer-tools]
---

# I thought AI was gonna get cheaper?

[Theo Browne](../../cards/theo-browne.md) · video · 20261012 · 18:18 · [watch](https://www.youtube.com/watch?v=vRS2leJLAI0)

Theo argues that AI did get much cheaper, even though bills keep rising, and that per-token price is the wrong way to measure it. He breaks cost into three parts: price per token, tokens used per task, and cost to reach a given level of intelligence. Using Artificial Analysis data, he shows that cost at a fixed capability level falls far more than 10x a year, and says bills grow because agents now do much bigger, longer, end-to-end work (a Jevons paradox effect).

## Lessons

- [4:05](https://www.youtube.com/watch?v=vRS2leJLAI0&t=245s) Don't judge model cost by per-token price alone. Look at three things: price per token, tokens needed per task, and cost to reach the intelligence level you need (*Three dimensions of AI cost (token cost, tokens per task, cost per intelligence level)*). Why: The top models' per-token prices rose 5-10x, yet the cost of getting a given result fell sharply. #model-cost #model-choice
- [5:07](https://www.youtube.com/watch?v=vRS2leJLAI0&t=307s) Cheap small models are now viable for agentic work. GLM 5.3 Flash costs about $0.15 in / $0.50 out per million tokens, often half that on sale. Why: At roughly 1/20 to 1/30 of GPT-5's per-token price, it still beats GPT-5 on most real-world agentic tasks. #model-cost #model-choice #coding-agents
- [6:09](https://www.youtube.com/watch?v=vRS2leJLAI0&t=369s) Check cost per completed task, not the sticker price. Token-hungry models erase most of their per-token discount. Why: Gemini 3 8 Flash's price gap to Astra/Fable shrinks from over 10x to under 3x per task. Sonnet 5 ended up costing more per task than Astra because it burns tokens. #model-cost #model-choice
- [7:10](https://www.youtube.com/watch?v=vRS2leJLAI0&t=430s) Match the cost metric to the workload. For bulk ingestion or classification (e.g. 800k tokens in), pick the cheapest input-token model. For agentic dev work, prioritize caching, reliability and token efficiency. Why: In input-heavy jobs the output barely matters, so input price dominates. In long agent runs, wasted tokens and retries dominate the cost. #model-choice #model-cost #coding-agents
- [7:40](https://www.youtube.com/watch?v=vRS2leJLAI0&t=460s) Use the cost-vs-intelligence Pareto frontier and choose the lowest score that's good enough. The last few benchmark points are very expensive (*Pareto frontier of cost vs intelligence*). Why: A score of 45-46 costs about $0.82 per task, while moving into the 50s costs $3.26, roughly 3x more for a few points. #model-choice #model-cost
- [9:13](https://www.youtube.com/watch?v=vRS2leJLAI0&t=553s) To see real price trends, fix a capability level and track what it costs over time. Why: DeepSeek V4 Flash roughly matches GPT-5 Codex High and is 21x cheaper on input and 55x cheaper on output. Even if it used 3x more tokens, that is still about a 20x improvement. #model-cost #model-choice
- [10:47](https://www.youtube.com/watch?v=vRS2leJLAI0&t=647s) Expect the cost of any capability tier to collapse within months of its debut, and the drops are getting faster. Why: The 10-20 score tier went from $15 per task (o1-preview, Sep 2024) to $0.16 (Grok-3 mini, Feb 2025). The 20 tier went from $1.55 (o3) to $0.26, then $0.10, then $0.047. #model-cost #ai-products
- [11:49](https://www.youtube.com/watch?v=vRS2leJLAI0&t=709s) Each new top intelligence tier launches at only a modestly higher price than the previous one. The o1 jump was the expensive exception. Why: On Artificial Analysis's log-scale chart, later tier entrants such as Opus 4.7 at $3.85 per task were roughly in line with earlier tier launches. #model-cost
- [13:20](https://www.youtube.com/watch?v=vRS2leJLAI0&t=800s) Rising AI bills mostly reflect more usage per prompt, not pricier intelligence. Agents now go end to end, e.g. from a bug screenshot to a landed fix. Why: Models stay on task longer and need less intervention, so they generate far more tokens. That is a sign of success. #coding-agents #model-cost #usage-limits
- [13:51](https://www.youtube.com/watch?v=vRS2leJLAI0&t=831s) Treat AI spend as a Jevons paradox. Cheaper, better capability opens new uses, so total spend goes up (*Jevons paradox*). Why: Cheap coal and steam power led to more total spending on them because they became usable in more places. #model-cost #ai-products
- [14:51](https://www.youtube.com/watch?v=vRS2leJLAI0&t=891s) Prefer a current cheap model over last year's frontier model. Newer models handle vision, tool calls and hours-long agent runs much better. Why: He says he would rather use GLM 5.3 Flash for everything than GPT-5 for anything. GPT-5's only edge is some built-in knowledge that doesn't need search. #model-choice #agent-harnesses #coding-agents
- [15:21](https://www.youtube.com/watch?v=vRS2leJLAI0&t=921s) Give small models good tools such as search instead of paying for a bigger model's stored knowledge. Why: With a search tool, he expects a small modern model to beat GPT-5 on knowledge tasks by about an order of magnitude, because it searches and uses tools well. #agent-harnesses #model-choice #developer-tools
- [16:21](https://www.youtube.com/watch?v=vRS2leJLAI0&t=981s) Flat benchmark scores can mean the benchmarks are saturated, not that progress has stopped. Don't read a plateau from old benchmarks. Why: His 2024 'AI isn't going to keep improving' take was wrong. GPT-4-era benchmarks stopped showing gains only because new benchmarks were needed. #model-choice #ai-products
- [17:52](https://www.youtube.com/watch?v=vRS2leJLAI0&t=1072s) Judge LLM spend against the work it produces. Large daily bills (e.g. $1,500/day) are possible only because the models can now do that much work. Why: Older models couldn't have used that budget. They weren't cheaper per result, they just couldn't get that much done. #model-cost #usage-limits #coding-agents

## Quotes

- [1:01](https://www.youtube.com/watch?v=vRS2leJLAI0&t=61s) "The short version of what happened here is it did actually get cheaper. We're just not measuring it right."
- [4:05](https://www.youtube.com/watch?v=vRS2leJLAI0&t=245s) "token cost is one of the worst ways to measure cost."
- [13:20](https://www.youtube.com/watch?v=vRS2leJLAI0&t=800s) "The fact that we are generating way more tokens per prompt is success."
