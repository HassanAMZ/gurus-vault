---
guru: ai-engineer
id: Hs6nyeN5-bw
title: "Fighting Slop — Ankit Jain, Aviator"
date: 20261204
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 23:31
url: https://www.youtube.com/watch?v=Hs6nyeN5-bw
transcript: youtube-captions
tags: [code-review, coding-agents, technical-debt, code-quality, productivity, architecture, automation, sub-agents, agent-loops, context-management, verification, product-design, ci, model-cost, testing, enterprise, agent-memory, strategy]
---

# Fighting Slop — Ankit Jain, Aviator

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261204 · 23:31 · [watch](https://www.youtube.com/watch?v=Hs6nyeN5-bw)

Ankit Jain (Aviator) details how his 9-engineer team scaled from 100 to 400 PRs per week by dismantling traditional line-by-line diff reviews and replacing them with a six-part system: Argue, Capture, Codify, Prove, Debate, and Own. Drawing on historical code-review studies and a year of production metrics, he shows how mining PR comments into owned invariants and shifting human review from diffs to intent, decisions, and runtime evidence cut median time-to-merge from 2.1 days to 3.4 hours while reducing reverts.

## Lessons

- [1:44](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=104s) Recognize why naive AI review bots, static specs, and local self-review skills all stall on diff review. Why: AI bots mostly emit nice-to-have noise, specs drift stale when nothing checks code against them, and local self-review findings vanish when agent sessions end. #code-review #coding-agents #technical-debt
- [3:45](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=225s) Treat code review as a mechanism for team mental models and knowledge sharing, not bug catching. Why: A 2013 Microsoft study found 44% expect reviews to catch bugs while only 14% of comments are bugs, and a 2006 study proved review quality collapses past 400 lines while AI median PRs now exceed 600 lines. #code-review #code-quality #productivity
- [5:48](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=348s) Separate repeatable correctness rules from human architectural decisions before automating review. Why: In 14 real PR threads, 8 were bug threads (only 1 actual bug), 3 were repeated team rules, and 2 were architectural decisions—automating everything wipes out the decision layer. #code-review #architecture #automation
- [8:22](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=502s) Make an adversarial reviewer agent argue with the author agent before opening a PR and save every disagreement (*Argue-Capture-Codify-Prove-Debate-Own*). Why: Giving the author agent the goal to defend its design and an independent reviewer the goal to find defects surfaces accepted risks and deferred follow-ups that normally disappear in chat logs. #code-review #sub-agents #agent-loops
- [9:54](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=594s) Replace heavy waterfall specs with lightweight Intent and Acceptance Criteria captured directly from agent sessions (*Argue-Capture-Codify-Prove-Debate-Own*). Why: BDD-style intent (why) and acceptance criteria (how it behaves) scale from 1-line edits to 1,000-line features and already appear whenever an agent pauses to confirm behavior. #context-management #verification #product-design
- [11:25](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=685s) Mine past PR comments into structured English invariants with explicit owners so rules never go stale (*Argue-Capture-Codify-Prove-Debate-Own*). Why: Mining one year of Aviator PR comments distilled 200 candidates into 64 invariants, each defined with rule, scope, verification method, provenance, and a named owner. #code-review #code-quality #automation
- [12:56](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=776s) Graduate English invariants into cheap deterministic checks using shadow-mode validation. Why: Agents convert natural-language rules into ast-grep or scripts, validate them in shadow mode alongside an LLM, and promote them—Aviator converted 19 of 64 invariants to deterministic CI checks. #ci #code-quality #model-cost
- [13:57](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=837s) Have agents execute acceptance plans to produce auditable runtime proof instead of manual QA (*Argue-Capture-Codify-Prove-Debate-Own*). Why: Spinning up the app to capture screenshots, request/response payloads, network traces, ast-grep output, and test runs replaces manual verification and doubles as compliance audit evidence. #verification #testing #enterprise
- [15:29](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=929s) Move human review from diffs to a living log of micro-decisions, and feed weekly decision summaries back to agents (*Argue-Capture-Codify-Prove-Debate-Own*). Why: Surfacing decisions from human-agent chats, agent arguments, and verification failures lets teammates debate real trade-offs, track follow-ups, and build automatic tribal knowledge for future agent runs. #code-review #agent-memory #context-management
- [18:31](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=1111s) Shift engineer ownership from every line of code to the guardrails and verification systems that govern it (*Context Debt*). Why: Models cannot own production outages, and humans cannot read 4x PR volume without accruing dangerous context debt—so teams must own invariants and system understanding. #architecture #code-quality #code-review
- [21:37](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=1297s) Budget 90 days for the transition from diff review to evidence review, starting with your top 20 repeated PR comments. Why: Month 1 feels like double work reviewing both code and rules, Month 2 stabilizes the rule set, and by Month 3 intent plus evidence beats diff review; start by mining your last 1,000 review comments into 20 CI checks. #ci #strategy #productivity

## Cases

- [0:43](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=43s) **Aviator**: A 9-engineer team quadrupled throughput from 100 to 400 PRs/week with AI coding, making line-by-line diff review unsustainable while specs drifted stale. → Implemented the 6-step Argue/Capture/Codify/Prove/Debate/Own system, mined 1 year of PR comments into 64 invariants (19 graduated to deterministic checks), and shifted reviewers to intent, decisions, and evidence—cutting median time-to-merge from 2.1 days to 3.4 hours while reducing PR threads and reverts. #code-review #ci #productivity

## Quotes

- [5:16](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=316s) "Diff only tells you what was changed, but never why."
- [18:31](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=1111s) "Instead of thinking about owning the code, own the guardrails, own the rules, own these frameworks."
- [23:08](https://www.youtube.com/watch?v=Hs6nyeN5-bw&t=1388s) "We can outsource your thinking, you can't outsource your understanding."
