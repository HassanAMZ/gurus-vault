---
topic: rewrites
gurus: [theo-browne]
built: 2026-11-12
---

# Rewrites

When and how to rewrite a system · [Theo Browne](../../cards/theo-browne.md)

## In short

- **Understand the system before proposing to replace it.** Work in the existing codebase until you can contribute meaningfully and know which parts matter. AI does not let you skip this. ([10:43](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=643s))
- **A rewrite swaps known bugs for unknown ones.** Old code carries hidden quirks and user-specific patches, and a fresh rewrite tends to lose them. Passing the old test suite does not prove the new code behaves the same. ([10:13](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=613s)) ([10:44](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=644s))
- **Rewrites work best when inputs and outputs are verifiable.** Compilers and runtimes qualify because harsh end-to-end tests can confirm parity. User-facing products with expected behaviors and data formats are much harder to verify. ([19:21](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1161s)) ([10:10](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s))
- **Port mechanically first, make it idiomatic later.** Keep behavior changes to a minimum, even if the code looks unidiomatic in the new language. Get it running, then optimize. ([10:10](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s)) ([11:10](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=670s)) ([21:01](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1261s))
- **AI agents have changed the cost.** Migrations that took about a year (the TypeScript→Go port) can now take weeks. Bun's ~960k-line port was viable within days of starting, at roughly $165k in tokens. ([case](../../cases/theo-browne/kAjNWanR3n8-javascript-runtime-and-toolchain-startup-bun-now-i-1.md), [21:49](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1309s)) ([26:12](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1572s))

## By guru

### Theo Browne

- **Newest view (2026-09-07): incremental is right.** He endorses carving the old system into small isolated chunks and replacing them one at a time, because quirks and per-user patches live deep in the code. **This reverses his 2026-07-15 view**, when he preferred an all-at-once agent port and warned that incremental rewrites leave bridge code that hurts for months and rarely gets deleted. ([10:13](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=613s)) ([11:10](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=670s))
- **Most would-be rewriters don't understand what they're replacing.** His example is a Rust-rewrite pitch built on a hallucinated Gemini critique of Electron. Do real work in the codebase first. ([10:43](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=643s))
- **Feasibility depends on verifiability.** Compiler-like systems with checkable inputs and outputs suit rewrites. User-facing products with expected behaviors and data formats can't be fully end-to-end tested for sameness. ([19:21](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1161s))
- **When an agent ports an app you haven't read, steer it from the outside.** Use the app, report the failure cases you see, and tell the agent to mirror how the reference implementation works. ([26:58](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1618s))
- **For big rewrites (2026-07-15), do a mechanical port.** Keep behavior changes minimal and validate against a test suite written independently of the implementation language. Bun's tests are in TypeScript, so one suite checks both the Zig and Rust versions. A manual rewrite would have frozen features and fixes for a year. ([10:10](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s))
- **The cost of an agent-driven rewrite is clearly worth it, and falling.** He backed Bun's ~$165k agent port over a manual one (estimated at 3 engineers for a year). He thinks reviewers from a second model lab would have improved it, and that tool calls should eventually run on separate machines. ([case](../../cases/theo-browne/kAjNWanR3n8-javascript-runtime-and-toolchain-startup-bun-now-i-1.md), [21:49](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1309s))
- **Earliest view (2026-05-12): tests don't guarantee parity.** Test suites cover only part of a program's behavior, so regressions outside the owner's priority path may never get fixed. ([10:44](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=644s))
- **An unidiomatic line-by-line port can work** when the target language has similar syntax. The TypeScript team used codemods to port to Go, got speed from native code alone, and added Go-specific optimizations later. ([21:01](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1261s))
- **Agents make tedious migrations feasible in weeks** by running in parallel and in loops. ([26:12](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1572s))

## Cases

- **Bun (Zig → Rust):** Recurring memory-safety crashes and leaks in a 500k-line Zig codebase led to an agent-driven port costing ~$165k in tokens, instead of 3 engineers for a year. Theo calls it clearly worth it. ([case](../../cases/theo-browne/kAjNWanR3n8-javascript-runtime-and-toolchain-startup-bun-now-i-1.md), [21:49](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1309s))
- **Bun's speed:** A 960k-line port went from side experiment to viable rewrite in 6 days, using parallel, looping agents. ([26:12](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1572s))
- **Bun's validation:** The language-independent TypeScript test suite let the same tests verify both old and new versions. ([10:10](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s))
- **TypeScript compiler → Go:** A deliberately unidiomatic codemod port took about a year. It was faster just from being native, and Go-specific optimizations came afterwards. ([21:01](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1261s)) ([26:12](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1572s))
- **T3 Code mobile (React Native → SwiftUI):** An agent ported an app Theo hadn't read, steered by observed failures. Only one or two bugs needed more than "mirror the other place." ([26:58](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1618s))
- **Rust rewrite pitch for an Electron app:** The proposal was built on a hallucinated AI critique, showing that the proposer didn't understand the system. ([10:43](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=643s))
