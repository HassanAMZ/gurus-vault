---
guru: ai-engineer
id: GURwzKssTnk
title: "AFK Engineering (Part 1): From Terminal to Remote Agents — Ivan Leo, Google DeepMind"
date: 20261209
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 28:43
url: https://www.youtube.com/watch?v=GURwzKssTnk
transcript: youtube-captions
tags: [agent-harnesses, model-choice, coding-agents, code-quality, prompting, agent-skills, verification, testing, automation, developer-tools, agent-loops, sub-agents, product-design, infrastructure, productivity, context-management, agent-memory, model-cost, architecture, migrations]
---

# AFK Engineering (Part 1): From Terminal to Remote Agents — Ivan Leo, Google DeepMind

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261209 · 28:43 · [watch](https://www.youtube.com/watch?v=GURwzKssTnk)

Ivan Leo (Google DeepMind, working on Kaggle benchmarks and formerly core agent harness engineer at Manus) shares workflow patterns extracted by scraping 1,800 of his own Antigravity threads with Gemini 4 Carbon. He shows how to move from micromanaging terminal coding agents to managing 5-10 parallel remote agents by codifying taste into hooks and lints, demanding visual/runtime proof, dumping raw daily context, and turning agent browser exploration into deterministic CLIs.

## Lessons

- [0:13](https://www.youtube.com/watch?v=GURwzKssTnk&t=13s) Use a model inside the harness it was co-trained on rather than retrofitting prompts to a mismatched shell. Why: Antigravity uses the exact harness Gemini is trained against, yielding much higher reliability than hand-retrofitting tool calls. #agent-harnesses #model-choice #coding-agents
- [2:16](https://www.youtube.com/watch?v=GURwzKssTnk&t=136s) Treat AI 'slop' as uncodified taste rather than model incapability (*Codify Your Taste*). Why: Models usually can write the code you want, but their default definition of 'good' differs from yours until you encode your preferences into rules, skills, and examples. #code-quality #prompting #agent-skills
- [2:47](https://www.youtube.com/watch?v=GURwzKssTnk&t=167s) Ask agents for irrefutable runtime and visual proof instead of auditing every generated line. Why: Modern models can read production logs, open Chrome, record before-and-after interaction videos, write mocks, and backtest historical data to prove a change works. #verification #testing #coding-agents
- [4:49](https://www.youtube.com/watch?v=GURwzKssTnk&t=289s) Let agents explore messy web workflows first, then compile the solution into deterministic CLI scripts. Why: Ivan runs 5-10 models (including 24-36 hour Gemini 4 Carbon runs) that explore sites via browser automation and 1Password, then generate CLIs that cut bank CSV exports from 2 minutes to 5 seconds. #automation #developer-tools #agent-loops
- [6:23](https://www.youtube.com/watch?v=GURwzKssTnk&t=383s) Iterate on low-fidelity HTML/text artifacts before fanning implementation out to subagents or swarms. Why: Generating five visual variations per slide in plain-text HTML artifacts lets you nail exact wording and layout before spending tokens on swarm execution. #sub-agents #product-design #prompting
- [8:25](https://www.youtube.com/watch?v=GURwzKssTnk&t=505s) Run each remote agent thread on an isolated cloud VM to unlock scheduled daily automations. Why: Per-thread Debian VMs (8 GB RAM, 20 GB disk) let recurring morning/evening jobs query calendar, chat history, and internal search to prioritize tasks and audit time allocation. #infrastructure #automation #productivity
- [12:27](https://www.youtube.com/watch?v=GURwzKssTnk&t=747s) Record end-of-day voice context dumps into plain markdown and use a 'Grill Me' skill to extract tacit rules (*Grill Me Skill*). Why: Daily spoken recaps stored in markdown let Ivan synthesize 6 months of work into a performance review in minutes, while 'Grill Me' surfaces hidden dependencies before execution. #context-management #agent-memory #agent-skills
- [13:59](https://www.youtube.com/watch?v=GURwzKssTnk&t=839s) Paste raw curl requests to have coding agents reverse-engineer opaque enterprise web APIs into personal CLIs. Why: By inspecting pasted requests and browser cookies, Gemini 4 Carbon built working CLIs for SAP Concur flight optimization and expense filing. #developer-tools #automation #coding-agents
- [15:31](https://www.youtube.com/watch?v=GURwzKssTnk&t=931s) Shift prompts from step-by-step file edits to context, skills, and an explicit definition of done. Why: Specifying linters, checks, and PR video proof lets high-context autonomous models choose better paths than micromanaged edit instructions. #prompting #verification #coding-agents
- [16:31](https://www.youtube.com/watch?v=GURwzKssTnk&t=991s) Have agents mine your sent messages and emails to auto-generate realistic personal writing skills. Why: When asked to build a writing skill, Antigravity scraped Ivan's Google chats and emails to capture his lowercase, bursty messaging habits without manual style guides. #agent-skills #context-management #automation
- [18:03](https://www.youtube.com/watch?v=GURwzKssTnk&t=1083s) Run daily self-audit automations on your threads and turn repeated corrections into sub-50ms deterministic hooks. Why: Auditing corrections, skill usage, and cheaper-model viability reveals recurring friction that can be enforced deterministically via Ruff/Oxlint lifecycle hooks before the agent finishes. #agent-harnesses #code-quality #model-cost
- [20:36](https://www.youtube.com/watch?v=GURwzKssTnk&t=1236s) Grow internal agent tooling organically from tiny auditable bash scripts to shared repo CLIs, and prune stale restrictions. Why: Starting simple avoids over-engineered slop, sharing proven scripts compounds team leverage, and periodically revisiting constraints removes guardrails newer models no longer need. #developer-tools #architecture #agent-harnesses
- [22:38](https://www.youtube.com/watch?v=GURwzKssTnk&t=1358s) Use closed-loop browser inspection to verify lossy format conversions automatically. Why: Ivan converts PPTX to Markdown/HTML and back to Google Slides by looping the agent in Chrome until rendered slides match 1:1, without needing to read the converter code. #verification #agent-loops #automation

## Cases

- [21:36](https://www.youtube.com/watch?v=GURwzKssTnk&t=1296s) **Kaggle (Google DeepMind)**: Developing across multiple remote VM git worktrees during a codebase migration required repeatedly instructing the agent to switch folders, restart servers, and route preview URLs. → Had the agent wrap the workflow in a minimal auditable bash script first, then promoted it into a shared repository CLI with linting so agents switch worktree previews consistently. #developer-tools #migrations #infrastructure
- [13:59](https://www.youtube.com/watch?v=GURwzKssTnk&t=839s) **SAP Concur & Personal Banking / IBKR**: Filing expenses, finding flight paths, booking DMV appointments, and exporting 6 months of bank CSVs required slow, fragile manual clicks across clunky web portals. → Pasted raw curl requests and paired browser automation with 1Password so Gemini 4 Carbon extracted cookies/endpoints and compiled deterministic CLIs that finish in 5 seconds instead of 2 minutes. #automation #developer-tools #agent-loops
- [22:38](https://www.youtube.com/watch?v=GURwzKssTnk&t=1358s) **Slide Deck HTML-to-Google Slides Workflow**: Teammates collaborate in Google Slides/PPTX while coding agents design much better in HTML and Markdown. → Built a bidirectional PPTX-Markdown-HTML-Google Slides pipeline where Antigravity opens Chrome in a verification loop to confirm 1:1 visual parity automatically. #verification #automation #product-design

## Quotes

- [3:49](https://www.youtube.com/watch?v=GURwzKssTnk&t=229s) "You need to learn to codify your taste."
- [4:49](https://www.youtube.com/watch?v=GURwzKssTnk&t=289s) "This is everyone on planet Earth miraculously kind of discovering middle management."
- [23:39](https://www.youtube.com/watch?v=GURwzKssTnk&t=1419s) "I don't really know how the code works for this by the way. It just does."
