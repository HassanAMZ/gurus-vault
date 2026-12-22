---
guru: ai-engineer
id: 5jxA7FRxFso
title: "Build Your First Kiro Crew App — Arundeep Nagaraj & Dan Kiuna, AWS"
date: 20261216
kind: video
format: teaching
value: medium
channel: @aiDotEngineer
duration: 37:18
url: https://www.youtube.com/watch?v=5jxA7FRxFso
transcript: youtube-captions
tags: [product-design, agent-harnesses, workflow, skills, ai-products, sub-agents, automation, testing, verification]
---

# Build Your First Kiro Crew App — Arundeep Nagaraj & Dan Kiuna, AWS

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261216 · 37:18 · [watch](https://www.youtube.com/watch?v=5jxA7FRxFso)

Arundeep Nagaraj and Dan Kiuna (AWS) walk through building a Backlog Factory app in open-source Kiro Crew, arguing that chat is the wrong UI for high-volume agent workflows and showing how custom board/pipeline apps bundle skills, MCP servers, cron jobs, memory, and parallel reproducer/fixer/reviewer sub-agents.

## Lessons

- [3:05](https://www.youtube.com/watch?v=5jxA7FRxFso&t=185s) Match the agent UI to the workflow—lists, queues, Kanban boards, and pipelines beat chat windows for batch work. Why: Arundeep Nagaraj and Dan Kiuna (AWS) note that triaging 100+ issues in chat forces constant polling and loses older items in context, whereas a task-specific app view keeps every stage visible. #product-design #agent-harnesses #workflow
- [5:11](https://www.youtube.com/watch?v=5jxA7FRxFso&t=311s) Bundle recurring agent workflows as self-contained agent apps (skills + MCP + cron timers + memory + harness API + custom UI) instead of raw plugins (*Kiro Crew Agent App*). Why: Packaging automation, state, and a purpose-built UI together lets teams install, remix, and share end-to-end factories over Git without leaving their harness. #agent-harnesses #skills #ai-products
- [6:12](https://www.youtube.com/watch?v=5jxA7FRxFso&t=372s) Split high-volume issue backlogs into an autonomous bug reproduction/fix pipeline and a human-decision feature triage lane (*Backlog Factory*). Why: Facing ~195 GitHub issues/day on Kiro Crew's repo, AWS routes clear bugs through automated reproduction, fixing, and review while holding feature requests in a "needs your opinion" lane for 5-Whys product prioritization. #workflow #sub-agents #automation
- [21:27](https://www.youtube.com/watch?v=5jxA7FRxFso&t=1287s) Require a reproducer sub-agent to attach the exact failing command and output to each bug card before running fixer and reviewer sub-agents in a loop. Why: Concrete reproduction evidence lets maintainers approve or reject cards in seconds and gives the fixer/reviewer loop an objective green target. #testing #verification #sub-agents

## Cases

- [6:12](https://www.youtube.com/watch?v=5jxA7FRxFso&t=372s) **Open-source agent harness repo receiving ~195 GitHub issues/day (AWS Kiro Crew)**: Humans could not manually triage nearly 200 daily incoming bug reports and feature requests. → Run a label-driven Backlog Factory app inside Kiro Crew that autonomously reproduces, fixes, and loops-reviews bugs while routing feature requests to a human "needs your opinion" lane for 5-Whys prioritization. #workflow #sub-agents #automation

## Quotes

- [3:05](https://www.youtube.com/watch?v=5jxA7FRxFso&t=185s) "chat is not always the best interface for all types of work."
