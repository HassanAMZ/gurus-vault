---
guru: ai-engineer
id: U92J5mCDLMc
title: "40x More Merged PRs With 2.7x the Engineers — Walden Yan, CPO, Cognition"
date: 20261118
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 14:07
url: https://www.youtube.com/watch?v=U92J5mCDLMc
transcript: youtube-captions
tags: [coding-agents, productivity, automation, strategy, hiring, agent-swarms, verification, customer-trust, developer-tools, testing, infrastructure, ci, agent-skills, security, code-review, agent-loops, architecture, benchmarks, product-design]
---

# 40x More Merged PRs With 2.7x the Engineers — Walden Yan, CPO, Cognition

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261118 · 14:07 · [watch](https://www.youtube.com/watch?v=U92J5mCDLMc)

Walden Yan, co-founder and CPO of Cognition (makers of Devin), reveals how Cognition increased merged PR throughput 40x over 12 months with only 2.7x engineering headcount growth (>10x per engineer). He details the engineering shifts behind their self-driving software factory: 2-3 engineer vertical pods, Slack-first video proof, hourly-rebuilt Docker Compose VMs with mocked services, meta-agents optimizing CI, and assigning agents continuous metric-driven 'jobs' like Vera Rubin GPU kernels and a 44-day iOS-to-Android parity build.

## Lessons

- [0:43](https://www.youtube.com/watch?v=U92J5mCDLMc&t=43s) Re-architect team structure and testing infrastructure—not just tool subscriptions—to achieve >10x per-engineer PR throughput (*Self-Driving Software Factory*). Why: Cognition grew merged PR volume 40x in 12 months while growing engineering headcount only 2.7x, maintaining or improving PR quality by redesigning how code is built, tested, and reviewed. #coding-agents #productivity #automation #strategy
- [2:14](https://www.youtube.com/watch?v=U92J5mCDLMc&t=134s) Break large engineering groups into 2-3 person vertical pods owning customer bugs, QA, PMing, and agent swarms end to end (*Vertical Pods*). Why: Engineers who simply pull Linear tickets and pass them to agents add little value; small vertical pods manage their own boards and dispatch swarms while escalating only genuine judgment calls. #hiring #productivity #strategy #agent-swarms
- [3:14](https://www.youtube.com/watch?v=U92J5mCDLMc&t=194s) Abstract day-to-day bug fixing into evidence-based Slack threads where agents return video proof instead of forcing engineers into IDEs (*Evidence-Based Slack Development*). Why: Forwarding customer bug videos into Slack and tagging Devin produces a PR plus a verification video ready to send straight back to the customer—removing IDE and GitHub friction for routine fixes. #coding-agents #verification #customer-trust #developer-tools
- [4:46](https://www.youtube.com/watch?v=U92J5mCDLMc&t=286s) Eliminate shared cloud staging dependencies by running every service and mocked third-party dependency inside hourly-rebuilt local Docker Compose VMs (*Hourly Hermetic VM Snapshots*). Why: Every agent gets a fresh, isolated VM snapshot rebuilt hourly from HEAD—with Devin itself acting as first responder when snapshot builds break—so agents never touch live services to test changes. #testing #infrastructure #ci #verification
- [5:49](https://www.youtube.com/watch?v=U92J5mCDLMc&t=349s) Have cloud coding agents self-maintain their own codebase testing skills as the product evolves. Why: Testing instructions quickly go stale in fast-moving repos; letting Devin continuously update its own testing skills keeps autonomous QA loops reliable without manual upkeep. #agent-skills #testing #automation
- [6:20](https://www.youtube.com/watch?v=U92J5mCDLMc&t=380s) Shifting development into controlled cloud VMs improves security and unlocks lightweight surfaces like iPad-based engineering. Why: Developer laptops accumulate leaked keys and scattered secrets; running builds and agent sessions inside managed cloud VMs shrinks the breach surface while letting Cognition engineers ship from iPads. #security #infrastructure #developer-tools
- [6:51](https://www.youtube.com/watch?v=U92J5mCDLMc&t=411s) Test complex multiplayer and real-time audio flows hermetically inside a single agent VM. Why: To verify Devin's voice and Zoom call features, Cognition had Devin spin up multiple accounts inside one VM, join the same Zoom call, and exchange voice memos automatically. #testing #verification #coding-agents
- [7:22](https://www.youtube.com/watch?v=U92J5mCDLMc&t=442s) Run daily meta-analysis agents over all agent logs, PRs, and token traces to continuously optimize your CI and review pipeline (*Factory Recursive Self-Improvement*). Why: Cognition's Devin posts daily factory-improvement proposals in Slack—such as Node config tweaks shaving 1 minute off CI or lint rules catching 20% more bugs before AI code review. #ci #code-review #automation #agent-loops
- [8:25](https://www.youtube.com/watch?v=U92J5mCDLMc&t=505s) Shift from assigning agents discrete tasks to assigning continuous, metric-owned 'jobs' with automated telemetry and daily progress updates (*Jobs Over Tasks*). Why: Giving an agent a measurable north star (P99 latency, click latency, layout-shift bounding boxes, onboarding retention) lets it instrument telemetry, set Datadog alerts, generate its own tasks, ship fixes 24/7, and text daily progress reports. #agent-loops #automation #productivity #architecture
- [9:57](https://www.youtube.com/watch?v=U92J5mCDLMc&t=597s) Allocate dedicated compute plus a single throughput objective to let agents discover hardware-level optimizations autonomously. Why: Given a permanent pool of early NVIDIA Vera Rubin GPUs (with no pre-built kernels) and a TPM throughput target, Devin discovered 8-9 strategies in ~1 week that pushed Rubin performance from below GB300s to significantly above them. #infrastructure #benchmarks #agent-loops #automation
- [11:27](https://www.youtube.com/watch?v=U92J5mCDLMc&t=687s) Use an existing flagship app as a live blueprint for an autonomous parity agent to ship a second platform with near-zero headcount (*Autonomous Parity Agent*). Why: Wired to iOS repo hooks and Slack feedback, Devin built and maintained Cognition's Android app over 44 days—merging 40-50 PRs/day with pixel-for-pixel live QA recordings and requiring zero human messages on most days. #coding-agents #verification #automation #product-design

## Cases

- [4:46](https://www.youtube.com/watch?v=U92J5mCDLMc&t=286s) **Cognition Internal Engineering & QA**: Manual testing against shared cloud staging environments bottlenecked autonomous agent shipping. → Migrated all services and mocked third-party APIs into Docker Compose VMs rebuilt hourly (with Devin auto-fixing broken snapshots), unlocking 40x merged PRs with 2.7x headcount. #testing #infrastructure #coding-agents
- [9:57](https://www.youtube.com/watch?v=U92J5mCDLMc&t=597s) **Cognition Vera Rubin GPU Inference Stack**: Early NVIDIA Vera Rubin GPUs arrived without pre-built inference kernels and trailed GB300 throughput. → Assigned Devin a dedicated Rubin GPU pool with one goal (maximize TPM); in ~1 week it discovered 8-9 optimizations pushing throughput well past GB300s, approved at the end by a human. #infrastructure #automation #benchmarks
- [11:27](https://www.youtube.com/watch?v=U92J5mCDLMc&t=687s) **Cognition Android App (iOS Parity Build)**: Small engineering team lacked headcount to staff a dedicated Android team alongside iOS. → Connected Devin via permanent repo hooks and Slack feedback to maintain pixel-for-pixel parity with iOS; over 44 days it merged 40-50 PRs/day with live QA recordings and almost no human prompting. #coding-agents #automation #verification

## Quotes

- [4:16](https://www.youtube.com/watch?v=U92J5mCDLMc&t=256s) "It's not just you purchase a coding agent, you got to go change the way you build."
- [7:54](https://www.youtube.com/watch?v=U92J5mCDLMc&t=474s) "Moving from the world where you're giving tasks to your agents to giving jobs to your agents."
- [13:31](https://www.youtube.com/watch?v=U92J5mCDLMc&t=811s) "Most teams are limited by the amount of ambition they have."
