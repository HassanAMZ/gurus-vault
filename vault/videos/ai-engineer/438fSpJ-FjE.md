---
guru: ai-engineer
id: 438fSpJ-FjE
title: "Ontologies as Guardrails for Agents — Frank Coyle, UC Berkeley"
date: 20261129
kind: video
format: teaching
value: medium
channel: @aiDotEngineer
duration: 26:36
url: https://www.youtube.com/watch?v=438fSpJ-FjE
transcript: youtube-captions
tags: [ontologies, architecture, ai-safety, hallucination, agent-loops, agent-harnesses, verification, security, data-context, developer-tools]
---

# Ontologies as Guardrails for Agents — Frank Coyle, UC Berkeley

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261129 · 26:36 · [watch](https://www.youtube.com/watch?v=438fSpJ-FjE)

Frank Coyle from UC Berkeley presents neurosymbolic AI—combining probabilistic LLM agent loops on the inside with formal ontologies and deterministic logical guardrails on the outside. He walks through intercepting tool calls via harness hooks, climbing the Taxonomy → Ontology → Knowledge Graph → Guardrails ladder, borrowing standard vocabularies (`schema.org`, `FOAF`, `SKOS`, `PROV-O`), and validating agent I/O with Pydantic, SHACL, SPARQL, and SWRL.

## Lessons

- [2:50](https://www.youtube.com/watch?v=438fSpJ-FjE&t=170s) Pair probabilistic LLM agents with formal logical ontologies in a neurosymbolic architecture—probabilistic reasoning inside, deterministic constraints outside (*Neurosymbolic AI*). Why: Combining both AI lineages preserves LLM flexibility while enforcing hard domain rules that weights alone cannot guarantee. #ontologies #architecture #ai-safety #hallucination
- [3:53](https://www.youtube.com/watch?v=438fSpJ-FjE&t=233s) Treat hallucinations as an intrinsic property of probabilistic navigation over latent embedding spaces (e.g., 4,096-dimensional vectors), not a fixable database lookup bug. Why: LLMs are 'brains in a box' doing tokens-in, tokens-out prediction rather than storing verifiable facts, so external knowledge systems must ground claims. #hallucination #ontologies #ai-safety
- [5:57](https://www.youtube.com/watch?v=438fSpJ-FjE&t=357s) Recognize that wrapping an LLM in a control loop (sequence, conditionals, loops) makes it Turing-computable per Böhm–Jacopini—making the loop itself the control surface. Why: An LLM alone cannot act; the surrounding Python loop executes tool calls when `stop_reason == tool_use` and feeds observations back. #agent-loops #architecture #agent-harnesses
- [9:00](https://www.youtube.com/watch?v=438fSpJ-FjE&t=540s) Model the agent `while` loop as a data-flow diagram and place deterministic validation gates both before tool execution (input shape) and after tool return (semantic verification) (*Agent loop as data flow*). Why: Every loop transition between LLM output and external execution is an interception point where invalid or policy-violating actions can be blocked. #agent-loops #verification #security #ontologies
- [11:31](https://www.youtube.com/watch?v=438fSpJ-FjE&t=691s) Use native agent harness hooks (`UserPromptSubmit`, `PermissionRequest`, `PreToolUse`, `PostToolUse`, session start/end) to enforce guardrails without rewriting core model orchestration. Why: Frontier harnesses like Claude expose lifecycle events where external scripts can validate inputs, audit actions, and check outputs deterministically. #agent-harnesses #security #verification
- [14:08](https://www.youtube.com/watch?v=438fSpJ-FjE&t=848s) Build domain guardrails sequentially up a four-rung ladder: Taxonomy (shared glossary & synonyms) → Ontology (classes & attributes) → Knowledge Graph (facts) → Guardrails (rules) (*Taxonomy-Ontology-KG-Guardrails ladder*). Why: Skipping agreed definitions (e.g., settling 'is a hot dog a sandwich?') creates ambiguous knowledge bases that break downstream reasoning and rules. #ontologies #data-context #architecture
- [17:43](https://www.youtube.com/watch?v=438fSpJ-FjE&t=1063s) Jump-start domain ontologies with the 'Ontology Pick and Roll'—reuse established standard vocabularies (`schema.org`, `FOAF`, `SKOS`, `PROV-O`) before inventing custom terms (*Ontology Pick and Roll*). Why: Naming is the hardest step; reusing community-vetted schemas for customers, orders, concepts, and provenance (entities, activities, agents) saves months and prevents ad-hoc drift. #ontologies #architecture #data-context
- [21:17](https://www.youtube.com/watch?v=438fSpJ-FjE&t=1277s) Encode RDFS (`domain`/`range`) and OWL properties (transitive, inverse like `orders`/`orderedBy`, functional, `owl:sameAs`) to derive new inferred facts deterministically. Why: Formal property semantics automatically infer entity types, flip query directions, and merge duplicate names without asking an LLM to guess. #ontologies #data-context #verification
- [23:21](https://www.youtube.com/watch?v=438fSpJ-FjE&t=1401s) Exploit knowledge graphs' ability to treat relations themselves as first-class entities carrying provenance metadata (creator, timestamp, source). Why: Unlike plain relational foreign keys, reified/annotated graph edges let agents and auditors trace exactly where every business relationship claim came from. #ontologies #data-context #security
- [24:21](https://www.youtube.com/watch?v=438fSpJ-FjE&t=1461s) Combine four complementary deterministic tools around agent I/O: Pydantic (field/regex format), SHACL (JSON/graph shape & cardinality), SPARQL (factual truth queries), and SWRL/ODRL (policy rules & governance) (*Pydantic + SHACL + SPARQL + SWRL stack*). Why: Each layer catches a different failure mode—from malformed refund IDs in Pydantic to missing required links in SHACL to untrue claims in SPARQL and policy violations in SWRL/ODRL. #ontologies #verification #ai-safety #developer-tools

## Cases

- [18:45](https://www.youtube.com/watch?v=438fSpJ-FjE&t=1125s) **Onto Explorer (`Code Supreme AI`, Frank Coyle)**: Teams struggle to bootstrap domain ontologies from scratch because naming core entities and relations is slow and contentious. → Built a tool where users paste a domain description or upload documents to surface matching established ontologies (e.g., 12 related terms in FOAF, SKOS, PROV-O) with term definitions to jump-start naming. #ontologies #developer-tools #data-context

## Quotes

- [2:50](https://www.youtube.com/watch?v=438fSpJ-FjE&t=170s) "Probabilistic reasoning on the inside, logical constraints on the outside."
- [4:24](https://www.youtube.com/watch?v=438fSpJ-FjE&t=264s) "Hallucinations are not a flaw. They're part of the system because they're probabilistic."
- [9:00](https://www.youtube.com/watch?v=438fSpJ-FjE&t=540s) "Think of the agent loop as a data flow."
