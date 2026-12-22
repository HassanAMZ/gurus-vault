---
guru: ai-engineer
id: AnUH-wLTizU
title: "I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind"
date: 20261207
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 15:59
url: https://www.youtube.com/watch?v=AnUH-wLTizU
transcript: youtube-captions
tags: [model-choice, model-cost, inference, agent-harnesses, agent-loops, coding-agents, architecture, sub-agents, context-management, evals, productivity, mcp, security, strategy, technical-debt]
---

# I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261207 · 15:59 · [watch](https://www.youtube.com/watch?v=AnUH-wLTizU)

Philipp Schmid of Google DeepMind shares his recurring experiment of stripping coding-agent harnesses down to a single Bash tool and evaluating them across Gemini 3.5 Flash, Gemini 4 Argon, and Gemini 4 Carbon. He shows that as frontier models grow stronger through RL post-training, complex 10–20-tool harnesses add hidden token and cost overhead (~2x–3x) while delivering no accuracy gain over giving the model a bare computer.

## Lessons

- [1:14](https://www.youtube.com/watch?v=AnUH-wLTizU&t=74s) Use dedicated multimodal decision models for high-volume structured classification instead of generative LLMs (*Gemini Decisions API*). Why: Google DeepMind's Gemini Decision 1 (Decisions API) accepts text, audio, images, video, and PDFs with up to 1,000 questions per request at 150–250ms end-to-end latency and $0.10 per 1M tokens. #model-choice #model-cost #inference
- [1:44](https://www.youtube.com/watch?v=AnUH-wLTizU&t=104s) RL post-training lets models internalize agentic workflows without being told which tool sequences to follow. Why: Frontier models are trained end-to-end against verifier rewards inside compute environments, steadily absorbing planning and editing routines that developers previously hardcoded into harnesses. #agent-harnesses #agent-loops
- [2:14](https://www.youtube.com/watch?v=AnUH-wLTizU&t=134s) Dedicated file-editing tools force verbose turn-by-turn loops that cost up to 10x more tokens than inline Bash scripts. Why: On the same repository change, separate read_file and edit_file tools took ~10 turns and ~10x more tokens than a single inline Bash script completing the edit in ~2 turns. #coding-agents #agent-harnesses #model-cost
- [3:16](https://www.youtube.com/watch?v=AnUH-wLTizU&t=196s) Rebuild your agent harness from scratch roughly every 6 months to strip out scaffolding that new models no longer need. Why: Within two years, optimal architectures collapsed from fixed RAG workflows to fine-grained multi-tool agents, to 10–20-tool coding harnesses, and now to a single Bash tool plus minimal system prompts. #agent-harnesses #coding-agents #architecture
- [4:17](https://www.youtube.com/watch?v=AnUH-wLTizU&t=257s) A single clean-subshell Bash tool with an async timeout handle replaces dedicated process, sub-agent, planning, and memory tools (*One-tool Bash agent*). Why: Long-running foreground commands automatically background and return a log file handle to inspect, a CLI agent can invoke itself via Bash for sub-agents, and the filesystem natively holds plans and memory. #agent-harnesses #coding-agents #sub-agents
- [7:26](https://www.youtube.com/watch?v=AnUH-wLTizU&t=446s) Pair a minimal Bash-only harness with a single `view_media` tool so multimodal models can inspect images without dumping binary data into context. Why: Running `cat screenshot.png` floods the context with unreadable binary, whereas adding just `view_media` alongside Bash covers visual inspection cleanly across coding and knowledge tasks. #agent-harnesses #context-management
- [8:27](https://www.youtube.com/watch?v=AnUH-wLTizU&t=507s) Always evaluate agent harnesses on tokens and dollars per task, never on accuracy score alone. Why: Across Philipp Schmid's 350-task eval on Gemini 4 Argon, four harnesses scored nearly identically on accuracy because strong models work around clunky tools—hiding that Bash + `view_media` was nearly 2x cheaper per task with higher cache hit rates. #evals #model-cost #agent-harnesses
- [9:59](https://www.youtube.com/watch?v=AnUH-wLTizU&t=599s) Minimal Bash harnesses unlock compounding efficiency gains as base models get smarter. Why: On the Pi harness, Gemini 3.5 Flash chained only 1.3–1.8 commands per Bash call (performing roughly equal to default tools), whereas Gemini 4 Carbon chained 2.2–3.7 commands and batched edits into single inline Python scripts, using up to 3x fewer tokens. #model-choice #coding-agents #model-cost
- [12:34](https://www.youtube.com/watch?v=AnUH-wLTizU&t=754s) Frontier models in a Bash environment replace brute-force file reads with targeted search and batch scripting. Why: Instead of spending separate turns reading entire files and issuing one edit per turn like 3.5 Flash, Gemini 4 Carbon uses `ripgrep` to pinpoint exact lines and executes all edits in one inline Python command. #coding-agents #context-management #productivity
- [14:06](https://www.youtube.com/watch?v=AnUH-wLTizU&t=846s) Watch for 'code mode' (TypeScript/Python execution) plus structured-output MCP servers as the next harness evolution (*Code mode*). Why: Writing TypeScript or Python against MCP servers that return structured outputs preserves single-turn multi-action batching while offering a cleaner, inspectable security proxy layer than raw Bash strings. #mcp #security #agent-harnesses
- [15:08](https://www.youtube.com/watch?v=AnUH-wLTizU&t=908s) Delete harness complexity before new frontier models render it dead weight. Why: Every major model release shifts capability from harness code into weights; testing a stripped-down single-tool baseline immediately exposes which rules and tools now slow the model down. #agent-harnesses #strategy #technical-debt

## Cases

- [7:26](https://www.youtube.com/watch?v=AnUH-wLTizU&t=446s) **Google DeepMind (Pi harness benchmark)**: Needed to measure whether traditional 10–20-tool coding agent harnesses still helped or actively hurt newer Gemini models. → Evaluated 350 coding, knowledge-work, and terminal tasks (plus DeepSWE) comparing structured file tools against Bash-only and Bash + `view_media`; found roughly equal accuracy but ~2x lower dollar cost on Gemini 4 Argon and up to 3x fewer tokens on Gemini 4 Carbon via command chaining (2.2–3.7 commands/call) and inline Python edits. #evals #agent-harnesses #model-cost #coding-agents

## Quotes

- [13:04](https://www.youtube.com/watch?v=AnUH-wLTizU&t=784s) "Models will keep eating the harness."
- [13:36](https://www.youtube.com/watch?v=AnUH-wLTizU&t=816s) "It's also very important that we start measuring the token efficiency because harnesses can look the same on accuracy."
- [14:37](https://www.youtube.com/watch?v=AnUH-wLTizU&t=877s) "Give your model to a computer, not a toolbox."
