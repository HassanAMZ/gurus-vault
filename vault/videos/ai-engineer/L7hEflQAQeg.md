---
guru: ai-engineer
id: L7hEflQAQeg
title: "Your Automation Is Overthinking It — Chibi Vikram & Kevin Bernstein, UiPath"
date: 20261202
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 15:43
url: https://www.youtube.com/watch?v=L7hEflQAQeg
transcript: youtube-captions
tags: [automation, architecture, agent-loops, enterprise, model-choice, model-cost, sub-agents, verification, evals, coding-agents, benchmarks, context-management, deployment, prompting]
---

# Your Automation Is Overthinking It — Chibi Vikram & Kevin Bernstein, UiPath

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261202 · 15:43 · [watch](https://www.youtube.com/watch?v=L7hEflQAQeg)

Chibi Vikram and Kevin Bernstein of UiPath show how combining deterministic orchestration, fast System 1 decision models (Jev), and methodical System 2 agents eliminates overthinking in enterprise workflows. They demonstrate a fraud detection flow running 50x faster at 7.1x lower cost, an overnight agent hill-climbing harness that invented a 'Tournament' RAG re-ranker, and an iterative distillation loop that removes frontier LLMs from email classification entirely.

## Lessons

- [1:02](https://www.youtube.com/watch?v=L7hEflQAQeg&t=62s) Weave explicit cognitive decision nodes into deterministic process orchestration instead of handing entire control flow to a single open-ended agent (*Agentic Process Orchestration*). Why: Pure RPA is brittle, while 'just-in-time software' (one LLM agent with a bag of tools) yields inconsistent results; Agentic Process Orchestration keeps control flow deterministic and invokes intelligence only at clear decision points. #automation #architecture #agent-loops #enterprise
- [7:11](https://www.youtube.com/watch?v=L7hEflQAQeg&t=431s) Insert fast, massively parallel decision models between deterministic rules and full LLM agents. Why: UiPath found Jev occupies a high-leverage middle tier—fast enough to run massively parallel classifications while retaining strong decision intelligence—delivering ~50x faster execution at 7.1x lower cost than traditional LLM calls in customer workflows. #model-choice #model-cost #automation #architecture
- [3:36](https://www.youtube.com/watch?v=L7hEflQAQeg&t=216s) Pair System 1 fast models for parallel triage and evidence-sufficiency checks with System 2 tool-calling agents for deep investigation (*System 1 + System 2 Agent Orchestration*). Why: In Kevin Bernstein's $48,000 fraud demo, Jev scanned 60 recent transactions in fractions of a second (flagging 4) and checked whether evidence was sufficient, triggering a slower System 2 bank-API investigator only when more proof was needed before scoring 4.97/5 for human review. #architecture #sub-agents #automation #verification
- [8:42](https://www.youtube.com/watch?v=L7hEflQAQeg&t=522s) Use an overnight coding-agent hill-climbing harness against strong eval sets to discover non-obvious inference strategies for cheaper models (*Agent Hill-Climbing Harness*). Why: Chibi Vikram gave Astra UiPath's RAG re-ranking eval suite and Jev's three APIs for a 14-hour overnight run; every ~2 hours the agent invented a stronger calling pattern, lifting Jev from a weak naive score of 0.866 to 0.889. #evals #coding-agents #agent-loops #benchmarks
- [10:16](https://www.youtube.com/watch?v=L7hEflQAQeg&t=616s) Extract higher intelligence from fast, narrow models via multi-round 'Tournament' comparisons instead of independent pointwise scoring (*Tournament Re-Ranking*). Why: Rather than scoring each RAG chunk alone, UiPath's agent-discovered Tournament strategy pits cohorts of chunks head-to-head across thousands of parallel Jev calls and promotes winners across rounds—matching LLM accuracy in under 1 second for a 15x live-index speedup. #architecture #model-choice #context-management #evals
- [12:17](https://www.youtube.com/watch?v=L7hEflQAQeg&t=737s) Replace slow per-customer classifier fine-tuning with an iterative LLM-proposes / fast-model-tests taxonomy refinement loop (*Iterative Taxonomy Distillation*). Why: Instead of spending hours or days fine-tuning classifiers for million-email support mailboxes, an LLM proposes ~15 candidate buckets, Jev classifies all million emails cheaply to reveal empty or overfitted buckets, and the LLM refines the taxonomy across multiple cheap passes until tailored to that mailbox. #automation #model-cost #agent-loops #enterprise
- [13:49](https://www.youtube.com/watch?v=L7hEflQAQeg&t=829s) Distill frontier LLM intelligence into structured category definitions so the frontier LLM can be removed completely from the production hot path. Why: Once UiPath's offline LLM+Jev loop converges on a mailbox's categories, the live Maestro flow runs exclusively on Jev to route incoming emails to teams in near real time with zero runtime LLM latency or cost. #model-cost #automation #deployment #architecture
- [11:17](https://www.youtube.com/watch?v=L7hEflQAQeg&t=677s) Treat fast decision models as composable building blocks whose effective intelligence depends heavily on calling architecture. Why: A model that looks underpowered on naive single-shot prompts (0.866) can match frontier LLMs when wrapped in parallel cohort/tournament or iterative refinement patterns. #model-choice #prompting #architecture

## Cases

- [4:06](https://www.youtube.com/watch?v=L7hEflQAQeg&t=246s) **Enterprise Banking Fraud Detection (UiPath Maestro Flow)**: Investigating a reported $48,000 fraudulent transaction requires scanning 60 prior purchases plus verifying external bank API signals fast. → Orchestrated Jev (System 1) to score all 60 transactions in parallel and gate evidence sufficiency, invoking a System 2 agent to query bank APIs (catching a same-day phone payee account) before grading 4.97/5 for human review; customers replacing LLM calls saw 50x speedup and 7.1x cost reduction. #automation #model-cost #enterprise
- [8:42](https://www.youtube.com/watch?v=L7hEflQAQeg&t=522s) **UiPath RAG Re-Ranking Pipeline**: Naive Jev re-ranking scored only 0.866 against UiPath's full-LLM retrieval benchmark. → Ran a 14-hour overnight Astra hill-climbing loop that discovered a multi-round 'Tournament' cohort strategy across thousands of parallel Jev calls, raising accuracy to 0.889 in under 1 second (15x live speedup). #evals #architecture #coding-agents
- [12:17](https://www.youtube.com/watch?v=L7hEflQAQeg&t=737s) **Enterprise Support Email Mining (UiPath Customers)**: Bucketizing millions of support emails per unique customer mailbox required hours or days of custom classifier fine-tuning. → Used an LLM to draft ~15 categories and Jev to classify all million emails repeatedly to fix overfitted/empty buckets, then deployed Jev-only real-time routing with the LLM removed from production. #automation #model-cost #enterprise

## Quotes

- [2:05](https://www.youtube.com/watch?v=L7hEflQAQeg&t=125s) "Deterministic calls and clear cognitive decision points where you'd use an LLM to control the control flow."
- [7:11](https://www.youtube.com/watch?v=L7hEflQAQeg&t=431s) "We're increasing the speed about 50 times while also being 7.1 times cheaper than calling a traditional LLM."
- [14:20](https://www.youtube.com/watch?v=L7hEflQAQeg&t=860s) "We basically removed the LLM completely from the picture on this one."
