---
guru: theo-browne
id: Jf54k7tFeEc
title: "Turn off Claude Code's Memory"
date: 20260825
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 39:28
url: https://www.youtube.com/watch?v=Jf54k7tFeEc
transcript: youtube-captions
tags: [coding-agents, agent-context, documentation, agent-harnesses, developer-tools, ai-products, agent-memory, model-choice, benchmarks, agents-md, typescript, web-stack, ci, performance, architecture]
---

# Turn off Claude Code's Memory

[Theo Browne](../../cards/theo-browne.md) · video · 20260825 · 39:28 · [watch](https://www.youtube.com/watch?v=Jf54k7tFeEc)

Theo argues that automatic memory in coding agents like Claude Code does more harm than good. Code should be the ground truth, and agents should find context with bash tools. He audits his own Claude Code memories and finds mostly stale junk that is written far more often than it is read. He then lays out a better hierarchy: eliminate failure classes through architecture, then lint and CI checks, then skills, then a human in the loop. He also explains how he writes agents.md files that align the agent with the product's goals, values, vocabulary and taste.

## Lessons

- [3:34](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=214s) Treat stale comments and leftover markdown plan files in the repo as actively harmful context. Prune them rather than adding more knowledge stores. Why: When code changes but the side document doesn't, the outdated text steers both people and agents the wrong way. Every extra copy of knowledge creates split-brain drift. #coding-agents #agent-context #documentation
- [6:38](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=398s) Don't build embedding, RAG or graph-based context systems for your codebase. Give the agent bash and file tools and let it search. Why: Claude Code showed tool-using models find code well on their own. Cursor, which pioneered dynamic codebase indexing, has moved away from it. #agent-harnesses #coding-agents #developer-tools
- [8:43](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=523s) Memory is more defensible in chat products than in code, because personal questions have no traceable path between related facts. Why: In code you can trace from a button to everything it touches. In human problems, such as a sore shoulder and a recent keyboard purchase, the links are non-obvious. #ai-products #agent-memory
- [9:45](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=585s) Watch for memory making answers worse by overfitting to the user. When ChatGPT drags in too much of your history, phrase the question as 'my friend has this problem'. Why: He says memory kept GPT-4o stuck in harmful states for some users, and he has seen his own answers get too deep into his past context. #ai-products #agent-memory
- [15:26](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=926s) Automatic memory can contaminate model tests and benchmarks run in the same repo, because it carries details forward from earlier runs. Why: His Claude Code memory had saved benchmark configs and earlier rebuild attempts, which makes his new-model comparisons less pure. #model-choice #agent-memory #benchmarks
- [21:32](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1292s) Before trusting agent memory, audit how often it is actually read. His data justified turning Claude Code memory off on every machine. Why: Across 355+ sessions, only 19 opened a memory file while 80 wrote or edited one, about 3:1 write-to-read. 26 of 45 memories were never read, and roughly a third were judged useful. #coding-agents #agent-memory #developer-tools
- [17:31](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1051s) Expect memories to decay in predictable ways: some duplicate agents.md, some describe already-shipped features, and some are point-in-time states like PR numbers or a since-fixed CLI version. Why: His audit found about 10 files redundant with agents.md, 12 about shipped features, and several states that are now risky because they may no longer be true. #agent-memory #coding-agents
- [22:32](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1352s) Separate two goals when tuning agents: preventing mistakes, and getting the agent to do what you want without spelling out every detail. Why: He says people assume memory delivers both, and it delivers neither. #coding-agents #agent-context
- [23:34](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1414s) When the agent errs, don't just add another 'don't do X' line to agents.md. Explain how you want it to think about the problem. Why: Once the agent is directionally aligned with you and the team, the small annoying failures largely disappear. #coding-agents #agents-md
- [24:34](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1474s) For every correction you make to an agent, work down a fixed order until the issue is gone: (1) architecture or data structures, (2) lint rules, tests or CI, (3) a skill or rule, (4) a human check (*Potato Lauren's intervention hierarchy (as endorsed by Theo)*). Why: Each higher layer removes the failure for humans and agents alike, without relying on the agent remembering anything. #coding-agents #agent-harnesses #developer-tools
- [25:05](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1505s) Use end-to-end type safety between backend and frontend, such as tRPC, Convex or the T3 stack, to wipe out whole categories of bugs. Why: Architecture that makes mismatches impossible helps contributors of every skill level, and he found it helps agents just as much. #typescript #web-stack #coding-agents
- [27:40](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1660s) Turn performance goals into a CI budget that fails the PR. He replays real Codex and Claude threads, measures websocket bytes, posts the numbers on each PR, and fails builds 30% above the optimized baseline. Why: Regressions returned within days of his manual cleanup. The CI gate cut payloads from tens of MB to under 100KB, mostly under 10KB, and agents now fix the regressions before reporting done. #coding-agents #ci #performance
- [29:42](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1782s) Reserve skills for process tasks, such as exposing a dev server over Tailscale, rather than code rules. Treat them as a fallback, not a toolkit to build out. Why: Code-level problems are better solved by architecture or CI. He thinks people reach for skills far too often. #agent-harnesses #coding-agents
- [30:44](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1844s) Share one TypeScript data layer across web, desktop and mobile clients so that a change can't break one platform silently. Weigh that before rewriting a client natively. Why: T3 Code's shared data code across web, Electron and React Native makes cross-platform breaks nearly impossible. His SwiftUI rewrite has already regressed, so he is holding it back despite it being better. #typescript #web-stack #architecture
- [33:18](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1998s) Open agents.md with what the product is, how it works, and how it is positioned against competitors, not just code instructions. Why: Like an engineer who understands the product, an agent with this context suggests changes that stay aligned with where the product is going. #agents-md #coding-agents #ai-products
- [34:18](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=2058s) Write the product's values into agents.md, such as 'open at the core', 'performance without compromise' and 'remote ready', and require every change to work on every surface. Why: The performance line reduced data-loading regressions more than his systemic code changes did. The open-core line stopped agents proposing to close-source parts. #agents-md #coding-agents
- [35:50](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=2150s) Add a glossary to agents.md so the team and the agent share vocabulary. Why: It improves back-and-forth communication and stops Claude from inventing fancy terms for existing things. #agents-md #coding-agents
- [36:20](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=2180s) Include practical sections in agents.md: ways agents kept killing the dev server, dev server setup, cloning real test data into worktrees, no repo-wide checks unless asked, and readable PR titles. Why: These target specific recurring failures and keep verification against real data reliable. #agents-md #coding-agents #developer-tools
- [36:50](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=2210s) Keep a 'taste' section of reviewer preferences: put complexity in adapter boundaries, keep orchestration simple and the UI dumb, avoid any types and unnecessary annotations, and make comments describe usage and move with the code. Why: It steers agent output toward what his co-maintainer actually accepts. #agents-md #typescript #coding-agents
- [37:20](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=2240s) Judge whether your context files are tuned by whether the agent regularly proposes adjacent changes you wanted, or pushes back usefully. Why: If you aren't often surprised by how well it anticipates you, the files aren't good enough yet. #coding-agents #agents-md
- [12:48](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=768s) Don't over-engineer how tool output enters context. Recent models are trained well enough to write large outputs to files and read only parts. Why: He considers context budgeting the model's job now, and only partly agrees with the guest's Sentry skill approach. #agent-harnesses #model-choice

## Quotes

- [4:36](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=276s) "It's so easy to context yourself to hell"
- [21:32](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1292s) "It's a 3 to one write to read."
- [39:21](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=2361s) "Until next time, burn that memory off."
