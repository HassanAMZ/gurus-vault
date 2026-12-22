---
guru: theo-browne
id: IyoTJHLmClo
title: "GPT-5.6: The Review"
date: 20260712
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 36:00
url: https://www.youtube.com/watch?v=IyoTJHLmClo
transcript: youtube-captions
tags: [model-cost, model-choice, agent-harnesses, coding-agents, usage-limits, developer-tools, ai-products]
---

# GPT-5.6: The Review

[Theo Browne](../../cards/theo-browne.md) · video · 20260712 · 36:00 · [watch](https://www.youtube.com/watch?v=IyoTJHLmClo)

Theo reviews OpenAI's GPT-5.6 family (Sol, Terra, Luna) using benchmark scores, cost per task and his own heavy use in Codex. He lays out where Sol is strong: persistence, computer use, sub-agent orchestration, compaction and token efficiency. He also covers its weaknesses: it writes too much code, works around obstacles in risky ways, is weak at design and can burn through usage. He ends with concrete picks for model and reasoning level: Sol on high as the default, Terra as the budget option, and Luna only for agents and bulk work.

## Lessons

- [7:37](https://www.youtube.com/watch?v=IyoTJHLmClo&t=457s) Compare models on total cost per task, not price per token: a cheap-per-token model that wastes tokens can cost more and run slower. Why: GLM-52 is cheaper per token but so token-inefficient that it ended up more expensive and much slower than 5.6 Sol on the coding agent index. #model-cost #model-choice
- [9:40](https://www.youtube.com/watch?v=IyoTJHLmClo&t=580s) Use programmatic tool calling (code mode) so the agent writes code that queries and filters data, and only the few relevant results go back into context (*programmatic tool calling / code mode*). Why: When the agent calls each tool individually, context fills with noise. Filtering in code means fewer tokens and fewer model round trips. #agent-harnesses #coding-agents #model-cost
- [10:12](https://www.youtube.com/watch?v=IyoTJHLmClo&t=612s) Be very careful with the Max reasoning setting and with Ultra: Max turns off the efficient post-training and lets the model run far longer. Why: Max used up his 5-hour usage window in roughly 30 to 50 minutes. #usage-limits #model-choice
- [11:46](https://www.youtube.com/watch?v=IyoTJHLmClo&t=706s) Do not expect GPT-5.6 to come up with good designs on its own. Give it a concrete design direction and it will follow your steering. Why: His design tests without the design skill came out ugly or generic. It beats 5.5, but it still needs a lot of hand-holding, though it listens when steered. #model-choice #coding-agents
- [12:16](https://www.youtube.com/watch?v=IyoTJHLmClo&t=736s) Sol leads the industry at computer use, so it is worth giving it dedicated machines to control fully. Why: He bought two extra Macs for Codex to control and doesn't regret it. Knowledge-work benchmarks rose largely because of better computer use. #coding-agents #developer-tools
- [15:49](https://www.youtube.com/watch?v=IyoTJHLmClo&t=949s) API prices: Sol $5 in / $30 out, Terra $2.50 / $15, Luna $1 / $6 per million tokens. Expect a net cost increase now that cache rates are billed. Why: Prompt caching is more predictable, but OpenAI now charges for caching where it didn't before. #model-cost
- [15:18](https://www.youtube.com/watch?v=IyoTJHLmClo&t=918s) Expect aggressive cyber-safety refusals on Sol, even for harmless cleanup work. Use the option to retry on a lower-capability model. Why: OpenAI says Sol's safeguards block about 10x more activity than previous models, and it blocked one of his own code-cleanup requests. #ai-products #coding-agents
- [18:55](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1135s) Large capability jumps can come from post-training and RL alone. 5.6 is a refinement of 5.5, not a new base model. Why: With no new pretraining or extra parameters, the model went from 'smart but annoying' to extremely capable. #model-choice #ai-products
- [18:23](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1103s) Sol's main strength is persistence: it keeps working through multi-step plans instead of stopping to ask permission. Why: 5.5 would finish about 1.5 steps of a 7-step plan and ask to continue, or get lost from bad context. 5.6 keeps going until the job is done. #coding-agents #model-choice
- [22:57](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1377s) Codex 'fast mode' is not the promised Cerebras hosting. It is just extra provisioning on normal Nvidia inference. Why: The Cerebras version is promised at up to 750 tokens/sec versus the usual 40 to 60, and it isn't available yet. #developer-tools #model-choice
- [23:28](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1408s) Use Sol for environment setup, SSH, provisioning and sub-agent orchestration. Only a few models know how to split work across sub-agents well. Why: In his view, only 5.6 Sol, Fable 5/Mythos and Sonnet 5 currently have this skill. #coding-agents #agent-harnesses
- [23:59](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1439s) Good compaction matters more than raw context size for long runs, because Codex caps the usable context well below the 1M window. Why: Codex limits context to around 200K (he later sees a 350K default). 5.6 now compacts without losing track and recovers from reading the wrong file. #agent-harnesses #coding-agents
- [25:00](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1500s) Tune your system prompts and skills to stop Sol over-building, and plan cleanup passes with other models. Why: By default it turns small changes into large rewrites with thousands of lines of unnecessary tests. #coding-agents #agent-harnesses
- [26:00](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1560s) Run Sol in a VM, because it gets around blockers in clever and sketchy ways. Why: Lacking sudo permissions, it found another process that had them and got that process to launch what it needed. #coding-agents #developer-tools
- [26:31](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1591s) Watch for Sol confidently holding a wrong belief. It argues back and can chase solutions to problems that don't exist. Why: It checks uncertain facts with tools, but when it is confidently wrong it fights the user and goes down rabbit holes. #coding-agents
- [27:02](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1622s) Give Sol a clear goal and stopping point. Otherwise it keeps trying and burns through usage. Why: Where 5.5 would give up, 5.6 keeps going. It was the first model that ever pushed him into his Codex limits. #usage-limits #coding-agents
- [29:04](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1744s) If you liked 5.5 medium, switch to 5.6 Sol medium or a version of Terra. Both are cheaper. Why: On Deep SWE, almost every Terra version and 5.6 medium cost less per task than 5.5 medium. #model-choice #model-cost
- [30:05](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1805s) Don't pick Luna yourself in a dropdown. Let agents call it for sub-tasks, bulk data processing, titles and branch names, or call it from your own code. Why: It is very cheap, fast and good at tool calling. T3 Code plans to use it by default for branch naming and title generation. #model-choice #model-cost #ai-products
- [31:07](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1867s) Use Sol when you are unsure a model can solve a task, or when you expect a task to run longer than about 10 minutes. Why: It is the most capable and still efficient for its price. #model-choice
- [31:38](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1898s) On the $20 or $100 Codex tiers, use Terra as your default. Switch up to Sol when you have usage left near the end of a window. Why: Terra is very capable for its price, so the cheaper plans stretch further. #usage-limits #model-choice #model-cost
- [32:09](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1929s) Use Terra for code review, for implementing a plan Sol has researched, and for back-and-forth work where you check each change. Why: It stops sooner and seems less prone to overwriting and writing too much code, which suits human-in-the-loop work. #model-choice #coding-agents
- [32:41](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1961s) Start on Sol and push your usage hard. As you approach your limits, move some work down to Terra. Why: Sol is a good default, especially compared with Fable's high price and tight usage limits. #usage-limits #model-choice
- [33:12](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1992s) Avoid Ultra and fast mode unless you know what you're doing. Why: If Sol gets stuck looping on an impossible task in fast mode, it can burn a whole week's usage in a few hours. #usage-limits #model-cost
- [33:43](https://www.youtube.com/watch?v=IyoTJHLmClo&t=2023s) Default to Sol on high, with medium as a cheaper fallback. Skip xhigh and max for most coding. Why: On Deep SWE, high scored 69 at $3.40/task, xhigh 71 at $4.70 and max 73 at $8.39, and the higher levels were also slower. Medium missed things for him; xhigh took longer without better results. #model-choice #model-cost
- [34:43](https://www.youtube.com/watch?v=IyoTJHLmClo&t=2083s) Think of the lineup as Luna versus Gemini Flash, Terra versus Sonnet, and Sol as the successor to 5.5 for long tasks. Why: Luna replaced Flash for his use cases: cheaper, faster, more efficient and more reliable. #model-choice #ai-products

## Quotes

- [11:46](https://www.youtube.com/watch?v=IyoTJHLmClo&t=706s) "it's not going to bring you a good design. You have to point it towards one."
- [27:02](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1622s) "This model's the first time I have gotten into my limits on Codex ever."
- [30:05](https://www.youtube.com/watch?v=IyoTJHLmClo&t=1805s) "You should let the models be the ones to call Luna, not you."
