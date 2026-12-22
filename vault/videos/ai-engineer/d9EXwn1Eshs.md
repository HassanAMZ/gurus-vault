---
guru: ai-engineer
id: d9EXwn1Eshs
title: "Hands-on Gitar: An AI Code Verification Agent for Your CI — Taylor Luttrell-Williams, Sonar"
date: 20261216
kind: video
format: teaching
value: medium
channel: @aiDotEngineer
duration: 44:22
url: https://www.youtube.com/watch?v=d9EXwn1Eshs
transcript: youtube-captions
tags: [code-review, ci, verification, security, testing, agents-md]
---

# Hands-on Gitar: An AI Code Verification Agent for Your CI — Taylor Luttrell-Williams, Sonar

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261216 · 44:22 · [watch](https://www.youtube.com/watch?v=d9EXwn1Eshs)

Taylor Luttrell-Williams (Sonar) leads a hands-on workshop with Gitar, an AI code-verification agent for CI, showing how repo-checked business-logic docs, conditional trigger rules, automated CI failure diagnosis/fixing, and cross-repo/cross-PR analysis reduce review bottlenecks without drowning teams in false positives.

## Lessons

- [5:20](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=320s) High-volume agent coding creates review queues and business-logic incidents that require automated CI verification and fixing, not just passive review comments. Why: Taylor Luttrell-Williams (Sonar) shows agents generate PRs faster than humans can inspect and often violate implicit product conventions, so CI verification must diagnose real vs flaky failures and iterate on fixes until tests pass. #code-review #ci #verification
- [6:54](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=414s) Tune AI code-review agents aggressively for signal-to-noise because every false positive burns tokens and risks unintended regressions. Why: Separating real breakages from flaky/infrastructure noise and suppressing low-signal comments improves fix acceptance and lowers token spend. #code-review #ci #verification
- [18:12](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=1092s) Pair probabilistic AI code review with deterministic rule-based static analysis rather than replacing one with the other. Why: Deterministic SAST/SonarQube rules and probabilistic LLM intent checks catch complementary bug classes. #code-review #security #testing
- [24:30](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=1470s) Commit business invariants and conditional PR-check rules into the repo so CI reviewers catch intent violations that pass unit tests. Why: Gitar uses repo-checked review docs (e.g., all-in ticket pricing rules) and if-X-then-Y trigger rules (posting a price display audit table whenever pricing code changes) to enforce conventions that otherwise live only in senior engineers' heads. #code-review #agents-md #verification
- [40:14](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=2414s) Extend CI verification beyond single diffs to ticket validation, cross-repo dependency graphs, and cross-PR conflict detection. Why: As coding agents expand change velocity, two in-flight PRs that each pass CI in isolation increasingly break one another when merged together or break downstream repos. #code-review #ci #testing

## Quotes

- [8:58](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=538s) "every false positive is a token spent and risks an unintended change as well."
