---
guru: theo-browne
id: 9tGrhrVKCrE
title: "Why I’m moving to Linux (for real)"
date: 20260703
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 38:05
url: https://www.youtube.com/watch?v=9tGrhrVKCrE
transcript: youtube-captions
tags: [model-cost, usage-limits, coding-agents, developer-tools, agent-harnesses, typescript, model-choice, ai-products]
---

# Why I’m moving to Linux (for real)

[Theo Browne](../../cards/theo-browne.md) · video · 20260703 · 38:05 · [watch](https://www.youtube.com/watch?v=9tGrhrVKCrE)

Theo explains why he moved his agent-heavy dev work off his MacBook onto a fleet of Linux boxes on his home network. He shows how he reaches them remotely with Tailscale, SSH plus tmux, T3 Code and network KVMs. His reasons are that macOS chokes on Codex subagents and small-file operations like worktrees and pnpm installs, and that subsidized Claude and Codex subscriptions make self-hosted boxes better value than cloud agent products.

## Lessons

- [4:37](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=277s) Flat-rate Claude and Codex subscriptions buy far more inference than they cost. Per SemiAnalysis, Claude's $200 plan gets about $8k a month and Codex's top plan about $14k. So paid cloud agent IDEs are poor value if you can use the subs. Why: Cloud products like Devin and Cursor bill tokens without that subsidy. Only enterprises that can't use personal subs should default to them. #model-cost #usage-limits #coding-agents
- [6:09](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=369s) Configure SSH logins to auto-attach to tmux so agent sessions and tools survive disconnects and reconnects exactly where you left them. Why: He says this single change made remote work on his boxes much nicer, especially on flaky 5G. #developer-tools #agent-harnesses
- [8:12](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=492s) Plain SSH terminal agents can't receive pasted screenshots. Use a remote GUI client such as T3 Code served over Tailscale to get image pasting back. Why: He screenshots constantly for his agents and gets errors pasting images over SSH. Even local terminal pasting was already a hack. #coding-agents #developer-tools
- [8:42](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=522s) Make one 'brains' machine that holds passwordless SSH keys to every box. Give its agent a fleet skill and a computers.md listing each machine, its location, config and preferred defaults. Why: The agent can then SSH out and configure other machines itself. He demos fixing the shell prompt across all his Linux boxes with one request. #agent-harnesses #coding-agents #developer-tools
- [12:14](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=734s) Codex on macOS can saturate even a maxed M5 Max. Each subagent spawns 30+ processes for its MCPs such as computer use, and Apple's syspolicyd checks every one. Why: One computer-use task pushed half his cores into the 20% range, so about three parallel tasks would max the machine. He saw a Mac mini at 100% CPU and over 100°C. #coding-agents #developer-tools
- [15:16](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=916s) Do worktree-heavy, small-file agent work on Linux. A git clean benchmark took 2.5s on a Framework desktop versus 35s on a top MacBook Pro, and a multi-repo pnpm install took 7.3s versus 35s. Why: APFS is slow at creating and deleting many small files, which agents now do dozens of times a day when spinning up worktrees. Linux file systems like ext4 avoid this even though the Mac's SSD is faster on paper. #developer-tools #coding-agents #typescript
- [17:27](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1047s) Don't pick Macs for unified memory to run local models. Use cloud models, and use hosted open-weight models when you want them. Why: He found hosted open-weight models cheap enough and doesn't care about running models on his own network. That removed his main reason to stay on Apple hardware. #model-choice #model-cost
- [18:28](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1108s) Keep a Mac mini just for computer-use tasks and do the real work on Linux. Let the Linux boxes SSH into the Mac to launch Codex computer-use jobs. Why: Codex computer use is very good on macOS, for example it works with the display off and with apps that aren't open. On Linux it is far less stable. #coding-agents #agent-harnesses
- [23:02](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1382s) Put a network KVM (HDMI in plus USB keyboard and mouse, with ISO mounting) on remote machines. You and your agent then get BIOS- and bootloader-level control regardless of the installed OS. Why: Codex used computer use through the KVM to force a boot from GRUB and repair the partitions of an unbootable machine. It took about 20 minutes and he never touched the machine. #developer-tools #coding-agents
- [24:02](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1442s) Add a wireless robotic button presser, GL.iNet's 'finger bot', next to the power button so you can hard-reboot machines remotely. Why: He has reinstalled operating systems on machines across the country without asking anyone to press a button. #developer-tools
- [24:33](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1473s) Treat the KVM as an emergency interface and a way to give agents full-machine control, not as a daily remote desktop. Why: It works well enough to get things done, but browsing through it would be awful. #developer-tools
- [30:40](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1840s) Once agents run on always-on boxes, hand them whole end-to-end jobs: investigate the codebase, make the change, open the PR, wait for review bots, address comments, optionally get Claude's opinion, and only report back when done. Why: Removing laptop-lid and CPU limits let him run much longer jobs, which fundamentally changed how much he delegates. #coding-agents #agent-harnesses
- [31:11](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1871s) For big audits, have the agent split the work across subagents and deliver an HTML plan as a link. Host those plans with a tiny homemade microservice. Why: He can come back later and click one URL to see the breakdown of what to modernize or deprecate. #coding-agents #ai-products
- [32:11](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1931s) Offload boxes don't need to be powerful. Thread count matters more than raw power, and Linux handles parallel subagents well. Why: His 32-thread box ran a subagent audit on a slow plain-npm project at roughly 8-20% utilization while his laptop sat idle. #developer-tools #coding-agents
- [33:12](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1992s) A cheap mini PC is enough for this kind of offload machine. He cites the GMK K8 Plus at about $400 barebones or $740 with 32GB RAM and a 1TB SSD. Why: The roughly $300 jump for RAM and SSD costs less than buying the parts separately. #developer-tools #model-cost
- [33:44](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=2024s) Run personal Claude Code and Codex subscriptions on your own hardware on your home internet, not on cloud VMs. Why: Anthropic doesn't want personal Claude Code subs used outside personal hardware, so cloud boxes raise the risk of a ban. #usage-limits #coding-agents
- [34:45](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=2085s) Expect more of the developer's job to be orchestration: deciding which machine runs which agent workload and how results move between machines. Why: He describes his work shifting to setting up environments and controlling where agents run rather than writing code directly. #agent-harnesses #coding-agents
- [35:16](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=2116s) Linux setup pain is mostly gone when you tell Codex or Claude Code to configure the machine for you. Why: He sets up each new machine by asking his agent. He also credits the whole setup with finally getting him close to his Codex and Claude usage limits. #coding-agents #developer-tools #usage-limits
- [36:16](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=2176s) Skip Codex Cloud and the Claude Code cloud product for now. Environment setup is hard, testing the output is awkward, and you can't call another model's CLI (e.g. claude -p) to compare answers. Why: A generic host for any agent, workflow and project is very hard to build. Cursor and Devin come closer but lack the subsidized tokens. #coding-agents #agent-harnesses #model-cost

## Quotes

- [31:41](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=1901s) "Linux is just a much better OS than macOS for this type of parallel work."
- [35:16](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=2116s) "it's not that much effort when you tell Codex to do it."
- [36:16](https://www.youtube.com/watch?v=9tGrhrVKCrE&t=2176s) "It turns out it's really hard to build a generic host for any agent in any workflow"
