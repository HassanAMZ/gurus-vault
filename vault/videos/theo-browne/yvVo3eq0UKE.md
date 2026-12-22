---
guru: theo-browne
id: yvVo3eq0UKE
title: "holy sh*t, they're back"
date: 20261211
kind: video
format: teaching
value: high
channel: @theo
duration: 22:56
url: https://www.youtube.com/watch?v=yvVo3eq0UKE
transcript: youtube-captions
tags: [coding-agents, prompting, model-capability, evals, model-choice, code-review, agent-harnesses, ui-design, svg, workflow, model-cost, token-efficiency, speed, migrations, model-quirks, performance, refactoring, trust]
---

# holy sh*t, they're back

[Theo Browne](../../cards/theo-browne.md) · video · 20261211 · 22:56 · [watch](https://www.youtube.com/watch?v=yvVo3eq0UKE)

Theo reviews OpenAI's GPT 6.3 Astra after early access and makes it his default coding model, saying it now takes over half his threads and will take 90%+. On his own benchmark of real T3 Code tasks it scored highest, cost about the same as Gemini Neon on a first pass and roughly half of Fable and Opus, and finished in about half Opus's time. He shows strong UI, SVG and 3D game output, and names its limits: plausible-but-wrong review findings and less willingness than Neon to chase performance or deletion targets.

## Lessons

- [3:03](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=183s) Expect frontier models to build large creative projects from one prompt plus short plain follow-ups (go deeper, more variety, scarier, better HDR lighting). Why: Most of his browser 3D game's intro came from a single prompt, and the rest from basic follow-ups. #coding-agents #prompting #model-capability
- [5:04](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=304s) Keep a private eval built from real pull requests and refresh it when models saturate it. Why: He updated his bench with new PRs after the 6.2 series beat it, and 6.3 Astra was the first model to win every task. #evals #model-choice
- [5:34](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=334s) Be careful using GPT 6.3 Astra as a reviewer of other models' work: it reports findings that sound plausible but aren't true or don't need action. Why: It caused death loops in his review setups, the same problem the 6.2 models had. #code-review #model-choice #agent-harnesses
- [7:06](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=426s) Theo made GPT 6.3 Astra his default for almost all threads, expecting 90%+ of his day-to-day usage. Why: It writes well, takes feedback on writing style, and is more coherent than earlier OpenAI models; it still struggles slightly on long runs. #model-choice #coding-agents
- [7:36](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=456s) Use GPT 6.3 Astra for UI, icons, SVGs, vectors and 3D graphics, and steer it away from repeated patterns such as numbered 1-2-3 sections and corner pills. Why: He calls it a generational jump in graphics and layouts, but it falls into a few patterns that are easy to steer out of. #ui-design #svg #model-choice
- [8:06](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=486s) When a model's output can't be shipped directly, use its screenshots as design references for other models to build against. Why: He couldn't ship Astra's early-access code, so he had other models design T3 Code UI against its screenshots. #ui-design #workflow
- [10:09](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=609s) Compare models by the cost of finishing real tasks, not by token price. Why: On Theo's own T3 Code tasks, Astra and Neon had similar first-pass costs despite different token prices. The captions are ambiguous about the exact Neon figure. #model-cost #token-efficiency #evals
- [11:12](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=672s) Score each model twice: once on its one-shot result, and again after it reviews feedback from the other models and decides what to apply (*One-shot vs after-feedback scoring*). Why: Opus got worse on average after taking feedback, while Fable, Neon and Astra mostly improved; with that second round Fable and Opus cost nearly double. #evals #code-review #model-choice
- [12:44](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=764s) Weigh time to finish work as a model metric: Astra finished all his tasks in 1 hour 27 minutes, under half the time of the next fastest (Opus 5.5). Why: Its speed comes from efficiency and better sense of how long commands such as large test suites take, not raw token speed. #model-choice #speed #coding-agents
- [14:15](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=855s) Agents can now port a large codebase between game engines in under an hour. Why: Astra ported his tens-of-thousands-of-lines game to a new engine in under an hour and to Godot in about 40 minutes, work that normally takes days. #coding-agents #migrations #model-capability
- [17:27](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=1047s) Write explicit negative instructions for a model's known quirks, because it repeats them even when asked for variety. Why: Astra kept adding bell-themed items to games until he explicitly said no bells. #prompting #model-quirks
- [20:30](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=1230s) Keep Gemini Neon for performance work and aggressive deletion targets. Why: Asked to delete 50% of T3 Code, Astra stopped under 10% while Neon reached 35%; Neon also chases benchmarks longer. #model-choice #performance #refactoring
- [21:32](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=1292s) Pick the model you trust to say code is ready to merge, and still have a second model look at big, hairy changes. Why: Astra became his most trusted model; GPT 6.2 and Sol never cleared that bar, Opus 5.5 did, Fable 5.2 partly, Neon did. #model-choice #trust #code-review

## Quotes

- [10:09](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=609s) "As always, token pricing is very different from real world use."
- [21:32](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=1292s) "Astra is my new most trusted model."
