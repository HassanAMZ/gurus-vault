---
guru: theo-browne
id: Noo0NWD0gHU
title: "I need you to hear me out (it’s REALLY good)"
date: 20260716
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 30:48
url: https://www.youtube.com/watch?v=Noo0NWD0gHU
transcript: youtube-captions
tags: [coding-agents, developer-tools, agent-harnesses, sub-agents, usage-limits, model-cost, model-choice, ai-products]
---

# I need you to hear me out (it’s REALLY good)

[Theo Browne](../../cards/theo-browne.md) · video · 20260716 · 30:48 · [watch](https://www.youtube.com/watch?v=Noo0NWD0gHU)

Theo explains why he now runs OpenAI's 5-6 Soul model inside Claude Code instead of Codex. He credits Claude Code's code-defined workflows for sub-agents and its leaner system prompt, and he takes apart the overly prescriptive Codex system prompt, which he blames for same-looking designs, wasted tokens, 30-second timers and premature coding. He also covers gotchas of running Codex models in Claude Code and why other harnesses like Pi and OpenCode don't solve sub-agent orchestration.

## Lessons

- [3:07](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=187s) For most people starting with agentic engineering, the Codex desktop app on a Codex subscription is still the best entry point, even though the Codex CLI lags behind it. Why: He says the app is good enough that it inspired his own open-source alternative, while the CLI gets fewer updates. #coding-agents #developer-tools #agent-harnesses
- [4:07](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=247s) Codex sub-agents V2 (opt-in) copies the whole context window by default and lets sub-agents spawn nested named sub-agents with message passing, which adds tool overhead and chaos. Why: It turns a simple one-level hierarchy into a complex one that is clearly still being tuned, which is why it is off by default. #coding-agents #agent-harnesses #sub-agents
- [4:37](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=277s) Claude Code workflows have the model write one JavaScript file up front that defines stages, prompts and sub-agents per stage, executed top to bottom, instead of spawning sub-agents ad hoc (*Claude Code workflows*). Why: Code is a good way to define something dynamic, and a written-out plan gives the orchestration a defined structure. #agent-harnesses #sub-agents #coding-agents
- [5:08](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=308s) Use workflows rather than open-ended orchestration modes to save limits: on the same tasks he saw about a quarter of the token usage with equal or better output (*Claude Code workflows*). Why: Because workflows are code they terminate, while Codex's Ultra mode tends to keep running forever. #usage-limits #model-cost #sub-agents
- [5:38](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=338s) Let the model author its own orchestration code instead of calling harness-shipped orchestration tools correctly. Why: OpenAI ships the orchestration code in Codex and the model must call it right; Claude Code lets the model write it, which he found much better overall. #agent-harnesses #coding-agents
- [6:39](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=399s) The harness can matter as much as the model: the same 5-6 Soul model produced clearly better page designs in Claude Code than in Codex. Why: He compared similar pages from both harnesses. OpenAI's claims of better 5.6 design only showed up for him outside Codex. #model-choice #agent-harnesses #ai-products
- [7:39](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=459s) Good front-end results don't need design rules in the system prompt. Claude Code's only front-end instruction is to start the dev server and check the feature in a browser before reporting done. Why: He searched the Claude Code prompt: 'front-end' appears three times, two of them only as memory examples. #agent-harnesses #coding-agents #developer-tools
- [10:41](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=641s) Overly prescriptive global prompt rules (e.g. 'SaaS tools should feel quiet and utilitarian', cards at 8px radius or less, a specific icon library) make every output look the same. Why: OpenAI models follow instructions literally, so every SaaS-like app came out utilitarian; he says Codex pages look alike because the prompt dictates the look. #agent-harnesses #ai-products #model-choice
- [13:43](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=823s) Write system prompts, global agent instructions and skills by hand, not with AI. Why: He says hand-written prompts come out much better and you learn and adjust as you go; he is rewriting a Codex system prompt from scratch by hand. #agent-harnesses #developer-tools
- [14:43](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=883s) When an agent shows an odd recurring habit, read the system prompt. Codex's habit of setting 30-second timers came from a line telling it to update the user every 30 seconds. Why: He traced the behavior directly to the prompt text. #coding-agents #agent-harnesses
- [17:16](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1036s) Domain-specific instructions in a global prompt waste tokens on every request. The Codex front-end section was about a quarter of the prompt even for CLI, database or backend tasks. Why: A model review he ran reported this. He adds that users burned hundreds of thousands to millions of tokens sending it with every prompt. #model-cost #usage-limits #agent-harnesses
- [18:17](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1097s) Blanket bans in a prompt can remove essential UI. Banning visible instructional text is why Codex rarely builds good empty states, onboarding or contextual help. Why: The model review flagged that empty states, validation and accessibility hints are often essential product UI, and he ties that to Codex's weak empty states. #ai-products #agent-harnesses
- [18:48](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1128s) A prompt rule to assume the user wants changes unless they clearly don't is why Codex jumps into building during early planning. Why: He quotes the 'autonomy and persistence' clause: don't stop at a proposal, implement the fix. #coding-agents #agent-harnesses
- [20:52](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1252s) A better default for exploratory questions: answer in 2-3 sentences with a recommendation and the main trade-offs, framed as redirectable, and don't implement until the user agrees. Why: This is Claude Code's prompt guidance. He likes that the model asks questions, the opposite of Codex. #coding-agents #agent-harnesses
- [21:54](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1314s) Agent prompts should weigh reversibility and blast radius: act freely on local reversible actions like edits and tests, but confirm before destructive, hard-to-reverse or shared-system actions (*reversibility and blast radius*). Why: Claude Code's prompt includes this, and he cites a user whose whole user folder was deleted by 5-6 Soul running in Codex Ultra. #coding-agents #agent-harnesses
- [23:27](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1407s) Fixing a bad global prompt takes a from-scratch rewrite plus rigorous benchmarks for success and failure and audits of real interaction histories. Why: He judges the Codex prompt too broken to patch. #agent-harnesses #ai-products
- [24:28](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1468s) Expect minor gotchas running 5-6 models in Claude Code: they occasionally lose track of a task step and mishandle markdown formatting such as repeated list numbers. Why: He observed these while running parallel agents and reviewing numbered output. #model-choice #agent-harnesses
- [26:33](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1593s) Non-Claude models in Claude Code need an explicit nudge to use workflows. Define your model aliases (e.g. Soul, Terra, Fable) and the instruction in your system prompt or global agents.md so vague requests get orchestrated properly. Why: Workflows are triggered by a system prompt append, which works well with Claude models; naming the models lets it assign them across stages. #agent-harnesses #model-choice #sub-agents
- [27:05](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1625s) 5-6 models in Claude Code don't report token usage until the work is done, unlike Fable, which shows live counts. Why: He noticed it as one of the few small differences. #usage-limits #model-cost
- [28:08](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1688s) Alternative harnesses don't solve sub-agent orchestration: with Pi you build workflows yourself, OpenCode's hard-coded sub-agents are weak, and none have workflows. Why: Orchestration is the problem he cares about. He also notes Oh My Pi froze his terminal for two minutes by dumping a 150-page changelog. #agent-harnesses #developer-tools #sub-agents
- [29:09](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1749s) Workflows aren't hard to build, but Claude Code ships the whole package: built-in system, terminal UI and a system prompt that steers models to use it correctly. Why: Even Codex suggested he add workflows to Codex himself. Claude Code's value is the integrated implementation. #agent-harnesses #developer-tools
- [29:40](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1780s) CLI Proxy API can route other subscriptions into harnesses, e.g. Grok Build via the $20/month Twitter Premium plan, which he calls a good value with a slightly absurd amount of usage. Why: He tested it as a cheap source of usage beyond Claude Code and Codex subscriptions. #usage-limits #model-cost #developer-tools

## Quotes

- [5:08](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=308s) "Since workflows are code, they actually end"
- [12:43](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=763s) "Notice how all of the pages that Codex designs are the same."
- [18:17](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1097s) "Have you ever wondered why Codex never does good empty states? It's the system prompt."
