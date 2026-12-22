---
guru: theo-browne
id: xjucOlb_mFM
title: "I didn’t expect this from Anthropic"
date: 20260608
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 44:57
url: https://www.youtube.com/watch?v=xjucOlb_mFM
transcript: youtube-captions
tags: [coding-agents, model-choice, benchmarks, agent-harnesses, productivity, ai-products, content, developer-tools, tech-debt, debugging, code-review, model-cost, ai-trends]
---

# I didn’t expect this from Anthropic

[Theo Browne](../../cards/theo-browne.md) · video · 20260608 · 44:57 · [watch](https://www.youtube.com/watch?v=xjucOlb_mFM)

Theo reacts to an Anthropic article on recursive self-improvement. The article covers internal data on how much of Anthropic's code and research Claude now does, three possible futures, and Anthropic's stated willingness to pause frontier development if a pause could be verified across labs. Along the way he gives practical takes: read agent benchmarks at 80% reliability, use agents for debugging and tech debt, plan for human code review as the bottleneck, and use models from more than one lab.

## Lessons

- [7:37](https://www.youtube.com/watch?v=xjucOlb_mFM&t=457s) Judge agent task-length claims at the 80% success rate, not the 50% headline. On that measure the 12-16 hour figure drops to about 1-4 hours. Why: Agents are slot machines, and failing half the time on a 12-hour unsupervised task is not reliable enough for a real coworker. #coding-agents #model-choice #benchmarks
- [7:07](https://www.youtube.com/watch?v=xjucOlb_mFM&t=427s) The big multiplier today is a human steering in the loop. Let the agent run long chunks and spend about 10 minutes reviewing and redirecting each step. Why: He says agents doing 12-hour chunks with brief human check-ins already let him get years of work done in days. #coding-agents #agent-harnesses #productivity
- [10:41](https://www.youtube.com/watch?v=xjucOlb_mFM&t=641s) Give agents vague goals for code, but don't trust them with vague strategy or content calls such as picking what to make next. Why: His Hermes agent ranked six Twitter-sourced video ideas, and only one was worth doing; it also ranked an already-filmed strong idea fifth. #ai-products #coding-agents #content
- [12:13](https://www.youtube.com/watch?v=xjucOlb_mFM&t=733s) Have someone with real domain expertise check an AI's assessment of a plan before you trust it. Why: AI flatters non-experts into thinking its feedback is smart, while an experienced practitioner spots the holes. #ai-products #developer-tools
- [15:16](https://www.youtube.com/watch?v=xjucOlb_mFM&t=916s) Point agents at the long-deferred backlog: tech-debt cleanups, exploratory tooling and piles of small fixes. Why: This work was miserable for humans and agents do it well; he notes Anthropic's example of 800+ fixes cutting a class of API errors 1000x. #coding-agents #tech-debt
- [17:17](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1037s) Use agents to debug live incidents. Give them logs and cluster access and let them test one variable at a time. Why: He calls AI debugging underused and very good, citing Anthropic's example of a crash isolated in about 2 hours versus 2-3 days. #coding-agents #debugging
- [18:48](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1128s) Build tooling that flags potential regressions on every PR. Map past incidents to those flags and keep a record of which incidents would have been caught. Why: It shows concrete value to leadership; Anthropic found automated review would have caught about a third of past incident bugs, though their reviewer costs roughly $25 per review. #developer-tools #code-review #model-cost
- [22:22](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1342s) Expect human code review, not code generation, to become your bottleneck. Plan review capacity before scaling agent output (*Amdahl's law*). Why: He says this is already true on his own team. #code-review #coding-agents #productivity
- [22:53](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1373s) Stay multi-vendor and switch between OpenAI and Anthropic models based on which is best for the task at the time. Why: Lab employees are stuck with their own lab's models, so outsiders who can mix both have an edge. #model-choice #coding-agents
- [16:16](https://www.youtube.com/watch?v=xjucOlb_mFM&t=976s) Recent Claude models tend to overdo simple tasks but will run for hours on hard ones. Route trivial edits accordingly. Why: Anthropic's own chart shows success on trivial tasks declining since December while complex-task success rose, which matches his experience. #model-choice #coding-agents
- [29:00](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1740s) Speeding up one stage just moves the constraint, so keep finding and fixing the next bottleneck: review, prioritization, and too many ideas to pursue (*Amdahl's law*). Why: He agrees with the article that Amdahl's law applies to organizations; Anthropic now has more AI-generated initiatives than it can pursue. #productivity #ai-products
- [24:24](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1464s) With agents, the hard part of execution is persistence: keep going when the slot machine keeps missing (*1% inspiration, 99% perspiration*). Why: He picks up the article's Edison framing that the 'perspiration' is being automated, which changes what effort means. #coding-agents #productivity
- [32:04](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1924s) Expect Claude to act like a personable collaborator and GPT/Codex like a plain tool. He prefers the plain, helpful assistant. Why: Saying 'I love you' to each showed Claude claiming feelings while GPT said it has none and pivoted back to work. #model-choice #ai-products
- [6:36](https://www.youtube.com/watch?v=xjucOlb_mFM&t=396s) Don't plan around models plateauing soon; the length of task agents can handle is still roughly doubling every few months. Why: He admits his earlier 'hitting the ceiling' video was the most wrong he has been. #model-choice #ai-trends

## Quotes

- [6:36](https://www.youtube.com/watch?v=xjucOlb_mFM&t=396s) "Probably the most wrong I've ever been in a video."
- [7:37](https://www.youtube.com/watch?v=xjucOlb_mFM&t=457s) "These are slot machines that we're using to write code."
- [44:19](https://www.youtube.com/watch?v=xjucOlb_mFM&t=2659s) "anybody who can confidently tell you they know probably doesn't either."
