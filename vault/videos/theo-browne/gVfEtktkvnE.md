---
guru: theo-browne
id: gVfEtktkvnE
title: "Did Anthropic finally fix MCP?"
date: 20260808
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 18:17
url: https://www.youtube.com/watch?v=gVfEtktkvnE
transcript: youtube-captions
tags: [mcp, agent-harnesses, infrastructure-cost, coding-agents, developer-tools, ai-products, agent-security, model-choice]
---

# Did Anthropic finally fix MCP?

[Theo Browne](../../cards/theo-browne.md) · video · 20260808 · 18:17 · [watch](https://www.youtube.com/watch?v=gVfEtktkvnE)

Theo reacts to the 2026-07-28 MCP spec, which makes the protocol stateless: plain request/response over a single HTTP call instead of a persistent, session-bound connection. He explains why the old stateful design wasted resources and infrastructure, why stateless MCP is now worth building on (cheap serverless hosting, a strict permission boundary for agents), and his main worry, which is version fragmentation because the new spec is not backwards compatible.

## Lessons

- [0:30](https://www.youtube.com/watch?v=gVfEtktkvnE&t=30s) Under the old stateful MCP, every configured server needed a dedicated live connection to the client even if it was never called, so many teams ran MCP servers locally instead of in the cloud. Why: Hosting always-connected servers in the cloud wasn't worth the infrastructure when they sat unused about 99% of the time. #mcp #agent-harnesses #infrastructure-cost
- [5:36](https://www.youtube.com/watch?v=gVfEtktkvnE&t=336s) Stateful MCP overhead multiplies with sub-agents: one Codex run with 5 MCPs that spawns 5 sub-agents can bind about 30 stateful connections on both client and server for a single prompt. Why: Each thread and sub-agent spins up its own connections in case it needs a tool. On a Mac, that many processes triggers sysPolicyd CPU spikes. #mcp #coding-agents #agent-harnesses
- [6:37](https://www.youtube.com/watch?v=gVfEtktkvnE&t=397s) Treat an MCP server as a self-describing HTTP endpoint: it tells the agent what it can do and the agent calls it when needed. No bound session. Why: He argues this is all MCP should ever have done. The new spec uses one HTTP request instead of an init-then-call pair tied to a session ID. #mcp #developer-tools #agent-harnesses
- [7:38](https://www.youtube.com/watch?v=gVfEtktkvnE&t=458s) Stateless MCP removes the need for sticky load balancing and server-side session tracking, so a server can be a simple local HTTP API or a cloud endpoint with a single key. Why: Before, a smart load balancer had to keep routing each client back to the same instance for the whole session. #mcp #infrastructure-cost #developer-tools
- [11:41](https://www.youtube.com/watch?v=gVfEtktkvnE&t=701s) Host MCP servers on Lambda, Cloudflare Workers or other serverless and edge platforms: they scale if usage grows and cost $0 when idle. Why: When a spec needs expensive infrastructure, the chance anyone ships an integration drops sharply. Cheap hosting makes shipping likely. #mcp #infrastructure-cost #ai-products
- [12:11](https://www.youtube.com/watch?v=gVfEtktkvnE&t=731s) For sensitive LLM features, expose a fixed set of MCP endpoints rather than giving the agent a shell or CLI, so it can only do what those endpoints allow. Why: An agent with a CLI can do almost anything. Theo agrees with Simon Willison's plan to lean on MCP for sensitive apps because the scope is auditable. #mcp #ai-products #agent-security
- [13:43](https://www.youtube.com/watch?v=gVfEtktkvnE&t=823s) Don't trust a bare 'supports MCP' claim. Check which spec version both the server and the client harness implement, because new stateless servers won't work with old stateful clients. Why: The new spec isn't backwards compatible, and many harnesses (Claude Code, Codex, OpenCode, Cursor and others) may lag. He compares this to his eight tiers of USB-C cable. #mcp #agent-harnesses #developer-tools
- [16:15](https://www.youtube.com/watch?v=gVfEtktkvnE&t=975s) Use spec adoption as a vendor filter: if an AI coding tool can't update to the new MCP spec quickly, ignore that tool. Why: A vendor whose agents are good enough to sell you on the product should be able to use those agents to update a standard fast. #agent-harnesses #coding-agents #developer-tools
- [16:45](https://www.youtube.com/watch?v=gVfEtktkvnE&t=1005s) If an AI tool isn't shipping meaningful updates every week, assume it has been abandoned internally. Why: Shipping good code with AI is now so easy that there's no excuse for slow iteration. #ai-products #developer-tools
- [17:15](https://www.youtube.com/watch?v=gVfEtktkvnE&t=1035s) To migrate a tool to a new spec, point a strong model at the spec, give it about three test MCP servers to verify against, and expect roughly an hour of work. Why: He says this takes about an hour with Opus, so breaking changes cause churn but are no longer hell. #coding-agents #model-choice #mcp

## Quotes

- [6:37](https://www.youtube.com/watch?v=gVfEtktkvnE&t=397s) "It is just an endpoint that is hit which is to be frank the way it always should have worked"
- [8:39](https://www.youtube.com/watch?v=gVfEtktkvnE&t=519s) "this super fancy spec and protocol got replaced by a markdown file as many things do nowadays"
- [12:42](https://www.youtube.com/watch?v=gVfEtktkvnE&t=762s) "they technically do in the same way that a phone cable might support USBC"
