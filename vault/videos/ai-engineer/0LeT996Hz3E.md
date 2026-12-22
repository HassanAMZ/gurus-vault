---
guru: ai-engineer
id: 0LeT996Hz3E
title: "Engineer Your Coding Agents Like Any Other System — Zach Lloyd, Warp"
date: 20261120
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 18:30
url: https://www.youtube.com/watch?v=0LeT996Hz3E
transcript: youtube-captions
tags: [coding-agents, enterprise, security, model-cost, architecture, evals, automation, infrastructure, ci, benchmarks, developer-tools, productivity, agent-harnesses, mcp, data-context, model-choice, strategy, testing, code-quality, debugging, agent-loops, agent-skills]
---

# Engineer Your Coding Agents Like Any Other System — Zach Lloyd, Warp

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261120 · 18:30 · [watch](https://www.youtube.com/watch?v=0LeT996Hz3E)

Zach Lloyd, founder and CEO of Warp (and former Google Docs principal engineer), argues that teams must evolve from ad-hoc local coding-agent multi-threading to disciplined 'factory engineering.' He defines a six-layer, Terraform-style 'factories as code' architecture with centralized session capture, online LLM-as-a-judge evals, self-improvement PR loops, and private task-replay benchmarks to optimize real cost and throughput.

## Lessons

- [1:31](https://www.youtube.com/watch?v=0LeT996Hz3E&t=91s) Move beyond local interactive coding-agent multi-threading when scaling an engineering org because local setups hit throughput, cost, and security ceilings. Why: Interactive prompting caps automation at human throughput, fragmented local models/skills block org-wide cost optimization, and unmonitored laptop agents create security and governance gaps. #coding-agents #enterprise #security #model-cost
- [3:03](https://www.youtube.com/watch?v=0LeT996Hz3E&t=183s) Define a true software factory narrowly as a code-defined, closed-loop system for continuously measuring and improving cloud coding agents (*Closed-loop cloud software factory*). Why: Loose automations, AI teammates, shared MCPs, and personal swarms are useful primitives, but without declarative config and closed-loop measurement they cannot compound reliably. #architecture #coding-agents #evals #automation
- [4:05](https://www.youtube.com/watch?v=0LeT996Hz3E&t=245s) Encode every agent workflow, trigger, policy, repo scope, and MCP declaratively in Terraform-style 'factories as code.' (*Factories as code*). Why: Declarative factory config lets teams branch, A/B test, roll back workflow changes, and—crucially—let coding agents open PRs to improve the factory itself. #infrastructure #architecture #automation #ci
- [5:39](https://www.youtube.com/watch?v=0LeT996Hz3E&t=339s) Master 'factory engineering' tools—evals, self-improvement loops, private benchmarks, and A/B tests—the way past engineers mastered debuggers and profilers (*Factory engineering*). Why: Deploying coding agents on 'vibes' leaves cost, quality, and throughput unoptimized; top engineers now combine product engineering with systematic factory engineering. #evals #benchmarks #developer-tools #productivity
- [8:12](https://www.youtube.com/watch?v=0LeT996Hz3E&t=492s) Structure an agentic factory around six decoupled layers: factories as code, data/context capture, multi-platform sandboxes, multi-model/multi-harness inference, orchestration, and API/MCP-first integrations (*Six-layer software factory stack*). Why: Decoupling sandboxed compute and inference from workflow orchestration keeps runs reproducible, secure, and accessible from Slack, Linear, Jira, GitHub, and other agents. #architecture #infrastructure #agent-harnesses #mcp
- [8:43](https://www.youtube.com/watch?v=0LeT996Hz3E&t=523s) Centrally capture every agent conversation, diff, screenshot, and video across the team as the raw telemetry for continuous improvement. Why: Central cloud recording requires zero laptop instrumentation, gives a live Google Docs-style view of org agent runs, and supplies the corpus needed for online evals and replays. #data-context #infrastructure #evals #enterprise
- [9:46](https://www.youtube.com/watch?v=0LeT996Hz3E&t=586s) Treat both models and coding harnesses (Claude Code, Codex, Pi, Warp, custom harnesses) as interchangeable degrees of freedom to test empirically. Why: Different harnesses and models excel at different task types; locking into one vendor prevents optimizing the cost-quality frontier. #model-choice #agent-harnesses #model-cost #strategy
- [12:50](https://www.youtube.com/watch?v=0LeT996Hz3E&t=770s) Track agentic automation rate (human interactions per PR) and token cost per run right beside traditional DORA metrics like cycle time and throughput. Why: Without explicit cost and human-touch telemetry, teams fly blind on whether new prompts, models, or agents actually improve ROI. #model-cost #productivity #evals #enterprise
- [13:20](https://www.youtube.com/watch?v=0LeT996Hz3E&t=800s) Run automated online eval scorers across all recorded coding-agent sessions to detect recurring failure modes like redundant test generation (*Online session evals*). Why: Warp uses a dedicated online eval that flags agents writing unnecessary tests so the team can pinpoint root causes and tighten factory workflows. #evals #testing #code-quality #debugging
- [14:50](https://www.youtube.com/watch?v=0LeT996Hz3E&t=890s) Close the self-improvement loop by pointing meta-agents at failed online eval scores so they diagnose patterns and open PRs against the factory-as-code repo (*Self-improvement factory loop*). Why: Turning eval failures into automated PRs against declarative factory configs lets the system continuously fix its own recurring mistakes without manual log-reading. #agent-loops #evals #automation #ci
- [15:52](https://www.youtube.com/watch?v=0LeT996Hz3E&t=952s) Build a private replay benchmark from your own real historical tasks to test models, harnesses, and skill ablations instead of trusting Twitter hype or public leaderboards (*Private task-replay benchmarking*). Why: Replaying real internal tasks plots your true cost-vs-quality Pareto frontier and reveals whether deleting a skill actually improves factory performance. #benchmarks #evals #model-choice #agent-skills

## Cases

- [11:50](https://www.youtube.com/watch?v=0LeT996Hz3E&t=710s) **Warp (Internal Software Factory)**: Maximize engineering throughput while controlling token costs and preventing recurring agent failure modes across the team. → Built a Terraform-style declarative factory with live org-wide session tracking, DORA + cost + human-interactions-per-PR dashboards, online evals (e.g., redundant-test detection), automated self-improvement PRs against factory code, and private task-replay cost/quality benchmarks. #developer-tools #evals #benchmarks #model-cost

## Quotes

- [3:34](https://www.youtube.com/watch?v=0LeT996Hz3E&t=214s) "A code-defined closed loop system for continuously measuring and improving cloud coding agents."
- [15:52](https://www.youtube.com/watch?v=0LeT996Hz3E&t=952s) "The only way to answer those questions for real is to test on your own data."
- [17:28](https://www.youtube.com/watch?v=0LeT996Hz3E&t=1048s) "Engineer your agents. It's a new engineering primitive."
