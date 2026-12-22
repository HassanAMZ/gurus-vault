---
guru: theo-browne
id: t8hfOyF4ehw
title: "I can't believe they released this"
date: 20260714
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 25:58
url: https://www.youtube.com/watch?v=t8hfOyF4ehw
transcript: youtube-captions
tags: [coding-agents, agent-harnesses, model-choice, model-cost, usage-limits, developer-tools, ai-products, typescript]
---

# I can't believe they released this

[Theo Browne](../../cards/theo-browne.md) · video · 20260714 · 25:58 · [watch](https://www.youtube.com/watch?v=t8hfOyF4ehw)

Theo argues that the new 'Ultra' option in OpenAI's Codex/ChatGPT for GPT-5.6 is mislabeled. It is not a reasoning level but a system-prompt skill that forces heavy sub-agent use, and in Codex it runs every parent and child agent at max reasoning through the unfinished V2 sub-agent system, which burns through usage limits. He compares this with Claude Code's Ultra Code and its programmatic 'workflows', says OpenAI copied the bad UX instead of the good implementation, and advises not using Ultra for now.

## Lessons

- [5:37](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=337s) Ultra (Codex) and Ultra Code (Claude Code) are not reasoning levels. They are skills that append instructions to the system prompt telling the model to spawn many more sub-agents. Why: Selecting Ultra Code in Claude Code switches effort to xhigh and only shows a status flag, which shows it is a separate toggle and not a higher effort tier. #coding-agents #agent-harnesses #model-choice
- [6:38](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=398s) Claude Code's Ultra Code pairs sub-agent fan-out with xhigh effort, not max. Codex's Ultra uses max reasoning on top of the fan-out. Why: He shows the /effort menu, where Ultra Code reads 'xhigh plus workflows', while Codex's Ultra sets max reasoning under the hood. #agent-harnesses #model-cost #coding-agents
- [7:39](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=459s) Default to xhigh over max reasoning. Max is almost never worth it. Why: Max burns up to about 2x the tokens of xhigh for only 4-10% better benchmark results. #model-cost #model-choice
- [8:10](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=490s) In Codex you cannot set a lower reasoning level for sub-agents, so under Ultra every spawned child also runs at max. Telling the parent to spawn cheaper children will not work. Why: The sub-agent version GPT-5.6 Soul uses does not expose per-sub-agent reasoning selection. He says Claude Code is far ahead here and wants at least a hard-set option. #coding-agents #model-cost #agent-harnesses
- [8:41](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=521s) One Ultra run on fast mode can use up a 5-hour usage window in about 20 minutes. Ultra, not the new models themselves, is behind the perception that GPT-5.6 destroys rate limits. Why: He hit the 5-hour limit twice in under an hour, with a manual reset in between, from a single Ultra run. #usage-limits #model-cost
- [9:12](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=552s) With OpenAI temporarily removing the 5-hour limit, an Ultra run can now wipe out a whole weekly allowance, so monitor usage manually. Why: The 5-hour cap was about 20-25% of weekly usage and acted as an early warning. Without it, runaway runs hit the weekly cap instead. #usage-limits #coding-agents
- [10:45](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=645s) Codex has two sub-agent systems. V1 is a simple dispatcher: spawn a helper per task, wait, then summarize. V2 is a nested team with path-based names, mailboxes and agents that can spawn their own agents (*Sub-agents V1 vs V2*). Why: He had agents read the open-source Codex CLI code to compare the two implementations. #coding-agents #agent-harnesses #developer-tools
- [13:18](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=798s) GPT-5.6 Soul and Terra are force-routed to the unfinished V2 sub-agent system no matter what you configure, so custom V1 settings won't apply. Why: A new 'multi-agent version' field in Codex's models cache JSON sets V2 for those models and V1 for all others. #agent-harnesses #coding-agents #developer-tools
- [14:20](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=860s) V2 copies the full main-thread history into every sub-agent by default. Set the share amount to none or a small number of turns, such as 3, to cut cost and context pollution. Why: More context per sub-agent multiplies cost and lets bad history skew behavior. It also filters out tool calls, which breaks the cache anyway, so the cache-consistency rationale doesn't hold. #coding-agents #model-cost #agent-harnesses
- [16:24](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=984s) V2 has no nesting depth limit and runs 4 agents at a time by default. Raising that concurrency cap sharply increases usage burn. Why: He had raised the default, and says that was a big part of how he hit limits so quickly. #usage-limits #coding-agents
- [17:26](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1046s) Don't expect better output from V2's longer, more parallel runs. In his use it produced noisier work at much higher token cost. Why: V2 ran longer and spawned more agents, but he was not impressed with output quality, and its context and message-passing changes added noise. #coding-agents #model-cost
- [18:26](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1106s) If you feel anxious about keeping up, use the default settings and wait. The rough edges will get fixed. Why: OpenAI fixed several of his complaints within about six hours of his Slack messages, and the defaults are already good. #developer-tools #ai-products
- [19:57](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1197s) Claude Code workflows define sub-agent orchestration as a saved JavaScript file: meta (name, description, phases), typed output schemas per phase, and programmatic prompts that can loop over data (*Claude Code workflows*). Why: Because it's code, it can insert context with maps or loops and assign a different model and effort to each agent, for example GPT-5.6 Soul, Terra and Fable reviewing in parallel, then a Fable agent synthesizing. #agent-harnesses #coding-agents #typescript
- [22:01](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1321s) Structure multi-step agent jobs as named phases (e.g. research, verify, synthesize, critique, finalize). Give each a schema, use a shared preamble prompt, and route work with schema fields like 'needs followup' (*Claude Code workflows*). Why: Code can filter empty responses and use output fields to decide what goes to the next phase, so the model doesn't have to track it all. #agent-harnesses #coding-agents
- [23:01](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1381s) Most sub-agent systems lean too heavily on sequential tool calls where the LLM holds all the orchestration context. Hardcoded sub-agent roles in other harnesses are too rigid. Workflows sit in between: roles and flow are generated on the fly, then run as code. Why: With tool calls the model must keep everything in context and spin up each agent itself. He names other harnesses, including OpenCode, as using fixed researcher/implementer roles. #agent-harnesses #coding-agents
- [24:03](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1443s) Prefer orchestration with a fixed number of phases because it always terminates, even if one phase fans out to dozens of agents. Agent-decided stopping can run indefinitely. Why: His example is 72 found issues spawning 72 fixer agents, which still ends. Codex Ultra stops only when the agents decide to stop. #coding-agents #model-cost #usage-limits
- [25:06](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1506s) Ultra belongs in the model picker as a separate switch next to model and effort, not as a step on the effort slider. Until that is fixed, don't use Ultra. Why: Ultra is a skill, not an effort level. He says OpenAI copied Claude Code's bad UX rather than its good workflows implementation, and that others (TBO, Dominic, GDB) agree a switch design makes sense. #ai-products #developer-tools #model-choice

## Quotes

- [6:07](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=367s) "Ultra isn't a reasoning level. It's effectively a toggle that turns on a change in your system prompt"
- [24:03](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1443s) "Ultra is much more likely to just go forever because it ends when the agents decide to end"
- [25:06](https://www.youtube.com/watch?v=t8hfOyF4ehw&t=1506s) "Ultra isn't an effort level. Ultra is a skill."
