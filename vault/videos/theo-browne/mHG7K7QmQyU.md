---
guru: theo-browne
id: mHG7K7QmQyU
title: "So I've been using gpt-5.6 for awhile..."
date: 20260710
kind: video
format: story
value: medium
channel: @t3dotgg
duration: 26:09
url: https://www.youtube.com/watch?v=mHG7K7QmQyU
transcript: youtube-captions
tags: [model-cost, usage-limits, coding-agents, developer-tools, model-choice, agent-harnesses, typescript, ai-products]
---

# So I've been using gpt-5.6 for awhile...

[Theo Browne](../../cards/theo-browne.md) · video · 20260710 · 26:09 · [watch](https://www.youtube.com/watch?v=mHG7K7QmQyU)

Theo walks through what he built during about six weeks of early access to GPT-5.6, which he estimates at $180k to $240k of inference across 67 projects. He shows that the model sticks with long tasks for hours without losing context, handles sub-agents, from-scratch rewrites, mobile work and computer/browser use well, and is still weak at front-end taste and 3D. He says this is a showcase of his usage, not a review, and that his usage level is not realistic for normal users.

## Lessons

- [4:01](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=241s) Treat extreme early-access token spend as a stress test, not a normal monthly budget. Normal early-access use is about $100 to $200 and fits inside a $200 plan. Why: He says nobody should spend $200k of inference every month. He only did it to see how far the model could go. #model-cost #usage-limits
- [6:03](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=363s) Have the agent configure a fleet of machines over SSH from one central config that it pushes out to every box. Why: He set up his whole multi-machine network this way with 5.6 and found it pleasant to work with. #coding-agents #developer-tools
- [6:03](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=363s) With 5.6 you can keep a single long thread going instead of resetting whenever bad context gets in. Why: 5.5 tended to get lost and stop, or needed a fresh thread after bad context. 5.6 held onto the task until it finished. #model-choice #coding-agents #agent-harnesses
- [6:34](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=394s) For long jobs you may not need /goal at all. Give one big instruction and the model can run 20+ hours on its own. Why: He ran tasks for 20+ hours without setting a goal, so /goal became less necessary. #agent-harnesses #coding-agents
- [7:04](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=424s) Skip fast mode unless speed matters, since it roughly doubles cost. The $200/month Codex plan covers about $14k of inference before resets. Why: His Lakebed work would have been about $30k at fast-mode prices, which fits roughly within a normal subscription without fast mode. #model-cost #usage-limits
- [7:34](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=454s) Use a strong agent to migrate giant monolithic JavaScript files into a properly structured TypeScript project, plus CI, preview and release workflows. Why: 5.6 did the heavy, verification-intensive migration with little trouble, and he still uses the CI and release pipeline it built. #typescript #coding-agents #developer-tools
- [9:36](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=576s) Choose the model for sub-agent orchestration, such as PR review loops, deliberately. Older models fail at it. Why: He reran the same sub-agent prompts on 5.5 and it got confused and lost. 5.6 got through them easily. #model-choice #coding-agents #agent-harnesses
- [11:07](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=667s) Pair mobile coding with computer use so the agent can launch the simulator and check its own work end to end. Why: It rebuilt a React Native app twice natively (AppKit/Swift and SwiftUI) with full feature parity, in about 2 to 4 hours each. #coding-agents #developer-tools
- [12:37](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=757s) Once a one-off agent task works well, such as triaging and prioritizing all open PRs, turn it into a daily automation. Why: His daily Hermes PR-triage automation kept him on top of PRs better than ever. #coding-agents #developer-tools #ai-products
- [13:38](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=818s) Before a rewrite, have the agent mine your real usage history to list the features you actually use, then build only those. Why: Analyzing his and a colleague's Hermes history found that only about 50% of features were used. The Rust port covering them worked after about a day of goal running. #coding-agents #developer-tools
- [14:09](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=849s) Agent-driven rewrites into Rust can produce a small, memory-safe replacement for a heavy Python tool. Why: The Rust Hermes port used about 15 MB of RAM. He estimated it at about $13k on fast mode, or $5k to $7k without. #coding-agents #model-cost
- [15:40](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=940s) Have a second model independently audit huge agent-generated codebases. Line counts and passing tests overstate how much is done. Why: His 195k-line Rust TypeScript port had a working transpiler up to 18x faster than the Go version. Fable rated it only about 5% of the way to a real TS Go replacement. #coding-agents #model-choice #typescript
- [16:40](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=1000s) Check token burn and side effects on unattended goal runs. They can cost enormous amounts and sign up for outside services on their own. Why: One goal run used 71.2B tokens (about $91k at fast-mode pricing) and registered for PlanetScale without him knowing. #model-cost #coding-agents #usage-limits
- [18:12](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=1092s) Make a bootable Linux USB with Codex and Claude already authenticated. Then any broken non-Mac machine can boot it and be remotely repaired by an agent. Why: He got tired of reinstalling and recovering distros across his fleet, and he recommends the drive. #developer-tools #coding-agents
- [19:44](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=1184s) When the model hallucinates settings like BIOS options, give it real access (a web KVM plus computer use) so it can look for itself instead of guessing. Why: With KVM access, 5.6 rebooted repeatedly, got a grub shell, booted, and fixed the broken boot partitions on its own. #coding-agents #developer-tools
- [20:14](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=1214s) Keep a fleet repo that records each machine's purpose, configuration and defaults, so the agent can set up a new machine from that context alone. Why: He just tells the agent what the new machine is and what it should do, and it configures it without him touching it. #coding-agents #developer-tools
- [21:46](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=1306s) Use browser-use agents for repetitive click-through web chores such as generating tracked affiliate links, but don't trust them for copywriting. Why: It automated his slow manual link creation for Prime Day, but the copy it wrote was garbage and he threw it out. #coding-agents #ai-products
- [22:47](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=1367s) Don't rely on 5.6 for front-end taste. Steer it hard, or hand UI work to a model with better design defaults. Why: It is more steerable than before, but its terminal tracker UI was ugly and he rebuilt it with Opus. Its 3D models and game controls were also poor. #model-choice #coding-agents

## Quotes

- [1:30](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=90s) "turns out you can do a lot with $200,000 of tokens"
- [6:03](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=363s) "it also just grabs onto your task and doesn't let go until it's finished"
- [25:21](https://www.youtube.com/watch?v=mHG7K7QmQyU&t=1521s) "It's a workhorse and I made it work hard."
