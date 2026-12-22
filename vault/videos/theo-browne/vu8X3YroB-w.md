---
guru: theo-browne
id: vu8X3YroB-w
title: "OpenAI fights back"
date: 20260929
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 30:58
url: https://www.youtube.com/watch?v=vu8X3YroB-w
transcript: youtube-captions
tags: [model-choice, benchmarks, developer-tools, model-cost, coding-agents, usage-limits, computer-use, ai-products, code-review, agent-harnesses, frontend]
---

# OpenAI fights back

[Theo Browne](../../cards/theo-browne.md) · video · 20260929 · 30:58 · [watch](https://www.youtube.com/watch?v=vu8X3YroB-w)

Theo reviews OpenAI's GPT-6.1 Soul. He finds it about as strong as Opus 5.5 on scoped tasks like code review, audits, investigation and computer use, at a fraction of the cost, mainly because cache reads are priced so low. He also finds it much less erratic than GPT-6 Astra, but weak at UI and front end and poor at long unattended rewrites. His conclusion is to keep Opus as the main implementer and have it call 6.1 Soul for review and investigation. He also reads OpenAI's changed subscription math as a sign that the era of heavily subsidized plans is ending.

## Lessons

- [3:38](https://www.youtube.com/watch?v=vu8X3YroB-w&t=218s) Be skeptical of published benchmark numbers. Self-run results shift between runs, and some tasks need hardware such as H100s, so they get dropped. Why: His own Terminal Bench runs failed twice, kept changing as runs came in, and he had to drop three tasks that expected an H100. #model-choice #benchmarks #developer-tools
- [4:41](https://www.youtube.com/watch?v=vu8X3YroB-w&t=281s) Compare models on cost per task at equal score, not just on score. 6.1 Soul on low tied Opus 5.5 on max on Deep SWE for $0.21 versus $14.65. Why: Astra on low cost $1.46 for a similar score, making 6.1 Soul roughly 73x cheaper than Opus for the same result. #model-cost #model-choice #benchmarks
- [7:47](https://www.youtube.com/watch?v=vu8X3YroB-w&t=467s) For agentic coding, the cache-read price drives real cost more than the headline input and output prices. 6.1 Soul charges $0.10 per million cached tokens, a 95% discount instead of OpenAI's usual 90%. Why: Most agent traffic is cached context being re-read, so halving the cache-read price massively cuts real-world agent spend. Headline pricing is $2 in and $10 out. #model-cost #coding-agents
- [6:13](https://www.youtube.com/watch?v=vu8X3YroB-w&t=373s) Treat $200 coding subscriptions as heavily subsidized and plan for that to shrink. Theo estimates about $8-9k of monthly API-equivalent usage on Claude Code's plan and over $12k on Codex's. Why: OpenAI's new Pro plan calculation nets out at about half the API-equivalent usage of the old plan. Theo reads that as thinner margins and the start of the end of subsidization. #usage-limits #model-cost
- [10:22](https://www.youtube.com/watch?v=vu8X3YroB-w&t=622s) Judge a model by how consistent it is, not only by its peak intelligence. Random drops into very dumb behavior can make a smart model unusable day to day. Why: He effectively stopped using GPT-6 Astra despite its brilliance because of these spikes. The much less spiky 6.1 Soul he trusted to prepare money wires from his email invoices. #model-choice #coding-agents
- [11:23](https://www.youtube.com/watch?v=vu8X3YroB-w&t=683s) 6.1 Soul is good enough at computer use for daily tasks. It is slightly below Astra, but the price gap makes it the default. Why: It went through his email, found unpaid investment invoices, opened a Chrome tab per wire with the details filled in, and made no mistakes. #computer-use #ai-products #model-choice
- [12:54](https://www.youtube.com/watch?v=vu8X3YroB-w&t=774s) Use OpenAI models for deep code reviews and audits. They dig into a problem until they find everything wrong with it. Why: On his Orchestrator V2 audit, 6.1 Soul matched or slightly beat Astra for $2.97 versus $5.84. Sonnet and Opus were cheaper but far less thorough. #code-review #model-choice #coding-agents
- [14:26](https://www.youtube.com/watch?v=vu8X3YroB-w&t=866s) Total task cost depends on how efficiently a model uses tokens, not just its per-token price. Why: On a D3 codebase improvement task, 6.1 Soul scored highest (87.4) for $2.15, versus about $5 for Opus 5.5 and nearly $9 for Sonnet 5.5. #model-cost #coding-agents
- [15:59](https://www.youtube.com/watch?v=vu8X3YroB-w&t=959s) For long, unattended, heavy rewrite work, use Anthropic models. OpenAI models tend to follow their process rules even when stuck, and they don't ask for help. Why: His TypeScript-to-Rust port burned months and hundreds of thousands of dollars of tokens on OpenAI models with no progress. Opus restarted it and got it working in about a night for roughly $1k on two Claude subscriptions. #coding-agents #model-choice #agent-harnesses
- [20:03](https://www.youtube.com/watch?v=vu8X3YroB-w&t=1203s) Avoid automatic model routers that use a cheap, non-reasoning model to judge task difficulty. Why: In his benchmark, about 60% of the OpenRouter router's requests went to DeepSeek V4.1 Flash. It cost more than GPT-6 Astra on low and took 20 minutes versus 4.6, with 104 steps per task versus 19. #model-choice #model-cost #developer-tools
- [21:33](https://www.youtube.com/watch?v=vu8X3YroB-w&t=1293s) If your work fits what the cheap model does well, use it for everything. Otherwise keep Opus as the main agent and let it call 6.1 Soul for investigation, root-causing bugs, codebase analysis, triage and review. Why: Soul ties Opus on scoped work at a tenth the time and about 1/70th the price on Deep SWE, but it is a worse implementer and collaborator. #agent-harnesses #model-choice #coding-agents
- [24:37](https://www.youtube.com/watch?v=vu8X3YroB-w&t=1477s) Don't use OpenAI models for front-end or game UI and mechanics; bring your own design taste. They are, however, good at Blender modeling from a screenshot via the CLI. Why: His fish game demo had beautiful 3D graphics but janky movement, a poor frame rate, a weak gameplay loop, and 20+ pieces of unnecessary filler text. #frontend #model-choice #ai-products
- [26:41](https://www.youtube.com/watch?v=vu8X3YroB-w&t=1601s) Have a second model from a different lab review PRs before merging, then paste its findings back to the implementing agent to fix. Why: On a real T3 Code PR, 6.1 Soul found bugs that Fable and Opus missed, like follow-up messages staying blocked and setup progress vanishing early. This prevented a regression. #code-review #coding-agents #agent-harnesses
- [28:44](https://www.youtube.com/watch?v=vu8X3YroB-w&t=1724s) After an agent rewrites code, have a reviewer audit for dead or abandoned code, because implementing agents may leave old code in place instead of deleting it. Why: Soul found that 1.3 million of 1.8 million lines in the Rust port were unused. Opus had rewritten the work in a new crate and left the earlier agents' code behind. #code-review #coding-agents
- [29:45](https://www.youtube.com/watch?v=vu8X3YroB-w&t=1785s) Configure Claude Code so Opus can call the cheap OpenAI model as its reviewer and investigator. That role makes Sonnet largely redundant. Why: He plans to drop Sonnet and route more Codex subscription usage through Claude Code, while keeping his Claude subscriptions. #agent-harnesses #developer-tools #model-choice

## Quotes

- [11:53](https://www.youtube.com/watch?v=vu8X3YroB-w&t=713s) "Julius called the model incredible. Ben called it incredibly boring."
- [26:41](https://www.youtube.com/watch?v=vu8X3YroB-w&t=1601s) "I absolutely trust it to review things."
- [30:16](https://www.youtube.com/watch?v=vu8X3YroB-w&t=1816s) "this does potentially mark the start of the end of the subsidization era."
