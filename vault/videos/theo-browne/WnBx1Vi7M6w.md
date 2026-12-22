---
guru: theo-browne
id: WnBx1Vi7M6w
title: "More Prompts = Worse Code?"
date: 20260603
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 20:29
url: https://www.youtube.com/watch?v=WnBx1Vi7M6w
transcript: youtube-captions
tags: [coding-agents, agent-harnesses, technical-debt, developer-tools, model-choice, ai-products, model-cost]
---

# More Prompts = Worse Code?

[Theo Browne](../../cards/theo-browne.md) · video · 20260603 · 20:29 · [watch](https://www.youtube.com/watch?v=WnBx1Vi7M6w)

Theo reacts to an article by Shawn Gottesdiener arguing that prompts (agents.md, skills, MCPs, system prompts) are technical debt that decays silently with every model upgrade. He agrees and argues for running stock third-party coding tools with as little configuration as possible, keeping agent files short, factual and hand-written, and regularly auditing and deleting stale prompt files.

## Lessons

- [0:30](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=30s) Treat prompt files (agents.md, claude.md, skills, system prompts) as technical debt that needs maintenance, just like code (*prompt technical debt*). Why: Endorsing the article: prompts shape agent behavior and go stale like code, and his own T3 Code agent.md is out of date and possibly causing problems. #coding-agents #agent-harnesses #technical-debt
- [3:31](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=211s) Aim to write as little code as possible. Deleting code is a win. Why: Every line adds complexity and maintenance burden. Theo says he left Twitch having deleted more code than he added. #technical-debt #developer-tools
- [5:01](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=301s) Don't expect AI to hold a whole large codebase in context. Agents work best searching (grep) for what they need, like humans do. Why: Cursor bet on ever-bigger context windows to load whole codebases. Claude Code just grepped and did a much better job. Neither humans nor AI can confidently track a million-line codebase. #coding-agents #agent-harnesses #model-choice
- [6:02](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=362s) If your product builds system prompts dynamically per model, provider and enabled tools, recognize that the string-assembly code is itself a growing pile of debt. Why: T3 Chat adjusts its system prompt by tool toggles and model, partly because models like Gemini need extra steering. Theo calls the result complex and borderline necessary. #ai-products #model-choice #technical-debt
- [7:03](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=423s) Expect the same model to perform differently across harnesses, mostly because of system prompt differences. Why: Some benchmarks show Opus doing 10 to 30% better in Cursor than in Claude Code. Cursor A/B tests prompt tweaks per model, and one engineer tuned a blurb overnight to stop Gemini 3 Pro from overusing tools. #agent-harnesses #model-choice #coding-agents
- [8:04](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=484s) Don't bother guarding your system prompt as a secret. The value is in iterating on and testing it. Why: T3 Chat users regularly 'steal' its prompt. Theo doesn't care and would rather get feedback on it. #ai-products #agent-harnesses
- [8:35](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=515s) Installing a plugin, skill or MCP server, or switching tools, changes your prompt even though you didn't write it. Why: Theo shows that Codex lists every installed plugin and skill in its system prompt, including a front-end design skill that keeps reappearing after he deleted it. #coding-agents #agent-harnesses #developer-tools
- [9:36](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=576s) Don't blindly install every MCP that sounds useful. Models use tools just because they're available, and the definitions eat context. Why: He has seen people with half their context gone before a session starts, who then conclude the AI is dumb. #coding-agents #agent-harnesses #model-cost
- [10:37](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=637s) Prompts and tool descriptions are model-specific. Re-check them on every model release, even minor version bumps. Why: In early testing, Codex with 5.4 over-searched and polluted its context until OpenAI fixed the tool descriptions. Going from 5.4 to 5.5 forced him to rethink his prompting entirely, and even 5.5 low vs. x-high feel different. #model-choice #coding-agents #agent-harnesses
- [11:08](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=668s) Before concluding a new model or tool got worse, check whether your old custom prompts are the problem. Why: A model that excelled in the lab's own tools bombed in his older customized setup. Prompts tuned in January can be harmful by February without anyone noticing. #model-choice #coding-agents
- [12:12](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=732s) Evaluate each new model in the most minimal harness first, then add tools or instructions only to fix specific problems you hit (*Unix philosophy / minimal harness*). Why: This shows what the model does well with nothing added. Pi starts under 1,000 tokens of context, while Claude Code starts around 10K or more and its full system prompt is cited at 65K. #agent-harnesses #model-choice #coding-agents
- [13:43](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=823s) Expect prompt debt to fail quietly as degraded output, not as visible errors, so it needs deliberate checks. Why: Code debt shows up as errors or slowdowns and stays stable when untouched. A prompt can break silently on any model upgrade. #coding-agents #technical-debt
- [14:14](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=854s) Remove stale lines in agent files that describe a past project state, such as 'very early WIP, sweeping changes encouraged' or 'Codex first'. Why: T3 Code's agent.md went two months without updates while the codebase was rewritten multiple times. Theo says those lines likely push models toward wrong behavior. #coding-agents #technical-debt
- [14:45](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=885s) Revisit deliberate 'white lies' you put in prompts to provoke behavior, such as inviting big overhauls. Newer models may not need them. Why: He added the sweeping-changes line on purpose to get older models to push back. He now thinks it's unnecessary and possibly damaging. #coding-agents #model-choice
- [15:15](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=915s) Consider writing an agent file as a short letter explaining why and how you want the project approached, kept separate from the user-facing README. Why: For Lakebed he wrote an essay-style agent.md so the model understands the project without re-explaining it each time. He also praises the soul.md idea of giving the model the why and how, not just the what and where. #coding-agents #developer-tools
- [16:15](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=975s) Don't freeze on an old model to protect tuned prompts. A bare-bones harness on a newer model will usually win. Why: Agreeing with the article: models improve too fast, and a carefully prompted GPT-4.1 harness underperforms a minimal one on 4.7. Theo doesn't expect the pace to slow. #model-choice #agent-harnesses
- [16:45](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1005s) Use a third-party maintained coding tool (Claude Code, Codex, Cursor, Copilot, T3 Code) as close to stock as possible to benefit from vendors re-tuning prompts for each model. Why: Vendor teams evaluate and adjust prompts every release, and users complain loudly when they regress. T3 Code was built as a UI over these harnesses for exactly this reason. #coding-agents #agent-harnesses #developer-tools
- [17:16](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1036s) Keep MCPs and skills off by default and enable them only when truly needed. Why: Every enabled one adds to the prompt and invites unnecessary tool use. #agent-harnesses #coding-agents
- [17:47](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1067s) Limit agent.md to concrete project facts. Drop behavior steering like 'think step by step', 'you're a skilled engineer', tip offers or 'make no mistakes'. Why: That steering is outdated. A bloated agent.md makes all future output worse and is harder to clean up than code. #coding-agents #technical-debt
- [18:18](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1098s) Write prompt files by hand and delete them when you can. Avoid AI-generated ones such as Claude Code's /init output. Why: Generated markdown prompts make models dumber and carry assumptions from an older model generation into a newer one. #coding-agents #developer-tools
- [19:20](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1160s) Default to no project agent file. Keep at most a tiny global one (his is about three lines of preferred tech) and steer by prompting in the moment. Why: Even his three-line file sometimes gets in the way. He adds a project file only when he's tired of repeatedly steering a big effort, and prompting directly builds intuition for each model. #coding-agents #developer-tools
- [19:50](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1190s) Audit every markdown file, system prompt and agent input in your repos, and check when each was last updated against how much the code has changed. Why: His own team's agent.md went untouched for two months through multiple full rewrites. He suspects most viewers already carry similar prompt debt. #coding-agents #technical-debt

## Quotes

- [3:31](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=211s) "I love deleting code. It's my favorite thing."
- [12:12](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=732s) "start it on the smallest possible tool with nothing included and then add things as you need them."
- [18:18](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1098s) "Write your prompts yourself and delete them whenever you get a chance."
