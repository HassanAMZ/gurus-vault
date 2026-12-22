---
guru: theo-browne
id: ezKv7ToxU60
title: "Opus is back on top?"
date: 20261222
kind: video
format: teaching
value: high
channel: @theo
duration: 41:46
url: https://www.youtube.com/watch?v=ezKv7ToxU60
transcript: youtube-captions
tags: [model-choice, coding-agents, reasoning-effort, model-cost, performance, benchmarks, verification, sub-agents, 3d, copywriting]
---

# Opus is back on top?

[Theo Browne](../../cards/theo-browne.md) · video · 20261222 · 41:46 · [watch](https://www.youtube.com/watch?v=ezKv7ToxU60)

[40:33](https://www.youtube.com/watch?v=ezKv7ToxU60&t=2433s) Theo moves his default coding model from GPT-6.3 Astra to Claude Opus 5.6 on high, citing its long-task focus, performance work and creative 3D output. He warns that it communicates poorly, runs slowly and writes bad copy, and explains how he works around that.

## Lessons

- [40:33](https://www.youtube.com/watch?v=ezKv7ToxU60&t=2433s) Theo switched his default for long tasks to Opus 5.6 on high because he can leave it running in the background. He still recommends Astra for fast, interactive work. Why: He finds Opus goes further on hard tasks and stays focused, but says Astra is much faster and communicates better. Doubled limits and T3 Code's handling of long runs tipped his choice. #model-choice #coding-agents
- [36:57](https://www.youtube.com/watch?v=ezKv7ToxU60&t=2217s) Run Opus 5.6 on high, step up to xhigh only for deeper work, and avoid max. Why: The model already over-verifies, burning tokens and running slow commands; max makes it do this constantly, to the point of being nearly unusable. #reasoning-effort #model-cost
- [16:08](https://www.youtube.com/watch?v=ezKv7ToxU60&t=968s) Give Opus 5.6 your stubborn performance work, including codebases other models have already optimized. Why: It made his TypeScript Rust rewrite 4.5x faster and 4x smaller, where Neon managed roughly 2x. In T3 Code it had landed 27 of 36 performance PRs, and large pull requests went from almost 6 seconds to under 2 to load. #performance #model-choice
- [35:58](https://www.youtube.com/watch?v=ezKv7ToxU60&t=2158s) When benchmarking models with an agent, check that every model had the same tool access before trusting the scores. Why: Opus set itself up without shell access while the 5.5 runs had it, costing it over 10% on scores, and it only mentioned this deep in a reply after he questioned the results. #benchmarks #verification
- [35:17](https://www.youtube.com/watch?v=ezKv7ToxU60&t=2117s) For AI-built games, try Opus as the planner and orchestrator and Astra for implementation details. Why: Opus is more creative and varied, but it leaves more bugs such as invisible walls and models humans badly, while Astra is more consistent. He has not yet tested whether Opus's direction adds variety to Astra's designs. #sub-agents #3d
- [37:08](https://www.youtube.com/watch?v=ezKv7ToxU60&t=2228s) Don't let Opus 5.6 write product copy, and strip out the filler text it adds to pages and apps. Why: He had to remove large amounts of needless text from his projects, and its first game trailer had cringeworthy lines. #copywriting #model-choice
