---
guru: ai-engineer
id: G5HSZdJKzCQ
title: "Do it All with Devin — Charlie Meyer & Giovanni D'Antonio, Cognition"
date: 20261214
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 45:45
url: https://www.youtube.com/watch?v=G5HSZdJKzCQ
transcript: youtube-captions
tags: [workflow, agent-memory, productivity, automation, code-review, sub-agents, security, local-models, model-choice, model-cost, ai-industry, strategy, evals, code-security, testing, benchmarks, verification, ai-safety]
---

# Do it All with Devin — Charlie Meyer & Giovanni D'Antonio, Cognition

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261214 · 45:45 · [watch](https://www.youtube.com/watch?v=G5HSZdJKzCQ)

Charlie Meyer and Giovanni D'Antonio (Cognition) show two sides of Cognition's stack: Charlie's public personal Slack-channel agent (#charlie-devin) with persistent memory, nightly dreaming, multi-model scrutinous PR reviews, and multi-agent red teaming; and Giovanni's training of SWE-2 Flash (1/10 size, 3x faster) via mid-training on proprietary data plus why human eval grading still beats AI verifiers.

## Lessons

- [2:46](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=166s) Run a personal public Slack-channel agent with persistent memory and nightly "dreaming" to stop acting as a human meat proxy (*Personal Slack Agent + Nightly Dreaming*). Why: Charlie Meyer (Cognition) routes bug reports, Pylon feedback, blocker digests, and customer updates through #charlie-devin so the agent fixes bugs, verifies deploys, notifies teammates, and consolidates memory nightly—freeing him to focus on product direction. #workflow #agent-memory #productivity #automation
- [10:51](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=651s) Encode high-blast-radius review standards into a named multi-model trigger that deduplicates findings before you read the PR. Why: Charlie Meyer's "scrutinous review" trigger launches independent Opus 5.5 and GPT-6.3 Astra sub-agents (including endpoint fuzzing on public APIs) and merges findings so reviewers don't review cold DMs blind. #code-review #sub-agents #security
- [25:44](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=1544s) Use mid-training (extended pre-training) on proprietary workflow data before post-training to build small, fast specialist models (*Mid-Training + Post-Training*). Why: Giovanni D'Antonio (Cognition) explains that post-training only re-weights existing knowledge; mid-training Thinking Machine's sparse 276B Inkling Small on proprietary Slack/bug-review data produced SWE-2 Flash in 2 weeks at 1/10 SWE-2's size and 3x inference speed. #local-models #model-choice #model-cost
- [36:33](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=2193s) Proprietary domain data and human taste for quality beat training math. Why: Training algorithms are public in tech reports, so curated domain data and practitioner taste determine model performance far more than math tricks. #ai-industry #strategy #evals
- [38:36](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=2316s) Continuously red-team your own products with multi-agent security fleets because attackers already use frontier models. Why: Cognition runs automated agent suites testing unauthenticated access, cross-tenancy leaks, lateral movement, privilege escalation, and SBOM/3rd-party threat graphs. #security #code-security #testing
- [42:54](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=2574s) Keep heavy human grading in your eval loop—no current model can be trusted to build reward-hack-free verifiers alone. Why: Giovanni D'Antonio notes that models are great at executing tasks and mocking environments, but evaluation and attention to detail remain the hardest unsolved bottleneck, requiring substantial human review alongside anti-reward-hacking methods like Anthropic's grafting. #evals #benchmarks #verification #ai-safety

## Cases

- [2:46](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=166s) **Security engineering lead at an AI coding company (Charlie Meyer, Cognition)**: Drowning in Slack pings, Pylon customer feedback, cold PR review requests, and relaying deploy status to teammates. → Run a public #charlie-devin channel backed by a persistent file store and nightly dreaming consolidation: auto-triage feedback, ship trusted vulnerability version bumps (e.g., Node Brotli RCE), run Opus+Astra scrutinous PR reviews, and let non-technical teammates iterate on live previews directly in Slack. #workflow #agent-memory #code-review #automation
- [23:06](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=1386s) **AI coding agent lab needing a fast, low-cost, clean-lineage model (Cognition SWE-2 Flash)**: Sales and Slack/review workflows demanded a much faster, cheaper model with verified data lineage in a 2-week window. → Start from Thinking Machine's 276B sparse Inkling Small (clear data lineage), mid-train on proprietary Slack and bug-review data, then post-train—delivering SWE-2-comparable coding quality at 1/10 size and 3x speed. #local-models #model-choice #model-cost

## Quotes

- [4:48](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=288s) "I have basically taken myself out of the loop and I am no longer a meat proxy."
- [37:05](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=2225s) "your experience on what looks good as well as the data you have access to are way more important"
- [42:54](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=2574s) "you can't really trust any model right now... evaluation is probably like the biggest problem right now."
