---
guru: theo-browne
id: gILMoijqeGA
title: "I wish this was clickbait"
date: 20260512
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 27:29
url: https://www.youtube.com/watch?v=gILMoijqeGA
transcript: youtube-captions
tags: [developer-tools, vendor-lock-in, javascript-runtimes, performance, monorepos, package-management, open-source, vendor-risk, rewrites, testing, technical-debt, coding-agents, language-choice, memory-safety, rust, code-quality, agent-harnesses, feedback-loops, typescript, ai-engineering, model-limits]
---

# I wish this was clickbait

[Theo Browne](../../cards/theo-browne.md) · video · 20260512 · 27:29 · [watch](https://www.youtube.com/watch?v=gILMoijqeGA)

Theo analyzes Bun's AI-driven rewrite from Zig to Rust after its acquisition by Anthropic. He covers why teams like OpenCode are leaving Bun for Node, and the risk that an owned open-source tool will prioritize its owner's product (Claude Code). He also examines what an agent-written port with 13,000+ unsafe calls says about AI-assisted migrations, and uses the TypeScript-to-Go port as a counterpoint showing that line-by-line ports can still work.

## Lessons

- [5:37](https://www.youtube.com/watch?v=gILMoijqeGA&t=337s) Avoid runtime-specific APIs such as Bun.file when a standard Node-compatible API exists, so you can still switch runtimes later. Why: OpenCode built on Bun-only file APIs and now faces a tedious migration to leave Bun, even though Bun also supports the Node APIs. #developer-tools #vendor-lock-in #javascript-runtimes
- [6:38](https://www.youtube.com/watch?v=gILMoijqeGA&t=398s) Bun's real speed wins are in package management, bundling and local dev. At runtime, Express goes from about 20k to 60k requests per second, which rarely matters outside high-traffic servers. Why: A 3x gain at the scale of 20,000 requests per second is irrelevant for a local agent or CLI. OpenCode's own benchmarks showed no meaningful benefit. #javascript-runtimes #performance #developer-tools
- [10:12](https://www.youtube.com/watch?v=gILMoijqeGA&t=612s) Theo is considering moving T3 Code's package management off Bun because of recurring edge-case bugs in their monorepo. Why: Those monorepo and package-management bugs are the kind he sees being deprioritized. #developer-tools #monorepos #package-management
- [11:16](https://www.youtube.com/watch?v=gILMoijqeGA&t=676s) When a company owns an open-source tool, expect the bugs that hurt the owner's product to get fixed first. Use cases outside that path, such as monorepo package management, will rot. Why: Theo has already seen Bun deprioritize bugs that don't affect Claude Code, now that Claude Code is Bun's main reason for being funded. #open-source #vendor-risk #developer-tools
- [10:44](https://www.youtube.com/watch?v=gILMoijqeGA&t=644s) A full rewrite trades a set of known bugs for an unknown set of new ones. Passing the existing test suite doesn't prove the new code behaves the same. Why: Test suites only cover part of a program's behavior. New regressions outside the owner's priority path may never get fixed. #rewrites #testing #technical-debt
- [12:48](https://www.youtube.com/watch?v=gILMoijqeGA&t=768s) Don't count on a community fork as your safety net for complex infrastructure like a JS runtime. Why: Node.js history shows that forks of projects this complex rarely succeed. #open-source #vendor-risk
- [13:49](https://www.youtube.com/watch?v=gILMoijqeGA&t=829s) Once you manage agents instead of writing the code yourself, you lose sight of low-level details like memory safety. Pick languages and compilers that enforce those guarantees for you. Why: Theo reads Jared's move to Rust as a response to being abstracted away from the code, which made memory leaks and crashes harder to catch. #coding-agents #language-choice #memory-safety
- [17:55](https://www.youtube.com/watch?v=gILMoijqeGA&t=1075s) To audit an AI-written Rust port, count the unsafe blocks per line of code. Bun has 13,044 in 681k lines, versus about 73 in uv's 350k lines. Why: Heavy unsafe use means the code was ported line by line and is effectively C++ in Rust syntax. Each unsafe block weakens memory-safety guarantees above and below it. #coding-agents #rust #code-quality
- [19:59](https://www.youtube.com/watch?v=gILMoijqeGA&t=1199s) Use compiler errors as an agent feedback loop: point the agent at an unsafe function and have it keep refactoring until the borrow checker stops complaining. Why: Bugs like memory leaks have no fast check an agent can run. Rust's compile check and readable error messages give agents something concrete to iterate against. #coding-agents #agent-harnesses #feedback-loops
- [21:01](https://www.youtube.com/watch?v=gILMoijqeGA&t=1261s) A deliberately unidiomatic line-by-line port into a language with similar syntax can work. Get it running first and optimize for the new language afterwards. Why: The TypeScript team ported the compiler to Go using codemods, and the code was faster just from being native. Only later did they add Go-specific optimizations. #typescript #rewrites #language-choice
- [22:03](https://www.youtube.com/watch?v=gILMoijqeGA&t=1323s) Treat a programming language as a means of instructing the compiler rather than something to love. Choose it for the tooling and guarantees you need, especially when AI writes the code. Why: Go isn't the TypeScript team's favorite language and Rust isn't Bun's. Each was picked for what its compiler and tooling enable. #language-choice #coding-agents #ai-engineering
- [25:08](https://www.youtube.com/watch?v=gILMoijqeGA&t=1508s) Current AI agents still can't solve top-tier low-level architecture problems, such as zero-overhead dispatch across Rust crate boundaries. Humans with deep expertise are still needed there. Why: Jared's public question on this got lots of likes but very few replies, which shows how niche the knowledge is and that agents aren't solving it either. #coding-agents #model-limits #rust
- [26:12](https://www.youtube.com/watch?v=gILMoijqeGA&t=1572s) AI agents now make large, tedious migrations feasible in weeks. Bun's 960k-line port started 6 days before Jared's update, compared with roughly a year for the TypeScript Go port. Why: Running agents in parallel and in loops turned what began as a side experiment into a viable rewrite. #coding-agents #rewrites #ai-engineering

## Quotes

- [7:08](https://www.youtube.com/watch?v=gILMoijqeGA&t=428s) "If that benefits your code for your local agent, you wrote shitty code."
- [18:56](https://www.youtube.com/watch?v=gILMoijqeGA&t=1136s) "They aren't really writing Rust. They are writing C++ with Rust syntax."
- [25:08](https://www.youtube.com/watch?v=gILMoijqeGA&t=1508s) "your AI agents aren't smart enough to figure these things out yet."
