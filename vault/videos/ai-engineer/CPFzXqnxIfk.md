---
guru: ai-engineer
id: CPFzXqnxIfk
title: "Scaling Enterprise AI: Platform Challenges Beyond MCP — Utkarsh Shrivastava, Netflix"
date: 20261130
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 27:30
url: https://www.youtube.com/watch?v=CPFzXqnxIfk
transcript: youtube-captions
tags: [enterprise, strategy, mcp, customer-trust, architecture, security, evals, debugging, ci, model-choice, hallucination, context-management, agent-harnesses, ai-safety, verification, technical-debt, databases, infrastructure]
---

# Scaling Enterprise AI: Platform Challenges Beyond MCP — Utkarsh Shrivastava, Netflix

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261130 · 27:30 · [watch](https://www.youtube.com/watch?v=CPFzXqnxIfk)

Utkarsh Shrivastava from Netflix shares lessons from rolling out an internal agentic suite to over 10,000 employees, showing why connecting data with MCP is the easy part while tool collisions and ambiguous ownership break user trust. He introduces Netflix's 'Three Judges' governance framework (ownership-backed CI evals, evidence over bias, and caller-context intuition), RBAC containment, OLTP-first routing, and risk tiers for irreversible agent actions.

## Lessons

- [2:16](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=136s) Invest in enterprise skills, MCP governance, and human-in-the-loop processes rather than agonizing over which AI vendor tool to buy (*Enterprise AI Iceberg*). Why: In Utkarsh Shrivastava's iceberg model from rolling out to 10,000+ Netflix employees, frontier tools and harnesses are swappable tips of the iceberg while company context and skills below the surface drive value. #enterprise #strategy #mcp
- [4:49](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=289s) Recognize that every new MCP connector increases routing ambiguity and the chance of silently returning the wrong metric. Why: During Netflix's May 19 Rousey vs. Carano live MMA event, asking 'how many people watched?' returned 12.4M from the analytics (OLAP) connector (card average) and later ~12M from the transactional (OLTP) connector (peak live traffic)—eroding trust because both were right under different definitions. #mcp #customer-trust #enterprise
- [6:52](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=412s) Diagnose enterprise tool collisions across three root causes: lexical ambiguity, overlapping scope, and unresolved data ownership (*Three Collision Classes*). Why: MCP solves connectivity but cannot settle company-specific terminology (like 'watched'), competing third-party and internal connectors claiming the same query, or missing authoritative owners. #mcp #enterprise #architecture
- [9:24](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=564s) Apply platform-level RBAC at launch to isolate domain connectors and contain collisions while building real evals. Why: Restricting domains (e.g., marketing only accessing marketing MCPs) at the query platform layer prevents immediate cross-domain routing clashes and can be gradually relaxed later without rewriting routing. #security #enterprise #mcp
- [10:24](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=624s) Build a routing regression eval suite on day one before debugging costs compound exponentially. Why: Without evals, adding skills and connectors forces teams into reactive log archaeology after escalations; Netflix found that waiting even three months makes debugging exponentially harder. #evals #debugging #ci
- [11:56](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=716s) Run 20–50 failure-derived routing eval cases in CI on every connector commit and across every supported model (*Three Judges (Judge 1: Owners)*). Why: Judge 1 (Owners + CI) alerts data owners automatically when a new connector hijacks another team's query, and cross-model runs catch routing shifts when switching models (e.g., from Opus 5.5 to another model). #evals #ci #model-choice
- [14:00](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=840s) Surface and explicitly label competing answers instead of letting recency or tenure bias pick one confident number (*Three Judges (Judge 2: Evidence)*). Why: Judge 2 (Evidence) combats agents favoring newer MCPs with better descriptions or older legacy tools; returning one unlabeled answer destroys trust, whereas labeling both (e.g., card average vs. peak) preserves accuracy as a fallback. #customer-trust #hallucination #evals
- [15:02](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=902s) Use caller identity to resolve ambiguity, and distinguish interactive clarification from autonomous assumptions (*Three Judges (Judge 3: Intuition)*). Why: Judge 3 (Intuition) routes an on-call engineer to peak traffic and a business planner to card average; interactive agents should ask what the user meant, while long-running agents should pick one, state the assumption, and continue. #context-management #agent-harnesses #enterprise
- [16:34](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=994s) Calibrate observability, rollback capability, and eval gates to whether an agent action is read-only, reversible, or irreversible (*Action Reversibility Tiers*). Why: Wrong reads erode trust, reversible writes (dashboard updates) require full audit trails for rollback, and irreversible actions (company-wide emails or earnings-deck numbers) demand the strictest verification. #ai-safety #enterprise #verification
- [19:37](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=1177s) Plan a connector retirement and teardown process alongside connector onboarding. Why: Utkarsh Shrivastava warns Netflix became fast at adding MCPs and plugins but has not yet solved retiring old ones, which steadily worsens routing collisions over time. #mcp #technical-debt #enterprise
- [22:41](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=1361s) Route ambiguous live queries to transactional (OLTP) systems first and hand off to analytics (OLAP) when needed. Why: Netflix initially routed to analytics first and fell back to transactional systems, but reversed the order after discovering not all operational fields propagate to the warehouse whereas transactional stores hold complete source-of-truth records. #databases #architecture #mcp
- [24:46](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=1486s) Wrap existing unified API layers with a default MCP rather than asking every team to build bespoke MCPs. Why: Exposing Netflix's existing API layer through one default MCP avoided a multi-year integration slog, letting teams fail fast and shift engineering effort into routing evals. #mcp #infrastructure #enterprise

## Cases

- [5:20](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=320s) **Netflix (Rousey vs. Carano Live MMA Event)**: Asking the internal agentic suite 'how many people watched?' returned 12.4M from the analytics MCP (card average) and ~12M from the transactional MCP (peak live), causing user distrust. → Instituted the Three Judges framework (CI ownership evals, labeled dual answers for evidence, caller-role intuition) and reversed default routing from OLAP-first to OLTP-first. #mcp #evals #enterprise
- [0:13](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=13s) **Netflix Internal Agentic Suite (10,000+ employees)**: Rolling out enterprise-wide MCP connectors rapidly created cross-domain tool collisions and debugging escalations. → Wrapped existing APIs with a default MCP, enforced platform-level RBAC initially, assigned domain teams domain evals while platform owned cross-domain edge cases, and ran 20–50+ regression cases across all supported models in CI. #enterprise #mcp #ci

## Quotes

- [4:49](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=289s) "Every connector, every tool that you add is another way for the agent to choose wrong."
- [7:52](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=472s) "MCP did solve the connection, but did not solve the disagreement."
- [14:00](https://www.youtube.com/watch?v=CPFzXqnxIfk&t=840s) "Regardless the bad behavior is one confident answer because the right thing to do is you label both."
