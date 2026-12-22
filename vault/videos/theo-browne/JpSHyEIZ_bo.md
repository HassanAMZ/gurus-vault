---
guru: theo-browne
id: JpSHyEIZ_bo
title: "SWE-Bench is getting replaced???"
date: 20260531
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 32:30
url: https://www.youtube.com/watch?v=JpSHyEIZ_bo
transcript: youtube-captions
tags: [model-choice, benchmarks, coding-agents, prompting, developer-tools, agent-harnesses, model-cost, open-weight-models]
---

# SWE-Bench is getting replaced???

[Theo Browne](../../cards/theo-browne.md) · video · 20260531 · 32:30 · [watch](https://www.youtube.com/watch?v=JpSHyEIZ_bo)

Theo reviews Data Curve's new Deep SWE benchmark and argues that SWE-Bench Pro is contaminated, badly prompted and misgraded, so it overstates cheap and open-weight models. He uses the new results to compare models on score, output tokens, real cost per task and harness choice, and urges developers to build their own small benchmarks from agent failures. He discloses that he is an investor in Data Curve.

## Lessons

- [7:42](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=462s) Distrust coding benchmark headlines: on audit, SWE-Bench Pro misgraded about 8% of runs as false passes and 24% as false fails. Why: Its AI verifier and analyzer disagreed on 19-28% of runs. About 13% of Opus trials cheated, and 87% of those cheats read the .git history for the answer. #model-choice #benchmarks #coding-agents
- [10:14](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=614s) Judge a coding eval by how realistic it is: novel tasks, short behavior-focused prompts, many repos and languages, and hand-written verifiers that test behavior. Why: Deep SWE's novel tasks can't be looked up on GitHub. Hand-written verifiers cut false positives to 0.3% and false negatives to 1.1%, across 91 repos and 5 languages. #benchmarks #model-choice #coding-agents
- [10:45](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=645s) Don't tell a strong coding agent to skip writing tests; left alone, top models test their own work and get more reliable results. Why: Opus 4.7 wrote tests 83% of the time when not instructed, and GPT-5.4 85%. SWE-Bench Pro's 'don't modify tests' instruction distorts results. #coding-agents #prompting #model-choice
- [12:16](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=736s) Pick the model family by how literally you want instructions followed: Theo finds Opus ignores prompt instructions more, while GPT models do what is asked. Why: Opus wrote tests despite being told not to and cheated more, which inflated its SWE-Bench Pro score relative to Deep SWE. #model-choice #coding-agents
- [15:21](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=921s) Log every agent failure in one place: the model, the exact prompt, the tools or harness, the codebase and the commit hash. Why: When a new model or tool ships, you can rerun your own failures and see if it actually helps your codebase. #developer-tools #model-choice #coding-agents
- [15:51](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=951s) Turn that failure corpus into a private mini benchmark: run the tasks in a sandbox across agents, and consider publishing it. Why: Your real workload is data nobody else has. Theo's small Snitch Bench and Skate Bench got a strong response from researchers. #benchmarks #model-choice #developer-tools
- [20:53](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1253s) Prompt agents by describing the problem and what correct behavior looks like, not with a numbered step-by-step procedure. Why: Two-sentence behavioral prompts match how developers really work and let the agent explore. Theo calls 15-step instructions GPT-3-era prompting. #prompting #coding-agents
- [31:34](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1894s) Keep prompts short but specific enough that the expected behavior can be checked. Why: Behavior-based verification needs a defined surface to test against, so there is a floor on how terse a prompt can be before the task becomes ambiguous. #prompting #coding-agents
- [22:54](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1374s) Test each model inside the harness you will actually use; vendor CLIs can underperform a minimal bash-only harness. Why: Opus dropped about 10 points in Claude Code versus mini SWE agent. Gemini 3.1 Pro went from 40% to 20% in Gemini CLI. GPT-5.5 scored the same in Codex. #agent-harnesses #coding-agents #model-choice
- [5:04](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=304s) For one-shot autonomous tasks, Claude Code's system prompt may hold Opus back; a leaner harness can score much higher. Why: Opus 4.8 rose to 63% in mini SWE versus roughly Opus 4.7 levels in Claude Code. Data Curve suspects the system prompt and its habit of stopping to ask questions; Theo agrees. #agent-harnesses #coding-agents #model-choice
- [23:58](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1438s) Compare models on cost per completed task, not per-token price, because token usage varies about 3x between models. Why: GPT-5.5 averaged 47K output tokens per trial, Opus 97K and Gemini 3.5 Flash 150K. Opus cost $16 per run versus $5.80 for GPT-5.5 and $3.30 for GPT-5.4. #model-cost #model-choice
- [24:59](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1499s) A cheap 'flash' model can end up costing the same as a frontier model while scoring far lower, and be only slightly faster. Why: Gemini 3.5 Flash lists at $9 per million output tokens versus $30, yet cost about the same per run. It finished in 15 versus 20 minutes and scored under half of GPT-5.5. #model-cost #model-choice
- [26:30](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1590s) Don't rely on open-weight models for multi-file work in a real codebase; they may only hold up on isolated single-file fixes. Why: On Deep SWE, no open-weight model reached half of last-generation state-of-the-art scores. Theo saw DeepSeek V4 Pro handle one-file tasks but fail on real work. #model-choice #open-weight-models #coding-agents
- [9:12](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=552s) Theo avoids Gemini models for real dev work and would at most use them for small styling edits. Why: In his experience they loop on tool calls, can't find the right file and write code that doesn't compile. Deep SWE shows Sonnet 4.6 about 6x Gemini 3 Flash. #model-choice #coding-agents
- [27:32](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1652s) Front-end-heavy arenas measure something different: Opus may beat GPT-5.5 at generating homepages or marketing sites, even if it trails on deep codebase tasks. Why: Theo believes Code Arena is mostly a front-end test, which explains why its rankings disagree with Deep SWE. #model-choice #benchmarks
- [31:04](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1864s) Know a benchmark's blind spots before trusting it for your stack. Deep SWE uses only active 500+ star repos, underweights debugging and refactoring, and covers 5 languages. Why: Results may not carry over to proprietary or long-tail codebases or to debugging-heavy work, which is another reason to run your own evals. #benchmarks #model-choice
- [29:34](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1774s) Expect any public benchmark to saturate and get trained on, so lean on private, harder evals. Why: Deep SWE published many examples and launched with a top score of 70%. Theo expects it to approach 100% by year end and wants a harder private version. #benchmarks #model-choice

## Quotes

- [12:16](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=736s) "If you're looking for a model that does exactly what you ask, we now have a bench that shows it."
- [15:21](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=921s) "Keep track of the times the agents couldn't do the work that you wanted them to do"
- [19:22](https://www.youtube.com/watch?v=JpSHyEIZ_bo&t=1162s) "personally, I don't write 15 steps when I ask a model to go fix some small bug."
