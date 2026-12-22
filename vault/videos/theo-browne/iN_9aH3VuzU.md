---
guru: theo-browne
id: iN_9aH3VuzU
title: "I miss when programmers were lazy."
date: 20260604
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 18:56
url: https://www.youtube.com/watch?v=iN_9aH3VuzU
transcript: youtube-captions
tags: [software-design, engineering-culture, abstractions, typescript, web-stacks, developer-tools, documentation, coding-agents, engineering-metrics, maintainability, code-review, ai-products, hiring, technical-debt, agent-harnesses]
---

# I miss when programmers were lazy.

[Theo Browne](../../cards/theo-browne.md) · video · 20260604 · 18:56 · [watch](https://www.youtube.com/watch?v=iN_9aH3VuzU)

Theo reacts to Bryan Cantrill's article 'The Peril of Laziness Lost'. The argument is that the classic programmer virtue of laziness (doing hard design work up front so a system stays simple and maintains itself) is eroding, because LLMs feel no cost for extra work and will happily pile up bloated code. He uses his T3 Stack story and the Garry Tan lines-of-code episode to argue that humans must stay the ones who care about simplicity, and should use agents in service of smaller, cleaner systems rather than more code.

## Lessons

- [0:00](https://www.youtube.com/watch?v=iN_9aH3VuzU) Treat laziness, impatience and hubris as engineering virtues: fix annoyances, believe you can rebuild them, and build the fix so you never have to touch it again (*Three virtues of a programmer (laziness, impatience, hubris)*). Why: Programmers exist to automate. Those three traits together push you to build a durable fix instead of repeated manual maintenance. #software-design #engineering-culture
- [5:06](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=306s) Real laziness takes hard thinking up front: spend time turning a problem over until you find an abstraction that is as simple as possible but no simpler (*Hammock-driven development*). Why: This is Cantrill's argument, which Theo endorses. That design work optimizes your future self's time and makes systems easier for everyone after you to compose. #abstractions #software-design
- [6:08](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=368s) Pick the smallest set of abstractions that gives full-stack type safety, so the compiler flags a backend change that breaks the frontend. Why: He built the T3 Stack because GraphQL delivered this only at a heavy setup cost on both sides for little benefit. #typescript #web-stacks #developer-tools
- [7:10](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=430s) When people keep asking the same questions, explain it once, thoroughly, in one public place instead of answering one by one. Why: His single T3 livestream, done to stop repeat questions, led to the channel and to the community-built create-t3-app. #documentation #developer-tools
- [10:11](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=611s) Don't measure AI-assisted engineering output in lines of code; it is a vanity metric that rewards bloat. Why: Garry Tan bragged about 37k lines of code per day, while all of DTrace, a major OS tracing tool, is roughly 60k lines. Theo calls this way of talking cringe. #coding-agents #engineering-metrics
- [11:13](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=673s) A better stack can cut a codebase by about 10x, which leaves less to test and maintain. Why: He rewrote a friend's 5-6k line Firebase full-stack TypeScript app in under 500 lines with the T3 Stack, simple enough that there was little worth testing. #typescript #web-stacks #maintainability
- [11:44](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=704s) Watch for anti-patterns surviving because generating code is now cheap; still fix verbose patterns at the root. Why: Once writing lots of code feels free, the incentive to simplify disappears and teams default to 'the AI will handle it'. #coding-agents #maintainability
- [12:14](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=734s) Audit what agents ship, because left unchecked they pad systems with junk. Why: A teardown of Tan's blog found one page load pulling in multiple test harnesses, a whole Hello World Rails app, a stray text editor and eight logo variants, one of them zero bytes. Work costs an LLM nothing. #coding-agents #code-review #ai-products
- [13:16](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=796s) A messy codebase drives off strong engineers: they fix it if allowed, or they get blocked and then either quit or coast until fired. Why: Theo's own observation is that these are the only three outcomes when a great engineer joins a bad codebase. #hiring #maintainability #engineering-culture
- [13:46](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=826s) Agents let bad codebases live past their natural death, so code quality no longer gets forced by staffing pain; you have to enforce it deliberately. Why: Before, unmaintainable products died because no good engineer would maintain them. Now LLMs will keep maintaining the slop, and its volume grows. #coding-agents #maintainability
- [14:16](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=856s) Keep human time as a design constraint: limit the cognitive load of the system you accept, instead of letting agents absorb any amount of complexity. Why: Good engineering comes from constraints, and LLMs operate under no time constraint, so they won't simplify on their own. #software-design #coding-agents
- [14:46](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=886s) Point agents at tech debt cleanup and at raising engineering rigor, not only at shipping more features. Why: Following Cantrill's LLM guidance at Oxide: LLMs are a tool and should serve a simpler, more powerful system. #coding-agents #technical-debt
- [16:17](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=977s) Let AI take over syntax, but keep caring about bloat and avoid over-abstraction too. Why: Uncle Bob says losing syntax to AI is fine. Theo adds that Clean Code-style over-abstraction also violates 'as simple as possible, but no simpler'. #coding-agents #abstractions #software-design
- [17:47](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=1067s) Don't expect a model to care about quality: steer it to the right, minimal work, or it will do far more than needed and slowly erode the codebase. Why: An LLM is a token machine, like Cantrill's lawnmower analogy for Oracle. It does the work but cannot care. #coding-agents #agent-harnesses #code-review

## Quotes

- [1:32](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=92s) "It's silly to think that laziness leads to higher quality software, but it absolutely does."
- [13:46](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=826s) "Now, the LLMs can maintain it. So, that slop sticks around longer than its natural life cycle."
- [18:18](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=1098s) "We have to be the ones who care. We cannot expect these other things to do the caring for us."
