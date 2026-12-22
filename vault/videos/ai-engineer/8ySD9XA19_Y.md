---
guru: ai-engineer
id: 8ySD9XA19_Y
title: "Build Your Own Agent Harness with eve and Vercel — Owen Kephart, Vercel"
date: 20261208
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 1:00:14
url: https://www.youtube.com/watch?v=8ySD9XA19_Y
transcript: youtube-captions
tags: [agent-harnesses, enterprise, productivity, infrastructure, agent-loops, architecture, agent-skills, developer-tools, evals, product-design, ai-products, security, mcp, deployment, testing, context-management, ai-safety, customer-trust]
---

# Build Your Own Agent Harness with eve and Vercel — Owen Kephart, Vercel

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261208 · 1:00:14 · [watch](https://www.youtube.com/watch?v=8ySD9XA19_Y)

Owen Kephart, an engineer on Eve at Vercel, walks through the architectural challenges of turning a simple local agent loop into a production company-wide agent harness. He details Vercel's design choices for Eve 1.0: filesystem-defined agents, customizable Slack/Teams channels, per-user delegated OAuth, serverless durable workflows, brain-vs-sandbox credential isolation, deterministic approval gates, and multi-tier evals.

This is a 1:00:14 video. These are selected points only; watch it for the full teaching.

## Lessons

- [1:15](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=75s) Standardize fragmented internal agent experiments onto a single shared company-brain harness treated as critical infrastructure (*Company Brain*). Why: After a Cambrian explosion of ad-hoc agents at Vercel, centralizing on Eve created one Slack agent handling coding, Notion policies, Datadog/Vercel incident logs, and customer research—so relied upon that slowness triggers an internal incident. #agent-harnesses #enterprise #productivity #infrastructure
- [4:51](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=291s) The core agent loop is just a trivial while loop; production harness engineering is really about channels, auth, durable compute, isolation, and evals. Why: Streaming model replies and executing tool calls locally takes minimal code, whereas multi-user access, long-lived idle sessions, security boundaries, and preventing regressions across contributors are the real engineering problems. #agent-harnesses #agent-loops #architecture
- [5:51](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=351s) Represent agent configs, tools, and skills as clean filesystem conventions and ship bundled docs inside the package so agents can self-modify reliably. Why: Mapping tool names to filenames makes the harness intuitive for humans and coding agents alike; Vercel runs dedicated authoring evals to ensure models can modify Eve codebases accurately using the bundled docs. #agent-harnesses #agent-skills #developer-tools #evals
- [7:55](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=475s) Keep channel routing and presentation logic in user-owned code so you can tune wake-up triggers and capture inline feedback (*Channels Abstraction*). Why: Responding to every Slack message is annoying, while strict @mention defaults miss helpful moments; owning channel code lets teams plug in keyword filters or a lightweight relevance classifier for ambient listening and attach Block Kit voting buttons. #agent-harnesses #product-design #ai-products
- [10:26](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=626s) Avoid shared service accounts for company agents; enforce per-user delegated OAuth deterministically at the framework level (*Per-User Delegated Auth*). Why: Broad service accounts leak executive financial data to engineers or let execs approve Terraform plans, while narrow accounts make bots useless; Eve binds MCP/tool OAuth to each individual speaker inside a thread so teammates cannot piggyback on another user's connected Notion token. #security #agent-harnesses #mcp #enterprise
- [13:29](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=809s) Run company-scale agent sessions on serverless durable event-log workflows instead of always-on VMs (*Durable Event-Log Workflows*). Why: Company bots accumulate millions of mostly idle Slack-thread sessions with spiky 9am traffic and zero 1am traffic; persisting every step in an event log (Workflows SDK on Postgres or Vercel storage) releases 100% of compute while waiting days for approvals and survives crashes on any machine. #infrastructure #architecture #agent-harnesses #deployment
- [17:35](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=1055s) Separate the agent harness ('brain') from the code-execution sandbox ('hands') so credentials never sit where model-generated Bash runs (*Separate Hands from Brain*). Why: Even benign persistent agents poke around disk files and accidentally leak secrets when creds live inside sandboxes, and waking heavy sandbox snapshots for simple non-code turns wastes latency and money. #security #architecture #agent-harnesses #infrastructure
- [20:38](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=1238s) Guard shared agent harnesses with automated session evals because adding one zealous skill or 50 extra tools causes non-local regressions (*Three-Tier Harness Testing*). Why: Agent behavior is non-local and sensitive to context bloat; Vercel layers unit tests, session evals asserting exact skill/tool invocations plus LLM-as-judge checks, and a custom Slack Block Kit simulator deployed on every PR preview. #evals #testing #context-management #agent-skills
- [38:12](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=2292s) Enforce human-in-the-loop tool approvals inside the framework runtime rather than via prompt instructions (*Framework Approval Policies*). Why: Framework-level approval policies intercept tool calls before execution, display exact tool inputs across any channel (Slack, Teams, TUI, web), and give the model zero ability to bypass the gate. #ai-safety #security #agent-harnesses
- [53:33](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=3213s) Wrap customer-facing agents with an error-handling presentation layer so raw tool failures never surface to end users. Why: While raw error traces are tolerable in internal Slack demos, Vercel's customer-facing Vercel Agent and Docs Agent intercept and sanitize failures before rendering replies. #ai-products #customer-trust #product-design
- [58:22](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=3502s) When sandboxed code genuinely needs authenticated API calls like GitHub, inject credentials at an external proxy perimeter outside the sandbox (*Credential-Injecting Proxy Perimeter*). Why: Routing sandbox traffic through a host-side proxy lets model-generated scripts call external APIs while keeping raw secrets completely unreachable to the sandbox and model. #security #infrastructure #agent-harnesses

## Quotes

- [4:51](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=291s) "Agents actually at their core are really really simple. It's really just a while loop."
- [11:58](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=718s) "You can just use the permissions of the person that's asking, right?"
- [38:44](https://www.youtube.com/watch?v=8ySD9XA19_Y&t=2324s) "It has no ability to bypass that approval in any way."
