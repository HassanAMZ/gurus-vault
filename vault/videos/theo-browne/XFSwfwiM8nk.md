---
guru: theo-browne
id: XFSwfwiM8nk
title: "Linus Entered the AI Debate"
date: 20260803
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 23:37
url: https://www.youtube.com/watch?v=XFSwfwiM8nk
transcript: youtube-captions
tags: [coding-agents, code-review, testing, model-choice, ai-products, adoption, developer-tools, security, open-source, typescript, team-scaling, model-cost]
---

# Linus Entered the AI Debate

[Theo Browne](../../cards/theo-browne.md) · video · 20260803 · 23:37 · [watch](https://www.youtube.com/watch?v=XFSwfwiM8nk)

Theo reacts to Linus Torvalds declaring that Linux is not an anti-AI project, after pushback on Sashiko, an AI kernel code-review tool. He argues that AI is most valuable for verifying and reviewing code, that maintainers must use it or attackers will, and that the industry owes open source maintainers support. He compares AI to TypeScript: both greatly raise the floor of code quality while barely helping, or slightly limiting, top specialists.

## Lessons

- [4:37](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=277s) Point AI at code that already exists. Use it for review, for building test tooling, and for throwaway tests that never merge but keep checking your assumptions. Humans should still read code before merging on most projects. Why: He says verification is one of the most powerful uses of LLMs. He cites Sashiko's own claim that it catches 53.6% of bugs that had already passed human review. #coding-agents #code-review #testing
- [3:34](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=214s) Model choice matters for review quality. He sees Gemini 3.1 Pro as a dated model and expects a current OpenAI or Anthropic model to do better at kernel review. Why: This is his own judgment of model quality. He offers no benchmark for it. #model-choice #code-review
- [6:08](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=368s) Real-world quality gains show up months after a model ships. Strong users first discover what it can do, then build tools around it, and only then does downstream output improve. Why: His guess is that heavier use of Opus 4.5 from Nov/Dec led to the jump in AI bug-report quality the kernel saw around March. #model-choice #ai-products #adoption
- [7:39](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=459s) An automated AI reviewer gives submitters feedback before a human maintainer would get to the patch. That shortens the iteration loop, and maintainers can skip patches that are still failing. Why: Kernel maintainer Greg Kroah-Hartman describes this benefit in the article Theo reads; Theo says he absolutely agrees. #code-review #developer-tools
- [8:39](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=519s) Treat AI security scanning as mandatory. If you don't audit your own code with AI, attackers will use AI to find the same holes. Why: AI-driven auditing is surfacing huge volumes of issues; he cites 432 Linux kernel CVEs in a single day. #security #code-review #coding-agents
- [12:14](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=734s) Developers who benefit from AI should support open source maintainers. That can mean paying them, donating inference or token budget, setting up useful tools for them, or contributing in ways that add less burden. Why: Models were built on open source code, AI companies were slow to help, and AI has made maintainers' jobs harder. #open-source #ai-products
- [19:51](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=1191s) Like TypeScript, AI greatly raises the floor of code quality and slightly lowers the ceiling. Top specialists may still beat it in their own domain, but everyone else gains a lot (*Floor/ceiling model (raise the floor, slightly lower the ceiling)*). Why: His TypeScript diagram: a top JS dev felt constrained by types, while less expert devs were lifted into more maintainable code. #typescript #model-choice #coding-agents
- [20:51](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=1251s) Use AI to work outside your expertise. Even imperfect generated code gets you the result faster with less effort spent learning an unfamiliar area. Why: Linus used Gemini to build a visualization for a side project. The UI code wasn't great, but he got what he wanted quickly and was happy with it. #coding-agents #developer-tools
- [17:18](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=1038s) TypeScript pays off most on large teams where no one knows the whole codebase. Small teams of strong devs who know where everything is will see less benefit. Why: Microsoft built it to keep changes in one place from breaking code elsewhere when many engineers of mixed skill contribute. #typescript #team-scaling
- [18:50](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=1130s) TypeScript moved the work of describing system behavior from app developers onto library maintainers. That was hard work for maintainers, but it made their libraries much easier to adopt. Why: Libraries like React Query, SolidJS and tRPC had to ship types to be taken seriously, and some complex APIs are still hard to type years later. #typescript #developer-tools
- [22:22](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=1342s) Code is now cheap enough to generate for side tasks. Examples include a morning audit of open PRs telling you what to focus on, verification of your own changes, and an elaborate test suite to confirm one specific behavior. Why: He thinks cheap, useful code makes it unjustifiable not to generate helper code, even though you should still read the code you ship. #coding-agents #model-cost #testing
- [15:47](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=947s) Re-evaluate AI tools regularly instead of judging them once. He went from small file edits to completing real work to barely editing code himself. Why: He expected models to plateau around GPT-5 and they didn't. He thinks TypeScript hit its ceiling early while AI has no ceiling in sight. #coding-agents #model-choice #adoption

## Quotes

- [8:39](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=519s) "In a war of attrition like this, you got to use the thing."
- [19:51](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=1191s) "It greatly raises the floor and it slightly lowers the ceiling."
- [22:22](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=1342s) "code is too useful and now too cheap to justify not generating a bunch of code"
