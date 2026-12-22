---
guru: theo-browne
id: D8PikZ1KhUo
title: "If you have a Claude sub, watch this"
date: 20261002
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 1:06:36
url: https://www.youtube.com/watch?v=D8PikZ1KhUo
transcript: youtube-captions
tags: [model-cost, usage-limits, developer-tools, ai-products, coding-agents, agent-harnesses, model-choice]
---

# If you have a Claude sub, watch this

[Theo Browne](../../cards/theo-browne.md) · video · 20261002 · 1:06:36 · [watch](https://www.youtube.com/watch?v=D8PikZ1KhUo)

Theo explains why flat-rate Claude and Codex subscriptions give far more coding-agent tokens per dollar than API pricing. He shows how to pool several accounts behind a self-hosted CLI proxy on a home residential IP, reachable over Tailscale, and how to run many parallel agent threads on cheap always-on Linux boxes. He also argues for a workflow where agents take a task from problem to merged PR while you treat threads like an email inbox, and he warns that some of this may break terms of service.

This is a 1:06:36 video. These are selected points only; watch it for the full teaching.

## Lessons

- [5:34](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=334s) Paying $200 on the Claude or Codex API buys exactly $200 of tokens, so heavy internal coding work belongs on subscriptions, not the API. Why: API pricing gives no subsidy, while subscriptions are subsidized many times over. #model-cost #usage-limits
- [6:37](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=397s) Skip the $100 Claude tier and go straight to $200. Why: The $100 tier gives half the total tokens but only a quarter of the 5-hour limit, so the full allowance is hard to burn. #usage-limits #model-cost
- [6:37](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=397s) A $200 Codex sub is worth roughly $12,000 of inference, with no split between expensive and cheap models. Why: OpenAI meters total tokens rather than per-model buckets. #model-cost #usage-limits
- [10:12](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=612s) Frequent Codex limit resets can roughly double a sub's effective value, to about $24k a month. Why: One count found 14 resets in 30 days, so a weekly allowance behaves more like a 3-day one. #usage-limits #model-cost
- [12:14](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=734s) Anything that serves end-user requests must run on the paid API; subs are only for your own coding and agent work. Why: Serving public traffic through subscription accounts breaks the rules and he says it deserves a ban. #ai-products #model-cost
- [13:45](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=825s) Don't sign into Claude Code or Codex from a VPS, VPN or cloud IP, and avoid hitting one account from many machines at once. Why: Anthropic flags server IPs such as AWS and Hetzner because of sub reselling and distillation. #coding-agents #usage-limits
- [18:21](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1101s) Change the proxy from even distribution to sending traffic first to the account whose limit resets soonest. Why: Unused allowance on an account about to reset is lost, while accounts with days left can wait. #usage-limits #agent-harnesses
- [19:51](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1191s) With Opus 5.5 you may need fewer subs, possibly no proxy. Why: In his later update he found one sub hard to max out on Opus 5.5. #model-choice #usage-limits
- [21:21](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1281s) Keep session and account affinity so each thread sticks to one account, and watch cache read/write volumes. Why: Prompt caches are per account, so switching accounts per prompt or tool call forces costly cache rewrites. #model-cost #agent-harnesses
- [23:25](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1405s) Keep a fleet-management repo that documents how every box should be set up, and have an agent configure new machines from it over SSH. Why: New-machine setup becomes one prompt plus a Tailscale approval click. #coding-agents #developer-tools
- [25:58](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1558s) Use Claude subscription tokens only inside Claude Code, never in other tools via the proxy. Why: He warns that using a Claude sub outside Claude Code reliably gets accounts banned. #usage-limits #coding-agents
- [26:29](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1589s) Codex resets restart the weekly timer, while Claude resets only refill the percentage, so burn a Claude reset right away before the original window ends. Why: A Claude reset that lands a day before the normal reset is wasted unless you use it immediately. #usage-limits
- [28:33](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1713s) Treat a subscription as a gifted token budget that expires weekly, and aim to use it up. Why: Whatever is left at reset is money lost, the opposite of the API mindset of minimizing tokens. #usage-limits #model-cost
- [30:34](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1834s) Spend most agent tokens on verification, not code writing: he estimates 10-15% coding and 85-90% checking (*de-risk both sides of the merge button*). Why: Cutting the chance a PR is bad from 5% to 1% means each PR needs far less of your attention. #coding-agents
- [31:05](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=1865s) Make reverting a bad change take under 15 seconds before leaning hard on agent-written code (*de-risk both sides of the merge button*). Why: Cheap, fast rollback, plus checks that catch problems before users do, is what makes aggressive agent use safe. #coding-agents #developer-tools
- [34:08](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=2048s) Bring the agent in when you start thinking about a problem, and hand it the problem (e.g. a bug screenshot) rather than your planned fix. Why: He once spent 3 weeks on something an agent solved simply; if the agent fails, that tells you the problem deserves your own thinking. #coding-agents
- [36:10](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=2170s) Don't stack multiple subs until the work is making money, or until an employer pays. Why: Burn your own money only when you have it, and use your company's when you don't. #model-cost
- [39:46](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=2386s) Treat agent threads as to-dos, not chat history, and clear finished ones so the sidebar works like inbox zero. Why: With 10+ threads running, you need to see at a glance only what needs your attention. #coding-agents #developer-tools
- [42:18](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=2538s) Run threads on always-on remote machines, not the laptop you'll close; use Macs only when a task needs macOS, mobile or computer use. Why: Work stops when your laptop sleeps. #coding-agents #developer-tools
- [44:20](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=2660s) Fire off prompts in the background and only open a thread once it shows 'done' or 'needs input'. Why: Watching agents work is one of the worst uses of your time. #coding-agents #developer-tools
- [45:21](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=2721s) Design the workflow around yourself as the bottleneck, so agents unblock themselves and need you less often. Why: Agents can run many tasks in parallel, but a human can focus on only one thing at a time. #coding-agents
- [50:56](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=3056s) Use agents for non-coding chores: summarizing a teammate's work, triaging your PRs, finding emails, collecting records from web dashboards. Why: These cost tokens instead of your attention and run while you do other work. #coding-agents #ai-products
- [54:59](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=3299s) Use leftover tokens before a reset on open-ended tasks, such as sub-agents reviewing all your repos for projects worth reviving. Why: If your agent questions never feel a little silly, you aren't testing what agents can do. #usage-limits #coding-agents
- [59:33](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=3573s) Move dev work to a cheap always-on Linux box at home running Ubuntu, Tailscale and the CLI proxy, connected to a multi-machine agent UI. Why: Agents keep working while you're in meetings or asleep, and traffic comes from your residential IP. #developer-tools #coding-agents
- [1:01:38](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=3698s) Coding-agent boxes need little compute, since inference runs remotely and the box only runs code. Why: His 32-core box ran 6+ threads at about 0% CPU, and such a machine draws roughly 60-80W. #developer-tools

## Quotes

- [11:12](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=672s) "Every dollar you spend on API is 80 to 90 cents you've thrown away."
- [34:08](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=2048s) "You save your tokens and your brain if you give the agent the problem instead of the solution."
- [49:25](https://www.youtube.com/watch?v=D8PikZ1KhUo&t=2965s) "There are few worse uses of your time than watching an agent as it works."
