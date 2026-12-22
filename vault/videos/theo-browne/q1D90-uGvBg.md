---
guru: theo-browne
id: q1D90-uGvBg
title: "You're using AI agents wrong"
date: 20260909
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 49:22
url: https://www.youtube.com/watch?v=q1D90-uGvBg
transcript: youtube-captions
tags: [coding-agents, developer-tools, agent-harnesses, prompting, productivity, model-cost, model-choice, usage-limits, ai-products, testing]
---

# You're using AI agents wrong

[Theo Browne](../../cards/theo-browne.md) · video · 20260909 · 49:22 · [watch](https://www.youtube.com/watch?v=q1D90-uGvBg)

Theo screen-records his real workflow for shipping up to 50+ PRs a week as a part-time coder. He runs many parallel agent threads on a remote Linux box, writes prompts that set clear priorities while inviting pushback, and spends extra tokens on audits and explanations so he never stalls or loses motivation. He also argues for removing every source of friction around testing and merging, and for relying on safety nets like frequent nightly builds instead of guardrails.

## Lessons

- [5:06](https://www.youtube.com/watch?v=q1D90-uGvBg&t=306s) Run agent threads on a separate machine, such as a spare Linux box reached remotely, so your laptop is never the bottleneck. Use git worktrees to run many threads side by side. Why: Your main machine stays free for other work, and worktrees are a good-enough abstraction for spinning up lots of parallel tasks. #coding-agents #developer-tools #agent-harnesses
- [7:39](https://www.youtube.com/watch?v=q1D90-uGvBg&t=459s) Tell the agent that real users are affected, then state a firm priority line, e.g. 'simple implementation, not confusing to users'. Why: Knowing real users are hit signals the work must be reliable rather than experimental, and the priority line sets a no-compromise expectation. #coding-agents #prompting
- [8:10](https://www.youtube.com/watch?v=q1D90-uGvBg&t=490s) Frame your proposed solution as 'in my opinion' so the model feels free to say it isn't viable. Why: This gives the model the outline of your expectations while leaving room for honest pushback. #coding-agents #prompting
- [8:40](https://www.youtube.com/watch?v=q1D90-uGvBg&t=520s) Tell the model what you don't understand about the system or the bug. Why: The model won't blindly trust the issue report, and it will pitch its explanation to your actual knowledge gaps. #coding-agents #prompting
- [9:41](https://www.youtube.com/watch?v=q1D90-uGvBg&t=581s) Ask for a thorough audit, but explicitly allow the agent to stop early and report if it finds a simple fix. Why: Without that permission, sub-agents keep exploring 17 options when option one would have been chosen anyway. #coding-agents #agent-harnesses #prompting
- [10:12](https://www.youtube.com/watch?v=q1D90-uGvBg&t=612s) Ask for a 'confident path to a solution' rather than 'a solution' when you don't want code written yet. Why: Models do whatever they want unless the instruction is explicit, and 'solution' can be read as permission to write code. #coding-agents #prompting
- [10:44](https://www.youtube.com/watch?v=q1D90-uGvBg&t=644s) Once a thread is launched, ignore it until it finishes and go do other work. Why: Watching feels productive but doesn't speed the thread up, and 99% of the time you won't see anything you need to stop. #coding-agents #productivity
- [12:15](https://www.youtube.com/watch?v=q1D90-uGvBg&t=735s) Before investing effort in testing something, such as setting up an environment for a contributor PR, have an agent audit it for failures and your specific concerns. Why: Effort followed by an obvious failure kills motivation and pushes you to tab away. Spending tokens up front lowers the odds of that outcome. #coding-agents #model-cost #productivity
- [13:49](https://www.youtube.com/watch?v=q1D90-uGvBg&t=829s) Dictate prompts with voice-to-text and don't clean up the messy formatting. Why: Current models are good enough to turn sloppy transcription into what you meant. #developer-tools #prompting
- [14:21](https://www.youtube.com/watch?v=q1D90-uGvBg&t=861s) Do parallel agent work on Linux, not macOS. Treat a Mac as a one-or-two-task machine and a Linux box as effectively unlimited. Why: He has run 40+ agents on Linux: many threads used 5% of a 32-core box, and a $600 16-thread machine would sit around 12%. macOS struggles to parallelize reliably. #developer-tools #coding-agents
- [16:25](https://www.youtube.com/watch?v=q1D90-uGvBg&t=985s) Use a cheap, fast model with sub-agents to triage all your open PRs into merge, close or needs-another-pass, sorted by ease of action. Why: Shipping at this volume makes it impossible to track open PRs yourself, and a cheap flash model does this kind of triage well for almost no cost. #model-choice #model-cost #coding-agents
- [16:25](https://www.youtube.com/watch?v=q1D90-uGvBg&t=985s) End the prompt by stating what you actually want to learn from the work. Why: Knowing your end goal gives the model a better sense of how to shape the results. #prompting #coding-agents
- [17:27](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1047s) Run the same prompt on two different models, compare the output, and archive the one you don't trust. Why: In his PR triage, one model recommended merging a PR with complex native Swift changes as if it were easy, while the other did a better job. #model-choice #coding-agents
- [18:28](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1108s) Treat the thread sidebar like an inbox or to-do list: settle finished threads, snooze ones you'll come back to, and keep only open work visible. Why: Starting many threads makes it easy to lose track. If a thread is in the sidebar, it should mean more work remains. #developer-tools #agent-harnesses #productivity
- [19:28](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1168s) Rarely reopen old threads; start fresh and let the model rebuild context. Why: If the model could build the context once, it can do it again. #coding-agents #productivity
- [20:30](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1230s) When an agent's explanation is hard to read, ask it for a simpler, explain-like-I'm-five version instead of forcing yourself through it or tabbing out. Why: Spending tokens to reduce mental load keeps you engaged instead of drifting off to something else. #coding-agents #productivity
- [22:03](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1323s) Whenever you notice a bug, spin up a thread for it immediately. Why: Low friction means issues get closed fast; anything deferred never happens. #coding-agents #productivity
- [23:34](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1414s) When polling a provider's usage or limits endpoint, poll no faster than about every 180 seconds and handle 429s. Why: The audit found 60-second polling too aggressive versus the floor people building similar tools have settled on. Users have also reported being unable to check their usage limits for 30+ minutes. #usage-limits #ai-products
- [24:05](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1445s) Have the agent draft a review comment for the contributor and show it to you for approval before posting. Why: A comment that is clear enough to inform you will also help the contributor fix the PR. #coding-agents #developer-tools
- [26:36](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1596s) When unsure about an assumption the model made, have it check against your own local agent history on the machine. Why: Building on Claude Code while using it means real history data can verify behavior, which he says has prevented many bugs. #coding-agents #agent-harnesses
- [28:37](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1717s) Prefer the lazy, simple solution: a manual 'link PR to thread' action rather than burning tokens to infer the link on every thread. Why: Spending tokens once to build a small feature beats spending tokens on every thread. #developer-tools #model-cost
- [30:09](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1809s) Use a short 'babysit' skill that has the agent monitor a PR, fix worthwhile automated-review comments, push, and repeat until the review bots are satisfied (*babysit skill*). Why: It replaces manually copying review comments back into the thread. You're pulled in only after several rounds have been resolved on their own. #coding-agents #agent-harnesses #developer-tools
- [33:42](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2022s) When vendor docs and actual behavior differ, have the agent verify the behavior and search the vendor's issues, then push the vendor to fix it rather than building a workaround. Why: Verification showed documented skill stacking doesn't work in SDK mode, and a matching issue confirmed it as a real bug. #agent-harnesses #developer-tools
- [36:14](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2174s) A single long-running agent thread can build a whole app. He built about 95% of a SwiftUI app in one thread across 100+ prompts. Why: He tested how far one thread could go, and it held up with no issues while running remotely. #coding-agents #model-choice
- [37:15](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2235s) Make pre-merge testing trivial, e.g. one command that serves a PR's dev server from the remote box over Tailscale and returns a URL. Why: Being able to test changes yourself before merging is one of the most important things to have in place. He also had to rework bundling because the dev server took 20-30 minutes to load over 10 Mbps hotel Wi-Fi. #developer-tools #testing
- [39:49](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2389s) For mobile, use a remote build service that gives you an install link on your phone, and accept its limits. Why: It avoids the hassle of a VPN, though unsigned builds restrict some capabilities like share and AirDrop. #developer-tools #testing
- [41:22](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2482s) Add a PR label, such as preview:mac, that triggers a desktop preview build and posts a download link, without requiring a GitHub sign-in to download. Why: Desktop-only auth bugs kept shipping because the alternative was merging, waiting for a nightly and finding it broken. #developer-tools #testing
- [43:26](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2606s) Watch for whatever makes you hesitate to hit merge (risk, mental burden, slow builds) and turn each one into a tooling improvement. Why: Removing these frictions compounds. He more than doubled his throughput while on vacation. #developer-tools #productivity
- [44:59](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2699s) Build a safety net: frequent nightly builds (his ship every 3 hours) to an opt-in group of a few thousand users, or alternatively 1% rollouts or a QA team. Why: Breakages get reported almost immediately, so stable releases with 200k+ users rarely regress. Reading code wouldn't have caught most of these bugs. #testing #ai-products
- [46:30](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2790s) De-risk the merge button: don't look at a PR until agents are fairly confident it's ready, and make sure a break would reach few users and be caught quickly (*de-risk the merge button*). Why: You must address both why opening the PR feels pointless and why merging still feels scary. #coding-agents #testing
- [47:01](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2821s) Favor safety nets over guardrails: keep testing, but rely on fast detection and rollback so you can merge without fear (*safety nets, not guardrails*). Why: A break surfaces before it reaches even a thousandth of users, which makes it much easier to merge now and worry later. #testing #developer-tools

## Cases

- [22:33](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1353s) **open-source contributor's PR adding subscription usage-limit meters to a coding-agent app**: The PR polls the usage endpoint every 60s with no 429 handling, shows an unlimited window the API never reports, and lacks the 7-day limit for one model. → Probe only on usage page loads, cache server side, and show no meters on failure. Slow polling toward ~180s, add the 7-day limit as a blocker, and avoid stale cached data unless it's confidently accurate. #usage-limits #ai-products #coding-agents

## Quotes

- [12:15](https://www.youtube.com/watch?v=q1D90-uGvBg&t=735s) "One of the easiest ways that you can prevent these failures is burning more tokens."
- [19:28](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1168s) "If the model could build the context initially, you can do it again."
- [47:01](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2821s) "Safety nets, not guardrails."
