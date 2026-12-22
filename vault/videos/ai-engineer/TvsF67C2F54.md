---
guru: ai-engineer
id: TvsF67C2F54
title: "How to Ship Millions of Lines of Agent-Written Code — Jarred Sumner, Anthropic"
date: 20261124
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 22:29
url: https://www.youtube.com/watch?v=TvsF67C2F54
transcript: youtube-captions
tags: [verification, testing, coding-agents, architecture, technical-debt, infrastructure, developer-tools, benchmarks, debugging, agent-swarms, ci, productivity, code-quality, code-review, prompting, reasoning-effort, sub-agents, context-management, agent-harnesses, model-cost, security]
---

# How to Ship Millions of Lines of Agent-Written Code — Jarred Sumner, Anthropic

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261124 · 22:29 · [watch](https://www.youtube.com/watch?v=TvsF67C2F54)

Jarred Sumner, creator of Bun at Anthropic, explains how he shipped a multi-million-line agent-written ahead-of-time (AOT) JavaScript compiler (`bun compile`) across five rewrites in just over a month to cut Claude Code's memory 4x and double startup speed. He shares hard-won practices for massive agent projects: preserving untouchable pre-existing test oracles, 3-way differential fuzzing, batching builds, choosing rewrites over refactors, hourly metric scorecards, and pushing models past timid optimizations.

## Lessons

- [2:35](https://www.youtube.com/watch?v=TvsF67C2F54&t=155s) Let verification strategy dictate your technical architecture on massive agent-written projects. Why: Shipping millions of lines of agent-authored code safely depends less on how fast agents generate code and more on having an airtight, untamperable way to prove correctness. #verification #testing #coding-agents #architecture
- [4:10](https://www.youtube.com/watch?v=TvsF67C2F54&t=250s) Never rewrite a system if doing so forces you to rewrite its test suite—preserve a language-independent test oracle (*Untouchable Test Oracle*). Why: Bun's Zig-to-Rust rewrite succeeded because Bun's tests were in TypeScript and ran unchanged on both runtimes; Anthropic refused to rewrite Claude Code in Rust because porting its TypeScript tests would destroy trust in the oracle, opting instead to build an AOT JS compiler underneath. #testing #verification #architecture #technical-debt
- [3:06](https://www.youtube.com/watch?v=TvsF67C2F54&t=186s) Ahead-of-time compiling JavaScript eliminates the ~50% CPU overhead of on-demand JIT compilation without abandoning TypeScript. Why: Bun's AOT compiler cut Claude Code memory usage ~4x and doubled startup speed, beating single-threaded Go TypeScript 7 and outperforming JSC and V8 JITs on most of JetStream 3 (except eval/new Function-heavy workloads like UglifyJS). #infrastructure #architecture #developer-tools #benchmarks
- [7:13](https://www.youtube.com/watch?v=TvsF67C2F54&t=433s) Combine pre-existing test suites with 3-way differential execution and agent-generated fuzzers so models cannot game verification (*3-Way Differential Testing + Fuzzing*). Why: Jarred verified Bun AOT against pre-existing Bun, WebKit, Test262, and Claude Code tests, asserted identical behavior across JIT vs AOT-with-types vs AOT-without-types (treating TS types as predictions), and extended V8's Fuzzilli fuzzer to TypeScript types plus Claude-written fuzzers. #testing #verification #coding-agents #debugging
- [9:14](https://www.youtube.com/watch?v=TvsF67C2F54&t=554s) Separate huge code-generation batches from compilation loops—don't run incremental builds while 140 agents are writing greenfield code. Why: Running builds constantly during initial mass generation wastes time on compile errors; write the whole batch first (e.g., 140 parallel agents for compiler v3), run one build, then transition to iterative fix-and-test loops. #agent-swarms #coding-agents #ci #productivity
- [11:17](https://www.youtube.com/watch?v=TvsF67C2F54&t=677s) Throw away agent code that passes benchmarks using brittle heuristics, and curb agents from generating unreadable Markdown doc sprawl. Why: Compiler v2 hit 2x startup and 3x less memory but assumed any `.archive` property access invoked `Bun.archive`, so Jarred scrapped it; he also flagged agents' habit of writing 1,500 planning Markdown files nobody will ever read. #code-quality #code-review #coding-agents #technical-debt
- [12:51](https://www.youtube.com/watch?v=TvsF67C2F54&t=771s) For large unshipped agent-built systems, rewriting from scratch is faster and cleaner than refactoring. Why: Compiler v4 had clean code and good runtime speed but bloated to 900k LOC and 50-second Claude Code compile times; a 5th full rewrite shrunk the codebase and dropped build times under 20 seconds. #architecture #technical-debt #coding-agents #code-quality
- [13:51](https://www.youtube.com/watch?v=TvsF67C2F54&t=831s) Don't let coding agents talk themselves out of ambitious optimizations via premature impact sizing or invented rules. Why: Claude frequently mis-estimates an idea's payoff, invents fake constraints, and settles for 0.1% tweaks instead of 10% gains—requiring human steering like 'why are we doing this?', 'what's taking so long?', and 'try harder.'. #prompting #coding-agents #reasoning-effort
- [15:22](https://www.youtube.com/watch?v=TvsF67C2F54&t=922s) Prefer very long-lived sub-agents over rigid scripted workflows once initial mass codegen is complete (*Long-Lived Sub-Agents*). Why: With newer models, keeping sub-agents alive retains deep codebase context in-window, wasting fewer tokens than repeatedly spinning up fresh workflow steps. #sub-agents #context-management #agent-harnesses #model-cost
- [16:55](https://www.youtube.com/watch?v=TvsF67C2F54&t=1015s) Automate hourly Slack metric scorecards comparing current vs previous builds, and audit that your tests actually catch real bugs (*Hourly Metric Scorecard*). Why: On fast-moving million-line projects, metrics silently regress if not continuously re-measured, and it is dangerously easy to fool yourself into trusting tests or fuzzers that never actually trigger failures. #verification #testing #benchmarks #ci
- [18:57](https://www.youtube.com/watch?v=TvsF67C2F54&t=1137s) Embrace narrow security-hardening breaking changes when they simultaneously unlock major compiler optimizations. Why: Banning mutations to `Object.prototype` prevents prototype-pollution security vulnerabilities while letting Bun's AOT compiler prove monomorphic field accesses. #security #architecture #code-quality
- [20:30](https://www.youtube.com/watch?v=TvsF67C2F54&t=1230s) Dogfood your agent-built infrastructure recursively inside the very coding agent building it. Why: Jarred continuously used Claude Code compiled by `bun compile` to develop `bun compile` itself, exposing real-world regressions immediately. #testing #coding-agents #verification

## Cases

- [0:31](https://www.youtube.com/watch?v=TvsF67C2F54&t=31s) **Anthropic / Bun Ahead-of-Time Compiler (`bun compile`)**: Claude Code's JavaScript runtime spent ~50% of CPU on JIT compilation and consumed excessive memory, especially on iOS. → Rejected a Rust rewrite to keep Claude Code's TypeScript tests intact; built an AOT JS compiler across 5 agent-written rewrites (using up to 140 parallel agents), cutting memory ~4x, doubling startup speed, and beating single-threaded Go TypeScript 7. #coding-agents #testing #infrastructure #architecture
- [4:10](https://www.youtube.com/watch?v=TvsF67C2F54&t=250s) **Bun Zig-to-Rust Rewrite**: Rewriting a complex JavaScript runtime cleanly without introducing subtle behavioral regressions. → Relied on Bun's pre-existing TypeScript test suite—independent of both Zig and Rust—to validate the rewrite without porting or weakening the tests. #testing #verification #architecture

## Quotes

- [4:42](https://www.youtube.com/watch?v=TvsF67C2F54&t=282s) "As soon as you're like rewriting the tests, then you can't really trust the tests anymore."
- [11:47](https://www.youtube.com/watch?v=TvsF67C2F54&t=707s) "1,500 markdown files is just not reasonable."
- [21:31](https://www.youtube.com/watch?v=TvsF67C2F54&t=1291s) "It's easier for large projects like this that haven't shipped yet to rewrite than it is to refactor."
