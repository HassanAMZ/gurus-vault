---
guru: theo-browne
id: vndWIXZtD1A
title: "If you have a Claude sub, watch this"
date: 20261224
kind: video
format: teaching
value: high
channel: @theo
duration: 38:41
url: https://www.youtube.com/watch?v=vndWIXZtD1A
transcript: youtube-captions
tags: [parallel-agents, workflow, sub-agents, agent-loops, code-review, prompting, long-running-agents, verification, compute, developer-experience, agent-history, multi-model, backlog, evals, reasoning-effort, cost-control]
---

# If you have a Claude sub, watch this

[Theo Browne](../../cards/theo-browne.md) · video · 20261224 · 38:41 · [watch](https://www.youtube.com/watch?v=vndWIXZtD1A)

[8:01](https://www.youtube.com/watch?v=vndWIXZtD1A&t=481s) Theo explains how to turn a temporary doubling of Claude Code limits into useful work by running many agent threads, delegating across machines and models, and letting agents verify themselves. He shares reusable prompts for backlog cleanup, slop audits and evals built from your own agent history.

## Lessons

- [8:01](https://www.youtube.com/watch?v=vndWIXZtD1A&t=481s) To run many agents in parallel, treat threads like an inbox: hide the ones still working, settle finished ones, snooze the rest, and keep visible only what needs your response. Why: He says hunting through a linear list of finished and running threads drains mental energy, and claims better thread management alone can multiply token use 2-3x. #parallel-agents #workflow
- [11:41](https://www.youtube.com/watch?v=vndWIXZtD1A&t=701s) Have one lead thread recheck that each issue is still real, spawn a thread per fix, and return only when the fix is verified, the PR is ready and merge risk is low. Cap cross-model review at about three to five rounds. Why: One of his threads recently managed more than 50 others, while uncapped review loops have accidentally run past 40 rounds. #sub-agents #agent-loops #code-review
- [18:57](https://www.youtube.com/watch?v=vndWIXZtD1A&t=1137s) For long runs, write a bolder prompt with a numeric target, such as cutting bytes over the wire by 50%, instead of relying on the goal command. Have the agent label every resulting PR so you can close them together. Why: He finds goal loops often just wake, check and stop, while a clear bar keeps the model working. Some of his prompts ran for days without a goal. #prompting #long-running-agents
- [21:26](https://www.youtube.com/watch?v=vndWIXZtD1A&t=1286s) Make agent work mergeable by letting agents run and check it themselves: support several dev servers per machine, share realistic data, and add CPU and RAM through extra machines over SSH. Why: His T3 Code database overhaul, which cut stored data by 80%, needed database snapshots on shared storage so agents on every machine could verify their findings. #verification #compute #developer-experience
- [24:43](https://www.youtube.com/watch?v=vndWIXZtD1A&t=1483s) Set your coding tools to keep history for at least six months, then ask agents to audit it for slow tool calls, compute bottlenecks and avoidable blockers. Why: He says Claude Code and Codex trim history to 30 days by default, which loses the evidence needed to improve your workflow. #agent-history #workflow
- [26:07](https://www.youtube.com/watch?v=vndWIXZtD1A&t=1567s) If you have several subscriptions and a tool that can call them, ask different models to check that a change is sound and find ways to simplify it. Why: Each model has its own slop patterns. He has often seen only Neon catch a serious problem, or only Astra spot a much simpler approach. #code-review #multi-model
- [28:57](https://www.youtube.com/watch?v=vndWIXZtD1A&t=1737s) Use spare limits to review old PRs and issues with one agent each, and tell the agents explicitly to be willing to close things because code is cheap to recreate. Why: Agents hesitate to close PRs by default. Pushing the bar raised closures from 10 to 25 in the first 100, and a larger run closed 385 of the oldest 1,000. #backlog #sub-agents
- [34:23](https://www.youtube.com/watch?v=vndWIXZtD1A&t=2063s) Turn recurring agent failures from your history into evals, confirm they still fail, then iterate on prompts, skills and tools. After reaching a perfect score, trim the context without lowering it and commit the evals to the repo. Why: He credits this process for T3 Code getting better at using its orchestration tools, and committed evals make regressions easier to catch. #evals #agent-history
- [36:31](https://www.youtube.com/watch?v=vndWIXZtD1A&t=2191s) Build at least 10 evals from past tasks you ran on high, extra-high or max reasoning, then test where low or medium finishes them without a meaningful quality drop. Why: He admits he overuses high reasoning although lower settings are more efficient and can still produce high-quality work. Spending tokens on the test now saves them later. #reasoning-effort #evals #cost-control
