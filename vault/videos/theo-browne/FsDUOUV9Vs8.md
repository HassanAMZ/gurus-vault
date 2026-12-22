---
guru: theo-browne
id: FsDUOUV9Vs8
title: "Anthropic Made Claude Even Better"
date: 20261005
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 1:10:29
url: https://www.youtube.com/watch?v=FsDUOUV9Vs8
transcript: youtube-captions
tags: [web-performance, caching, ai-products, typescript, observability, measurement, coding-agents, model-choice, prompting, performance, developer-tools, ci, testing, agent-harnesses, parallel-agents, ux, streaming, code-review, hiring, engineering-culture]
---

# Anthropic Made Claude Even Better

[Theo Browne](../../cards/theo-browne.md) · video · 20261005 · 1:10:29 · [watch](https://www.youtube.com/watch?v=FsDUOUV9Vs8)

Theo reads Anthropic's write-up on making Claude.ai and the desktop app about 3x faster in two weeks with Claude in Slack. He adds his own performance and agent-workflow practices from T3 Chat, T3 Code and Lakebed. The core lesson is to give agents trustworthy measurements, benchmarks and regression guardrails before asking them to optimize, and to keep a human testing the real UX, because proxy metrics can push agents into breaking things like cache sync.

This is a 1:10:29 video. These are selected points only; watch it for the full teaching.

## Lessons

- [9:58](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=598s) Show locally cached data on page load, but render it faded until fresh server data confirms it, and always invalidate the cache afterwards. Why: Claude.ai kept showing deleted threads from an IndexedDB cache it never revalidated; showing stale data at full confidence misleads users. #web-performance #caching #ai-products
- [10:44](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=644s) A sync engine like Convex still won't have data at first paint, so add a local-storage cache for anything visible immediately, such as the sidebar and composer selectors. Why: In T3 Chat the cached sidebar appeared instantly while the uncached model picker lagged, which felt jarring. #web-performance #caching #typescript
- [15:52](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=952s) Time each journey from the user's interaction to the rendered result, and split client work from server work. Why: He was repeatedly 'proven wrong' by dashboards that started the clock at component render, which hid multi-second real waits. #web-performance #observability #measurement
- [17:24](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1044s) Ignore model time estimates for agent work; they assume human pace. Why: Opus estimated about 25 working days for a rewrite he expected an agent to finish in hours, and Anthropic's '2-week' sprint hit targets by day three. #coding-agents #model-choice
- [20:27](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1227s) Prefetch data when the user hovers a link or row to make navigation feel instant. Why: It is a small change with an outsized perceived-speed effect, as the hover-prefetched threads in Claude.ai showed. #web-performance #ai-products
- [21:28](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1288s) When gains stall, ask the agent for three extreme proposals ('open to wacky ideas', 'boil the ocean') and pick one to pursue. Why: That prompt led to him forking Rusty V8 into a custom runtime for Lakebed, a 2-4x improvement (20 min planning, about 7.5 hours of build). #coding-agents #prompting #performance
- [26:01](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1561s) Don't let agents optimize raw counts like requests, React commits or V8 calls on their own; reorder requests so interactivity comes first instead of cutting non-blocking ones. Why: Count-based goals encourage cutting things like sidebar refetches, which likely caused Claude.ai's stale-sidebar bug. #coding-agents #measurement #web-performance
- [27:02](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1622s) Theo's performance loop: ask the agent for theories about a specific slow interaction, have it build a demo per theory, then hand-test each for feel. Why: Agents can't yet own the full loop, and niche UX regressions are easy to introduce. #coding-agents #web-performance #developer-tools
- [29:03](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1743s) Add a CI action that replays real request shapes against stored fixture data and posts deviations from a baseline as a PR comment. Why: The coding agent and the PR-review agents both see the comment and fix regressions before users hit them; it has prevented many in T3 Code. #developer-tools #coding-agents #ci
- [30:39](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1839s) Use AI to quickly generate throwaway test suites and tooling you never ship; he writes about 100 lines of tests per line of shipped code. Why: A couple-thousand-line test suite he never read now blocks regressions, and his data-layer overhaul shipped without regressions. #coding-agents #testing #developer-tools
- [31:41](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1901s) Make benchmark thresholds ratchet: CI fails if a metric rises, and the ceiling is lowered automatically whenever it improves (*ratchets*). Why: Otherwise each win becomes slack that later changes quietly eat back. #ci #performance #measurement
- [32:12](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1932s) Avoid hard code-coverage gates. Why: At Twitch he couldn't delete 500k lines of dead code after a 50k-line rewrite with 100% coverage, because deletion dropped total coverage from 95% to 94%. #testing #developer-tools
- [33:12](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1992s) Report performance wins in absolute milliseconds, not just percentages. Why: A cut from 200ms to 60ms matters far less than one from 4s to 0.5s. #measurement #web-performance
- [35:44](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2144s) Make PR builds trivially testable, e.g. a GitHub label that builds a downloadable macOS DMG to try on a separate machine. Why: When testing a PR takes 15-25 minutes, engineers skip it, and users rarely report subtle regressions. #developer-tools #ci #testing
- [41:51](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2511s) Once you have an end-to-end verification flow, fan many agents out in parallel on different theories and let them automerge. Why: His agent automerged about 40 performance PRs to T3 Code, with only 2 unwanted changes. #coding-agents #agent-harnesses #parallel-agents
- [38:47](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2327s) Accept small list shifts when cached data differs from network data, but soften them with a fade. Why: Forbidding any shift in tests conflicts with correct cache-then-sync behavior. #web-performance #caching #ux
- [48:31](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2911s) Never block the main thread for syntax highlighting; run it in a worker or WASM, lazy-load that bundle and memoize finished blocks. Why: Claude.ai froze for up to a second on code blocks, while T3 Code highlights off-thread and stays smooth. #web-performance #typescript #ai-products
- [55:09](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=3309s) Tell agents to be bold: add to CLAUDE.md that they may keep going until the stated outcome is reached, and use words like 'ambitious' or 'push beyond'. Why: Models default to safe, narrow paths; bold wording pulls them off the happy path when you have guardrails. #coding-agents #prompting #agent-harnesses
- [59:13](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=3553s) Tune skeleton-loader delay from real load-time data, possibly per user, so skeletons don't flash for a frame or two. Why: A fixed 500ms delay looks worst when data arrives at 501ms. #web-performance #ux
- [59:43](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=3583s) Render streamed AI output per completed paragraph, table or code block, not token by token; skip word-by-word fades. Why: Per-token rendering wastes frame budget, breaks highlighting, and users rarely watch threads live anyway. #ai-products #web-performance #streaming
- [1:02:48](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=3768s) Watch for agents producing huge, hard-to-maintain changes for tiny wins. Why: Anthropic rejected a 900-line build-plugin PR for 2ms per send; agents increasingly do this unprompted. #coding-agents #code-review
- [13:49](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=829s) For deep, persistent performance debugging, OpenAI GPT models in Codex still beat Anthropic models in his experience. Why: Codex's built-in computer use controls Chrome and pulls traces better; he still digs in manually either way. #model-choice #coding-agents #agent-harnesses
- [1:04:52](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=3892s) Agent UIs can hide tool calls, commands and thinking traces, or reduce them to a counter. Why: Users mainly want to know when the work is done, as the Slack-based Claude threads showed. #agent-harnesses #ai-products #developer-tools
- [46:57](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2817s) Hire for the discipline you love, not one you resent. Why: He argues Anthropic's disdain for engineers led to weaker engineering hires and sloppier code. #hiring #engineering-culture
- [1:09:29](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=4169s) Before asking for an optimization, have the model find ways to measure it and validate that the metrics track real user latency. Why: Asking 'improve performance' gets guesses; measure-then-improve gets real wins. #coding-agents #measurement #performance

## Quotes

- [30:39](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1839s) "slop is useful even if you never ship it to your users."
- [46:57](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2817s) "Hire for what you love, not what you hate, because you'll make much better hiring decisions."
- [56:10](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=3370s) "People aren't prompting boldly enough and they're not telling their agents to be bold enough either."
