---
guru: theo-browne
id: dLhcLqoff6k
title: "I'm done with terminals"
date: 20260817
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 31:17
url: https://www.youtube.com/watch?v=dLhcLqoff6k
transcript: youtube-captions
tags: [coding-agents, developer-tools, agent-harnesses, model-cost, usage-limits, model-choice, ai-products, typescript]
---

# I'm done with terminals

[Theo Browne](../../cards/theo-browne.md) · video · 20260817 · 31:17 · [watch](https://www.youtube.com/watch?v=dLhcLqoff6k)

Theo explains why he has moved from terminal-first development to GUI apps for coding with AI agents. When you run many agents in parallel, terminals and SSH add too much overhead: hard to keep track of sessions, hard to paste images, and agents die when the connection drops. He walks through his requirements (subsidized subscriptions, image pasting, remote and mobile control, Linux support, managing many threads) and pitches T3 Code, the open-source GUI he co-built, as one answer. He discloses up front that he built it.

## Lessons

- [8:09](https://www.youtube.com/watch?v=dLhcLqoff6k&t=489s) Hotkey and panel layouts in tmux work for about 3 to 5 parallel tasks, then your mental map of which pane holds what falls apart; a clickable sidebar of projects and threads scales better. Why: He ran around 30 tmux terminals of Claude Code and Codex and kept losing track, sometimes asking an agent to find his own earlier session. #coding-agents #developer-tools #agent-harnesses
- [13:16](https://www.youtube.com/watch?v=dLhcLqoff6k&t=796s) Terminals pay off when the work is stable: you set them up once, then overhead stays low. When the number and age of parallel projects swings between 1 and 10, rigid terminal setups stop fitting. Why: His custom terminal systems could not flex with constantly changing project counts and contexts. #developer-tools #coding-agents
- [10:40](https://www.youtube.com/watch?v=dLhcLqoff6k&t=640s) To get subscription-subsidized usage and the newest features, use each lab's official harness. Third-party harnesses like Open Code lose the subsidy and lag on lab-specific features. Why: New Codex features ship mainly in its app and new Claude Code features mainly in the CLI; Open Code is not the official harness, so the subsidy does not apply. #model-cost #usage-limits #agent-harnesses
- [11:10](https://www.youtube.com/watch?v=dLhcLqoff6k&t=670s) A better interface can quietly bias which model you pick. Check that tool comfort is not steering you to a weaker model for a task. Why: He caught himself defaulting to OpenAI models even where they were worse, just because the Codex app was nicer than the Claude CLI. #model-choice #developer-tools
- [14:16](https://www.youtube.com/watch?v=dLhcLqoff6k&t=856s) Attach screenshots of errors or broken UI and just say 'fix'. Pick a tool where pasting an image takes no effort. Why: About half his prompts include images. Getting image paste working over SSH and tmux took him real effort and was buggy for a long time. #coding-agents #developer-tools
- [15:19](https://www.youtube.com/watch?v=dLhcLqoff6k&t=919s) Don't rely on SSH and terminal sessions to keep long-running agents alive, especially from a phone. Connection problems break them even on a fast local network. Why: He got sticky keys in Claude Code over SSH on a 10-gig wired setup because the session was bound to Wi-Fi. Phone terminal apps proved unworkable for real work. #coding-agents #developer-tools
- [17:23](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1043s) His checklist for an agent interface: image pasting, all models on subsidized subscriptions, remote control, strong Linux support, mobile support, good performance, low battery impact, and managing many threads at once. Why: He says terminals only satisfy the Linux item; everything else needs a GUI or remote layer. #developer-tools #agent-harnesses #coding-agents
- [17:23](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1043s) Subscriptions are by far the cheapest way to run agents heavily: a $200 plan can cover roughly $8k to $14k worth of usage. Why: He gives this as the reason he insists any tool he uses works with his Claude Code and Codex subscriptions. #model-cost #usage-limits
- [17:55](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1075s) Run heavy agent work on Linux machines rather than macOS. Why: On Linux a git worktree spins up in about 2 seconds versus 30 seconds to 2 minutes on Mac. The Codex Mac app spawns 5+ security processes per thread, while his 32-core Linux box rarely passes a third of its capacity. #coding-agents #developer-tools
- [19:29](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1169s) If you build a GUI for agent chats, use a browser engine (Electron) rather than native SwiftUI or AppKit. Run state over websockets so remote control comes easily. Why: His native attempt choked on large scrolling text views. Moving to Electron with a websocket architecture made remote control from other devices straightforward. #developer-tools #ai-products #typescript
- [22:02](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1322s) Third-party tools that use your subscription should go through the official Agent SDK and work with the labs, not hacks like the -p flag, to avoid bans. Why: He says Anthropic had planned a policy change, currently on hold. T3 Code stays allowed by using the blessed SDK and talking to both labs. #agent-harnesses #usage-limits
- [24:34](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1474s) Run agents on a separate always-on machine so you can send a task and close your laptop, instead of planning your day around how long the laptop must stay open. Why: Hours-long tasks kept dying when he closed his laptop or lost signal in Ubers, and running agents before calls overheated his machine. #coding-agents #developer-tools
- [26:36](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1596s) Turn an old laptop or idle PC into an agent box: install Linux and Claude Code and/or Codex, then connect a remote GUI so you can drive it from the web or your phone. Why: This avoids the hassle of SSH and terminals while keeping agents on hardware you already own. #coding-agents #developer-tools
- [28:08](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1688s) Prefer open-source dev tools in the AI era, because source access lets you and your agents fix regressions and add the features you need. Why: Closed tools like Cursor, Claude Code and the Codex app randomly got worse and he could not fix them. Agents now make customizing tools easy if you have the code. #developer-tools #ai-products
- [29:41](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1781s) Expect the terminal-to-GUI gain to show up once you run more than one or two agent threads. Fast switching between threads, right-click archive and images all add up. Why: He credits the GUI plus durable remote agents as a big part of going from 3-4 PRs a week to as many as 20 PRs a day on heavy days (his own report). #coding-agents #developer-tools

## Quotes

- [1:03](https://www.youtube.com/watch?v=dLhcLqoff6k&t=63s) "I'm not doing my work in a terminal anymore."
- [14:16](https://www.youtube.com/watch?v=dLhcLqoff6k&t=856s) "Sending screenshots to your model is very effective"
- [30:43](https://www.youtube.com/watch?v=dLhcLqoff6k&t=1843s) "the devs who were the wizards at terminals are the same devs who should be wizards with agents."
