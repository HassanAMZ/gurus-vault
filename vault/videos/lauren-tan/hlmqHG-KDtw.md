---
guru: lauren-tan
id: hlmqHG-KDtw
title: "why your AI code is slop (and how to fix it)"
date: 20261117
kind: video
format: teaching
value: high
channel: @laurentanpoteto
duration: 17:31
url: https://www.youtube.com/watch?v=hlmqHG-KDtw
transcript: youtube-captions
tags: [technical-debt, codebase-quality, react, api-design, lint-rules, architecture, electron, dependencies, code-comments, root-cause, verification, feature-map, runtime-testing, formal-verification, property-based-testing, software-factory, automation, agent-loops]
---

# why your AI code is slop (and how to fix it)

[Lauren Tan (@poteto)](../../cards/lauren-tan.md) · video · 20261117 · 17:31 · [watch](https://www.youtube.com/watch?v=hlmqHG-KDtw)

[4:15](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=255s) Lauren Tan explains how to make agent-written code trustworthy by investing first in the codebase, then static checks, then verification, with prose instructions last. She uses her team's desktop app as evidence, reporting 11,000 pull requests in a month with about half a percent reverted.

## Lessons

- [4:15](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=255s) Clean up workarounds, deprecated code and anti-patterns already in the codebase, and add a lint rule to stop new occurrences. Why: The codebase is one of an agent's largest inputs, so the next agent copies tech debt as if it were the established pattern. #technical-debt #codebase-quality
- [5:17](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=317s) Ban APIs that take a lot of nuance to use well from product code, and allow them only inside a few framework internals. Her team does this with React's useEffect. Why: Agents handle nuanced APIs badly, and the ban eliminated that class of problem from code review. #react #api-design #lint-rules
- [6:03](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=363s) Encode architectural boundaries in directory names and block forbidden imports with a dependency analyzer and lint rules, as her team does for Electron main and renderer code. Why: Agents often imported main-thread code into the renderer, causing long tasks and jank. #architecture #electron #dependencies
- [8:13](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=493s) Ban nearly all code comments if agents use them to excuse quick fixes, and write lint errors that direct the agent to the root cause. Why: Comments go stale and cannot be enforced. In an earlier app, agents justified timer workarounds in comments while the timers spread and hurt performance. #code-comments #lint-rules #root-cause
- [9:58](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=598s) Let agents run the app with real debugging tools, a feature map written from the user's point of view, and a reusable, testable CLI driver. Then review the resulting videos, screenshots and diagrams. Why: The map gives people and agents a shared vocabulary so agents do not guess, and reusing the CLI cuts token usage. #verification #feature-map #runtime-testing
- [10:47](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=647s) Layer formal and property-based checks onto runtime verification for difficult behavior. Her team model-checks cross-device notification flows in TLA+, uses Lean for virtualization algorithms, and tries property-based testing on UIs. Why: These methods have already found bugs, and agents make them far cheaper to use, though she says formal verification is no silver bullet. #formal-verification #property-based-testing
- [15:09](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=909s) Strengthen the codebase and verification before automating an outer loop of agents. Only then add steps such as fuzzing each release and auto-merging fixes. Why: Automating an inner loop that produces slop creates more slop and burns more tokens. #software-factory #automation #agent-loops

## Quotes

- [15:33](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=933s) "if your inner coding loop produces slop, then automating that loop just produces more slop"
