---
guru: theo-browne
id: iJVJwmCKW9o
title: "I guess we're writing loops now?"
date: 20260618
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 24:44
url: https://www.youtube.com/watch?v=iJVJwmCKW9o
transcript: youtube-captions
tags: [coding-agents, agent-harnesses, agent-loops, sub-agents, developer-tools, parallel-work, code-review, model-choice, planning, pull-requests, automation, risk, ai-products, productivity, model-cost, usage-limits, typescript, code-quality]
---

# I guess we're writing loops now?

[Theo Browne](../../cards/theo-browne.md) · video · 20260618 · 24:44 · [watch](https://www.youtube.com/watch?v=iJVJwmCKW9o)

Theo argues that most agent runs should be started by loops the agent builds, not by prompts you type. He shows how he had Codex and Claude Code watch PRs, answer reviewer comments, cross-review each other, and run a self-built workflow that filed, reviewed and merged four stacked PRs overnight. He also covers the token costs of looping and why people on $200 subscription plans should push loops close to their usage limits.

## Lessons

- [1:32](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=92s) Most agent runs should be kicked off by loops or other agents, not by prompts you write by hand; your job is to design the loop. Why: He used to run the loop himself (plan, approve, review, paste feedback back), and once agents prompted themselves he shipped much more code. #coding-agents #agent-harnesses #agent-loops
- [6:08](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=368s) Don't predefine sub-agent personas like 'security reviewer' or 'explorer' in markdown files. Let the main agent decide how to split the work. Why: Agents are valuable because they build their own context dynamically, and hard-coded roles are like a template where every file already exists. #coding-agents #sub-agents #agent-harnesses
- [8:44](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=524s) Give each PR its own worktree or directory, even on a separate machine, so a long-running agent loop on it never blocks other work. Why: Isolated directories let him ignore that work while the agent iterates on it for hours. #coding-agents #developer-tools #parallel-work
- [9:14](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=554s) Tell the agent to watch its own PR, wait for comments from review bots (CodeRabbit, Greptile, Macroscope) and fix them, instead of you copy-pasting the comments in. Why: His PR-watching agent ran for 6+ hours and made many improvements with no follow-up prompting from him. #coding-agents #code-review #agent-loops
- [9:44](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=584s) Make one model's last step to call another model for review, e.g. Claude runs a Codex review command when done and then addresses the feedback. Why: It replaced his manual habit of asking Codex for a review and pasting the result back, and it worked pretty well. #model-choice #code-review #coding-agents
- [10:44](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=644s) Before a big change, ask the model which parts should be separate PRs, which should be stacked, and which can run in parallel. Why: For his Lakebed data-architecture work the model said it was one project but at least three PRs, mostly stacked with some parallel parts. #coding-agents #planning #pull-requests
- [11:15](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=675s) Have the agent write its plans as HTML pages, one per piece of work, then have it start a new thread using the first plan as the starting point. Why: HTML plans are much easier to read, even on a phone, and the agent can launch implementation threads from them. #coding-agents #planning #developer-tools
- [12:15](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=735s) Ask the agent to build a full PR workflow: one thread implements, a fresh thread reviews, the first thread fixes comments until all approvals, then it merges and starts the next PR. Why: That single request turned a manual, multi-session process into a self-running pipeline. #agent-loops #coding-agents #agent-harnesses
- [12:47](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=767s) Drive the workflow with a heartbeat that wakes every 5-10 minutes, checks thread status, starts a new review on each new commit, and pulls latest main before each new worktree. Why: Started at 2:29 a.m., it had four stacked PRs reviewed and merged by 6:50 a.m. #agent-loops #coding-agents #automation
- [13:18](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=798s) Keep autonomous merge loops off production codebases with millions of users for now, and keep human oversight. Why: He calls claims of code shipping with no oversight stupid, and his overnight run also broke his editor. #coding-agents #risk #agent-loops
- [15:51](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=951s) Use scheduled loops beyond coding: a morning digest of which PRs to merge or drop, or a watcher that tracks deals or updates on other repos and pings you. Why: His hotspot-deal loop told him about a new Verizon plan early, posting it to Discord on its own. #agent-loops #automation #ai-products
- [16:53](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1013s) List every step you take after the agent finishes, such as running the dev server, testing, committing, pushing, opening a PR and pasting review comments, and hand each one to the agent. Why: Computer use is now good enough for the agent to verify its own work, so most of those manual steps can be automated. #coding-agents #automation #agent-loops
- [17:24](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1044s) Don't read agent code until another agent has reviewed it and the fixes are in. Why: Obvious mistakes get caught by agents, so your time goes to the hard problems. #code-review #coding-agents #productivity
- [18:24](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1104s) You don't need custom skills or plugins to loop; stock Codex on a normal account was enough. Why: He has almost no custom skills in this setup and uses Codex's built-in ability to spawn threads. #developer-tools #agent-harnesses #coding-agents
- [18:55](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1135s) If you pay per-token API prices, hold off on heavy loops, because they burn far more tokens and can keep going down a wrong path. Why: Loops multiply token use, and a bad direction runs longer before anyone stops it. #model-cost #agent-loops #usage-limits
- [19:27](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1167s) Watch for loops overreacting to small feedback: Opus can spin up 8+ step workflows for minor review comments. Why: Under 10 minutes of reviewer feedback led to an 8-hour Opus run using over 3M tokens to fix about three small comments. #model-cost #agent-loops #model-choice
- [19:58](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1198s) Pick models for code style as well as correctness. GPT 5.5 writes working TypeScript that reads like Python, so he uses another model to clean it up. Why: He says the model writes code that functions but that he doesn't like looking at. #model-choice #typescript #code-quality
- [20:28](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1228s) On the $200 Claude plan, Opus loops barely touch the limits: about five big loops left him at 29% of his weekly quota and never near the 5-hour cap. Why: By contrast, a workflow with Opus 4.1 on the $100 plan hit the 5-hour limit instantly. #usage-limits #model-cost #model-choice
- [21:29](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1289s) Companies generally can't use consumer subscription plans for company work (enterprise use is billed at API prices), so use personal subscriptions for ambitious experiments. Why: The terms and restrictions differ for enterprise use, which makes the cheap subscription tokens best suited to side experiments. #usage-limits #model-cost #ai-products
- [21:29](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1289s) Use the /goal command in Codex and Claude Code for one long linear task that keeps checking 'am I done?', and dynamic workflows for multi-stage work that needs its own breakdown. Why: His /goal run rewriting Hermes agent in Rust has gone 12+ hours to shrink a 1GB+ RAM agent into small isolates. #agent-harnesses #coding-agents #developer-tools
- [22:30](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1350s) On an expensive flat plan, treat the usage limit as a target. Unused quota is paid-for inference you wasted. Why: The roughly 70% of weekly limit he won't use is thousands of dollars of inference; three $200 plans gave him about $10k of API-equivalent usage in 17 days, up from $1,900 for all of May on one machine. #usage-limits #model-cost

## Quotes

- [1:32](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=92s) "the majority of your agent runs should probably not be running with prompts that you wrote."
- [6:08](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=368s) "The idea of predefining personas to go do things in your code base fundamentally misses the cool part of agents"
- [24:34](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1474s) "Ask your agent to do the next step and see if it impresses you."
