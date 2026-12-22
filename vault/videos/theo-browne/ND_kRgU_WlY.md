---
guru: theo-browne
id: ND_kRgU_WlY
title: "You can rewrite typescript in rust for $420k"
date: 20261010
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 47:40
url: https://www.youtube.com/watch?v=ND_kRgU_WlY
transcript: youtube-captions
tags: [model-choice, model-cost, coding-agents, typescript, developer-tools, performance, agent-harnesses, usage-limits, ai-products]
---

# You can rewrite typescript in rust for $420k

[Theo Browne](../../cards/theo-browne.md) · video · 20261010 · 47:40 · [watch](https://www.youtube.com/watch?v=ND_kRgU_WlY)

Theo explains how he got a Rust rewrite of the TypeScript compiler and type checker that is roughly 2x faster than Microsoft's Go version and fully compatible with it. OpenAI models stalled at 84% after $400k of tokens; Opus finished in about two weeks by porting from the Go codebase instead of the JavaScript one. He argues the real point is WASM: a Rust checker lets a whole agentic TypeScript dev loop run inside a V8 isolate, which matters because inference is getting cheaper fast while the VMs agents run on are getting more expensive.

## Lessons

- [0:00](https://www.youtube.com/watch?v=ND_kRgU_WlY) On a very hard long-horizon coding task, the choice of model mattered far more than spend: $400k of Codex tokens failed, while $20k of Opus finished in about 2 weeks. Why: He ran the same TypeScript-to-Rust port with both and only the Anthropic run reached full compatibility. #model-choice #model-cost #coding-agents
- [1:02](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=62s) Expect the last stretch of a compatibility port (84% to 100%) to be much harder than everything before it. Why: The cases left at the end are the nastiest, so progress slows sharply as you get close. #coding-agents #typescript
- [7:10](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=430s) Run transpilation (strip types and serve to the browser) separately from type checking, so hot reload doesn't wait on the slow checker. Why: At Twitch, saves took 30-60 seconds to appear in the browser; splitting the two paths got that under 5 seconds. #typescript #developer-tools
- [12:12](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=732s) Garbage-collected languages are a poor fit for services that must answer every request in a few milliseconds, but fine for jobs that take 100ms or more. Why: A GC pause turns one fast request into a 300ms outlier, but over a long compile the pauses add up to less than 1% of total time. #developer-tools #performance
- [12:43](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=763s) Go is a strong choice for speeding up slow JavaScript build tooling. It gives easy concurrency and a syntax close to JS. Why: Microsoft could port TypeScript to Go almost line by line, and multi-second jobs aren't hurt by GC. #typescript #developer-tools
- [14:16](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=856s) When having agents port a codebase, start from an existing version in a language close to the target, not from the original. Why: Opus ported the Go version of TypeScript line by line, even recreating Go's standard library and goroutines in Rust. Going straight from JS to Rust had failed. #coding-agents #typescript
- [14:46](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=886s) Once the port works, give the agent a measurable performance goal, such as 'at least 2x faster in every way', and let it iterate for a long time. Why: The first working Rust build was 2-3x slower than Go. With that goal and two weeks of running, it ended up about 2x faster. #coding-agents #agent-harnesses
- [15:17](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=917s) Long agent runs are much cheaper on subscriptions than at API prices. Why: About $24k of API-priced Opus work came to 925-983% of one account's weekly limit, roughly $500 of subscription usage, spread across six Claude accounts. #usage-limits #model-cost
- [16:49](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=1009s) Check whether bug reports on a port are actually inherited from the upstream version you targeted. Why: Of the six issues opened, five were existing TSC 7 bugs that had been faithfully copied, which shows true drop-in compatibility. #typescript #developer-tools
- [19:21](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=1161s) Judge a faster type checker by whether it gives correct results on large real codebases, and by whether it will be maintained, not by speed alone. Why: Bun Check is faster but raised incorrect errors on Sentry and tRPC. He still recommends it for new all-Bun projects because it's more likely to be maintained. #typescript #developer-tools
- [21:53](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=1313s) If a tool needs to run as WebAssembly in browsers or isolates, prefer Rust over Go. Why: Go's WASM builds must bundle the garbage collector, which makes them hard to get under 10MB and causes odd performance issues. #developer-tools #typescript
- [23:58](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=1438s) Plan on the price of a given level of model intelligence falling at least 10x a year. Why: Artificial Analysis data: an Opus 5-level score went from $5.86 to $0.32 per task in about 4 months, and the 30-point tier went from $2.50 to 3 cents within the year. #model-cost #model-choice
- [26:00](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=1560s) Budget for the compute agents run code on becoming a major cost. VM and RAM prices rise 25-30% a year while inference falls 10-100x. Why: A cheap model running for an hour costs a few dollars, which can be less than the VM it runs on. Free agent VMs today (e.g. Cursor Cloud) won't last. #model-cost #coding-agents #ai-products
- [31:08](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=1868s) Cloudflare is cheap because V8 isolates really are cheaper to run than per-customer VMs, not because it prices below cost. Why: Many customers' code shares one Linux instance and is separated at the V8 layer, so there's no OS-per-tenant overhead. #developer-tools #ai-products
- [33:13](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=1993s) A full agent dev loop (fake bash, fake file system, Rust type checker) can run entirely inside a V8 isolate on very little hardware. Why: His demo app built, type-checked and ran in under 216MB of RAM at about 4% CPU. The version using Go-based esbuild used 2x the RAM. #coding-agents #agent-harnesses #typescript
- [40:18](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=2418s) For long agent tasks, event-loop isolates beat reserved VMs because time spent waiting on tokens uses no CPU. Why: Idle VMs still hold their vCPUs, while isolates share one scheduler and only use compute when a token arrives. #agent-harnesses #model-cost
- [42:20](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=2540s) Watch for harness settings that silently degrade: his effort level kept dropping to medium after out-of-memory crashes until he fixed things at the OS level. Why: The runs kept crashing systemd, and each crash reset effort below the ultra/xhigh setting he wanted. #agent-harnesses #coding-agents
- [42:50](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=2570s) Give long-running agents a hard numeric end state and more machines (SSH access to spare VPSs) so they run many sub-agents in parallel. Why: Without a clear target the agent stopped after one small performance win, and a single box kept running out of compute. #agent-harnesses #coding-agents
- [43:20](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=2600s) Put your effort into the agents' environment rather than the prompts: keep auditing where they block or repeat failures, and fix the setup so parallel agents don't collide. Why: His prompts were trivial; shipping sped up once the systems for parallel work were in place. He compares this to managing a team. #agent-harnesses #coding-agents

## Quotes

- [0:00](https://www.youtube.com/watch?v=ND_kRgU_WlY) "I burned $400,000 of Codex tokens and got nowhere."
- [26:00](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=1560s) "We're going to quickly get to a point where inference is cheaper than the VM."
- [38:46](https://www.youtube.com/watch?v=ND_kRgU_WlY&t=2326s) "Isolates are a good place to put the code once it's built. They are not a good place to build."
