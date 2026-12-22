---
guru: theo-browne
id: xq0eB8vxeqk
title: "Agents Sucked At UI (Until Today)"
date: 20261103
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 31:44
url: https://www.youtube.com/watch?v=xq0eB8vxeqk
transcript: youtube-captions
tags: [coding-agents, agent-harnesses, ai-products, usage-limits, model-cost, model-choice, developer-tools]
---

# Agents Sucked At UI (Until Today)

[Theo Browne](../../cards/theo-browne.md) · video · 20261103 · 31:44 · [watch](https://www.youtube.com/watch?v=xq0eB8vxeqk)

Theo shows how he improved T3 Code's UI by turning design into a 'hill climb'. A council of models from different providers scored screenshots out of 10, and the agent kept iterating until every reviewer hit a target score. Adding competitor screenshots to the comparison made the scoring more honest. He then applies the same idea to a programmatic eval built from real agent failures, which cut MCP tool-description context by 52-78% without losing accuracy.

## Lessons

- [1:32](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=92s) To get good UI from agents, set up a hill climb: agents iterate while other models score the result, instead of adding design skills or paying a designer to review outputs (*hill climbing*). Why: About 18 hours across five models and 30+ review rounds produced a design he rated better than anything his team had made. #coding-agents #agent-harnesses #ai-products
- [5:39](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=339s) Treat a '/goal' prefix as a token sink; a well-written prompt with explicit stop conditions should get the same result. Why: He only used /goal because he had usage resets coming and spare tokens to burn. #coding-agents #usage-limits #model-cost
- [6:40](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=400s) Build a review 'council' skill: one strong model from each of three providers reviews read-only, gives a score out of 10, and each full pass after fixes counts as a new round (*council skill*). Why: Getting several independent models to agree is a better ship signal than a single model's 'that's fine'. #agent-harnesses #model-choice #developer-tools
- [8:42](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=522s) Good hill-climb targets are measurable, e.g. 'pass the MCP eval using a third of the context' or 'no UI regressions while sending 4x less data to the client' (*hill climbing*). Why: Targets like these can be verified programmatically, unlike vibes-based design scores. #coding-agents #developer-tools
- [9:12](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=552s) Model-judged scores are noisy, so set the bar at 9-10/10 across several models rather than trusting one score. Why: The same screenshot given to the same model three times gets three different scores, but high scores from multiple models are hard to fake. #model-choice #ai-products
- [14:15](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=855s) Put competitor screenshots (Claude Code, Codex) into the judging panel and require your app to outscore them in every category. Why: Judged alone, the PR went from 6 to 9. Judged against competitors, the same work only went from 7 to 7.4. Isolated review inflates scores. #ai-products #coding-agents #model-choice
- [15:45](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=945s) Expect the reference apps' scores to drift as yours improves, so read results relative to them, not as absolute numbers. Why: Claude Code went from 8.3 to 9.1 and Codex from about 8.6 to 9.0 even though their screenshots never changed. #model-choice #ai-products
- [17:17](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1037s) Stage the reviewers to save usage: iterate with one model until it hits the threshold, then add the next, and bring in slow or scarce models last. Why: He was running out of usage on one model, and a slow model was delaying every round. #usage-limits #model-cost #agent-harnesses
- [18:51](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1131s) When a result is already mergeable, fork into a new worktree to push for a higher bar while the original PR stays stable. Why: Once you're climbing, you choose where the top is, and there is a lot of room between 9 and 10. #coding-agents #developer-tools
- [20:24](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1224s) Don't tell reviewer sub-agents the target score they are supposed to hit. Why: Mentioning the 9.5 goal may have biased the sub-agents' scoring. #agent-harnesses #coding-agents
- [20:56](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1256s) Small increases in the bar cost a lot: going from 9 to 9.5 in every category took 10 extra rounds, versus 3-5 rounds for earlier stages. Why: His run logs show the round counts for each stage. #model-cost #coding-agents
- [21:27](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1287s) Budget for this kind of loop: about 17.6 hours of parallel agent time and roughly $250 for the shipped UI ($400 including a further run), at API-equivalent prices. Why: A $200 subscription can cover about $12,000 of usage a month, so even a $273 run is small, and Opus plus Codex subscriptions are enough. #model-cost #usage-limits
- [23:59](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1439s) Add short human taste corrections between climbs when the output drifts, e.g. 'too grayscale, restore some color'. Why: Optimizing for scores alone made the design washed out, and one added line fixed it. #ai-products #coding-agents
- [25:30](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1530s) The scoring skill can be very simple: write down your own review process (compare new vs old vs competitors, score, repeat) and have the agent loop on it. Why: His skill had nothing special in it, and the models still passed what he assumed was their limit. #agent-harnesses #coding-agents
- [26:30](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1590s) Prefer programmatic verifiers over model judges: turn the problem into a program that outputs a score, and agents will push that score up (*hill climbing*). Why: Programmatic checks are deterministic, while model-judged ones are 'silly but working'. #coding-agents #developer-tools
- [27:31](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1651s) Build an eval from your own history of agent mistakes: collect the cases where models misused your tools, categorize them, and score models against them. Why: Sonnet got about 60 of 88 cases right, which gave a concrete list of tool descriptions that weren't working. #developer-tools #ai-products #model-choice
- [29:01](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1741s) Run a two-phase climb on tool descriptions: first reach a perfect eval score and commit, then cut the descriptions to a third of their size while keeping the perfect score (*hill climbing*). Why: Total tokens dropped 52%, or 78% with tool search on, which saves users real money and usage. #model-cost #agent-harnesses #developer-tools
- [29:01](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1741s) Expect scores to regress between iterations and keep looping anyway. Why: One run went from 66/85 down to 63/85 after changes. #coding-agents
- [30:02](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1802s) Commit the eval to the repo so later changes can be tested reliably and token savings can be shown to not hurt quality. Why: Without the eval he couldn't claim the smaller descriptions were better rather than worse. #developer-tools #coding-agents
- [30:32](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1832s) Use agents for evals that would take months of manual data review; that kind of work is now close to trivial. Why: He could have built this eval by hand a year ago but never would have because of the tedium. #coding-agents #ai-products

## Quotes

- [9:43](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=583s) "Every good council has its jester."
- [25:45](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1545s) "I'm just giving the LLM my mental model for how I would do this."
- [26:45](https://www.youtube.com/watch?v=xq0eB8vxeqk&t=1605s) "your agents are going to make that score go up."
