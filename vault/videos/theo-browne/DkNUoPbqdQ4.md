---
guru: theo-browne
id: DkNUoPbqdQ4
title: "Your prompts should feel delusional"
date: 20261205
kind: video
format: teaching
value: high
channel: @theo
duration: 23:39
url: https://www.youtube.com/watch?v=DkNUoPbqdQ4
transcript: youtube-captions
tags: [prompting, coding-agents, ambition, testing, sub-agents, agent-harnesses, verification, developer-tools, evals, agent-workflow, performance, code-review, measurement, data, model-choice, pull-requests, code-quality, judgment]
---

# Your prompts should feel delusional

[Theo Browne](../../cards/theo-browne.md) · video · 20261205 · 23:39 · [watch](https://www.youtube.com/watch?v=DkNUoPbqdQ4)

Building on a tweet saying prompts should feel a little delusional, Theo shows how he sets agents bold, measurable goals that seem impossible: purge half the tests, cut thread load data 80%, halve a binary, make app resume 50%+ faster. He explains what makes these work: agents that can verify their own work, a benchmark for the exact problem, evals built from past failures, and wording that grants permission to be bold. Even an unmergeable exploratory PR is useful as proof for another model to rebuild small.

## Lessons

- [0:30](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=30s) Give agents goals that feel a little delusional, such as 100x faster, delete half the codebase without breaking anything, or turn every past bug into a property test (*Delusional prompts*). Why: Agents will now work long and hard on such goals, and enough of his absurd prompts shipped to prove it. #prompting #coding-agents #ambition
- [3:36](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=216s) Start bold prompting on low-risk targets such as purging low-signal tests, then lean in as it works. Why: A swarm of Haiku 5.5 sub-agents opened a PR in under 2 hours deleting about 260,000 lines of tests; tests don't affect users and can be reverted. #testing #prompting #sub-agents
- [4:06](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=246s) Spell out in the prompt what to cut and the outcome you expect: slow, timer-based, basic DOM or type-duplicating tests, and a PR with faster, less flaky runs. Why: Naming categories and the finish line let the swarm work without coming back to him. #prompting #testing
- [5:39](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=339s) Before bold work, give agents everything they need to verify it: run the app, click through it, and use realistic data. Why: Most people give agents a few commands and no way to check their work, so they can't safely run long. #agent-harnesses #verification #developer-tools
- [6:10](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=370s) Ask the agent what it is missing when it tries to verify its work, and have it review your own thread history. Why: The agent can tell you which tools and setup would let it test end to end. #agent-harnesses #verification
- [6:42](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=402s) Turn agent failures into evals: collect examples, have an agent find similar ones across your history, build fake threads from them, and test changes until the problem goes away (*Failures to evals*). Why: He has built many T3 Code evals this way, and it lets agents run longer and unblock themselves. #evals #agent-workflow
- [7:44](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=464s) Set a hard numeric target with a budget (for example under 300 KB to open the app) and let a review council both propose and approve the cuts. Why: Opus cut thread load data 85%, from 8.5 MB to 1.2 MB across seven real threads, in about 90 minutes. #performance #prompting #code-review
- [9:46](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=586s) Let agents copy real production-like data into a test database so benchmarks reflect real use. Why: T3 Code contributors' own databases feed the dev loop, so the agent measured actual threads. #testing #measurement #data
- [10:17](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=617s) When one model stalls on an optimization, try another; different models find different opportunities. Why: On his TypeScript-in-Rust port GPT-6.2 failed, Opus and Fable progressed, and Neon dominated. #model-choice #performance
- [11:49](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=709s) Use a /goal style instruction to keep a model working until conditions are met, especially Gemini. Why: Gemini tends to stop early and benefits most; Anthropic models need it less, and OpenAI models fall apart after an hour anyway. #agent-harnesses #prompting #model-choice
- [13:53](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=833s) Make the agent build a benchmark for the exact problem first; agents will work indefinitely toward a goal they can check. Why: Fable failed at faster app resume because it measured only cold launch, not the reopen-after-sleep he complained about; Neon measured it and got 86% faster. #measurement #performance #verification
- [16:29](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=989s) Treat a huge exploratory PR as proof, then have another model extract the biggest wins into small PRs. Why: Neon's 36,000-line PR wasn't mergeable, but Fable turned its key idea into about 300 lines that made warm resume 68% faster. #pull-requests #agent-workflow #code-quality
- [18:00](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=1080s) Nudge models that something bold is allowed with words like 'be bold', 'we can do our own thing', 'don't be scared of boiling the ocean'. Why: Models are trained on a world where big rewrites didn't make sense for a team to maintain; agents can now maintain them overnight. #prompting #ambition
- [22:06](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=1326s) Stay lucid: ask the agent how insane an idea is before pitching it, and cut scope when it shows real trade-offs. Why: His history review scored him 7.5 rather than 10 because he checks himself and his bold prompts keep shipping. #prompting #judgment

## Quotes

- [0:30](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=30s) "Your prompts should feel a little delusional."
- [23:06](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=1386s) "it is irresponsible of us to not take more advantage of it."
