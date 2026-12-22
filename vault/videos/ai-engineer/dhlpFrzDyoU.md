---
guru: ai-engineer
id: dhlpFrzDyoU
title: "Ship More as a Team of One with Kiro Crew — Doug Clauson, Kiro"
date: 20261211
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 18:38
url: https://www.youtube.com/watch?v=dhlpFrzDyoU
transcript: youtube-captions
tags: [productivity, coding-agents, architecture, automation, agent-loops, agent-memory, infrastructure, sub-agents, agent-harnesses, testing, verification, code-quality, code-review, ci, model-choice, agent-skills, technical-debt, product-design, deployment, security, open-source]
---

# Ship More as a Team of One with Kiro Crew — Doug Clauson, Kiro

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261211 · 18:38 · [watch](https://www.youtube.com/watch?v=dhlpFrzDyoU)

Doug Clauson, a product manager on AWS's Kiro team, explains how Kiro Crew scaled a small team from hundreds to over 3,000 merged pull requests per week by redesigning their workflow around concurrent agent sessions per developer. He breaks down their five-stage progression to an agent-on-top-of-agents orchestrator (Ultra Mode) alongside hard-won lessons on test-driven confidence, six-reviewer PR triage, code subtraction, and post-merge release gates.

## Lessons

- [0:46](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=46s) Redesign your software development workflow around AI instead of bolting agents onto existing phases. Why: Bolting AI onto existing Amazon processes yielded only 10–20% (1.1x–1.2x) gains because teams only shrank code generation, whereas Amazon Stores teams that changed how they worked achieved a 4.5x median normalized velocity gain and 10x+ outliers in a June study. #productivity #coding-agents #architecture
- [5:24](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=324s) Optimize for concurrent agent sessions operated per developer rather than raw pull request count. Why: Kiro Crew merged ~16,500 PRs since its August 4 launch and 3,000+ PRs in a single week by scaling sessions per person, where only ~10% of PRs are new features and 90% are tests, bug fixes, and paper-cut refinements. #productivity #coding-agents #automation
- [7:27](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=447s) Remove human attention from the inner agent feedback loop to break past 2–3 concurrent sessions (*Five-Stage Session Scaling*). Why: Both single-session and parallel-session workflows topped out at 2–3 sessions per developer because agents work faster than humans can interactively respond. #agent-loops #coding-agents #productivity
- [7:57](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=477s) Combine implicit session memory, scheduled runs, and always-on remote machines to reach 10–20 concurrent sessions (*Five-Stage Session Scaling*). Why: Implicit memory propagates team conventions to fresh sessions without re-prompting, while remote AWS environments prevent laptop lids from killing scheduled work. #agent-memory #infrastructure #automation
- [9:29](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=569s) Replace rigid assembly-line agent pipelines with a meta-orchestrator agent that monitors, judges, and unsticks work (*Ultra Mode*). Why: Fixed assembly lines stalled at 20–40 sessions whenever non-standard software work required replanning; putting an orchestrator agent on top (Ultra Mode) scaled Kiro Crew to 50+ concurrent sessions per developer. #sub-agents #agent-harnesses #automation
- [11:30](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=690s) Shift shipping confidence from manual code reading to comprehensive automated testing. Why: Doug Clauson notes humans cannot read every line at high velocity, so Kiro Crew treats quality as a testing problem and invests ~20% of its time in tests. #testing #verification #code-quality
- [12:31](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=751s) Triage AI code review comments into blocking versus non-blocking to avoid infinite review loops. Why: Trying to fix every AI review comment triggered endless cycles where each fix spawned new nitpicks; Kiro Crew blocks merges only on critical breaks, defers style nits, and runs a fast gate first to catch basic folder errors. #code-review #agent-loops #ci
- [13:33](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=813s) Run a panel of six specialized binary-vote PR reviewers including two distinct model families (*Six-Reviewer Merge Gate*). Why: Combining two cross-family code reviewers (Anthropic, OpenAI, or open-weight) with design, first-principles, UX, and security reviewers prevents single-model blind spots; any red vote routes to a `prepare-pr` skill. #code-review #model-choice #agent-skills
- [14:34](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=874s) Make humans accountable for the review record and process rather than line-by-line code review. Why: Once Kiro Crew stopped manually reviewing code, engineers verified whether the automated review pipeline ran as intended and fixed the review process whenever bad output slipped through. #code-review #verification #architecture
- [15:05](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=905s) Assign an explicit subtraction role to agents and apply the same restraint to your product roadmap. Why: Agents naturally only add code and over-engineer; similarly, because AI makes saying yes to features cheap, saying yes to everything erodes product shape and creates user noise. #technical-debt #product-design #code-quality
- [15:36](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=936s) Enforce an agentic post-merge release gate and three-tier continuous security scanning. Why: Merging is not done: Kiro Crew's release-gate agent downloads, installs, runs, and tests core flows before release, backed by hourly security-guidance checks, daily AppSec reviews, and an always-on pentest agent. #deployment #security #verification

## Cases

- [1:16](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=76s) **Amazon Stores Division**: Bolting AI onto existing software workflows produced only 10–20% (1.1x–1.2x) velocity gains. → Teams that redesigned their end-to-end process accepted a temporary slowdown and reached a 4.5x median normalized velocity improvement, with top teams exceeding 10x. #productivity #coding-agents
- [4:20](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=260s) **Kiro Crew (formerly internal Mesh Claw at Amazon)**: Engineers needed to run many Kiro CLI agents concurrently without humans becoming the bottleneck. → Started as an internal CLI extension that hit ~40,000 Amazon developers in two months, then open-sourced Aug 4 and scaled via five stages (to Ultra Mode, 50+ sessions/dev, and 6-reviewer gates) to 16,500 merged PRs and 3,000+ PRs/week. #agent-harnesses #sub-agents #open-source

## Quotes

- [7:27](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=447s) "If you make yourself the feedback loop, you are now the bottleneck."
- [14:34](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=874s) "We stopped reviewing code a long time ago. What we are responsible for is the review record."
- [15:05](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=905s) "We have a specific role to teach our agents to subtract, not just add."
