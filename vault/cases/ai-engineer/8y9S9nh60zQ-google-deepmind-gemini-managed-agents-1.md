---
guru: ai-engineer
video: 8y9S9nh60zQ
date: 20261209
tags: [security, mcp, agent-harnesses, code-review]
---

# Google DeepMind (Gemini Managed Agents)

**Problem:** Teams moving coding and knowledge-work agents from local machines to production need remote compute and external integrations (like GitHub MCP) without exposing OAuth tokens to prompt injection.

**Advice (AI Engineer (@aiDotEngineer)):** Built a remote GitHub PR reviewer using the Interactions API, `.agents/` skills, a remote GitHub MCP server, and the egress-proxy Credentials API so the agent uses dummy tokens inside its sandbox while the proxy injects real OAuth credentials only on allowlisted GitHub requests.

Source: [AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind](../../videos/ai-engineer/8y9S9nh60zQ.md) at [1:01](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=61s)
