---
guru: ai-engineer
id: 8y9S9nh60zQ
title: "AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind"
date: 20261209
kind: video
format: teaching
value: medium
channel: @aiDotEngineer
duration: 40:01
url: https://www.youtube.com/watch?v=8y9S9nh60zQ
transcript: youtube-captions
tags: [agent-harnesses, infrastructure, developer-tools, agent-skills, agents-md, agent-loops, context-management, architecture, sub-agents, model-cost, debugging, deployment, security, mcp, enterprise, code-review]
---

# AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261209 · 40:01 · [watch](https://www.youtube.com/watch?v=8y9S9nh60zQ)

Philipp Schmid of Google DeepMind runs a hands-on workshop on Gemini Managed Agents, Google's remote agent API built on top of the Antigravity harness. He demonstrates wiring up a remote GitHub PR reviewer with skills, MCP servers, separated conversation and sandbox state, and an egress-proxy Credentials API that keeps real secrets completely out of the sandbox.

## Lessons

- [0:31](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=31s) Gemini Managed Agents packages the Antigravity agent harness and a remote sandbox behind a single server-side Interactions API call (*Gemini Managed Agents*). Why: Developers can run remote coding, document, or knowledge-work agents with custom models (like Gemini 4 Carbon), system instructions, skills, and MCP servers without managing sandbox infrastructure. #agent-harnesses #infrastructure #developer-tools
- [5:07](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=307s) Configure remote agent sandboxes through files rather than custom glue code. Why: The default managed Ubuntu sandbox (16 GB RAM, 4-8 vCPUs) automatically loads `.agents/` skills, scripts, and `AGENTS.md` files identically to local Antigravity IDE sessions. #agent-skills #agents-md #agent-harnesses
- [6:07](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=367s) Offload tool execution loops and context compaction to the managed server-side harness (*Interactions API*). Why: The Interactions API ships with built-in Google Search, code execution, filesystem tools, and automatic context compaction before hitting context limits, looping server-side until the task completes. #agent-loops #context-management #agent-harnesses
- [7:08](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=428s) Decouple conversation state from machine environment state so multiple agents can collaborate over persistent files. Why: Gemini Managed Agents tracks interaction IDs and environment IDs separately, allowing follow-up calls or sub-agents to share artifacts in one sandbox without tying files to a single conversation thread. #architecture #sub-agents #infrastructure
- [22:20](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1340s) Keep AGENTS.md concise and move specialized workflows into skills that load on demand. Why: In the managed `.agents/` layout, `AGENTS.md` is injected into every single request, whereas skills only place their name and description in system instructions until the agent chooses to read them. #agents-md #agent-skills #context-management
- [24:53](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1493s) Use serverless ephemeral sandboxes to eliminate idle compute cost for bursty background agents. Why: Managed agent sandboxes run only during the active server-side loop and shut down immediately afterward; during preview, sandbox compute is free and users pay only for model tokens. #infrastructure #model-cost
- [25:56](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1556s) Stream every intermediate agent action to external observability tools when native tracing is missing. Why: Although native AI Studio traces for managed agents are still in development, the streaming API emits every tool and reasoning step so teams can pipe traces into LangSmith or open-source tracers. #debugging #developer-tools #infrastructure
- [26:56](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1616s) Scale remote agents horizontally by spawning fresh environments from a pre-scaffolded template rather than scaling one environment instance (*Environments API*). Why: One environment ID maps to one instance to avoid impossible file-sync conflicts; teams pre-scaffold shared skills/artifacts and create a new environment per concurrent request, exporting outputs via the Environments API. #infrastructure #architecture #deployment
- [29:00](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1740s) Never place real API keys or OAuth tokens inside an agent's execution sandbox. Why: Plaintext environment variables or local credential files inside a sandbox are trivially exfiltrated via prompt injection asking the agent to print or POST its environment. #security #agent-harnesses
- [30:00](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1800s) Inject dummy placeholders into the sandbox and swap real secrets in a domain-allowlisted egress proxy (*Credentials API*). Why: Gemini's Credentials API maps each secret to trusted domain allowlists (including remote MCP servers); the egress proxy injects the real bearer/OAuth token only for allowlisted destinations, blocking exfiltration to attacker URLs. #security #mcp #infrastructure
- [33:35](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=2015s) Make agent credentials write-only and decoupled by reference for zero-downtime key rotation (*Credentials API*). Why: Once created in the Credentials API, secret values can never be read back or edited—only referenced or deleted—letting teams rotate tokens (e.g., every 7 days) without rebuilding or modifying agent sandboxes. #security #deployment #enterprise

## Cases

- [1:01](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=61s) **Google DeepMind (Gemini Managed Agents)**: Teams moving coding and knowledge-work agents from local machines to production need remote compute and external integrations (like GitHub MCP) without exposing OAuth tokens to prompt injection. → Built a remote GitHub PR reviewer using the Interactions API, `.agents/` skills, a remote GitHub MCP server, and the egress-proxy Credentials API so the agent uses dummy tokens inside its sandbox while the proxy injects real OAuth credentials only on allowlisted GitHub requests. #security #mcp #agent-harnesses #code-review

## Quotes

- [7:08](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=428s) "We really separate between the model context and the environment context because the environment can be shared between agents."
- [29:00](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1740s) "Tokens don't belong into the sandbox, right?"
- [31:03](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1863s) "The token stays outside of the sandbox."
