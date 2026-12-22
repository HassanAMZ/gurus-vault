---
guru: theo-browne
id: DbWL6Zs2j_g
title: "Meta just caught up with Anthropic"
date: 20261013
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 38:02
url: https://www.youtube.com/watch?v=DbWL6Zs2j_g
transcript: youtube-captions
tags: [model-cost, model-choice, ai-products, usage-limits, coding-agents, developer-tools, agent-harnesses]
---

# Meta just caught up with Anthropic

[Theo Browne](../../cards/theo-browne.md) · video · 20261013 · 38:02 · [watch](https://www.youtube.com/watch?v=DbWL6Zs2j_g)

Theo reviews Meta's new Muse Wonder and Muse Wonder Full. He finds the Full version close to frontier models for real coding work. It is fast, token-efficient, rarely makes dumb mistakes, orchestrates sub-agents well and writes readable reports, but it is weak at UI and 3D. The cheaper API-only standard version is much worse. He shows how he compares models head to head with blind judges, cross-review and audit tasks, and why he still keeps Claude/Opus for hard work.

## Lessons

- [3:33](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=213s) Be wary of a release where the best variant is subscription-only with no API price: you cannot do price-versus-performance on it. Why: Muse Wonder Full is only in the Muse Code subscription, and the benchmark wins were shown for that version, so its cost-efficiency cannot be measured. #model-cost #model-choice #ai-products
- [4:34](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=274s) The standard API model costs $4 per million input tokens, $20 per million output and $0.20 for cache reads, slightly under Opus, so the Full version will likely cost more than Opus. Why: The cheap tier is the smaller, weaker model, so the stronger one will probably be priced above it. He says he would not pay Opus-plus prices for it. #model-cost #model-choice
- [7:09](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=429s) Don't expect skills like 3D or computer use to come from general intelligence. Labs add them in post-training with task-specific environments. Why: He saw 3D jumps across labs after one external 3D training environment appeared. Opus 5.5 beats the bigger Fable 5.1 at 3D despite similar overall smarts. #model-choice #ai-products
- [8:39](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=519s) For the best AI value per dollar, he picks the $200 Claude plan over local GPUs, budget plans from Chinese labs, or paying per token on OpenRouter. Why: In his view the subsidized Claude subscription gives far more usage for the money than any alternative. #usage-limits #model-cost #coding-agents
- [9:09](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=549s) Treat odd benchmarks as behavior probes, not rankings. RL post-training can lower scores on niche tasks. Why: On SkateBench, Opus 5 Max scored 84% but Opus 5.5 Max only 79%. Only Gemini models (96%) and now Muse Wonder Full (95%) broke 90%. #model-choice #developer-tools
- [10:42](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=642s) Pick models per task. Don't use Muse for frontend UI or 3D work; use Claude when you need one all-rounder from kernels to UI to games. Why: Muse produced sloppy, Sonnet-3.7-style UIs and poor Blender models. Meta itself lists visual and spatial reasoning as a known limitation. #model-choice #coding-agents
- [12:44](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=764s) Shape a model's output style in your agent instructions file: ask for short, easy-to-read answers, varied sentence length and simplified technical English. Why: When he removed those lines, Muse became noticeably more verbose. With them, it was immediately his favorite model to talk to. #agent-harnesses #coding-agents #developer-tools
- [14:15](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=855s) Compare two models on your own work: run each task on both and have a blind judge panel score the results. Why: All three blind judges picked Opus, 41 vs 30 out of 50, on one task. Muse produced more work, faster, and was a strong reviewer. #model-choice #coding-agents #agent-harnesses
- [15:17](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=917s) Have two models draft plans separately, then let them confer. The merged plan often beats either one alone. Why: When Muse and Opus talked to each other, they often agreed to use Muse's plan as the base with Opus's feedback added. #agent-harnesses #coding-agents
- [15:48](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=948s) Give the fast, cheaper model the bulk work (fixes, standard library, fuzzing, reviews) and the strongest model the parts where a wrong design is costly. Have each review the other's output. Why: This was the split Opus itself concluded on after 115+ agents on his compiler project. Every review was turned into fixes. #coding-agents #agent-harnesses #model-cost
- [16:50](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1010s) Brief sub-agents tightly: state the scope, require them to read the actual code behind every claim, treat search hits only as candidates, forbid citing unopened files, and forbid edits. Why: That is the sub-agent prompt Muse wrote for itself. He says it makes the model a strong orchestrator of itself and other models. #agent-harnesses #coding-agents
- [19:27](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1167s) Rate models on two separate axes, how smart they are and how often they do dumb things. A lower ceiling can be worth a much lower dumbness rate (*smart vs dumb axes*). Why: His scores: Opus about 10/10 smart and 3/10 dumb, Muse 8-9 smart and 1-2 dumb, Astra very smart but 10/10 dumb. #model-choice #coding-agents
- [19:58](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1198s) For agents running unattended, value a high floor. A model that never deletes the wrong folder or breaks its own state is safer for long tasks. Why: In 4-5 days of pushing Muse, he had fewer dumb incidents than in 30 minutes with OpenAI's Soul and Astra. #coding-agents #model-choice
- [23:34](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1414s) When triaging a bug, have the agent check for existing open PRs before writing a fix. Merging a small existing fix can beat a new one. Why: Muse found a one-line fix someone else had already filed. Opus and Soul each wrote their own, and Soul's fix was wrong. #coding-agents #developer-tools
- [25:05](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1505s) Don't judge a model family by its cheap API variant. The standard Muse Wonder scored over 30% worse than Full on architecture audits. Why: Many negative demos online came from plugging the API version into existing tools, where it performs badly. #model-choice #model-cost
- [26:06](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1566s) Sanity-check your homemade benchmarks. If a smaller model beats its bigger sibling, the bench may be flawed. Why: Sonnet 5.5 outscoring Opus 5.5 on his Lakebed audit made him doubt that test. #model-choice #developer-tools
- [26:36](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1596s) Count time-to-result as a cost. Muse Wonder Full finished audits in about 16-17 minutes, about half of Soul and far under Opus, while Sonnet took 80 minutes. Why: On TS Rust it scored close to Fable 5.1 while taking 10+ fewer minutes than several rivals. #model-cost #coding-agents #model-choice
- [28:08](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1688s) Without a price, compare token efficiency instead. Muse used about 54K tokens per task and fewer tokens than Opus 5.5 at near-identical scores. Why: Both Muse variants used almost the same tokens per task. Opus, Fable and Sonnet used much more. #model-cost #model-choice
- [29:39](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1779s) Choose PR reviewers by their profile. Opus finds the most but adds nits; Soul finds few with no nits. If Soul is your only reviewer, add another model. Why: On 8 PRs, Opus made 23 findings (21 valid, 8 nits) and Soul 9 findings (7 valid). Muse made 16, with 5 novel. #coding-agents #developer-tools #model-choice
- [30:09](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1809s) If you can afford only one reviewer model, pick the one whose findings overlap most with the others. Why: Muse caught most of what the other models found, plus a token-revocation bug Opus missed, though its unique findings were mostly low severity. #coding-agents #model-choice
- [32:41](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1961s) For prioritization audits, add a critic agent that tries to disprove the top claims, then re-check the key counts before acting. Why: Muse's roadmap used 10 research agents plus one critic and re-ran the GitHub counts. The result was a P0/P1/P2 plan with sizes and concrete numbers. #agent-harnesses #coding-agents #ai-products
- [35:15](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=2115s) When an issue is rare but severe, such as data loss or billing after cancel, reproduce it on the latest build before ranking it. Why: Muse flagged those issues as low count, high severity and thin evidence, and recommended a one-week repro screen. He called it a fair call. #ai-products #developer-tools
- [35:46](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=2146s) A workable daily setup is a fast, low-dumbness model as the main driver that calls Opus to double-check hard work. Why: He accepts slightly less capability for a higher floor and more readable output, and still brings in Opus for the hairy parts. #model-choice #coding-agents #agent-harnesses
- [36:16](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=2176s) Don't drop a proven subscription for a new model until its price and usage limits are known. Why: Muse subscription limits and subsidies are unknown, and he expects the plan may prove too limiting. #usage-limits #model-cost
- [37:17](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=2237s) Expect a third competitive frontier lab to push prices down and quality up across all vendors. Why: Anthropic and OpenAI improved sharply in both intelligence and cost once they had to compete. #model-cost #ai-products

## Quotes

- [12:14](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=734s) "I'm saying it's a different flavor of slop."
- [19:27](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1167s) "Astra is really smart and really dumb."
- [24:04](https://www.youtube.com/watch?v=DbWL6Zs2j_g&t=1444s) "I don't think any benchmark's going to measure this properly."
