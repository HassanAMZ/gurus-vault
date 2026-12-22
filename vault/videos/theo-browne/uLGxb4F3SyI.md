---
guru: theo-browne
id: uLGxb4F3SyI
title: "T3 Code broke me"
date: 20261029
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 41:49
url: https://www.youtube.com/watch?v=uLGxb4F3SyI
transcript: youtube-captions
tags: [developer-tools, ai-products, coding-agents, usage-limits, model-cost, agent-harnesses, model-choice]
---

# T3 Code broke me

[Theo Browne](../../cards/theo-browne.md) · video · 20261029 · 41:49 · [watch](https://www.youtube.com/watch?v=uLGxb4F3SyI)

Theo walks through T3 Code, his team's open-source desktop, web and mobile app for running coding agents from many labs. It works with Codex, Claude Code, Cursor, Grok and others, using subscriptions you already pay for. Along the way he explains how he works with agents: threads treated as an inbox, many threads in parallel, agents running on remote machines instead of his laptop, sub-agents spread across several models, and tools for handling usage limits.

## Lessons

- [1:31](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=91s) A tiny part-time team can compete with big AI labs by building the workflow pieces the labs ignore, such as thread organization, remote control and handling several subscriptions together. Why: He says the project felt like a worse copy until it focused on unique features, then grew to about 550k users and 140k weekly actives. #developer-tools #ai-products #coding-agents
- [5:32](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=332s) If you rotate between several AI subscriptions, use a CLI proxy, or add the same provider more than once with separate auth, home directories, API keys and environment variables. Why: He rotates accounts and tests early-access builds, and separate instances keep each account's setup isolated. #usage-limits #model-cost #agent-harnesses
- [6:34](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=394s) Ask one agent to send the same codebase review to four different models, each in its own official harness, to find interesting findings and quick wins. Why: Each delegate runs in an isolated worktree on your existing subscriptions, so you get several model opinions with no extra setup. #model-choice #coding-agents #agent-harnesses
- [8:36](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=516s) Expose agent orchestration as a flexible MCP instead of a fixed workflow, so threads can find each other, message each other and be driven by outside tools (*Orchestrator V2*). Why: He describes a user who has run about 10,000 threads entirely through an iMessage bot without ever opening the UI. #agent-harnesses #coding-agents #developer-tools
- [10:36](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=636s) Route every agent action through one websocket server instead of terminal commands or Electron calls. Remote control then comes almost for free with a single 'npx t3 serve', plus Tailscale. Why: With one server, the same small web app can control any machine running the server. #developer-tools #agent-harnesses
- [12:07](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=727s) When you have several agent machines, send each new thread to the one with the most free CPU and memory, and reserve Macs for iOS and macOS simulator work. Why: You no longer have to remember which box has spare capacity, and Linux boxes can SSH into the Macs when they need a dev server. #coding-agents #developer-tools
- [14:12](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=852s) Run agent threads on spare remote Linux boxes or VPSs rather than your own laptop, and manage them from desktop or phone. Why: He says this is the most pleasant setup he has found and he barely runs threads locally anymore. Almost half of T3 Code's events come from Linux. #coding-agents #developer-tools
- [16:14](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=974s) Treat agent threads as an inbox. Open each one intending to close it by merging, answering, settling or snoozing it (*sidebar as inbox (settle / snooze)*). Why: In other apps he kept losing track of which threads were done or needed him, and temporary projects pushed important ones out of view. #coding-agents #developer-tools
- [17:45](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1065s) Turn recurring agent work into scheduled threads that reappear only when they run, for example daily at 9pm. Why: He notes Claude knows about compaction and writes its instructions into the schedule so they aren't lost. #coding-agents #agent-harnesses
- [18:15](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1095s) Make 'steer' (interrupt with a follow-up) your default instead of queueing messages, and put the other mode on a hotkey. Why: It's his personal preference for correcting a model when it goes off track. #coding-agents #developer-tools
- [20:17](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1217s) Hide threads while agents are working and show them only when they need input or have finished. Fire extra tasks in the background with cmd+enter. Why: He says other AI coding tools put everything in your face, which overwhelms you when running many tasks in parallel. #coding-agents #developer-tools
- [20:47](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1247s) Link PRs to the thread that opened them and settle the thread automatically when the PR merges, with a per-thread opt-out. Why: Once the code is merged, the thread has no reason to stay visible. #coding-agents #developer-tools
- [21:17](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1277s) Design agent tools to restore 'spatial awareness', the sense of knowing where everything is that you had when coding by hand (*spatial awareness*). Why: Without it you are constantly overwhelmed as you run more work in parallel. #developer-tools #ai-products
- [23:17](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1397s) Track usage and remaining limits for every account in one place, including runs started outside the app. Why: Reading usage straight from each connected environment shows where tokens actually go, even for a Claude Code loop running in a terminal. #usage-limits #model-cost
- [23:47](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1427s) When you hit a rate limit, such as the 5-hour window, schedule the follow-up prompt to send itself when capacity returns instead of waiting around. Why: You can queue the work now rather than come back three hours later. #usage-limits #coding-agents
- [24:50](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1490s) Let idle threads settle automatically after a set time. The default is 3 days, but he uses 7 so the inbox fills up and forces him to triage. Why: A full inbox pressures him to actually deal with open work. #coding-agents #developer-tools
- [29:54](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1794s) Start each parallel agent thread in its own git worktree by default. Why: He says it makes managing parallel work much easier. #coding-agents #developer-tools
- [30:55](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1855s) Build one reliable PR-monitoring routine instead of letting agents improvise their own polling every time. Why: His built-in flow uses as little as a hundredth of the GitHub API rate limit that agent-made versions burn. #coding-agents #usage-limits #developer-tools
- [31:25](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=1885s) Start agent threads from webhooks, such as a PR being opened or a Stripe event. Hold and replay events for up to 24 hours in case the server is down. Why: Agents can react to outside events without you prompting, and replay protects against downtime. #coding-agents #agent-harnesses
- [33:59](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=2039s) Ship a one-command triage tool that hands all relevant logs and context to Claude Code or Codex. It fixes the problem locally and files a detailed issue if the bug is universal (*npx t3 triage*). Why: Over 80% of user issues get resolved this way, which matters for a product with many integrations and edge cases. #ai-products #developer-tools #coding-agents
- [34:29](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=2069s) Save attached files to disk where the agent can reach them, not just as model-visible image content. Why: Then an agent can actually use the bytes, for example adding a pasted image to a PR. He says other tools can't do this. #agent-harnesses #coding-agents
- [37:00](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=2220s) For a free open-source tool, make users bring their own compute and subscriptions, and cap free hosted features like the 3-device tunnel. Why: He says the team makes no money from it, it is already expensive to run, and they don't want to go bankrupt. #ai-products #model-cost
- [38:31](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=2311s) Expect higher total token spend with a better agent UI, because you run far more threads, not because each one is less efficient. Why: He audited it and found usage per task matches running Claude or Codex directly. #model-cost #usage-limits
- [39:33](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=2373s) Keep developer tools focused on code, not on general office work or chat add-ons. Why: He argues ChatGPT and Claude Code are drifting toward office work and plugins, which leaves a gap for tools built by engineers for engineers. #developer-tools #ai-products

## Quotes

- [14:12](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=852s) "I basically never run threads on my own computer anymore."
- [16:14](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=974s) "the sidebar is an inbox. Every time you open a thread, the goal should be to close it."
- [39:33](https://www.youtube.com/watch?v=uLGxb4F3SyI&t=2373s) "T3 Code was built by engineers for engineers, and we are not compromising on that."
