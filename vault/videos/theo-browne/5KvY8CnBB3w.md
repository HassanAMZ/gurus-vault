---
guru: theo-browne
id: 5KvY8CnBB3w
title: "Stop Pretending You Understand Your Codebase"
date: 20260907
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 28:36
url: https://www.youtube.com/watch?v=5KvY8CnBB3w
transcript: youtube-captions
tags: [codebase-architecture, developer-onboarding, engineering-practice, coding-agents, agent-harnesses, documentation, context, rewrites, legacy-code, developer-tools, typescript, ai-code-review, testing, engineering-tradeoffs, engineering-culture, teamwork, ai-products, graphql]
---

# Stop Pretending You Understand Your Codebase

[Theo Browne](../../cards/theo-browne.md) · video · 20260907 · 28:36 · [watch](https://www.youtube.com/watch?v=5KvY8CnBB3w)

Reacting to a Sean Goedecke article, Theo argues that in large, important codebases nobody understands everything. The real skill is architectural intuition for where things belong, plus offloading details to tools like TypeScript, linters and AI. He applies this to coding agents, which start with zero context on every thread, to rewrites, which require understanding the original first, and to his own agent-driven port of the T3 Code mobile app to SwiftUI without reading the code.

## Lessons

- [1:01](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=61s) Judge a codebase by how quickly anyone, including newcomers, can find the right place for a change, not by whether everyone has memorized it. Why: Strong developers don't memorize files. They have an intuition for where well-architected software puts things. #codebase-architecture #developer-onboarding
- [5:05](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=305s) Vary how deeply you understand each part: know how the big pieces connect before editing your local area, but don't try to learn every module's internals. Why: In big systems you can't understand all the inner workings, yet changes made without the overall map go wrong. #codebase-architecture #engineering-practice
- [6:39](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=399s) Don't expect docs or agent instruction files to capture everything about a codebase. Intuition about where and why things fail stays tacit. Why: His experience setting up codebases for agents: there is no way to write all the needed knowledge down as prose. #coding-agents #agent-harnesses #documentation
- [7:10](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=430s) Treat every new agent thread as a brand-new capable hire with no history, and set up the repo so that person can act effectively right away. Why: Agents have total turnover: everything the previous thread learned is gone when a new one starts. #coding-agents #agent-harnesses #context
- [10:43](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=643s) Before proposing a rewrite, work in the existing codebase long enough to contribute meaningfully and learn what does and doesn't matter. AI doesn't remove this step. Why: Most rewriters, like a Rust-rewrite pitch built on a hallucinated Gemini critique of Electron, don't understand what they're replacing. #rewrites #engineering-practice
- [10:13](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=613s) Do rewrites incrementally: carve the old system into small isolated chunks and replace them one at a time. Why: Endorsing Sean's point: hidden quirks and patches for specific users are wired deep into the code and get lost in a fresh rewrite. #rewrites #legacy-code
- [13:15](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=795s) Use AI to ramp up on an abandoned or legacy codebase: ask it questions and have it verify behavior, starting from one end-to-end flow. Why: AI lacks the previous developers' history but has their outputs, which is often enough to get you far. #coding-agents #legacy-code #developer-tools
- [15:47](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=947s) Adopt TypeScript to offload type bookkeeping from your head, freeing attention for better changes and fewer bugs. Why: Once the type checker caught wrong-type calls for him, he shipped faster with fewer bugs, even though he knew less detail. #typescript #developer-tools
- [16:48](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1008s) Automate tedious detail-checking with compilers, type checkers, linters or AI review, as long as your overall understanding of the system doesn't drop. Why: His experience on huge codebases at Twitch and Amazon: no one can hold every detail, so freed brain space is a net win. #developer-tools #ai-code-review #engineering-practice
- [17:19](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1039s) When joining a large existing codebase, go in expecting not to know everything instead of trying to master it all first. Why: New devs struggle most when they move from code they wrote themselves to code that predates them. #developer-onboarding #engineering-practice
- [19:21](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1161s) Rewrites are more feasible when inputs and outputs are verifiable, as with compilers, because harsh end-to-end tests can confirm parity. Why: User-facing products with expected behaviors and data formats can't be fully end-to-end tested for sameness. Bun's Rust rewrite fits the verifiable case. #rewrites #testing
- [20:52](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1252s) Treat your own understanding of the codebase as one value to trade off against compliance, platform support (iOS/Android), dependencies, speed and teammates. Why: Building on Sean's list: many clearly good things, like accessibility, security upgrades and libraries, reduce how well you understand the code. #engineering-tradeoffs #engineering-practice
- [22:22](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1342s) Notice that the work that feels like real engineering (pure) and the work that earns your pay (impure, delivering features by deadlines) barely overlap (*Pure vs impure software engineering (Sean Goedecke)*). Why: This mismatch drives toxic online fights between hobby or pure developers and big-tech engineers. #engineering-culture #engineering-practice
- [25:57](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1557s) Make sure you understand what your tech leads and managers are asking for. Collaborating with your team and users is core engineering work. Why: An engineer who can't work with people to solve real problems is now worse than an LLM. #engineering-culture #teamwork
- [26:58](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1618s) When an agent ports an app you haven't read, steer it with the failure cases you see while using it, and tell it to mirror how the reference implementation works. Why: Porting the T3 Code mobile app from React Native to SwiftUI this way, only one or two bugs needed more than 'mirror the other place'. #coding-agents #rewrites #ai-products
- [27:29](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1649s) System-level knowledge of data flow, sources and failure modes lets you direct agent work on isolated parts without knowing their implementation. Why: His knowledge of the rest of T3 Code carried over to 60,000+ lines of agent-written Swift he never read. #coding-agents #codebase-architecture

## Cases

- [14:46](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=886s) **a large live-streaming platform's web app team**: A senior full-stack dev got type errors calling a newly defined backend GraphQL query from React client code he knew was valid. → Theo privately asked whether he had run the GraphQL codegen command that pulls the schema and generates the TypeScript types. Running it fixed the errors. #typescript #graphql #developer-tools

## Quotes

- [1:01](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=61s) "A good codebase is not one where every single person at the company knows where everything is."
- [7:10](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=430s) "agents are 100% turnover constantly"
- [17:19](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1039s) "You have to learn to live without the details."
