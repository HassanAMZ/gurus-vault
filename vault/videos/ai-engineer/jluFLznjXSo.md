---
guru: ai-engineer
id: jluFLznjXSo
title: "The New Job of the Data Team Is Providing Context to AI — George Fraser, Fivetran"
date: 20261205
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 27:21
url: https://www.youtube.com/watch?v=jluFLznjXSo
transcript: youtube-captions
tags: [data-context, ai-products, strategy, automation, architecture, enterprise, mcp, agent-harnesses, agents-md, context-management, agent-memory, infrastructure, coding-agents, agent-skills, prompting, evals, ci, testing, code-quality]
---

# The New Job of the Data Team Is Providing Context to AI — George Fraser, Fivetran

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261205 · 27:21 · [watch](https://www.youtube.com/watch?v=jluFLznjXSo)

George Fraser, CEO of Fivetran (recently merged with dbt Labs), explains why business intelligence dashboards are giving way to short-lived AI-generated artifacts and why data teams now own AI context. He argues against wiring agents directly to raw SaaS systems via an 'MCP web' and instead demonstrates putting modeled structured data, vectorized unstructured text, and a simple `agents.root` metadata schema inside one SQL data warehouse.

## Lessons

- [1:13](https://www.youtube.com/watch?v=jluFLznjXSo&t=73s) George Fraser argues traditional human-built BI dashboards are dying in favor of fast, short-lived AI-generated artifacts grounded in clean data (*Artifacts over dashboards*). Why: AI agents already excel at writing SQL and generating charts, so human data teams should shift from building static dashboards to supplying trustworthy context. #data-context #ai-products #strategy #automation
- [4:16](https://www.youtube.com/watch?v=jluFLznjXSo&t=256s) Connect AI agents to the same centralized, modeled data warehouse built for human BI rather than inventing a parallel AI data stack (*AI as a new consumer of the data stack*). Why: Ramp, Stripe (Kai), DoorDash (Vera), OpenAI, and Anthropic all point their internal data agents at their existing dbt-modeled warehouses because simplified cross-system models work equally well for humans and anthropomorphic AI. #data-context #architecture #enterprise #ai-products
- [6:17](https://www.youtube.com/watch?v=jluFLznjXSo&t=377s) Avoid the 'MCP web' anti-pattern of connecting analytical AI agents directly to raw SaaS systems of record via MCP servers (*MCP web anti-pattern*). Why: Source systems like Salesforce have messy uncleaned data, weak proprietary query dialects (SOQL, JQL, Slack search), and no way to perform joins across systems. #mcp #data-context #architecture #agent-harnesses
- [8:21](https://www.youtube.com/watch?v=jluFLznjXSo&t=501s) Reserve federated MCP connectors for taking actions and reading just-updated single records rather than answering analytical questions. Why: Federated MCP tools provide zero latency for live mutations or single-record lookups, while replicated warehouses handle cleaned joins and broad business context. #mcp #architecture #data-context
- [10:51](https://www.youtube.com/watch?v=jluFLznjXSo&t=651s) Store the agent's database metadata map inside the database itself using an `agents` schema and an `agents.root` table of markdown blobs instead of buying a separate context catalog tool (*agents.root (AGENTS.md for databases)*). Why: Metadata is just data; an `agents.root` entrypoint acts like `AGENTS.md` for databases, and Fivetran populates its production `agents` tables directly from its Looker model. #agents-md #data-context #context-management #architecture
- [12:24](https://www.youtube.com/watch?v=jluFLznjXSo&t=744s) Pair stateless LLM agents with SQL databases because their strengths and weaknesses are exact mirror images. Why: Agents interpret open-ended questions and explain answers in plain English but remember nothing ('like the guy in Memento') and are non-deterministic, whereas databases remember deterministically. #agent-memory #architecture #data-context
- [13:57](https://www.youtube.com/watch?v=jluFLznjXSo&t=837s) Store unstructured text (call transcripts, rules, glossaries) directly in SQL text columns and index them with your data warehouse's native vector indexes instead of adding a standalone vector database (*Hybrid SQL + vector queries*). Why: Keeping structured and unstructured data in one warehouse lets agents run hybrid queries combining vector search predicates with structured SQL filters and joins. #data-context #infrastructure #architecture
- [16:58](https://www.youtube.com/watch?v=jluFLznjXSo&t=1018s) Have coding agents write custom ingestion connectors and dbt vectorization models using an SDK skill rather than hand-coding pipelines. Why: Fraser used Codex with the Fivetran Connector SDK skill to build two F1 connectors and dbt models that incrementally embed text and create BigQuery vector indexes. #coding-agents #agent-skills #automation #data-context
- [17:58](https://www.youtube.com/watch?v=jluFLznjXSo&t=1078s) Keep a data agent's system prompt tiny—just point it to `agents.root`—so schema updates propagate automatically without prompt edits. Why: Every run reads the live metadata tables first (e.g., `tables`, `joins`, `columns` describing 30 normalized tables) and executes quick reconnaissance queries before building complex joins. #prompting #context-management #data-context
- [18:29](https://www.youtube.com/watch?v=jluFLznjXSo&t=1109s) Guard data agents against regressions with deterministic CI evals containing questions with known correct answers. Why: Fraser runs a simple Python CI suite with 10-option multiple-choice data questions to verify pipeline and metadata changes don't break analytical accuracy. #evals #ci #testing #data-context
- [21:05](https://www.youtube.com/watch?v=jluFLznjXSo&t=1265s) Start database context mapping with just three metadata tables—`tables`, `joins`, and `columns`—and refactor AI-generated scaffolding after the first working pass. Why: Fraser built the complete F1 structured+unstructured agent in ~5 hours total: 2 hours generating it hands-off and 3 hours cleaning up the architecture after inspecting the code. #data-context #code-quality #architecture
- [26:16](https://www.youtube.com/watch?v=jluFLznjXSo&t=1576s) Keep context definitions in code and rely on standard database components rather than over-engineered walled-garden context wrappers. Why: Putting smarter models directly in charge of standard SQL + code-defined metadata scales automatically with every model upgrade and lets agents maintain the definitions themselves. #strategy #architecture #data-context #coding-agents

## Cases

- [2:44](https://www.youtube.com/watch?v=jluFLznjXSo&t=164s) **Ramp, Stripe, DoorDash, OpenAI, and Anthropic**: How to give business users and autonomous agents accurate, data-grounded answers to open-ended company questions. → All five built internal agentic data analysts (including Stripe's Kai and DoorDash's Vera) pointing directly at their existing modeled BI data warehouses (e.g., Fivetran + dbt + Snowflake) rather than querying SaaS apps via an MCP web. #data-context #enterprise #architecture
- [9:21](https://www.youtube.com/watch?v=jluFLznjXSo&t=561s) **Fivetran**: Power both internal Slack/Claude business analytics and an autonomous customer support agent from a complex 10-year-old data estate. → Connected Slack, Claude, and the autonomous support agent through one MCP server to BigQuery + a 10-year dbt model, adding an `agents` metadata schema populated from Looker so the support agent answers high-confidence customer questions automatically. #data-context #mcp #ai-products #automation
- [14:57](https://www.youtube.com/watch?v=jluFLznjXSo&t=897s) **Formula 1 Hybrid Data Agent Demo (Fivetran)**: Answer hybrid questions combining race telemetry with unstructured F1 rules, glossary terms, and post-race press conference transcripts. → Ingested Open F1 API telemetry and F1 website text via Codex-generated Fivetran connectors into BigQuery, vectorized text in dbt, mapped 30 normalized tables using 3 `agents` tables (`tables`, `joins`, `columns`), and added 10-option CI evals in ~5 hours total. #data-context #evals #coding-agents

## Quotes

- [1:13](https://www.youtube.com/watch?v=jluFLznjXSo&t=73s) "Business intelligence is dead. We have artifacts now instead of dashboards."
- [4:16](https://www.youtube.com/watch?v=jluFLznjXSo&t=256s) "AI is from this point of view a new consumer of the data stack."
- [26:16](https://www.youtube.com/watch?v=jluFLznjXSo&t=1576s) "The data team should own your context."
