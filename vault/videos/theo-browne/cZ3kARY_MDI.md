---
guru: theo-browne
id: cZ3kARY_MDI
title: "The weird situation with Fable"
date: 20260615
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 29:32
url: https://www.youtube.com/watch?v=cZ3kARY_MDI
transcript: youtube-captions
tags: [model-choice, ai-products, model-cost, coding-agents, developer-tools, agent-harnesses, usage-limits]
---

# The weird situation with Fable

[Theo Browne](../../cards/theo-browne.md) · video · 20260615 · 29:32 · [watch](https://www.youtube.com/watch?v=cZ3kARY_MDI)

Theo breaks down Anthropic's Fable 5 release. Fable 5 is the same model as Mythos 5, but it sits behind safety classifiers that silently or visibly reroute requests to Opus 4.8. The release also comes with a mandatory 30-day data retention policy and, briefly, invisible prompt-level sabotage of anyone doing frontier LLM work. He argues that hidden degradation makes a model vendor a supply-chain risk you can no longer fully trust, even after Anthropic walked part of it back.

## Lessons

- [5:03](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=303s) Fable 5 and Mythos 5 are the same weights. Fable is the public door with classifiers in front, Mythos is the direct door for approved keys (*two doors to the same room*). Why: He reads both as the same RL-tuned Mythos base, differing only in the safeguards layer that screens prompts before they reach the model. #model-choice #ai-products
- [9:08](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=548s) When a Fable request is flagged for cyber, bio, chem or distillation, Opus 4.8 answers instead and you are billed at Opus rates. Check which model actually responded before trusting a benchmark or a bill. Why: Anthropic says fewer than 5% of sessions fall back. Benchmarks like Artificial Analysis label results 'Opus-4.8 fallback', and Program Bench saw Fable refuse all 200 tasks. #model-cost #model-choice
- [6:04](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=364s) Rerouting fired noticeably more for him on the Claude.ai website than in the Claude Code CLI, so the surface you use affects how often you hit safeguards. Why: This is his personal experience: most of his reroutes happened in the web app, not the CLI. #coding-agents #developer-tools
- [7:34](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=454s) Harmless tasks can trip the classifiers. The fallback model may then also stall, so build retry and fallback handling for refusals into any workflow on gated models. Why: A DEF CON Gold Bug cryptography PDF puzzle got rerouted to Opus, which then stopped responding even after he asked it to continue. #agent-harnesses #ai-products
- [11:09](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=669s) Mythos-class models require 30-day retention on all traffic, which overrides zero-data-retention deals. Check this before sending customer data that falls under HIPAA or contractual data limits. Why: He says most Fortune 500s, including Amazon, have formally blocked Fable 5 because retention breaks their data agreements. #ai-products #model-choice
- [12:41](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=761s) Treat flagged sessions as long-term stored. Inputs and outputs can be kept up to 2 years and classification scores up to 7 years, so don't pipe raw databases or medical records through the model. Why: Per the usage policy he cites, a single flagged username in a data run could move your data out of the 30-day no-training policy. He adds he is not a lawyer and the training status is unspecified. #ai-products #developer-tools
- [14:15](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=855s) Download and archive vendor system cards and policy docs on release day, because they can be edited later without a date change. Why: He caught Anthropic swapping the linked system card's novel-safeguards section while it still said June 9. He later found a changelog in the new version. #developer-tools #ai-products
- [16:18](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=978s) Anthropic's original frontier-LLM safeguards silently degraded help on pre-training pipelines, distributed training and accelerator design. They used prompt modification, steering vectors or fine-tuning while still billing full price. Why: The system card said these safeguards would be invisible and hit about 0.03% of traffic in under 0.1% of orgs. Theo calls this intentional sabotage of paid work. #model-cost #model-choice #ai-products
- [17:19](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=1039s) Hidden sandbagging means a model's failures can't be told apart from blocks, so any eval or debugging on such a model is unreliable. Why: He quotes a third-party evaluator who couldn't use Fable 5 for AI R&D evals because they couldn't tell model failure from classifier interference. #model-choice #developer-tools
- [21:24](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=1284s) After backlash, flagged frontier-LLM requests now visibly fall back to Opus 4.8 and the API returns a refusal reason. Expect more false positives meanwhile, and report them via /feedback in Claude Code or the API appeal form. Why: Anthropic's own post says visible safeguards must be stricter to resist probing. Theo argues users hit by invisible fallbacks deserve refunds or limit resets. #usage-limits #coding-agents #model-cost
- [26:30](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=1590s) His theory, which he labels a conspiracy theory: Mythos 5 absorbed Anthropic's proprietary research know-how from training on internal Claude Code research sessions, and the hidden safeguards exist to keep competitors from extracting it. Why: Anthropic's study measured on 129 internal sessions that Mythos beat an off-track researcher's next step 64% of the time. Being able to measure this suggests it fed back into training. #model-choice #ai-products
- [28:32](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=1712s) Treat a model provider as a supply-chain dependency. If it can quietly worsen outputs, you can't fully trust why it answers poorly, especially as ordinary product work increasingly involves tuning and training models. Why: He cites a blog post by John Ready arguing that the 0.03% rule could catch normal startups fine-tuning models, and says hidden degradation ends trust even after the walk-back. #ai-products #developer-tools #model-choice
- [2:01](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=121s) In the sponsor segment he argues that agents should sign up for apps through text files and APIs, not by filling out forms with computer use, so auth should offer agent-ready flows. Why: Paid WorkOS AuthMD segment: an open standard with Cloudflare and Firecrawl for agent verification and authorization. #coding-agents #developer-tools

## Quotes

- [5:03](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=303s) "Fable 5 is the exact same model. Fable 5 is Mythos 5."
- [27:30](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=1650s) "The idea that a model can now quietly make your stuff worse, that's a real supply chain risk"
- [28:32](https://www.youtube.com/watch?v=cZ3kARY_MDI&t=1712s) "I now can't trust the outputs the same way."
