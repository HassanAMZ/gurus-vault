---
guru: ai-engineer
video: _uyN-ie7L9g
date: 20261206
tags: [security, enterprise, mcp, machine-trust]
---

# Invoice reconciliation agent (regulated enterprise pattern)

**Problem:** An agent processing external supplier PDFs with broad network egress, env-var API keys, extra MCP servers, and no observability can be prompt-injected to exfiltrate secrets

**Advice (AI Engineer (@aiDotEngineer)):** Vault API keys for egress-only injection, route tools through private MCP tunnels, enforce base-to-ceiling YAML policies via NVIDIA OpenShell, add pre-inference PII hooks, and audit stateful session logs offline.

Source: [Machine Trust — CJ Avilla, Anthropic](../../videos/ai-engineer/_uyN-ie7L9g.md) at [6:28](https://www.youtube.com/watch?v=_uyN-ie7L9g&t=388s)
