---
guru: theo-browne
id: 434cG4g5KLE
title: "Write Code You Will Never Read Again"
date: 20260722
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 24:11
url: https://www.youtube.com/watch?v=434cG4g5KLE
transcript: youtube-captions
tags: [coding-agents, code-review, testing, verification, developer-productivity, analytics, model-cost, developer-tools, agent-harnesses, typescript, load-testing, api-design, model-choice]
---

# Write Code You Will Never Read Again

[Theo Browne](../../cards/theo-browne.md) · video · 20260722 · 24:11 · [watch](https://www.youtube.com/watch?v=434cG4g5KLE)

Theo argues that most engineers read too large a share of the code they work with, and that the bigger problem is that they generate too little. Because AI code is now cheap, even teams with mission-critical code should hand-verify what ships exactly as before, while also generating large amounts of throwaway code that is never merged. That throwaway code goes into debuggers, tests, stress tests, lint rules and experiments that check the important code. He sorts code into importance tiers and shows how he spends review attention only where it matters.

## Lessons

- [3:03](https://www.youtube.com/watch?v=434cG4g5KLE&t=183s) Before deciding how much AI code to review, place your codebase honestly on an importance spectrum that runs from a throwaway site to pacemaker firmware (*importance of code spectrum*). Why: Most developers overrate how critical their own code is, and they judge others' advice by assuming the speaker writes less important code than they do. #coding-agents #code-review
- [5:05](https://www.youtube.com/watch?v=434cG4g5KLE&t=305s) Code can do jobs besides shipping: write less important code whose purpose is to verify the important code. Why: No one's entire output is mission-critical, so cheap auxiliary code can strengthen the parts that are. #coding-agents #testing #verification
- [7:07](https://www.youtube.com/watch?v=434cG4g5KLE&t=427s) Expect your daily ratios to shift: reading stays around 1,000 lines, generation rises to 2,000+ lines, and merged code grows from about 100 to about 500 lines. Why: In his experience the extra generated code is mostly used to test ideas, not put up for review, so reading load stays flat while output grows. #coding-agents #developer-productivity
- [8:08](https://www.youtube.com/watch?v=434cG4g5KLE&t=488s) Answer one-off questions about your users with generated throwaway code, such as instrumentation plus SQL, that used to be too costly to write by hand. Why: A single analytics question once took about 100 lines of product code plus 20-30 lines of SQL; generated code makes this nearly free. #analytics #coding-agents #model-cost
- [9:08](https://www.youtube.com/watch?v=434cG4g5KLE&t=548s) For truly critical code, aim for 100 to 10,000 lines of disposable verification code per shipped line, including custom debuggers and custom runtimes to run the system in. Why: If code is too important for AI to write, it is important enough to justify heavy verification tooling, and that tooling is now cheap to generate. #verification #testing #developer-tools
- [10:11](https://www.youtube.com/watch?v=434cG4g5KLE&t=611s) If your test harness is also too important for AI to touch, add a layer above it: tools that inspect test runs, plus extra logging next to your hand-vetted logging. Why: You can always move one level of abstraction higher until you reach code where AI-generated output is acceptable. #verification #developer-tools #agent-harnesses
- [12:12](https://www.youtube.com/watch?v=434cG4g5KLE&t=732s) Keep the amount of hand-written, hand-verified production code the same, and put generated exploration code in a separate repo or clearly separated directory that never ships. Why: His point is not to merge low-quality code but to add a large layer of exploration that tests assumptions without touching the product. #code-review #coding-agents #verification
- [14:48](https://www.youtube.com/watch?v=434cG4g5KLE&t=888s) Generate custom lint rules, one-off debuggers and compiler hooks, for example hooks that instrument React code to study its performance. Why: He wrote maybe one or two lint rules by hand in his career; now he generates them routinely because they cost almost nothing. #developer-tools #typescript #coding-agents
- [15:18](https://www.youtube.com/watch?v=434cG4g5KLE&t=918s) Give a coding agent cloud access and have it set up load tests to measure how much traffic your system can handle. Why: Load testing used to require coordinating friends and building complex tests; he now just asks Codex to do it on AWS. #coding-agents #load-testing #developer-tools
- [17:50](https://www.youtube.com/watch?v=434cG4g5KLE&t=1070s) Sort code into four tiers and match review effort to the tier: A = slop no one should read, B = would like it to work, C = you'd get fired if it breaks, D = people could die (*code importance funnel (tiers A-D)*). Why: Everyone moves between tiers, and the share of low-tier code will keep growing, so one review standard for everything wastes attention. #code-review #coding-agents
- [19:50](https://www.youtube.com/watch?v=434cG4g5KLE&t=1190s) After a large agent diff, ask the agent for a per-file summary of what it changed instead of reading the whole diff, then fix anything odd with a prompt or two. Why: This is Dax's practice, which Theo endorses: unusual changes stand out quickly in a summary. #coding-agents #code-review
- [20:20](https://www.youtube.com/watch?v=434cG4g5KLE&t=1220s) Read every function signature and API/SDK definition yourself, and pay less attention to function bodies. Why: A shaky API or SDK makes maintenance and future updates harder and raises the risk of every later release. #api-design #code-review #typescript
- [20:52](https://www.youtube.com/watch?v=434cG4g5KLE&t=1252s) To test a new API or SDK, package it locally and have about 10 agents running weaker, cheaper models (he uses Grok) build things on it. Ship if they succeed; fix the API if they struggle. Why: If less capable models can still use the API correctly, the API is clear and robust. #model-choice #api-design #coding-agents
- [21:52](https://www.youtube.com/watch?v=434cG4g5KLE&t=1312s) When unsure about a PR, have agents try several theories, write new one-off tests, or roughly port the code to another language such as Rust instead of Go and run the existing suite. Why: None of it needs to pass or merge; the point is cheap answers to real questions. #coding-agents #testing #code-review
- [22:52](https://www.youtube.com/watch?v=434cG4g5KLE&t=1372s) Have multiple AI agents review code thoroughly before sending it to human teammates. Why: He doesn't take his team's time with code until agents have checked it deeply, and finds AI review effective. #code-review #coding-agents

## Cases

- [8:38](https://www.youtube.com/watch?v=434cG4g5KLE&t=518s) **financial ERP software developer (chat commenter)**: Bugs could cause large financial losses for client companies, so the commenter doubted AI-generated code was appropriate. → The code is probably important, which is why they should generate far more throwaway code to verify the product, while still never merging it into production. #verification #coding-agents #testing

## Quotes

- [13:46](https://www.youtube.com/watch?v=434cG4g5KLE&t=826s) "10,000 lines of code to organize 100 files is mental illness until the code is free to generate."
- [16:20](https://www.youtube.com/watch?v=434cG4g5KLE&t=980s) "I'm not telling you to make your code cheaper. I'm telling you to make more cheap code."
- [23:23](https://www.youtube.com/watch?v=434cG4g5KLE&t=1403s) "If your code's important, you should write code that isn't to verify the code that is."
