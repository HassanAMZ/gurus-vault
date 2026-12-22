---
guru: theo-browne
id: TWoS5Nmyoc8
title: "Stop Searching For the Perfect Model"
date: 20261116
kind: video
format: teaching
value: high
channel: @theo
duration: 27:57
url: https://www.youtube.com/watch?v=TWoS5Nmyoc8
transcript: youtube-captions
tags: [model-choice, usage-limits, coding-agents, code-review, agent-harnesses, developer-tools, security, ai-products, model-cost]
---

# Stop Searching For the Perfect Model

[Theo Browne](../../cards/theo-browne.md) · video · 20261116 · 27:57 · [watch](https://www.youtube.com/watch?v=TWoS5Nmyoc8)

Theo argues against routing tasks to the 'right' model. He keeps one default model and brings several model families in as reviewers through his 'council' skill. Each reviewer scores a change from 1 to 10, and the coding agent keeps iterating until every reviewer clears a set bar such as 9.5. He shares real score data and the bugs this caught, then covers the costs: heavy token burn, runaway review loops and scope creep. The overall goal is that agents only come back to you with code that is ready to merge.

## Lessons

- [0:31](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=31s) Don't build routers or swap models per task; pick one default model and stick with it, switching mainly when another subscription has spare tokens. Why: He rarely leaves his default (Opus) and says per-task model picking misses the point; his main reason to switch is unused quota elsewhere. #model-choice #usage-limits #coding-agents
- [5:36](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=336s) Use multiple models as reviewers rather than as task specialists: have models from different families critique the same change (*Council skill*). Why: Models in one family are distilled from the same base, so same-family reviews feel like one person reviewing at different times of day; other families bring different opinions and novel catches. #model-choice #coding-agents #code-review
- [8:41](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=521s) Have each reviewer score a change 1-10 and set a minimum bar, e.g. 'full stop with council 9.5', so the agent can't hand work back until every reviewer gives 9.5+ (*Full stop + council verification clause*). Why: A score threshold gives a measurable stop condition instead of 'loop until there is no feedback', which never ends. #agent-harnesses #coding-agents #code-review
- [10:11](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=611s) Let one harness call models inside their own native harnesses (Claude in Claude Code, OpenAI models in Codex) and record each reviewer's score at the bottom of the PR. Why: Each model runs where it works best, and the PR shows which models reviewed it and how they scored it; he also runs Gemini as a 'jester' whose score is ignored. #agent-harnesses #developer-tools #code-review
- [12:42](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=762s) Even a single model reviewing its own code in scored rounds improves it: Opus's own work went from an average 7.4 to 8.9 after two or more rounds. Why: Across 144 real reviewer scores, 21 started below 7 and only 2 stayed there; 128 ended at 9 or higher. Muse rose from 7.7 to 9.1 and Sol from 7.6 to 9.1. #coding-agents #code-review #model-choice
- [13:45](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=825s) Give a separate agent the reviewer or verifier role, because a model told to 'make the change' optimizes for speed, not for catching damage. Why: When Muse was deleting low-value tests, Opus as reviewer caught deletions of guards that protected against past bugs, and later spotted restored tests that could never fail. #coding-agents #code-review
- [15:18](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=918s) Run cross-model review loops on security-sensitive features before shipping (*Sol loop*). Why: On the guest-share feature, the Sol review loop found three real holes: revoked visuals still loading, browser cache serving revoked content, and a race between session checks and reads. #coding-agents #code-review #security
- [15:49](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=949s) Expect the council to catch race-condition edge cases a first implementation misses, even when the authoring model scores its own first pass low. Why: On a stuck-turn fix, Opus rated its own first pass 5/10. Three review rounds raised it to 9/10 and surfaced a failed-interrupt state and a snapshot that overwrote user steers. #coding-agents #code-review
- [16:51](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1011s) Let reviewer agents run and test the code on the actual machine and question the parent agent, rather than only reading the diff. Why: Unlike PR review bots, these reviewers can validate behavior and discuss with the author to reach consensus. #coding-agents #agent-harnesses #code-review
- [17:52](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1072s) Define custom scoring axes for the council, such as severity of the fixed problem, future risk, and how likely the change is to annoy the owner. Why: This is a lossy but powerful way to steer large amounts of agent work toward your taste; if one model misses your preferences, the others can still block the change. #coding-agents #agent-harnesses
- [19:57](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1197s) When redirecting an agent, explicitly allow it to scrap or delete anything, and set the council's bar to whether a specific user would be happy (9.5+). Why: Agents are scared to delete code unless told they may; he used this to rebuild a Tailscale setup for a power user who had rejected the first version. #coding-agents #ai-products
- [21:29](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1289s) Budget for heavy token use: running council reviews alone exhausted his weekly limit on the $200 Muse plan in 2-3 days. Why: Every review round from every model burns tokens, and the value-to-token ratio is not great. #usage-limits #model-cost
- [22:01](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1321s) Cap the number of review rounds, let the agent tap out when it is going in circles, and instruct it to fight scope creep. Why: One run spawned 600+ subagents over 20+ rounds and grew a ~1,000-line PR to 20,000+ lines. Opus respects the cap; OpenAI models, especially Sol, keep chasing every nit. #agent-harnesses #coding-agents #model-choice
- [23:01](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1381s) Run reviewers at high rather than extra-high reasoning effort. Why: At maximum effort the reviewers find too many small issues, so the PR never converges. #model-cost #coding-agents
- [23:32](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1412s) Only run multi-model council review if you have stacked flat-rate subscriptions; don't do it at API prices. Why: It is a token furnace that pays off only when tokens are subsidized by subscriptions. #model-cost #usage-limits
- [24:33](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1473s) Don't watch agent threads or steer based on reasoning traces; only step in when the agent hands back finished work. Why: Opus's reasoning traces looked badly wrong, so he sent a steer, but the final output was already correct and the steer only confused it. #coding-agents #developer-tools
- [26:05](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1565s) Measure your agent setup by the share of agent-opened PRs you can merge immediately; aim to raise it even at high token cost. Why: About 80% of his agent PRs are now mergeable on open, and even a 5% gain is worth the burn because it removes multitasking chaos. #coding-agents #developer-tools
- [3:04](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=184s) (Sponsor read) Put repo-specific review rules into a programmable PR reviewer, scoped by file type, to enforce codebase conventions on agent-written PRs. Why: His team writes custom checks for Effect usage and for reusing existing UI components, while merging 100-400 PRs a day. #developer-tools #code-review

## Quotes

- [10:11](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=611s) "every good council needs a jester."
- [24:03](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1443s) "The agent shouldn't bother you until the code is ready to merge."
- [25:33](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=1533s) "you should not be in the thread until the thread needs you."
