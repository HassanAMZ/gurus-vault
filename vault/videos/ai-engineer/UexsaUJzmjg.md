---
guru: ai-engineer
id: UexsaUJzmjg
title: "What It Takes to Run a Company on Agent Swarms — Karan Vaidya, Composio"
date: 20261212
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 22:11
url: https://www.youtube.com/watch?v=UexsaUJzmjg
transcript: youtube-captions
tags: [agent-swarms, coding-agents, enterprise, verification, architecture, agent-loops, automation, security, ai-industry, sub-agents, deployment, infrastructure, debugging, ai-safety, mcp, gtm, agent-skills, agent-memory, model-cost, strategy, hiring]
---

# What It Takes to Run a Company on Agent Swarms — Karan Vaidya, Composio

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261212 · 22:11 · [watch](https://www.youtube.com/watch?v=UexsaUJzmjg)

Karan Vaidya, co-founder and CTO of Composio, shares a production case study of running company operations—security, SRE, go-to-market, and hiring—on 24/7 agent swarms. He explains why company-wide agents are harder than coding agents and lays out concrete patterns for event/cron triggers, surface-area isolation, scoped credentials, bidirectional prompt-injection firewalls, and swarm cost governance.

## Lessons

- [2:18](https://www.youtube.com/watch?v=UexsaUJzmjg&t=138s) Coding agents went autonomous first because software repos already provide unified context, automated tests, git history, code review, and instant rollback. Why: By contrast, company operations span 100+ apps (106 on average) with fragmented context across chats/calls, almost no automated verifiability, and no git-revert undo. #agent-swarms #coding-agents #enterprise #verification
- [3:51](https://www.youtube.com/watch?v=UexsaUJzmjg&t=231s) Structure operational swarms on a uniform loop: cron or event trigger, fan-out to one agent per surface area, anomaly judgment, and Slack escalation to the right human owner (*One Surface Per Agent*). Why: Assigning strictly one agent per surface area (e.g., Datadog logs vs CloudTrail) prevents attention conflicts across noisy systems while keeping humans as the final reviewer. #agent-swarms #architecture #agent-loops #automation
- [5:53](https://www.youtube.com/watch?v=UexsaUJzmjg&t=353s) Build automated agentic defense because attackers already run agent swarms faster than human patch cycles. Why: Citing Mandiant and Google threat intelligence, patch-to-exploit time shrank from 63 days to -7 days (attacks begin before patches ship), 80-90% of attacks use agents, and breaches unfold in 4-6 hours. #security #agent-swarms #ai-industry
- [6:25](https://www.youtube.com/watch?v=UexsaUJzmjg&t=385s) Pair a slower threat-intelligence parent swarm with a fast log-monitoring child swarm and a severity split between paging and morning queues (*Parent-Child Security Swarm*). Why: Composio runs a 3-hour parent swarm over CVE feeds, vendor advisories, GitHub advisories, and breach write-ups, plus a 30-minute child swarm over Cloudflare, Datadog, and workspace logs that wakes humans only on high-risk patterns and queues lower-severity findings for morning review. #agent-swarms #security #sub-agents #automation
- [8:58](https://www.youtube.com/watch?v=UexsaUJzmjg&t=538s) Trigger SRE agent swarms on every production deploy, env var change, or config edit to catch incidents before blast radius expands. Why: Roughly 70% of incidents trace back to production changes; Composio's deploy-triggered swarm monitors APIs, databases, and customer output logs to post rollback recommendations tagging the deploy owner in Slack within 14 minutes. #agent-swarms #deployment #infrastructure #debugging
- [11:02](https://www.youtube.com/watch?v=UexsaUJzmjg&t=662s) Maximize scoped read connectivity across company apps while strictly withholding production write permissions from probabilistic agents. Why: Broader read access lets swarms discover anomalies before humans notice, but non-deterministic agents remain susceptible to errors and prompt injection that could take down prod or breach customer data. #security #agent-swarms #infrastructure #enterprise
- [12:04](https://www.youtube.com/watch?v=UexsaUJzmjg&t=724s) Protect operational swarms with a bidirectional agent firewall inspecting both untrusted external inputs and outbound agent actions (*Bidirectional Agent Firewall*). Why: Swarms ingest hostile text (CVEs, GitHub issues containing instructions like installing a malicious MCP server); just as Cloudflare WAF guarded deterministic web apps, Composio trained small language models on 1.5 billion monthly tool executions to block prompt injections and misaligned outbound calls. #security #ai-safety #agent-swarms #mcp
- [16:38](https://www.youtube.com/watch?v=UexsaUJzmjg&t=998s) Combine surface-area agents with cross-surface pattern-based agents to detect distributed attacks that look benign inside any single service (*Surface + Pattern Agents*). Why: Once an attack vector is known (e.g., failed OAuth/logins correlating with Datadog usage spikes), a dedicated pattern agent correlates across surfaces; deterministic detections are compiled into code while ambiguous judgments stay on LLMs. #agent-swarms #security #architecture
- [18:10](https://www.youtube.com/watch?v=UexsaUJzmjg&t=1090s) Govern fuzzy go-to-market and marketing swarms by keeping human reviews in one thread and compiling corrections into persistent skills and memory. Why: When humans review proposed outputs and reply with corrections, logging 'do not do' memories and updating company writing skills prevents recurring slop without fully deterministic tests. #gtm #agent-skills #agent-memory #agent-swarms
- [19:12](https://www.youtube.com/watch?v=UexsaUJzmjg&t=1152s) Evaluate swarm token spend against hiring cost, and periodically prune self-expanding swarms to stop redundant agent sprawl. Why: AI OPEX vs human salary OPEX sits around 0.1% at Fortune 500s and ~10% at tech-forward firms like Stripe, making swarms far cheaper than hiring for startups; however, research swarms spawning 3-4 new agents per day from a 10-agent baseline create linear cost spikes and duplicate agents that must be deduplicated. #model-cost #agent-swarms #strategy #hiring

## Cases

- [6:25](https://www.youtube.com/watch?v=UexsaUJzmjg&t=385s) **Composio Security Operations**: Credential infrastructure faces agent-driven attacks unfolding in 4-6 hours, often 7 days before patches exist. → Deployed a 3-hour parent swarm scanning CVEs/advisories/breach write-ups paired with 30-minute child swarms scanning Cloudflare, Datadog, and workspace logs, paging humans on critical hits and queuing minor alerts for morning review. #security #agent-swarms #automation
- [8:58](https://www.youtube.com/watch?v=UexsaUJzmjg&t=538s) **Composio SRE & Deployments**: Developer infrastructure downtime cascades to customers' end users, and 70% of incidents stem from production deploys or config changes. → Triggered an SRE swarm on every deploy/config change to inspect resource metrics, APIs, and user logs, posting rollback recommendations tagging the deploy owner in Slack within 14 minutes. #deployment #infrastructure #agent-swarms
- [13:36](https://www.youtube.com/watch?v=UexsaUJzmjg&t=816s) **Composio Agent Firewall**: Agents reading untrusted external feeds and GitHub issues risk prompt injection and malicious MCP installation. → Used prompt-injection telemetry from 1.5 billion monthly tool executions to train small language models that screen both inbound untrusted context and outbound misaligned actions. #security #ai-safety #mcp

## Quotes

- [5:53](https://www.youtube.com/watch?v=UexsaUJzmjg&t=353s) "It used to take 63 days from a patch to kind of like exploitation to happen, now it's minus seven."
- [12:35](https://www.youtube.com/watch?v=UexsaUJzmjg&t=755s) "Don't want your protector to be hacked and cause an incident."
- [15:07](https://www.youtube.com/watch?v=UexsaUJzmjg&t=907s) "Attackers already run swarms of agents, run yours with connectivity and a firewall."
