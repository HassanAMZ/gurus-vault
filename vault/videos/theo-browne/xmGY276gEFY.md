---
guru: theo-browne
id: xmGY276gEFY
title: "Claude Code's creator has some really good advice"
date: 20260721
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 19:12
url: https://www.youtube.com/watch?v=xmGY276gEFY
transcript: youtube-captions
tags: [testing, developer-tools, automation, coding-agents, preview-environments, agent-harnesses, skills, team-management, model-cost, linting, code-quality, onboarding, steering-files, career, solo-developers]
---

# Claude Code's creator has some really good advice

[Theo Browne](../../cards/theo-browne.md) · video · 20260721 · 19:12 · [watch](https://www.youtube.com/watch?v=xmGY276gEFY)

Theo reacts to a post by Boris, the co-creator of Claude Code, arguing that engineers who love tooling and automation should be excited about agents, because the automations they build now multiply across many agents. He adds his own examples: preview environments, a custom file-upload skill, and hand-written agent steering files. He frames turning team domain knowledge into infrastructure (lint rules, CI steps, CLAUDE.md or AGENTS.md files, skills) as the core skill that now makes someone a senior or staff engineer.

## Lessons

- [4:04](https://www.youtube.com/watch?v=xmGY276gEFY&t=244s) Guard complex systems with very simple end-to-end checks, such as two Playwright bots where one sends a chat message and the other confirms it renders. Why: At Twitch, this two-bot test caught failures before almost anything else did, despite being trivial to build. #testing #developer-tools #automation
- [5:04](https://www.youtube.com/watch?v=xmGY276gEFY&t=304s) Invest in infra and developer-experience automation, because every speedup applies to each agent you run in parallel. Why: Boris's point, which Theo endorses: with an army of agents, more automation means more output per unit of time. #coding-agents #automation #developer-tools
- [5:34](https://www.youtube.com/watch?v=xmGY276gEFY&t=334s) Set up fast preview environments that agents can test themselves, find bugs in, and post video results from. Why: Code is now built by agents in the cloud, background tabs, worktrees or other machines, not on your own device, so preview environments are no longer optional. #coding-agents #preview-environments #developer-tools
- [6:04](https://www.youtube.com/watch?v=xmGY276gEFY&t=364s) When agents hit a tooling gap, build a small one-off skill to fill it. Theo's example is a Cloudflare file-upload service with a shared key, so agents can attach videos to PRs. Why: GitHub's CLI and API can't upload videos to PRs the way drag-and-drop can. Building the skill was quick and the feedback loop is tight. #agent-harnesses #skills #coding-agents
- [7:35](https://www.youtube.com/watch?v=xmGY276gEFY&t=455s) Encourage your team to spend time on tooling and automation experiments that used to be frowned upon. Why: Spending three days on configs used to upset bosses. Now there is buy-in, and engineers had been suppressing an instinct that is now worthwhile. #team-management #developer-tools
- [8:07](https://www.youtube.com/watch?v=xmGY276gEFY&t=487s) When an agent keeps fixing the same class of issue, have it write a lint rule, CI step or routine instead, so the issue is caught automatically forever (*loops*). Why: Boris's argument, which Theo agrees with: fixing each case one at a time burns tokens and can miss cases, while code-based checks are permanent. #coding-agents #model-cost #automation
- [8:37](https://www.youtube.com/watch?v=xmGY276gEFY&t=517s) Reconsider niche automations you once skipped, like a 400-line custom lint rule for a weird project-specific pattern. Agents make them cheap to build and verify. Why: These were never worth hand-coding for rare problems. Agents both make the code cheap and run into those problems far more often. #coding-agents #automation #linting
- [10:41](https://www.youtube.com/watch?v=xmGY276gEFY&t=641s) Experienced engineers should encode what good code looks like as guardrails (lint rules, architecture, markdown files), so newcomers' and other people's agents are steered correctly. Why: Building on Boris's point that PRs rejected for wrong frameworks or patterns are failures of automation. Theo agrees with the idea but thinks Boris goes a bit far. #agent-harnesses #code-quality #onboarding
- [11:11](https://www.youtube.com/watch?v=xmGY276gEFY&t=671s) Make new hires ask at least one 'dumb question' every day, and use those questions to find and fix friction in the codebase (*dumb questions rule*). Why: It unblocks them, and it shows where the codebase confuses first-timers, which helps prevent whole classes of regressions. #onboarding #team-management #code-quality
- [12:13](https://www.youtube.com/watch?v=xmGY276gEFY&t=733s) Write your CLAUDE.md or AGENTS.md by hand, not with the agent. Watch what the agent does, then adjust those files and your tooling. Why: This is where extra effort pays off, and it is how you learn which instructions cause which agent behaviors. #agent-harnesses #coding-agents #steering-files
- [13:14](https://www.youtube.com/watch?v=xmGY276gEFY&t=794s) Use steering files to make agents push back. For example, tell the agent to refuse a feature people keep requesting that doesn't belong in the project. Why: The goal is to give feedback when agents or contributors go wrong, not to expect agents to magically know everything. The agent will follow such refusal rules. #agent-harnesses #steering-files
- [16:19](https://www.youtube.com/watch?v=xmGY276gEFY&t=979s) Don't preinstall lots of skills and plugins. Start with defaults, send your first prompts with minimal context, and add rules only for the failures you actually see. Why: Testing with minimal context shows what the model already understands and what context really needs to be encoded. #agent-harnesses #coding-agents #skills
- [16:19](https://www.youtube.com/watch?v=xmGY276gEFY&t=979s) Don't make your agent file a directory of where things live in the code. It should steer the model toward successful behavior. Why: File-location lists are a poor guide. These files should steer toward success, not toward specific lines of code. #steering-files #agent-harnesses
- [17:19](https://www.youtube.com/watch?v=xmGY276gEFY&t=1039s) Building environments where others' code lands correctly in fewer prompts is the skill that gets you promoted to senior or staff. You can practice it solo with agents. Why: Elevating the whole team was always the staff-engineer path. Theo thinks it now matters more than landing code yourself. #career #coding-agents #agent-harnesses
- [18:19](https://www.youtube.com/watch?v=xmGY276gEFY&t=1099s) Build these steering systems even for solo projects, because agent-built code quickly grows beyond what you can hold in your head. Why: Theo's own solo projects now exceed his comprehension, so he relies on these systems to keep his agents and himself on track. #coding-agents #solo-developers #agent-harnesses

## Quotes

- [1:31](https://www.youtube.com/watch?v=xmGY276gEFY&t=91s) "I felt more clever and had more fun than I ever have as a developer in my entire career."
- [16:19](https://www.youtube.com/watch?v=xmGY276gEFY&t=979s) "Those files should steer the model towards success, not towards specific lines of code."
- [17:49](https://www.youtube.com/watch?v=xmGY276gEFY&t=1069s) "The path to staff engineer was never one of just landing more code."
