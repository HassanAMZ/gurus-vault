---
guru: theo-browne
id: U3uX115I9sY
title: "Oh no (the new Grok model is good)"
date: 20260709
kind: video
format: other
value: high
channel: @t3dotgg
duration: 24:43
url: https://www.youtube.com/watch?v=U3uX115I9sY
transcript: youtube-captions
tags: [model-choice, benchmarks, coding-agents, usage-limits, model-cost, developer-tools, context-window, security, prompting, agent-harnesses, typescript, 3d]
---

# Oh no (the new Grok model is good)

[Theo Browne](../../cards/theo-browne.md) · video · 20260709 · 24:43 · [watch](https://www.youtube.com/watch?v=U3uX115I9sY)

Theo reviews Grok 4.5, built by SpaceX xAI with Cursor, after about 24 hours of real use. His view is that it is a fast, very token-efficient, cheap coding model that is close to frontier level and makes a strong default for everyday coding. It still falls short of Fable 5 and GPT-5.6 on thoroughness and on orchestrating sub-agents. He compares benchmarks against cost per task and contrasts both with how the model feels on real multi-PR work and 3D game generation.

## Lessons

- [0:32](https://www.youtube.com/watch?v=U3uX115I9sY&t=32s) Use aggregate indexes like the Artificial Analysis code index and agent-realistic benches like DeepSWE to judge coding models. Ignore SWE-Bench and SWE-Bench Pro. Why: He says DeepSWE reflects how agent work actually happens and calls SWE-Bench a bad benchmark. #model-choice #benchmarks #coding-agents
- [6:08](https://www.youtube.com/watch?v=U3uX115I9sY&t=368s) Flat-rate lab subscriptions are heavily subsidized. Tools like Cursor struggle to match them for individuals but win enterprise, where API rates apply. Why: By his account, a $200 OpenAI plan can yield up to about $14,000 of inference, while enterprises usually pay unsubsidized API rates. #usage-limits #model-cost #developer-tools
- [8:41](https://www.youtube.com/watch?v=U3uX115I9sY&t=521s) Treat a vendor's own benchmark skeptically when the model may have trained on that vendor's data. Why: Cursor disclosed that an earlier snapshot of its codebase leaked into Grok 4.5 training, so Cursor Bench, built from real Cursor problems, is tainted for this model. #benchmarks #model-choice
- [9:43](https://www.youtube.com/watch?v=U3uX115I9sY&t=583s) Check context-tier pricing. Grok 4.5 costs $2 in / $6 out per million tokens under 200k context, doubles to $4 / $12 above that, and caps at 500k. Why: He thinks doubling the price, especially for output, for a modest 200k–500k range is a reach, probably done to keep the base tier as cheap as possible. #model-cost #context-window
- [11:46](https://www.youtube.com/watch?v=U3uX115I9sY&t=706s) Compare models on cost per task, not price per token. Token-hungry models that look cheap per token can cost more overall. Why: In Artificial Analysis cost per task, Grok 4.5 came in around $0.31, Kimi K2.6 about $0.35, GLM 5.2 about $0.37 and Fable 5 $2.75, with Grok scoring higher than Kimi and GLM. #model-cost #model-choice
- [12:46](https://www.youtube.com/watch?v=U3uX115I9sY&t=766s) Token usage per coding task varies widely and drives both speed and bill. Measure it when picking a default model. Why: Per coding task: Opus about 9.2M tokens, Fable about 7.2M, GPT-5.5 xhigh about 6M, GPT-5.5 medium 3.5M, Grok 4.5 about 2M for a comparable score. #model-cost #coding-agents #model-choice
- [13:17](https://www.youtube.com/watch?v=U3uX115I9sY&t=797s) Use a cheap, fast, efficient model as the default coding model and bring in stronger models only to clean up where it falls short. Why: Grok 4.5's low price plus low token use makes it feel faster and cost less than expected. #model-choice #model-cost #coding-agents
- [14:19](https://www.youtube.com/watch?v=U3uX115I9sY&t=859s) An efficient coding model can still overthink trick-style reasoning tasks, so efficiency is not uniform across task types. Why: On SkateBench, Grok 4.5 averaged about 2,100 tokens per response, scored only 76% (lowest frontier score at max reasoning) and cost about 1.3 cents per run. #model-choice #benchmarks #model-cost
- [15:19](https://www.youtube.com/watch?v=U3uX115I9sY&t=919s) Validate models on your own real work, because benchmark scores don't capture how pleasant a model is to code with. Why: He says Google models score well but don't feel good for code in his use. #model-choice #benchmarks
- [15:49](https://www.youtube.com/watch?v=U3uX115I9sY&t=949s) Before a public launch, have an agent audit the repo for security, maintenance and open-source hygiene issues. Then have it check whether open PRs actually close the reported issues. Why: On his product Lake Bed, Grok 4.5 found most of what Fable and GPT-5.6 found. It also flagged that a PR only partly closed the report and listed the launch gates still open. #coding-agents #security #developer-tools
- [16:50](https://www.youtube.com/watch?v=U3uX115I9sY&t=1010s) When a long agent reply has several numbered lists, prefix your follow-up with which list you mean so item numbers aren't confused. Why: Two lists both had items 3 and 5, which he expected to trip up weaker or open-weight models in long context. #coding-agents #prompting
- [18:22](https://www.youtube.com/watch?v=U3uX115I9sY&t=1102s) A strong model can handle a multi-target request in one run: two separate PRs, answers to side questions and a pre-launch to-do list. Why: Grok 4.5 produced both PRs, answered his questions and later addressed all review comments when told only that both PRs had comments. #coding-agents #agent-harnesses
- [18:53](https://www.youtube.com/watch?v=U3uX115I9sY&t=1133s) Use a PR-babysitting skill to keep an agent watching PRs, and paste a screenshot of another agent's review straight in as instructions. Why: Cursor's built-in babysit skill kept addressing new PR feedback, and Grok 4.5 correctly applied changes from a screenshot of another agent's review. #agent-harnesses #developer-tools #coding-agents
- [19:23](https://www.youtube.com/watch?v=U3uX115I9sY&t=1163s) Test models with sloppy, long back-and-forth prompts. Many lose focus and fixate on instructions from several messages earlier. Why: He says even GPT-5.5 gets fixated on something from three messages ago, while Grok 4.5 didn't stumble as his prompts got intentionally worse. #model-choice #coding-agents
- [19:54](https://www.youtube.com/watch?v=U3uX115I9sY&t=1194s) Position Grok 4.5 as an alternative to Opus 4.8 for everyday coding, not as a replacement for top models on thoroughness. Why: It didn't find everything Fable found and its code was less thorough than GPT-5.6's, but it was fast, cheap and pleasant on big tasks. #model-choice #coding-agents
- [20:55](https://www.youtube.com/watch?v=U3uX115I9sY&t=1255s) For 3D work in three.js, Grok 4.5 is the first model he's found almost decent. Expect to fix obvious bugs yourself. Why: It modeled creatures and tank geometry better than Fable or GPT-5.6, even when those had 3D tools. But controls were inverted, layout was broken and a follow-up fixed only some issues. #model-choice #typescript #3d
- [22:25](https://www.youtube.com/watch?v=U3uX115I9sY&t=1345s) What marks the newest model generation is orchestration: splitting big work into chunks and delegating to sub-agents. Judge models on that for long, hard tasks (*model generations (orchestration as the new-generation capability)*). Why: Grok 4.5 delegated with less nuance and got stuck when a process hung, not knowing how to clean up. He says this is partly the harness and partly the model, and his tests were limited. #agent-harnesses #coding-agents #model-choice

## Quotes

- [15:19](https://www.youtube.com/watch?v=U3uX115I9sY&t=919s) "a lot of them don't measure how it feels to use the model in the real world."
- [19:54](https://www.youtube.com/watch?v=U3uX115I9sY&t=1194s) "Grock 45 is a weirdly good default code model."
- [23:56](https://www.youtube.com/watch?v=U3uX115I9sY&t=1436s) "I'm thankful somebody other than Google is actually competing now."
