---
guru: theo-browne
id: GtJKFhztgdM
title: "Coding Isn't About Code Anymore"
date: 20261109
kind: video
format: story
value: high
channel: @t3dotgg
duration: 45:21
url: https://www.youtube.com/watch?v=GtJKFhztgdM
transcript: youtube-captions
tags: [coding-agents, developer-tools, engineering-role, codebase-quality, documentation, code-review, platform-work, typescript, web-stack, productivity, communication, friction, team-velocity, refactoring, model-choice, cost-benefit, model-cost, ci, agent-harnesses, maintenance, testing, root-cause, performance]
---

# Coding Isn't About Code Anymore

[Theo Browne](../../cards/theo-browne.md) · video · 20261109 · 45:21 · [watch](https://www.youtube.com/watch?v=GtJKFhztgdM)

Theo argues that with coding agents, an engineer's main job is no longer writing code but 'gardening': shaping the codebase, tooling and CI so agent-written code grows in the right direction and slop gets pulled out early. He draws on his platform-versus-product experience at Twitch and as a solo founder, then gives concrete T3 Code examples: deleting useless tests, tracing bad agent output back to its root cause, and adding cheap CI checks that steer agents.

## Lessons

- [1:00](https://www.youtube.com/watch?v=GtJKFhztgdM&t=60s) Treat your role as maintaining the environment code grows in, not hand-writing the code; if your workflow hasn't changed in the last year, expect your job to be at risk within one to two years (*Engineers as gardeners*). Why: He says the way developers work has changed fundamentally and admits he was wrong to downplay it for years. #coding-agents #developer-tools #engineering-role
- [13:17](https://www.youtube.com/watch?v=GtJKFhztgdM&t=797s) When a bad PR shows up, find the docs or codebase examples that misled the author and fix those, not just the PR. Why: At Twitch, a platform engineer rewrote the misleading docs and code within 30 minutes of seeing his bad PR. Every bad PR is a signal the platform can be improved, and quality erodes fast if you skip those chances. #codebase-quality #documentation #code-review
- [17:23](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1043s) Set up the codebase so the right thing is easy, the wrong thing is hard, and there are no examples of the wrong way left to copy. Why: His goal at Twitch was making it easy for everyone to ship good work, and faster shipping came as a side effect. #codebase-quality #developer-tools #platform-work
- [19:25](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1165s) Get platform confidence without heavy infrastructure by using end-to-end TypeScript type safety, with TypeScript itself as the contract between frontend and backend instead of GraphQL or OpenAPI (*T3 Stack*). Why: As a solo founder he couldn't rebuild Twitch-scale platform teams. The T3 stack (Next.js, Prisma, tRPC, Tailwind) gave him that confidence with far less maintenance. #typescript #web-stack #developer-tools
- [21:57](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1317s) Alternate between product and platform work: when a feature is harder than it should be, stop, fix the platform, then go back to the feature. As a solo dev he split his PRs about 50/50 (*Product/platform pendulum*). Why: Half his PRs had no visible user impact, but they made the other half much easier to land. He calls learning this back-and-forth his biggest career level-up. #platform-work #productivity #engineering-role
- [23:58](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1438s) When blocked by another team's assumed rules, go to that team's owner and describe the problem without proposing options. Much friction is one conversation and one small platform change away from disappearing. Why: His team assumed the GraphQL team would forbid storing a JSON blob. The GraphQL lead suggested exactly that unprompted and said nobody had ever asked him. #communication #platform-work #friction
- [28:34](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1714s) Justify a big invisible overhaul by whether it unblocks the team, not by whether users will notice. Replace anything only one person understands. Why: His hand-built sync engine meant only he could touch the backend. Moving T3 Chat to Convex (a 25k+ line PR) let teammates keep shipping while he couldn't code, and their PR output rose noticeably. #platform-work #team-velocity #refactoring
- [30:05](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1805s) Fix bad code whether a human or an older model wrote it, because slop in the codebase handicaps even stronger current models working on it. Why: His own pre-agent 'slop' blocked his teammates in the same way older-model output now blocks newer models. He says this platform work is 10x more important than before. #coding-agents #model-choice #codebase-quality
- [35:14](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2114s) Revisit platform improvements you once skipped as too expensive, because agents have collapsed their cost. Why: A Twitch Apollo 2-to-3 migration took about eight people plus helpers more than a month, tracked in a shared spreadsheet. He says that is one prompt now, and he is rewriting TypeScript in Rust to speed up a three-person team. #coding-agents #refactoring #cost-benefit
- [36:47](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2207s) Cut dev-server startup time, CI time and resource usage, and release-pipeline latency aggressively, because agents are blocked by this friction far more than humans are. Why: Friction might cost a human a few PRs a week. Agents stall on a 5-minute dev server, miss prompt cache reads under 5-minute TTLs (wasting tokens), and slow or heavy CI limits how many agents you can run in parallel. #coding-agents #model-cost #ci #agent-harnesses
- [37:48](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2268s) Maintain the codebase continuously and remove bad patterns as soon as you see them, because agent-generated slop spreads faster than manual cruft did (*Engineers as gardeners*). Why: Without constant upkeep, you quickly come back to a codebase made mostly of weeds. #coding-agents #codebase-quality #maintenance
- [38:48](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2328s) Audit and delete low-value tests in bulk, because useless tests multiply and push agents to test needless edge cases. Why: He deleted about half of T3 Code's 11,000 tests (about 250,000 lines) in one PR, restored only four, and saw no regressions the deleted tests would have caught. #testing #coding-agents #codebase-quality
- [39:19](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2359s) When an agent adds a bad pattern, have the contributor reopen the agent thread and ask it why it did that, then fix the root cause in repo guidance. Also update the agent instruction files to steer away from it. Why: Deleting slop alone didn't stop new bad tests from appearing. Tracing each one to the stem it grew from did. #coding-agents #agent-harnesses #root-cause
- [40:52](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2452s) Add cheap CI checks on every PR that measure the metrics you care about against real data, and print red flags on regressions, so agents and reviewers can see what matters (*Wooden stake (garden analogy)*). Why: His thread-transfer impact action replays real threads through a simulated pipe in under 45 seconds. It stopped repeated wire-protocol regressions, and babysitting agents read and act on its feedback. #ci #coding-agents #developer-tools #performance
- [42:26](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2546s) Keep checking where your agents get stuck, which patterns confuse them and what guardrails they need, and treat that as your core engineering work. Why: After the first couple of months, most of his T3 Chat work was unblocking others through the platform, and he now does the same for agents. #coding-agents #agent-harnesses #engineering-role
- [43:27](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2607s) Expect a well-maintained codebase to multiply agent throughput dramatically. Why: T3 Code went from 2 to 20 merged PRs a day to about 60 on slow weekend days and 400+ on active days, which he credits to a healthy codebase. #coding-agents #team-velocity #codebase-quality

## Quotes

- [1:00](https://www.youtube.com/watch?v=GtJKFhztgdM&t=60s) "I'm going to make the argument that our role is gardeners."
- [30:05](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1805s) "The reality is that where the slop comes from doesn't matter, neither does who your team is."
- [37:48](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2268s) "Slop grows faster than weeds do."
