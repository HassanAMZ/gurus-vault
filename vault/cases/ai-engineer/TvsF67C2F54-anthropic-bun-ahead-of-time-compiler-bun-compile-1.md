---
guru: ai-engineer
video: TvsF67C2F54
date: 20261124
tags: [coding-agents, testing, infrastructure, architecture]
---

# Anthropic / Bun Ahead-of-Time Compiler (`bun compile`)

**Problem:** Claude Code's JavaScript runtime spent ~50% of CPU on JIT compilation and consumed excessive memory, especially on iOS.

**Advice (AI Engineer (@aiDotEngineer)):** Rejected a Rust rewrite to keep Claude Code's TypeScript tests intact; built an AOT JS compiler across 5 agent-written rewrites (using up to 140 parallel agents), cutting memory ~4x, doubling startup speed, and beating single-threaded Go TypeScript 7.

Source: [How to Ship Millions of Lines of Agent-Written Code — Jarred Sumner, Anthropic](../../videos/ai-engineer/TvsF67C2F54.md) at [0:31](https://www.youtube.com/watch?v=TvsF67C2F54&t=31s)
