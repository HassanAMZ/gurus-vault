---
guru: theo-browne
id: hiI0Vk4NgeY
title: "Anthropic Rebuilt Git (yes really)"
date: 20261016
kind: video
format: other
value: high
channel: @t3dotgg
duration: 48:04
url: https://www.youtube.com/watch?v=hiI0Vk4NgeY
transcript: youtube-captions
tags: [coding-agents, developer-tools, deployment, source-control, agent-harnesses, architecture, scaling, model-choice, ai-products, analytics, ci, model-cost, code-review, testing, monitoring, typescript]
---

# Anthropic Rebuilt Git (yes really)

[Theo Browne](../../cards/theo-browne.md) · video · 20261016 · 48:04 · [watch](https://www.youtube.com/watch?v=hiI0Vk4NgeY)

Theo reads and reacts to Anthropic's post on Scion, the in-house version control system it built in 5 months after merges grew from about 2,500 to more than 30,000 a day. He uses it to argue that agent-scale development breaks tools built for humans. His main points are that teams should optimize for cheap reverts over pre-merge friction, that falling switching costs make bespoke replacements practical, and that engineers' role is shifting to steering and saying no to agents.

## Lessons

- [5:08](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=308s) De-risk the merge button from both sides: make code likely safe before merge, and shrink the blast radius after merge with limited-user rollouts and easy reverts (*de-risking the merge button*). Why: He says that when his teams added this kind of tooling, they simply shipped faster. #coding-agents #developer-tools #deployment
- [6:41](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=401s) Run frequent nightly builds (his ship every 6 hours), test the nightly yourself before bed, and be able to revoke a bad build, so you can merge 50+ PRs in a sitting with confidence. Why: He merged three pages of PRs in about 4 hours between nightlies, then tested and could pull the build if it broke. #coding-agents #deployment #developer-tools
- [7:12](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=432s) Unless failures can literally kill people, a slow pace usually means you haven't built the tooling that makes fast merging low-risk. Why: He says he'd have called 50+ PRs a day nonsense if he hadn't done it himself. #coding-agents #developer-tools
- [8:46](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=526s) Don't force an industry-standard tool into a workflow it doesn't fit. Replacing it has precedent. Why: Meta forked Mercurial when Git maintainers wouldn't adapt to giant monorepos, and Graphite was built to bring Meta's stacked diffs to GitHub users. #developer-tools #source-control
- [12:55](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=775s) Revisit assumptions that agents break. For example, agent clients are always online, so designing for full offline local copies wastes effort. Why: Agents can't run without reaching a data center, so syncing everything to every client makes little sense (Anthropic's point, which he endorses). #coding-agents #agent-harnesses #source-control
- [21:33](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1293s) Put a hard API boundary in front of internal data. Clients ask the server specific questions instead of digging through raw internals. Why: He has seen clients given internal access invent slow, CPU-heavy workarounds, and a server API lets you add optimized queries without changing clients. #developer-tools #architecture
- [23:06](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1386s) Store data as immutable, content-addressed records and compute the flexible views on top. Any server can then cache without coordinating with others. Why: Data that never changes can be trusted blindly by any cache, which makes horizontal scaling nearly free of coordination. #architecture #scaling
- [28:16](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1696s) With agents you can build narrow, bespoke tools for your own codebase instead of generalized software, such as his Rust subset meant to compile his project far faster. Why: His experimental language already compiles over 40% of his TS Rust files, and he uses a model weaker than Anthropic's internal ones. #coding-agents #developer-tools #model-choice
- [32:22](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1942s) Vendor lock-in is weaker now because writing your own replacement and migrating is cheap. Re-evaluate vendors you only stay with because switching used to be expensive. Why: He mirrored and backfilled all data from an analytics provider into his own managed ClickHouse on R2 part-time with a few agent threads. It came out more than 10x cheaper and easier for his agents to use. #developer-tools #ai-products #analytics
- [33:24](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2004s) Measure how much CI time goes to Git checkouts. It's a hidden cost even for small teams. Why: T3 Code's CI spent almost 1,000 hours (42 days) waiting on Git checkouts, roughly $350–600 in compute, at a startup of about five people. #developer-tools #ci #model-cost
- [34:56](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2096s) Watch AI review loops for over-engineering. Adversarial reviewers chase hypothetical concerns, and the problem gets worse when you mix model families. Why: Anthropic reports a review that distrusted internal services and pushed Claude into excessive validation. He adds that models from different families are worse at convincing each other. #coding-agents #code-review #model-choice
- [34:26](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2066s) Expect the engineer's job to be holding system constraints and telling the agent no, then reviewing the intent of a change rather than every line. Why: Per Anthropic's post, agents broke core constraints, such as brute-forcing the commit log instead of asking the review tool. Theo says this matches his own experience with Claude. #coding-agents #code-review
- [35:57](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2157s) Have agents build testing infrastructure that used to be too expensive to justify, such as fuzzers and hermetic simulations. Why: He says asking Claude to build a fuzzer that finds bugs now just works. #coding-agents #testing
- [36:27](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2187s) In his experience, Gemini 4 isn't reliable for database work. Prefer Claude for schema-aware coding. Why: After reading his full SQLite schema, Gemini 4 still queried columns that didn't exist, while Claude was finding algorithmic fixes for missing indexes. #model-choice #coding-agents
- [38:59](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2339s) Use an LLM to classify and summarize diffs (for example, comment-only vs. logic changes) instead of hand-building programmatic rules. Why: He thinks that if Anthropic writes rule-based categorization instead, it may be compute-constrained, since asking Claude is the simpler path. #code-review #ai-products #model-cost
- [39:59](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2399s) Give single agents a narrow watch over one component's telemetry and logs in a Slack channel, on top of traditional alerts (*super fans*). Why: Per Anthropic, these 'super fans' catch subtle, novel issues that make static alerts look one-dimensional. Theo calls it genuinely cool, if compute-heavy. #coding-agents #monitoring #ai-products
- [41:31](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2491s) Flip senior-engineer skepticism around: use your knowledge of where tools break to reinvent trusted tools for your needs, instead of defaulting to what you know. Why: Things are changing too fast for 'stick with what's proven' to hold. He rewrote TypeScript itself after nearly a decade of using it. #developer-tools #typescript
- [42:32](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2552s) Put investment into post-merge and pre-deploy testing plus fast fixes, not into ever more gates before merging. Why: Every team ships broken code eventually, so the ability to undo and limit damage matters more than friction. Anthropic dropped the global merge-queue lock for this reason. #deployment #coding-agents #developer-tools
- [43:33](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2613s) Consider an agent-run merge queue that batches approved changes into groups and resolves conflicts as it lands them, rather than merging PRs one at a time. Why: Claude now resolves merge conflicts faster and better than he can, and Anthropic reports the same. #coding-agents #agent-harnesses #source-control
- [45:04](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2704s) Budget for big rewrites as token spend that keeps falling, and expect a custom Git alternative to cost a few thousand dollars in tokens within a year. Why: His TypeScript-in-Rust rewrite cost about $20–25k in Opus 5.5 tokens, versus 300K+ for the Fable Bun rewrite, and the price for a given intelligence level keeps dropping. #model-cost #coding-agents #typescript
- [0:32](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=32s) Account for GitHub reliability in release planning, because outages and failing Actions can block merges and releases. Why: He cites external estimates of up to 7% downtime across GitHub services and repeated blocked releases of his own. #developer-tools #deployment

## Quotes

- [0:32](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=32s) "Git is not the right primitive for the way that things are moving right now."
- [32:22](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1942s) "Switching costs has gone down more than almost anything."
- [44:03](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2643s) "Claude is now better at dealing with merge conflicts than I am."
