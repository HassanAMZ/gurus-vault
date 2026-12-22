---
guru: theo-browne
id: sKmrLtB47WA
title: "This is absolute chaos..."
date: 20260713
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 30:09
url: https://www.youtube.com/watch?v=sKmrLtB47WA
transcript: youtube-captions
tags: [usage-limits, coding-agents, model-cost, developer-tools, model-choice, agent-harnesses]
---

# This is absolute chaos...

[Theo Browne](../../cards/theo-browne.md) · video · 20260713 · 30:09 · [watch](https://www.youtube.com/watch?v=sKmrLtB47WA)

Theo explains why GPT-5.6 Soul drains Codex subscription limits much faster than 5.5 and how to cut usage. His fixes: avoid Ultra and fast mode, default to high reasoning, rein in eager sub-agents through agents.md, and write explicit stopping points into prompts. He also warns against manually shrinking the context window or compaction threshold, and urges people to tune their own agent config files rather than copy other people's setups.

## Lessons

- [5:06](https://www.youtube.com/watch?v=sKmrLtB47WA&t=306s) Avoid Codex's new Ultra mode for now; it caused his first limit hit within 20 minutes of regaining access. Why: Ultra burns far more than expected. He plans a dedicated follow-up on when, if ever, it is worth using. #usage-limits #coding-agents #model-cost
- [6:07](https://www.youtube.com/watch?v=sKmrLtB47WA&t=367s) Run a cron job every 5 hours that sends a tiny prompt to a small model, so a 5-hour usage window is always already running when you start work. Why: The 5-hour window only starts at your first message, so starting late delays the next reset. #usage-limits #developer-tools
- [6:38](https://www.youtube.com/watch?v=sKmrLtB47WA&t=398s) Treat the weekly limit as the real constraint. It equals roughly 4-5 maxed 5-hour windows, and without the 5-hour cap one runaway prompt can eat the whole week. Why: The 5-hour cap used to stop a heavy run at about 25% of weekly usage. With it temporarily removed, nothing stops it. #usage-limits #model-cost
- [8:38](https://www.youtube.com/watch?v=sKmrLtB47WA&t=518s) Expect a higher cost per message on 5.6 than 5.5. A single high or extra-high message can use up to 15% of a 5-hour window, versus 0.1-2% on 5.5. Why: 5.5 constantly stopped to ask permission, which kept each message small. 5.6 runs to completion, so each message is much bigger. #model-choice #usage-limits #coding-agents
- [10:12](https://www.youtube.com/watch?v=sKmrLtB47WA&t=612s) Turn off fast mode if you are hitting limits. It gives about 1.5x speed but burns usage about 2.5x faster, which turns a 15% message into nearly half a 5-hour window. Why: On long autonomous 5.6 runs, tool calls and test runs are the slow part, not inference. He noticed almost no speed difference after disabling it. #usage-limits #model-cost #coding-agents
- [12:16](https://www.youtube.com/watch?v=sKmrLtB47WA&t=736s) Drop /goal-style keep-going loops with 5.6, since it finishes tasks without extra encouragement. Why: /goal was only needed because 5.5 kept stopping. Now it mostly just burns tokens. #coding-agents #agent-harnesses #usage-limits
- [13:46](https://www.youtube.com/watch?v=sKmrLtB47WA&t=826s) Default to high reasoning on 5.6 Soul, because it spends few extra tokens on simple tasks even at high. Why: While benchmarking, the token difference between low and high on simple tasks was only about 50-100 tokens. #model-choice #model-cost
- [14:47](https://www.youtube.com/watch?v=sKmrLtB47WA&t=887s) Use cost per task to choose a reasoning level. On Deep SWE: low 45% at $1, medium 61% at $1.86, high 69% at $3.47, extra-high 71% at $4.70, max 73% at $8.39. Why: Gains are steep up to high, then cost more than doubles for about 4 points. Soul high matches Fable's 70% for $3.47 versus $13 per task. #model-choice #model-cost
- [15:48](https://www.youtube.com/watch?v=sKmrLtB47WA&t=948s) Check more than one benchmark before fixing a reasoning level. The value of max varies by workload. Why: On Cursor Bench, high scored 63.5 versus max 67.2 at $2.79 versus $5.69, a much better trade than on Deep SWE. #model-choice #model-cost
- [18:22](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1102s) If sub-agents spin up too often and drain usage, add 'Only use subagents if the user explicitly requests them' to your global agents.md. Why: 5.6 was trained to spawn sub-agents eagerly, and both of Codex's sub-agent implementations are currently weak. #coding-agents #agent-harnesses #usage-limits
- [18:52](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1132s) Consider other harnesses such as Claude Code, Cursor or Pi for sub-agent-heavy work. He runs his Codex subscription inside Claude Code. Why: He finds Claude Code's and Cursor's sub-agent implementations meaningfully better than Codex's. #agent-harnesses #coding-agents #developer-tools
- [19:23](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1163s) Don't use Luna for coding; keep it for programmatic API tasks like data filtering. Use Soul high as the default and drop to Soul low or medium for tasks that run too long. Why: He handled everything with Soul and stayed well under limits. Analysis showed Tyra was not on the cost/intelligence frontier. #model-choice #model-cost
- [22:56](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1376s) Write an explicit stopping point into every prompt, for example: write a plan, then stop and ask for feedback before proceeding. Why: 5.6 keeps going as far as it can unless given a reason to stop. He calls this the tip that changed his results most. #coding-agents #usage-limits
- [23:27](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1407s) Make stop points far out but concrete, for example: build, test with computer use, open a PR, address the first round of review comments, then stop. Why: You can delegate a lot of work while still controlling where the agent ends, and you build intuition for how far it can go alone. #coding-agents #agent-harnesses
- [24:27](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1467s) Keep pushing the stop point further out until output quality starts to drop. Why: Defining the end in the prompt rather than in tooling lets the model run much further. #coding-agents
- [25:27](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1527s) Hand-edit your own .codex and .claude directories (agents.md, claude.md, skills) instead of installing other people's configs or 'oh-my' bundles. Why: Small markdown changes change model behavior a lot. Reading traces and adjusting is how you learn what works, and he writes his own agents.md by hand. #agent-harnesses #developer-tools #coding-agents
- [26:59](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1619s) Don't manually lower the context window or auto-compaction threshold in Codex config. Why: The model was trained on the default compaction levels. Lowering them makes it dumber and triggers more expensive compaction, which OpenAI staff also publicly warned against. #agent-harnesses #model-cost #usage-limits
- [28:31](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1711s) Treat usage behavior as a moving target that changes with vendor fixes, but keep the core practices. Why: Mid-recording, OpenAI reverted a context-size change that overcharged usage and fixed excess multi-agent use. His recommendations still held. #usage-limits #developer-tools
- [29:01](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1741s) Verify your tool actually passes the reasoning level to the API, and consider medium as a solid default. Why: The reasoning-level JSON key changed and many tools silently ignore it. Per Theo's account, the Open Code team ran on medium for a month by mistake and still rated 5.6 their favorite model. #model-choice #developer-tools #model-cost

## Quotes

- [10:43](https://www.youtube.com/watch?v=sKmrLtB47WA&t=643s) "So, if you're hitting limits and you're using fast mode, please stop. It's not that much faster."
- [15:48](https://www.youtube.com/watch?v=sKmrLtB47WA&t=948s) "I just hope you have the budget to handle your disagreement there."
- [23:27](https://www.youtube.com/watch?v=sKmrLtB47WA&t=1407s) "With 5.6, it's so unlikely to stop that I feel like I have to put up the stop signs myself."
