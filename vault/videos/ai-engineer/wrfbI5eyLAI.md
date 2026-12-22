---
guru: ai-engineer
id: wrfbI5eyLAI
title: "1,000 Claude Agents Formalized Fermat's Last Theorem — Lance Martin, Anthropic"
date: 20261125
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 18:43
url: https://www.youtube.com/watch?v=wrfbI5eyLAI
transcript: youtube-captions
tags: [agent-harnesses, sub-agents, verification, security, infrastructure, agent-loops, architecture, agent-memory, context-management, benchmarks, model-choice, debugging, hallucination, agent-search, evals, automation, enterprise]
---

# 1,000 Claude Agents Formalized Fermat's Last Theorem — Lance Martin, Anthropic

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261125 · 18:43 · [watch](https://www.youtube.com/watch?v=wrfbI5eyLAI)

Lance Martin of Anthropic shares two frontier studies on Claude: a 1,000-agent Fable 5.2 swarm that autonomously formalized Fermat's Last Theorem in Lean using only Git and a SQL database, and research on agent memory salience and offline 'dreaming.' He shows how stronger models invent their own coordination primitives, write tighter strategic memories, and use offline dreaming compute to rescue poisoned memories and build high-accuracy knowledge wikis.

## Lessons

- [1:45](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=105s) Frontier model advances rapidly eliminate the need for heavy domain-specific multi-agent harnesses. Why: Anthropic's September Lean formalization of Fermat's Last Theorem needed ~12 agents, a specialized proof-graph harness ('prove to me'), and heavy researcher steering, whereas Fable 5.2 completed it with 1,000 agents, zero domain harness, and zero mathematical steering. #agent-harnesses #sub-agents #verification
- [3:17](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=197s) Large-scale autonomous swarms need only minimal coordination primitives—Git and a SQL database—while engineering focus shifts to sandboxing and safety monitoring. Why: Anthropic gave 1,000 agents (1 lead, 999 helpers) isolated network-restricted sandboxes connected solely to Git and SQL, pairing them with real-time escape monitoring on every tool call and 10-minute offline audits across a 30-hour run. #sub-agents #security #infrastructure
- [3:47](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=227s) Modern frontier agents can design and operate their own multi-agent orchestration schemas unprompted. Why: Five minutes into the Fermat run, the lead agent autonomously created SQL tables (`announce`, role assignments, `subtask`/`notes`, `land`) and task dependency trees to dynamically allocate 999 workers across 60 theorem statements until completion. #sub-agents #agent-loops #architecture
- [7:50](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=470s) Agent memory suffers from 'Kierkegaard's paradox': online note-taking is greedy and myopic, while durable memory must be globally coherent (*Kierkegaard's paradox of memory*). Why: Agents write notes while living forward inside a single task session, creating redundant or shortsighted fragments unless a separate backward-looking pass reorganizes them. #agent-memory #context-management
- [8:20](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=500s) Separate online working-memory capture from offline 'dreaming' consolidation, mirroring human sleep (*Dreaming (memory consolidation)*). Why: Just as the human hippocampus replays daily experience into the neocortex during sleep, splitting live session notes from offline dreaming reflection builds coherent long-term agent knowledge. #agent-memory #architecture
- [9:22](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=562s) Unprompted memory usage is an emergent capability that scales sharply across model generations (*CL Bench*). Why: On CL Bench (40 sequential database questions across fresh sessions with zero memory instructions), Sonnet 4.6 gained almost nothing from a memory folder, whereas Sonnet 5 and Opus 5.5 reliably knew when to write verified predictions and read them back. #agent-memory #benchmarks #model-choice
- [11:24](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=684s) Stronger models have dramatically better memory salience—writing far fewer, more strategic notes rather than dumping raw logs (*Memory salience*). Why: In Pokémon gameplay, Sonnet 3.7 filled an unwieldy, bloated memory directory with indiscriminate details and stalled, whereas Fable 5 maintained a compact, tactical memory directory and progressed much further. #agent-memory #context-management #model-choice
- [12:56](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=776s) Build agent memory in three layers: raw transcripts, live session notes, and offline dreaming representations (*Three-layer memory (Transcripts / Notes / Dreaming)*). Why: Raw transcripts preserve everything but are bloated and low-salience; offline dreaming distills transcripts and session notes into structured wikis or preemptively injected context for every future session. #agent-memory #context-management #architecture
- [13:58](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=838s) Use offline dreaming to detect and heal 'poisoned memories' that trap agents in infinite regression loops (*Dreaming (memory consolidation)*). Why: In Pokémon, a single incorrect landmark coordinate written to memory trapped Claude in a loop falling down a trapdoor forever; offline dreaming reflected over trajectories, fixed the wrong note, and rescued game progress. #agent-memory #debugging #hallucination
- [15:29](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=929s) Spend offline dreaming compute to compile raw company corpora into structured wikis, and combine the wiki with search (*Wiki dreaming*). Why: On an anonymized Stainless corporate corpus (docs + Slack, 25 questions), wiki accuracy scaled monotonically with dreaming tokens, beating a 53% semantic-search baseline—and combining the dreamed wiki with search scored highest overall. #agent-memory #agent-search #evals
- [17:34](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=1054s) Run iterative dreaming passes to audit and repair structural gaps in agent-authored knowledge bases (*Wiki dreaming*). Why: Initial agent-generated wikis frequently contained broken placeholder pages and missing indexes; subsequent dreaming passes detected those gaps, filled missing pages, and built navigation indexes automatically. #agent-memory #verification #automation

## Cases

- [1:45](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=105s) **Anthropic (Fermat's Last Theorem Lean Formalization)**: Formalizing Andrew Wiles' proof in Lean previously required ~12 agents, a bespoke proof-orchestration harness, and heavy researcher guidance. → Deployed 1,000 Fable 5.2 agents (1 lead + 999 helpers) in network-restricted sandboxes with only Git and a SQL database plus safety monitors; the lead created its own SQL coordination tables within 5 minutes and the swarm autonomously formalized all 60 statements in ~30 hours. #sub-agents #verification #agent-harnesses #security
- [15:29](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=929s) **Anthropic / Stainless (Corporate Corpus Wiki Eval)**: Raw semantic search over an acquired company's docs and Slack messages scored only 53% on 25 corpus-specific questions. → Allocated offline dreaming compute for Claude to synthesize and iteratively repair a structured knowledge wiki over the anonymized corpus; accuracy scaled monotonically with dreaming tokens and peaked when pairing the wiki with search. #agent-memory #agent-search #evals #enterprise

## Quotes

- [3:47](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=227s) "Agents now are sufficiently advanced that they can actually build primitives that they need to solve hard problems."
- [7:50](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=470s) "Life can only be understood backwards, but it must be lived forwards."
- [14:29](https://www.youtube.com/watch?v=wrfbI5eyLAI&t=869s) "A poisoned memory was injected and it's stuck there. Dreaming can rescue that."
