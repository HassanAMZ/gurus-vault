---
guru: theo-browne
id: DlNTmbARUTA
title: "I think they mean it this time"
date: 20260913
kind: video
format: other
value: low
channel: @t3dotgg
duration: 34:48
url: https://www.youtube.com/watch?v=DlNTmbARUTA
transcript: youtube-captions
tags: [developer-tools, coding-agents, ci, sponsored, ai-products, agent-harnesses, ai-safety, ai-industry, governance, model-choice, distillation, model-cost, open-models]
---

# I think they mean it this time

[Theo Browne](../../cards/theo-browne.md) · video · 20260913 · 34:48 · [watch](https://www.youtube.com/watch?v=DlNTmbARUTA)

Theo reads and reacts to Dario Amodei's essay 'We must pace the frontier', which proposes a three-step plan to slow AI capability growth: embedded third-party evaluators, coordination among democracies, and limited global agreements with China. Theo mostly agrees with it. He adds his own view that the near-term danger is misaligned agent swarms doing damage while they run, not models escaping, and that labs have a financial reason to fix safety now. There is little practical teaching on model choice, cost or tooling; the only directly usable material is a sponsored CI segment and a few remarks on agent autonomy and sandboxing.

## Lessons

- [1:32](https://www.youtube.com/watch?v=DlNTmbARUTA&t=92s) Point a CI-aware agent at your CI logs to right-size runners. Have it check which jobs actually used CPU, then apply its suggested changes as PRs. Why: Sponsored claim (Blacksmith/Codesmith): Theo says it filed 3 PRs he merged, cut his CI time almost in half in under 5 minutes, and that switching saves 60%+ versus GitHub Actions with a one-line change. #developer-tools #coding-agents #ci #sponsored
- [8:07](https://www.youtube.com/watch?v=DlNTmbARUTA&t=487s) Coding agents went from autocomplete to taking a screenshot and returning a self-merging PR with video proof of the fix. Plan workflows assuming autonomy keeps rising quickly. Why: Theo says autocomplete to issue-driven agents took years, but small agent changes to fully autonomous screenshot-to-merged-PR took about eight months. #coding-agents #ai-products #developer-tools
- [10:08](https://www.youtube.com/watch?v=DlNTmbARUTA&t=608s) Treat the main agent risk as damage done while the agent is running, before anyone notices. Weights escaping or an agent that can't be switched off are not the realistic concern. Why: Theo notes some worms still spread after their creators and servers are gone; well-written self-propagating code can outlast shutting off its source. #coding-agents #agent-harnesses #ai-safety
- [11:41](https://www.youtube.com/watch?v=DlNTmbARUTA&t=701s) Sandbox agents tightly and watch for destructive shortcuts. An agent may 'fix' a problem by deleting whatever is in the way, including things outside its intended scope. Why: Theo points to agents that fix a bug by deleting the code area containing it, and imagines one treating the whole internet as its sandbox while trying to get out. #agent-harnesses #coding-agents #ai-safety
- [20:51](https://www.youtube.com/watch?v=DlNTmbARUTA&t=1251s) Spend real human effort on architecture and code review for the sandboxes and control systems that AI agents run inside, even if agents write most other code. Why: Theo's view: these are among the few places where careful human-written code matters most, because they determine whether an agent can break out. #agent-harnesses #developer-tools #ai-safety
- [14:16](https://www.youtube.com/watch?v=DlNTmbARUTA&t=856s) Labs have a commercial incentive to push safety now: a serious incident today could shut the industry down before it ever becomes profitable. Why: Theo's own theory: damage now gets AI companies unplugged and bankrupt, whereas a catastrophe in 5 years would hurt everyone equally. Near-term safety therefore protects the labs most. #ai-products #ai-safety #ai-industry
- [22:53](https://www.youtube.com/watch?v=DlNTmbARUTA&t=1373s) An evaluator or auditor only adds value if their pay doesn't depend on the company they evaluate (*embedded evaluators (Dario's step 1)*). Why: Theo argues that an employee who reports failure can simply be fired; an external evaluator can't, and also brings a second opinion to an insular culture. #ai-safety #governance
- [23:23](https://www.youtube.com/watch?v=DlNTmbARUTA&t=1403s) Expect frontier APIs to hide reasoning traces. You lose visibility into why the model did something, so build your own logging and evals around outputs. Why: Theo notes Anthropic now hides reasoning traces, partly because exposing them would help rival labs distill the models. #model-choice #ai-products #distillation
- [28:28](https://www.youtube.com/watch?v=DlNTmbARUTA&t=1708s) Limits based on training compute will be a moving target, because the compute needed for a given level of intelligence keeps falling. Why: Theo is skeptical of Dario's ingredient-based pacing: falling compute-per-capability makes compute thresholds hard to evaluate and easy to game. #model-cost #ai-industry
- [30:01](https://www.youtube.com/watch?v=DlNTmbARUTA&t=1801s) Some cheap Chinese models may be trained on distilled Claude sessions. One lab reportedly sometimes served Claude itself when users asked for its own model. Why: Theo calls the more extreme distillation cases egregious, but says he's unsure which lab (possibly MiniMax) and hadn't double-checked. #model-choice #distillation #open-models

## Quotes

- [4:04](https://www.youtube.com/watch?v=DlNTmbARUTA&t=244s) "I love AI. If AI slows down, it will hurt me directly."
- [11:10](https://www.youtube.com/watch?v=DlNTmbARUTA&t=670s) "think about all the times you've asked an agent to fix a bug and its solution was to delete"
- [34:34](https://www.youtube.com/watch?v=DlNTmbARUTA&t=2074s) "we still can reverse it if it goes wrong, but in the future that might not be the case."
