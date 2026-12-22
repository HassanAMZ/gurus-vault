---
guru: theo-browne
id: tOC2N0B9lio
title: "The next paradigm shift (according to Karpathy)"
date: 20260625
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 20:47
url: https://www.youtube.com/watch?v=tOC2N0B9lio
transcript: youtube-captions
tags: [agent-harnesses, context-management, coding-agents, developer-tools, ai-products, model-choice, model-cost, usage-limits]
---

# The next paradigm shift (according to Karpathy)

[Theo Browne](../../cards/theo-browne.md) · video · 20260625 · 20:47 · [watch](https://www.youtube.com/watch?v=tOC2N0B9lio)

Theo reacts to Karpathy's praise of Anthropic's Claude Tag, a Slack bot that joins channels as a persistent, multiplayer teammate. He argues the real idea is scoping an agent's context, memory and tools per channel or thread rather than globally or per project. He draws on his own Hermes and OpenClaw setups to show why single-thread agents break, and warns against locking an org-level harness to one lab's models.

## Lessons

- [5:09](https://www.youtube.com/watch?v=tOC2N0B9lio&t=309s) Give each team workflow its own agent instance, such as an isolated container tied to one chat channel, so context and tools stay scoped to that job. Why: His team runs separate Hermes agents for sponsors, content and podcast planning. They work, but each needs its own deployment, which is tedious to build and maintain. #agent-harnesses #context-management #coding-agents
- [8:13](https://www.youtube.com/watch?v=tOC2N0B9lio&t=493s) Don't settle for only global or per-project agent config. Different tasks need different subsets of skills, connectors and extra 2-5k-token instruction blocks. Why: In Claude Code he can only choose global or project scope. There is no clean way to split tools and context across people, teams, codebases and tasks. #context-management #coding-agents #developer-tools
- [9:14](https://www.youtube.com/watch?v=tOC2N0B9lio&t=554s) Use the team channel as the boundary for agent memory, so each team gets its own context whatever the repo or microservice layout. Why: Channels already mirror how teams are organized, so two teams can get completely different agent behavior from the same tool. #agent-harnesses #context-management #ai-products
- [6:41](https://www.youtube.com/watch?v=tOC2N0B9lio&t=401s) Make agents multiplayer: one shared agent per channel that anyone can watch and pick up from where a teammate left off. Why: Today's closest version is tagging PR bots on GitHub, which he finds slow and crash-prone. Talking to the team and the agent in one place feels like working with a real teammate. #ai-products #agent-harnesses #developer-tools
- [12:17](https://www.youtube.com/watch?v=tOC2N0B9lio&t=737s) Avoid running a personal agent in one single chat thread. Put each task in its own thread so context, capabilities and scheduled jobs don't bleed into each other. Why: His OpenClaw in one thread kept pruning context and made him re-explain earlier work. A scheduled 11am job once landed mid-conversation and broke the context, so he cut it back to a single archiving task. #agent-harnesses #context-management
- [14:18](https://www.youtube.com/watch?v=tOC2N0B9lio&t=858s) Set up recurring agent jobs by asking in plain language, test-run them, then have the agent change the output format, for example an HTML page with embedded images. Why: His daily 11am job picks the 5 most relevant ProgrammerHumor posts. Moving the output to a generated page with his HTML skill stopped the thread spam and made images easy to save on a phone. #agent-harnesses #ai-products
- [17:22](https://www.youtube.com/watch?v=tOC2N0B9lio&t=1042s) Keep your agent harness model-agnostic, so a new model upgrades every agent you've already built without rework. Why: He ran GLM, GPT and Claude models in Hermes. Going from GPT 5.4 to 5.5 made the same agent faster, more accurate and better at finishing tasks. #model-choice #agent-harnesses
- [16:51](https://www.youtube.com/watch?v=tOC2N0B9lio&t=1011s) Watch whether a model can run on your flat-rate subscription or only on pay-per-token API, and switch models when the bill gets too high. Why: Claude couldn't run in his harness on his $200/month sub, so he paid API rates. When he saw the bill he went back to OpenAI models on subsidized subscription inference. #model-cost #usage-limits #model-choice
- [18:24](https://www.youtube.com/watch?v=tOC2N0B9lio&t=1104s) Tell your main coding agent to hand off its weak areas to another lab's agent. Have Codex call `claude -p` for API/SDK design and UI work, or for second opinions. Why: He finds GPT 5.5 weak at API definitions and UI. Mixing labs gets better answers, more efficiently and faster, than relying on one. #coding-agents #model-choice #agent-harnesses
- [20:26](https://www.youtube.com/watch?v=tOC2N0B9lio&t=1226s) Before paying for an enterprise plan to try org-level agents, run OpenClaw or Hermes yourself in your own Discord or Slack. Why: Claude Tag is only on team and enterprise plans at full token rates. A self-hosted setup shows most of the same value. #model-cost #agent-harnesses #developer-tools
- [9:44](https://www.youtube.com/watch?v=tOC2N0B9lio&t=584s) Proactive "ambient" agent updates, which flag stalled threads and relevant cross-channel info, are worth trying in noisy team chat but not a core feature. Why: He is skeptical of the feature, but Slack is so chaotic that an agent keeping everyone up to date could help. #ai-products #agent-harnesses

## Quotes

- [6:41](https://www.youtube.com/watch?v=tOC2N0B9lio&t=401s) "If your multiplayer story is GitHub, then you don't have a multiplayer story."
- [9:14](https://www.youtube.com/watch?v=tOC2N0B9lio&t=554s) "the channel is where the context lives."
- [16:19](https://www.youtube.com/watch?v=tOC2N0B9lio&t=979s) "It should work the same way we work ideally."
