---
guru: theo-browne
id: XFWpf0wLbh0
title: "It's Here."
date: 20260904
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 44:12
url: https://www.youtube.com/watch?v=XFWpf0wLbh0
transcript: youtube-captions
tags: [model-cost, model-choice, token-efficiency, caching, context-window, coding-agents, usage-limits, data-retention, reasoning-effort, benchmarks, computer-use, ai-products, 3d, agent-harnesses, code-quality, frontend, developer-tools, performance, code-review]
---

# It's Here.

[Theo Browne](../../cards/theo-browne.md) · video · 20260904 · 44:12 · [watch](https://www.youtube.com/watch?v=XFWpf0wLbh0)

Theo reviews OpenAI's GPT-6 Astra after weeks of early access, covering its pricing, availability, benchmark results, and how it performs in real coding, computer-use and 3D work. He concludes it is far ahead on computer use, 3D work and long autonomous tasks, and is token-efficient enough to cost less per task than Anthropic's Fable. He also flags its weaknesses: front-end design, game feel, video editing, and an annoying habit of agreeing to act and then not doing it.

## Lessons

- [3:33](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=213s) Astra lists at $10 per million input tokens and $50 per million output tokens, about the same as Fable. An optional fast mode gives up to 2x speed for about 2x the price. Why: Fast mode exists because the model can be slow, and Anthropic only offers fast mode on Opus, not Fable. #model-cost #model-choice
- [4:03](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=243s) Judge model cost by tokens used per task, not by list price per token. Why: OpenAI models are so token-efficient that Astra is sometimes cheaper than the older Soul on like-for-like tasks, though long end-to-end runs can still get expensive. #model-cost #token-efficiency
- [4:34](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=274s) Check cached-read pricing: Astra charges $1 per million cached tokens versus $0.25 for Fable after Anthropic's 75% cut. Why: Agent workloads reread a lot of context. Astra still comes out cheaper overall only because of its efficiency gap. #model-cost #caching
- [5:04](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=304s) Keep requests under 272K tokens of context. Above that, input costs 2x and output costs 1.5x, even though the model supports 1M tokens. Why: Codex gets an exception from the multiplier, but every request and tool call still carries more tokens, so cost still rises. #model-cost #context-window #coding-agents
- [5:34](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=334s) Plus and Pro subscribers get Astra without a reduced usage cap, unlike the 50% limit on Fable in Claude Code subscriptions. Why: OpenAI also gives one banked Codex usage reset per day of delayed access. #usage-limits #coding-agents
- [6:36](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=396s) For enterprise or privacy-sensitive data, Astra offers proper zero data retention, through the OpenAI API and Amazon Bedrock but not Azure. Why: Enterprises worried about Fable's data policies have a ZDR option here. #model-choice #data-retention
- [8:07](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=487s) Don't assume the highest reasoning setting is best. Astra's x-high and max sometimes score below high. Why: This shows up across several benchmarks, including DeepSWE (74.1% on x-high, 73% on max). #model-choice #reasoning-effort
- [8:39](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=519s) On Terminal Bench (science version), Astra on low cost $11 and scored 54%. Fable 5.1 on medium cost $15 and scored 36%. Why: Higher score at lower cost shows the efficiency advantage on agentic terminal tasks. #benchmarks #model-cost
- [11:13](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=673s) Long sessions hold up because Astra compacts its context well and keeps what it learned earlier in the session. Why: This lets it adapt to unusual tasks over long runs better than any model he has used. #coding-agents #context-window
- [12:44](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=764s) For computer-use automation, Astra is far ahead: 71.6% on OSWorld 2.0 in about 23 minutes, versus Soul's 65.7% in about 75 minutes. Why: Benchmarks plus daily use: Codex drives his computer more than he does, while Fable struggles with it. #computer-use #model-choice
- [14:14](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=854s) Computer use can handle slow, tedious web portals. Astra pulled his medical records across about 150 pages in 15 minutes, unattended. Why: This matches OpenAI's claim of roughly 1.9x faster computer-use task completion. #computer-use #ai-products
- [14:44](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=884s) For CAD and 3D tooling, Astra scored 96% on BenchCAD for under $2. Fable's best was 84% at over $11. Why: Benchmark numbers, matched by his own Blender and Unreal demos. #3d #model-cost #benchmarks
- [14:44](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=884s) Don't trust vendor demos for slide or document generation. His own slides came out noticeably worse than OpenAI's showcase. Why: The computer-use part impressed him, but slide quality did not match the demos in real use. #ai-products #model-choice
- [17:18](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1038s) Expect one-shot 3D games to look great but feel bad. Budget for iterating on controls and feel by describing what is wrong. Why: Astra got the visuals right but botched mouse sensitivity and movement, which Fable had gotten right. #3d #coding-agents
- [18:18](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1098s) Use harnesses that let the model ask clarifying questions asynchronously while it keeps working on parts that don't depend on the answer. Why: This keeps you in the loop without blocking parallel work. It is supported in Codex and T3 Code nightly. #agent-harnesses #coding-agents
- [18:48](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1128s) Astra is better at treating mid-task steering messages as adjustments rather than new goals, so original constraints survive. Why: Earlier models often lost track of the original request after a steering message. #coding-agents
- [19:48](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1188s) Astra writes tighter, better-scoped PRs than Soul, enough that he can somewhat confidently merge its changes. Why: Soul solved problems but bloated PRs with unnecessary tests and overreach. #coding-agents #code-quality
- [23:24](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1404s) Treat aggregate leaderboards like Artificial Analysis with suspicion. Weight agentic and computer-use evals over old knowledge-recall benchmarks. Why: The aggregate mixes outdated benchmarks with few agentic ones, and its founder agreed it needs an overhaul. #benchmarks #model-choice
- [24:25](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1465s) Cost per task is still a useful metric. Astra comes in under half of Fable's cost per task and below Opus. Why: Efficiency outweighs its higher per-token price compared with Soul. #model-cost #model-choice
- [25:26](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1526s) Watch OpenAI models for filler in UI output, especially needless all-caps subtitles. He found over 20 on one page even after a cleanup pass. Why: OpenAI models consistently add this useless text. #frontend #model-choice
- [27:27](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1647s) For front-end and UI mockups, still prefer Anthropic models. Astra is roughly Fable 5 tier but makes dumber mistakes and is harder to steer. Why: Fable got usable mocks within one or two prompts, while Astra struggled to produce UIs he could actually use. #frontend #model-choice
- [31:32](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1892s) Agents can now replace stale legacy apps quickly. His Plex replacement was usable after about 5 prompts and ahead of the competition after about 8. Why: He now uses his vibe-coded media server and client as his main player for local media. #coding-agents #ai-products
- [32:34](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1954s) Check early-access terms. He was asked not to use Astra on public, open-source code. Why: That kept Astra out of the open-source T3 Code, so he used it on his unreleased cloud project instead. #model-choice #developer-tools
- [33:05](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1985s) For performance work, give the agent tools to audit end-to-end latency and stress-test the service, then let it find and fix issues. Why: On his sync service it cut latency from as high as 800ms to under 30ms, shaving P95 by up to 98%. #coding-agents #performance
- [33:35](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2015s) Use a second model to review an agent's large changes. He had Fable 5.1 check Astra's performance PRs for regressions and security issues. Why: Fable judged the changes sound, and some even improved security. #coding-agents #code-review
- [34:06](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2046s) A two-prompt workflow works: ask what to improve before launch, then tell it to spin up sub-agents and merge PRs when satisfied. Still test everything yourself. Why: Swarms let Astra verify its own work, but he had been burned before by Soul merging unchecked. #coding-agents #agent-harnesses
- [35:09](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2109s) Don't rely on Astra for video editing or short-form clipping. Check the track record of anyone hyping a model's editing skills. Why: Its clip selection was passable but its cuts and vertical layouts were bad, and the people praising it didn't have credible channels. #ai-products #model-choice
- [36:40](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2200s) Run AI code review bots on agent PRs. They caught real issues in an agent-filed fix. Why: Comments from Cursor and Macroscope on his scroll-bug PR were valid and worth addressing. #code-review #developer-tools
- [37:41](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2261s) Write a reusable 'babysit' skill that tells the agent to poll the PR, fix CI, rebase on main, and address review comments until all checks are green (*babysit skill*). Why: Codifying the workflow sets clear expectations, though Astra still stopped monitoring early, likely because of git rate limits. #agent-harnesses #coding-agents
- [38:42](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2322s) Watch for Astra agreeing that something should be done and then not doing it, or making changes without pushing. Why: It happened repeatedly even with the skill in context and an earlier correction in the same thread. A newer snapshot reduced but did not remove it. #coding-agents #agent-harnesses
- [39:43](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2383s) Astra still over-engineers somewhat and can loop on many review comments, so expect threads that need extra pushing to finish. Why: A large share of his open T3 Code threads are Codex ones that never got completed. #coding-agents
- [43:46](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2626s) Set an explicit trust bar for when you stop reviewing agent output, and keep re-testing new models against it. Why: He says models have passed his old bar for many tasks, and Astra now runs much of his computer and business. #coding-agents #ai-products

## Quotes

- [12:14](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=734s) "Meanwhile, Codex uses my computer more than I do at this point."
- [39:12](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2352s) "Your thread should be all the context the model needs."
- [43:46](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=2626s) "At what point are you going to stop checking the work the model does constantly"
