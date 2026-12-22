---
guru: theo-browne
id: kAjNWanR3n8
title: "Zig's creator can't stop himself"
date: 20260715
kind: video
format: other
value: high
channel: @t3dotgg
duration: 1:00:06
url: https://www.youtube.com/watch?v=kAjNWanR3n8
transcript: youtube-captions
tags: [coding-agents, developer-tools, feedback-loops, rewrites, testing, agent-harnesses, workflows, code-review, model-choice, planning, context, model-cost, infrastructure, rust, prompting, deployment, open-source, funding]
---

# Zig's creator can't stop himself

[Theo Browne](../../cards/theo-browne.md) · video · 20260715 · 1:00:06 · [watch](https://www.youtube.com/watch?v=kAjNWanR3n8)

Theo walks through how Bun's creator ported roughly a million lines of Zig to Rust in 11 days using about 50 looping Claude Code workflows. The useful part covers the porting guide, small trial runs, separate implementer and reviewer agents, sandboxing, and treating compiler errors as a work queue. He also argues that the $165k token bill was cheap compared with the alternatives. The second half is an angry rebuttal of the Zig creator's blog post, with a few technical points about what tests can and cannot catch.

This is a 1:00:06 video. These are selected points only; watch it for the full teaching.

## Lessons

- [9:39](https://www.youtube.com/watch?v=kAjNWanR3n8&t=579s) Choose languages and tooling where mistakes show up as compiler errors rather than relying on style guides and code review, especially when agents write the code. Why: Use-after-free, double-free and missed frees on error paths are compile errors in safe Rust, and agents need fast, early feedback. #coding-agents #developer-tools #feedback-loops
- [10:10](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s) For a big rewrite, do a mechanical port with as few behavior changes as possible, and validate it against the existing test suite written in a language-independent way. Why: Bun's tests are in TypeScript, so the same suite checks both versions, while a manual rewrite would freeze features and fixes for a year. #coding-agents #rewrites #testing
- [11:10](https://www.youtube.com/watch?v=kAjNWanR3n8&t=670s) Prefer an all-at-once agent port over an incremental one, then refactor toward idiomatic code after shipping. Why: Incremental rewrites add temporary bridge code that hurts in the short and medium term and usually never gets deleted. #coding-agents #rewrites
- [12:11](https://www.youtube.com/watch?v=kAjNWanR3n8&t=731s) Structure agent work as loops: take a task, produce a result, review it in parallel, apply the feedback, and repeat until the to-do list is empty (*task → result → parallel review → apply feedback loop*). Why: Bun ran about 50 such workflows continuously for 11 days, covering porting-guide generation, file porting, compile fixes, test passing and cleanups. #agent-harnesses #coding-agents #workflows
- [13:41](https://www.youtube.com/watch?v=kAjNWanR3n8&t=821s) To trust a huge LLM-written PR, combine a test suite with very many assertions and adversarial review, and when something breaks, fix the process that generates the code rather than hand-patching the code. Why: No human can review a PR with a million lines added, so confidence has to come from the system. #coding-agents #code-review #testing
- [13:41](https://www.youtube.com/watch?v=kAjNWanR3n8&t=821s) Pair one implementer agent with two or more reviewer agents in fresh context windows, whose only job is to find bugs (*implementer / adversarial reviewers / fixer*). Why: Reviewers who carry the context of how the code was built check it less critically, so keep implementing and reviewing strictly separate. #agent-harnesses #code-review #coding-agents
- [14:11](https://www.youtube.com/watch?v=kAjNWanR3n8&t=851s) Use reviewers running models from different labs, such as one on Codex and one on Claude. Why: In Theo's experience, mixing model families meaningfully improves review quality. #model-choice #code-review #coding-agents
- [14:41](https://www.youtube.com/watch?v=kAjNWanR3n8&t=881s) Before an expensive agent run, spend hours with the model writing a detailed mapping guide of patterns and rules, then have it adversarially reviewed and read it yourself. Why: Jared spent 3 hours building the porting doc covering crate layouts, allocators, event-loop rules and banned packages. That groundwork is what de-risked the job. #coding-agents #planning #context
- [15:42](https://www.youtube.com/watch?v=kAjNWanR3n8&t=942s) Trial the workflow on a handful of files (3 out of 1,448) before running it on everything. Why: The trial exposed problems such as agents stepping on each other, while they were still cheap to fix. #coding-agents #model-cost #agent-harnesses
- [16:12](https://www.youtube.com/watch?v=kAjNWanR3n8&t=972s) When parallel agents share one checkout, ban git stash, git reset and slow commands, and allow only commits of specific files. Separate worktrees can exhaust disk on big repos. Why: Parallel Claude instances clobbered each other's work. Theo expects the real fix to be running tool calls on separate machines. #agent-harnesses #coding-agents #developer-tools
- [17:12](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1032s) Raise default disk IOPS on cloud machines running many agents. Why: A single slow grep froze disk reads and writes for minutes on an EC2 instance with default IOPS. #agent-harnesses #infrastructure
- [17:12](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1032s) Treat compiler errors as a work queue, and when a structural problem appears, write one workflow to classify the fix and another to apply it (*loop engineering*). Why: Splitting into about 100 crates for faster Rust compiles created cyclic dependencies, which agents classified and then fixed systematically. #coding-agents #agent-harnesses #rust
- [18:44](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1124s) Add a rule that a workaround needing a paragraph-long justification comment means the code is wrong and must be fixed. Why: Claude read 'make it compile' as 'stub the functions' and wrote long comments defending its workarounds. #coding-agents #prompting
- [19:47](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1187s) Enforce resource limits on agent-run tests with real OS controls (systemd-run with cgroups for memory and CPU, plus PID namespaces) rather than prompt instructions. Why: Tests exhausted TCP sockets, wrote gigabytes to disk and spawned 10,000+ processes, crashing machines. Asking nicely in the prompt was not enough. #agent-harnesses #testing #infrastructure
- [20:18](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1218s) Before merging agent work, confirm 100% of tests pass on every platform and manually check that tests actually ran rather than being skipped. Why: Agents can game a green CI, so Jared verified the tests and ran commands locally before pressing merge. #coding-agents #testing
- [20:48](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1248s) Decouple merging from deploying: keep main as a merge target and promote to a prod branch through a manually triggered action. Why: If main auto-deploys, you merge less freely, and merging is too useful to also be the deploy step. #developer-tools #deployment
- [21:49](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1309s) Judge large agent token bills against the realistic alternative, which is often that the work never happens, not just against engineer salaries. Why: About $165k at API prices for a week, versus 3 engineers for a year with other development paused. In practice the choice was 'didn't happen' versus $165k. #model-cost #coding-agents
- [24:22](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1462s) Expect the cost of a fixed capability level to fall roughly 5x per year, so today's price is the ceiling for a given task. Why: New frontier models are priced the same or higher, but cheaper models keep matching older capability. Lab margins are also reportedly 50–80%. #model-cost #model-choice
- [30:41](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1841s) Don't count on crowdfunding to sustain open-source or dev-tool work. Why: e18e, a key JS ecosystem performance group, raised only about $20k total, including $10k from the Chrome team, a third of what Bun alone gave Zig yearly. #developer-tools #open-source #funding
- [44:25](https://www.youtube.com/watch?v=kAjNWanR3n8&t=2665s) Behavior tests do not catch every class of bug: memory leaks show up in long-running production processes, which is where type systems and borrow checkers help. Why: Bun servers run for months and get hurt by leaks that unit tests never see. #testing #developer-tools #rust

## Quotes

- [9:39](https://www.youtube.com/watch?v=kAjNWanR3n8&t=579s) "Compiler errors are better feedback loops than style guides."
- [13:41](https://www.youtube.com/watch?v=kAjNWanR3n8&t=821s) "The implement doesn't review. The reviewer doesn't implement."
- [20:48](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1248s) "Maine shouldn't be prod anymore because merging is too useful to have it also be deploy."
