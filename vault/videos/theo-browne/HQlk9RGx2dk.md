---
guru: theo-browne
id: HQlk9RGx2dk
title: "holy sh*t"
date: 20261120
kind: video
format: teaching
value: high
channel: @theo
duration: 32:29
url: https://www.youtube.com/watch?v=HQlk9RGx2dk
transcript: youtube-captions
tags: [model-choice, model-cost, developer-tools, agent-latency, model-evaluation, coding-agents, performance, agent-harnesses, debugging, typescript, product-planning, ai-products, instruction-following, code-verification]
---

# holy sh*t

[Theo Browne](../../cards/theo-browne.md) · video · 20261120 · 32:29 · [watch](https://www.youtube.com/watch?v=HQlk9RGx2dk)

Theo reviews Gemini 4 Neon after two days of intensive coding-agent use, arguing that its ability to stay focused, explain itself clearly, and finish difficult work matters more than benchmark rankings. He demonstrates infrastructure debugging, agent-harness troubleshooting, feature planning, and TypeScript tooling optimization, while noting remaining factual errors, weak 3D output, and integration problems.

## Lessons

- [4:36](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=276s) Evaluate Neon as a lower-cost coding option at $3 per million input tokens and $15 per million output tokens. Why: Theo calls it meaningfully cheaper than Opus; he also reports $0.15 per million cached input tokens, while warning that Google's cache hit rates still lag competitors. #model-choice #model-cost
- [7:39](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=459s) Measure time to first token alongside generation speed when evaluating an interactive agent. Why: A model's tokens-per-second rate does not remove the frustration of waiting 30 seconds before output begins. #developer-tools #agent-latency
- [8:10](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=490s) Test debugging models on unresolved incidents where they must identify and quantify the actual bottleneck. Why: On his existing VPS disk-speed investigation, Neon identified a filesystem configuration intended for spinning disks and attributed 3.8 seconds of a 6.3-second gap to it. #model-evaluation #coding-agents #performance
- [12:13](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=733s) Judge setup agents by verified end-to-end completion, including notifying the workflow that depends on the setup. Why: Neon configured his Windows machine, added the integration to T3 Code, verified availability, and notified the specified thread rather than merely installing software. #coding-agents #agent-harnesses #developer-tools
- [13:44](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=824s) When an agent appears to stop without delivering an artifact, inspect the harness's tool-output handling before blaming the model. Why: Neon found that T3 Code's adapter had dropped the HTML output, delivered screenshots as a workaround, and later produced a requested fix. #agent-harnesses #debugging #coding-agents
- [16:17](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=977s) Evaluate coherence separately from raw capability: readability, instruction understanding, task focus, completion, and long-running collaboration all matter (*Capability–coherency framing*). Why: Theo argues that coherent agents do more than sound pleasant; they retain their objective during extended work and coordinate more effectively. #model-choice #model-evaluation #coding-agents
- [17:50](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1070s) Treat performance requirements as simultaneous acceptance criteria so an agent cannot satisfy package size by sacrificing runtime. Why: His earlier agent made a TypeScript tool 46% smaller but 56% slower despite being asked to improve both, then spent four more days without a usable speed improvement. #coding-agents #performance #typescript
- [18:52](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1132s) Compare optimization agents from the same code baseline and report workload-specific results rather than a single headline speedup. Why: Starting from the same public version, Neon reportedly cut the binary from 47.44 MB to 7.97 MB in under 10 hours; gains varied from roughly 1.5× overall to up to 20× in warm-start environments. #model-evaluation #performance #typescript
- [20:28](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1228s) Plan a feature by first writing the public announcement you want customers to read, then work backward to implementation (*Working backwards*). Why: Theo learned this approach at Amazon and uses it to clarify how a feature should be understood publicly instead of starting with an implementation checklist. #product-planning #ai-products
- [21:28](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1288s) Test whether an agent can follow a requested deliverable while selectively overriding a skill's defaults. Why: His prompt required a published HTML feature plan while ignoring the publishing skill's visual guidelines; other models often answered the opening question or retained the unwanted styling. #coding-agents #agent-harnesses #instruction-following
- [23:29](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1409s) Verify repository explanations independently, even when the same model produces strong implementation results. Why: Neon made 10 incorrect claims out of 72 in his architecture analysis, yet delivered his strongest optimization result; explanatory accuracy and implementation success diverged. #model-evaluation #code-verification #coding-agents
- [26:01](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1561s) Choose evaluation tasks that resemble your actual development work rather than letting flashy 3D demos dominate model selection. Why: Theo found Neon weak at 3D generation but unusually effective in day-to-day coding, making that demo a poor proxy for his needs. #model-choice #model-evaluation
- [30:40](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1840s) For the Anti-gravity integration in T3 Code at the time of this review, use the nightly build to receive current adapter fixes. Why: Theo says his team was shipping integration fixes constantly to improve the experience with Neon. #agent-harnesses #developer-tools

## Quotes

- [16:17](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=977s) "It understands me better. It completes work better."
- [23:59](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1439s) "So whether or not it is hallucinating about the repo, it is delivering."
- [31:11](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=1871s) "The new frontier is coherency."
