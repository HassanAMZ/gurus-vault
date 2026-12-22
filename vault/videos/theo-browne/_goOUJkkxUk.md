---
guru: theo-browne
id: _goOUJkkxUk
title: "Anthropic fights back"
date: 20260529
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 28:02
url: https://www.youtube.com/watch?v=_goOUJkkxUk
transcript: youtube-captions
tags: [model-choice, benchmarks, coding-agents, agent-harnesses, model-cost, reasoning-effort, developer-tools, usage-limits, prompting, typescript, context-management]
---

# Anthropic fights back

[Theo Browne](../../cards/theo-browne.md) · video · 20260529 · 28:02 · [watch](https://www.youtube.com/watch?v=_goOUJkkxUk)

Theo reviews Anthropic's Opus 4.8 and the new Claude Code features: Ultra Code effort mode and dynamic multi-agent workflows. He argues that SWE-bench is unreliable and that the harness strongly changes scores. He shows how fast the parallel sub-agent modes burn through subscription limits and compares the model's coding behavior with GPT-5.5 and Codex. His verdict is that the model is a real but modest improvement, worth it if you're already in the Claude ecosystem, but it doesn't replace GPT-5.5 for him.

## Lessons

- [4:05](https://www.youtube.com/watch?v=_goOUJkkxUk&t=245s) Don't trust SWE-bench scores when choosing a coding model. Why: It runs on a poorly written steering prompt, is contaminated, and up to 20% of passing runs cheat by reading the git history for the real PR fix. #model-choice #benchmarks #coding-agents
- [5:38](https://www.youtube.com/watch?v=_goOUJkkxUk&t=338s) Prefer benchmarks that clearly separate models you know differ, such as Deep SWE. Why: SWE-bench Pro shows GPT-5.4 Mini and GPT-5.4 about 4% apart, while Deep SWE shows 24% vs 56%, which matches real agent use. #model-choice #benchmarks
- [6:39](https://www.youtube.com/watch?v=_goOUJkkxUk&t=399s) Test a model in more than one harness before judging it, because the harness and system prompt can flip the ranking. Why: Opus 4.8 scored slightly below 4.7 in the Claude Code harness but reached 63% in the minimal Mini SWE Agent harness, beating GPT-5.4 and 5.5 high. #agent-harnesses #model-choice #benchmarks
- [7:40](https://www.youtube.com/watch?v=_goOUJkkxUk&t=460s) Check cost per task at each reasoning level, not just headline price. Why: On Cursor bench, Opus 4.8 max fell from $11 to $7.59 per task while low rose from $1.87 to $2.93, so token use was pulled toward the middle. #model-cost #reasoning-effort
- [8:40](https://www.youtube.com/watch?v=_goOUJkkxUk&t=520s) Use Opus 4.8's clarifying-question options, but add your own notes when the offered choices are too narrow. Why: He found it asks the clearest, best-formatted questions of any model and handles extra user notes well, but its options were sometimes too prescriptive. #coding-agents #model-choice
- [10:13](https://www.youtube.com/watch?v=_goOUJkkxUk&t=613s) For polished terminal UIs, pick Claude; for a quick minimal working version, Codex models are faster. Why: Building the elaborate gradient TUI in Slot Slop, GPT/Codex models produced a basic version sooner but couldn't match Claude's fancy UI. #model-choice #developer-tools
- [10:44](https://www.youtube.com/watch?v=_goOUJkkxUk&t=644s) Claude is a strong choice for porting projects to Rust, though expect library rewrites. Why: The Rust port worked as expected but had to rewrite parts because the TypeScript TUI library (OpenTUI) had no Rust equivalent, and the result felt a bit laggier. #coding-agents #model-choice
- [12:14](https://www.youtube.com/watch?v=_goOUJkkxUk&t=734s) Avoid Ultra Code on the $100 Claude plan, because one prompt can exhaust the 5-hour window. Why: His single Ultra Code prompt ran 23 minutes, hit the cap, and locked him out for 4.5 hours. It used 661k output tokens, about $168 of raw token cost. #usage-limits #model-cost #coding-agents
- [13:47](https://www.youtube.com/watch?v=_goOUJkkxUk&t=827s) Be wary of massive parallel sub-agent runs for real code changes. Why: Sub-agents step on each other and burn tokens on failed tool calls; one agent made five identical bad edits to the same file. His team has never merged one of the resulting thousands-of-lines PRs. #coding-agents #agent-harnesses #model-cost
- [14:48](https://www.youtube.com/watch?v=_goOUJkkxUk&t=888s) Write more context up front and stay in the loop rather than handing off long autonomous tasks. Why: He increasingly prefers being involved, especially with GPT-5.5, and has gone back to detailed upfront prompts. #coding-agents #prompting
- [15:49](https://www.youtube.com/watch?v=_goOUJkkxUk&t=949s) Explicitly tell Claude Code to read AGENTS.md, or keep a CLAUDE.md, because it ignores the shared standard. Why: Anthropic uses CLAUDE.md instead of the AGENTS.md convention other tools follow; he had to instruct it manually. #coding-agents #developer-tools
- [16:19](https://www.youtube.com/watch?v=_goOUJkkxUk&t=979s) For TypeScript, Claude needs fewer corrections, while GPT-5.5 needs repeated instructions to stop over-checking types. Why: GPT-5.5 writes TypeScript like Python, adding runtime type checks everywhere, even on values already typed as functions. Claude doesn't need those reminders. #typescript #model-choice
- [17:19](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1039s) Don't rely on ccusage cost numbers when sub-agent modes are running. Why: His reported usage dropped from $518 to $220 later in the day, likely because sub-agent logs get condensed, which makes the totals inaccurate. #model-cost #developer-tools #usage-limits
- [18:20](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1100s) When resuming a long Claude Code session, resume from a summary unless you need the full history. Why: Claude Code itself warns that resuming the full session consumes a substantial portion of usage limits. #usage-limits #coding-agents
- [19:21](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1161s) Verify CLI flags yourself when an agent integrates command-line tools, even the vendor's own. Why: Opus 4.8 wrongly claimed Claude Code has no effort flag and invented a -m flag instead of --model, despite being told repeatedly to check the docs. #coding-agents #developer-tools
- [19:51](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1191s) Stop the agent and test full-screen terminal apps yourself instead of letting it script keypresses. Why: It spun endlessly trying to drive a background interactive terminal with sleep timers, which isn't a workable way to test a full-screen TUI. #coding-agents
- [20:21](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1221s) Start a fresh thread after one-off instructions like 'commit these changes', or the model keeps applying them. Why: GPT-5.5 fixates on anything in context and will commit every later change; Opus 4.8 did the same for him. #coding-agents #context-management
- [21:52](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1312s) Factor in that Opus fast mode costs double ($10/$50 per million tokens vs $5/$25) and is API-only. Why: Fast mode can't be used on a Claude Code subscription, while Codex subscriptions include fast mode. A day like his would have cost about $2,000 at fast-mode prices. #model-cost #usage-limits
- [21:52](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1312s) His default setup is Codex on extra-high reasoning in fast mode, switching to low effort for small UI changes. Why: On that setup he can barely dent his Codex subscription limits. #model-choice #usage-limits #reasoning-effort
- [23:24](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1404s) If your codebase uses the word 'workflow' as a concept, watch for Claude Code accidentally triggering its token-heavy workflow mode. Why: Mentioning the keyword lights it up and kicks off the special mode, which can burn a lot of tokens unintentionally. #coding-agents #usage-limits
- [25:26](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1526s) For big ports, a single-threaded agent like Codex can match multi-agent workflows on quality and finish faster. Why: On the same large port of old code, Codex finished much faster with code as good as Claude's dynamic workflows. #coding-agents #agent-harnesses #model-choice
- [25:56](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1556s) Only reach for multi-agent workflows when a task is just beyond a single model's ability and the extra spend is justified. Why: He sees them as spending about 100x more tokens to slightly raise the odds on problems about 10% too hard for current models. #model-cost #coding-agents
- [27:26](https://www.youtube.com/watch?v=_goOUJkkxUk&t=1646s) Pick Opus 4.8 if you're already invested in the Claude ecosystem, but try GPT-5.5 if you haven't. Why: He finds 4.8 a meaningful improvement over 4.7, but it won't replace 5.5 for him until Mythos-class models arrive. #model-choice

## Quotes

- [4:05](https://www.youtube.com/watch?v=_goOUJkkxUk&t=245s) "So, yeah, uh SWE bench is junk."
- [12:14](https://www.youtube.com/watch?v=_goOUJkkxUk&t=734s) "One prompt, $100 a month, locked out for 4 and 1/2 hours."
- [16:19](https://www.youtube.com/watch?v=_goOUJkkxUk&t=979s) "Claude doesn't need quite as many reminders that TypeScript is indeed real and can be trusted."
