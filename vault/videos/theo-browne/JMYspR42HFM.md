---
guru: theo-browne
id: JMYspR42HFM
title: "Claude Code vs Codex vs Cursor (an honest comparison)"
date: 20260526
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 37:56
url: https://www.youtube.com/watch?v=JMYspR42HFM
transcript: youtube-captions
tags: [coding-agents, developer-tools, model-choice, agent-harnesses, model-cost, ai-products, usage-limits]
---

# Claude Code vs Codex vs Cursor (an honest comparison)

[Theo Browne](../../cards/theo-browne.md) · video · 20260526 · 37:56 · [watch](https://www.youtube.com/watch?v=JMYspR42HFM)

Theo compares Claude Code, Codex and Cursor by the philosophy behind each tool rather than raw model smarts. He argues that Anthropic optimizes Claude Code for the feeling of productivity and solves problems by spending more tokens. OpenAI optimizes Codex for practical, token-efficient work with verification through computer use and open integration points, and Cursor's real strength is cloud agents that run your full app and prove their fixes, triggered from tools like Slack.

## Lessons

- [1:00](https://www.youtube.com/watch?v=JMYspR42HFM&t=60s) Compare coding agents by what each team is building toward, not just by the model or how the UI looks. Why: He finds the tools far more different at the core than people assume, and the team's direction predicts future fit. #coding-agents #developer-tools #model-choice
- [5:03](https://www.youtube.com/watch?v=JMYspR42HFM&t=303s) Claude Code's terminal-first design means zero workflow change to adopt, but it carries UX compromises: awkward image pasting, odd text selection, and rendering hacks. Why: It was built to meet developers in their existing terminals instead of making them switch IDEs or apps. #coding-agents #agent-harnesses #developer-tools
- [8:07](https://www.youtube.com/watch?v=JMYspR42HFM&t=487s) Once models got strong enough (Opus 4.5 for him), he started running agents in bypass-permissions or yolo mode with full terminal access. Why: The model became trustworthy enough not to run malicious commands, so he stopped needing to read every change in a UI. #coding-agents #agent-harnesses #model-choice
- [9:09](https://www.youtube.com/watch?v=JMYspR42HFM&t=549s) Treat Claude Code's showy features, like sub-agent teams, as partly marketing. They burn tokens heavily while looking productive. Why: He sees features chosen for how they screenshot on Twitter, and sub-agent mode feels productive while consuming many tokens. #coding-agents #model-cost #ai-products
- [11:43](https://www.youtube.com/watch?v=JMYspR42HFM&t=703s) Avoid wiring sub-agent fan-out into CI on every pull request. It can trigger absurd token spend, and Anthropic now charges more for programmatic CLI use. Why: Anthropic subsidizes token burn only when you are inside its UI; automated use costs them compute without the sentiment payoff. #usage-limits #model-cost #coding-agents
- [12:45](https://www.youtube.com/watch?v=JMYspR42HFM&t=765s) Keep skills, MCPs and other agent resources in a provider-agnostic layer so they move with you when you switch between Claude and Codex. Why: Anthropic wants integrations built inside Claude Code for lock-in; his T3 Code setup carries them across providers. #agent-harnesses #developer-tools #model-choice
- [15:50](https://www.youtube.com/watch?v=JMYspR42HFM&t=950s) Codex ships unflashy but practical features: computer use while your Mac is locked, a diff marker setting, and a hotkey that sends your current screen to the agent as context. Why: OpenAI builds to fix problems its own staff hit while shipping software, not for demos. #coding-agents #developer-tools #ai-products
- [16:52](https://www.youtube.com/watch?v=JMYspR42HFM&t=1012s) Give the agent a dedicated machine (he uses a Mac Mini) so it can use computer use to verify its own changes before reporting done. Why: With GPT-5.5 good at computer use, Codex's 'done' is now much more likely to mean the task actually works. #coding-agents #agent-harnesses #developer-tools
- [22:32](https://www.youtube.com/watch?v=JMYspR42HFM&t=1352s) Weigh token efficiency in model choice. On the Artificial Analysis bench, GPT-5.5 used about half the tokens of GPT-5.4 xhigh or Opus 4.7 for a better score. Why: OpenAI is pushing efficiency without sacrificing accuracy, which lowers cost per solved task. #model-cost #model-choice
- [23:02](https://www.youtube.com/watch?v=JMYspR42HFM&t=1382s) Let the agent check its change by looking at the result rather than spinning up many agents to re-review code. This requires an environment where the app actually runs. Why: One look at the outcome costs far fewer tokens than 15 agents triple-checking every line. #coding-agents #model-cost #agent-harnesses
- [24:33](https://www.youtube.com/watch?v=JMYspR42HFM&t=1473s) Expect cloud runners to struggle to run real projects. Remote control of your own configured machine is often the more reliable path. Why: He gave up on Claude Code's cloud env (Anthropic friends said just throw tokens at it); OpenAI hid Codex cloud after struggling internally. #coding-agents #agent-harnesses #developer-tools
- [26:06](https://www.youtube.com/watch?v=JMYspR42HFM&t=1566s) Cursor cloud agents spin up a full graphical Linux machine, run your whole app, test with computer use, and can reply in a Slack thread with a video of the working fix. Why: This removes the one-computer limit, runs parallel computer-use tasks, and works from a phone; he calls it far ahead of Claude Code and Codex here. #coding-agents #developer-tools #ai-products
- [26:36](https://www.youtube.com/watch?v=JMYspR42HFM&t=1596s) Map each vendor to its time horizon: Codex optimizes for today's models, Anthropic for models a few months out, Cursor for a future where agents run off your machine and return proof (*three bets: today / months out / far future*). Why: Each team's bet explains its product priorities and tradeoffs. #coding-agents #model-choice #ai-products
- [28:09](https://www.youtube.com/watch?v=JMYspR42HFM&t=1689s) Public Claude Code is not what Anthropic staff use (different model, build and system prompt), so expect rough edges. Codex and Cursor ship what they dogfood. Why: His example is Opus 4.7 in the desktop app flagging an internal malware reminder as prompt injection, plus a desktop app that fails basic login and project setup. #coding-agents #agent-harnesses #ai-products
- [29:41](https://www.youtube.com/watch?v=JMYspR42HFM&t=1781s) Cursor dogfoods aggressively, even silently routing staff to its own Composer model to find issues before release. Why: He cites this as evidence that Cursor tests exactly what it ships externally. #developer-tools #ai-products
- [31:11](https://www.youtube.com/watch?v=JMYspR42HFM&t=1871s) To build your own agent tooling, the open-source Codex CLI app server is the strongest base. Cursor's ACP path lagged with hardcoded old models, and Anthropic discourages outside integrations. Why: T3 Code exists only because of the Codex app server; Cursor's CLI couldn't pick modern models until his team pushed them. #agent-harnesses #developer-tools #coding-agents
- [33:14](https://www.youtube.com/watch?v=JMYspR42HFM&t=1994s) Model improvement compounds harness quality. He judges GPT 5.2 to 5.5 as three big gains and Opus 4.6 and 4.7 as regressions, so Anthropic compensates with flashy harness features. Why: An old Codex CLI with 5.5 would feel great; old Claude Code with Opus 4.7 would feel worse. #model-choice #agent-harnesses #coding-agents
- [34:46](https://www.youtube.com/watch?v=JMYspR42HFM&t=2086s) Pick a tool by asking where the team is heading, what problems it targets, and whether it will work tomorrow as well as today. Don't just run the same prompt through each. Why: Model preference is personal; reliability and direction matter more over time. #developer-tools #model-choice
- [35:17](https://www.youtube.com/watch?v=JMYspR42HFM&t=2117s) If you still code via an editor sidebar (VS Code, Copilot, Cursor IDE), try the desktop agent apps instead. Why: They have improved a lot and are a nicer way to code with AI. #coding-agents #developer-tools
- [36:51](https://www.youtube.com/watch?v=JMYspR42HFM&t=2211s) Picking guide: Claude Code if you need motivation and the feeling of progress, Codex for experienced engineers who want it to stay out of the way, Cursor cloud for teams where non-technical staff kick off work from Slack. Why: Each tool's design philosophy matches a different user and workflow. #coding-agents #model-choice #developer-tools
- [37:21](https://www.youtube.com/watch?v=JMYspR42HFM&t=2241s) Let a new agent tool reshape your workflow instead of forcing your old habits onto it. Why: He disliked Codex when he used it like Claude Code and grew to love it once he let it work its own way. #coding-agents #developer-tools

## Quotes

- [8:38](https://www.youtube.com/watch?v=JMYspR42HFM&t=518s) "Cloud code is as much a marketing tool as it is a developer tool."
- [21:29](https://www.youtube.com/watch?v=JMYspR42HFM&t=1289s) "anthropic strategy is if more tokens solve the problem, use more tokens."
- [28:09](https://www.youtube.com/watch?v=JMYspR42HFM&t=1689s) "You do not get the tool anthropic employees get."
