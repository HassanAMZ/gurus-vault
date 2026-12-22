---
guru: ai-engineer
id: -NFMsM2y0Vk
title: "12 Rules for a Software Factory That Doesn't Ship Slop — Dex Horthy, Factory"
date: 20261123
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 20:24
url: https://www.youtube.com/watch?v=-NFMsM2y0Vk
transcript: youtube-captions
tags: [benchmarks, code-quality, technical-debt, coding-agents, architecture, ci, deployment, agent-loops, code-review, verification, model-choice, productivity, product-design, developer-tools, agent-skills, testing, agent-harnesses, strategy, context-management, infrastructure, enterprise, ai-industry]
---

# 12 Rules for a Software Factory That Doesn't Ship Slop — Dex Horthy, Factory

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261123 · 20:24 · [watch](https://www.youtube.com/watch?v=-NFMsM2y0Vk)

Dex Horthy of Factory (formerly CEO/co-founder of HumanLayer) shares '12 Factor Factories' and introduces the Anti-Slop Manifesto (`slopmanifesto.com`). Backed by University of Wisconsin's Slop Code Bench and Faros PR metrics, he explains how to balance forward pressure and back pressure, fight model-generated code anti-patterns with linters and visual alignment, and keep calibrated human judgment in the loop.

## Lessons

- [1:14](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=74s) Do not assume unattended coding agents maintain long-lived codebases cleanly—data shows severe degradation in multi-step codebase evolution (*Slop Code Bench*). Why: On UW's unsaturated Slop Code Bench (evolving repos across checkpoints), GPT-5.5 scored 15% and Astra scored 16.3%, while Faros found 30% of PRs merging unreviewed alongside higher incidents per PR and bugs per developer. #benchmarks #code-quality #technical-debt #coding-agents
- [2:17](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=137s) Treat an agentic software factory as 30 years of disciplined software engineering with an agent swapped into the build step, not a new religion (*12 Factor Factories*). Why: Issue trackers, unit tests, static linters, CI, canaries, feature flags, and monitoring are already the proven backbone that keeps automated output reliable. #architecture #ci #deployment #coding-agents
- [3:47](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=227s) Balance every factory across 'forward pressure' (auto-triggering work from feature requests and 3am incidents) and 'back pressure' (agentic review, testing, strict CI, linters, formal verification) (*Forward pressure vs. back pressure*). Why: Forward pressure creates PRs automatically (so you wake up to a proposed fix, not just a stack trace), while strong back pressure lets agents hill-climb autonomously before burning human review time. #agent-loops #ci #code-review #verification
- [7:49](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=469s) Audit new model generations for 'slop amplification' where newer models reintroduce outdated or messy coding patterns (*Know your enemy*). Why: Slop Code Bench's 200 quality rules found newer models (e.g., Claude and GLM) regressing into Python 2 `%s` string formatting instead of f-strings and inflating cyclomatic complexity and high-complexity function ratios. #code-quality #benchmarks #model-choice #technical-debt
- [9:49](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=589s) Size your upfront planning effort by 'expected pain' (`probability of change later × difficulty of changing later`) instead of over-speccing everything or YOLOing everything (*Expected pain planning heuristic*). Why: Two-sentence YOLO prompts are fine for button colors (cheap rework), whereas database schemas deserve careful upfront specs and architecture review because later migrations are painful. #architecture #productivity #coding-agents
- [10:50](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=650s) Align humans with agents using visual HTML mockups, tables, and charts rather than walls of markdown text (*Visual alignment (Show Me)*). Why: Humans evolved millions of years for visual scanning and only ~5,000 years for reading text; Dex's visual-alignment skill `Show Me` (~40,000 installs) speeds up human comprehension dramatically. #product-design #developer-tools #agent-skills #productivity
- [11:20](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=680s) Wire closed-loop execution and visual verification tools (browsers, screenshots, video, curl, iOS simulators) directly into your agent harness. Why: Giving agents real runtime feedback lets them hill-climb against actual product outcomes instead of just passing isolated unit tests. #verification #testing #agent-harnesses
- [11:50](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=710s) Enforce language-specific anti-slop linters deterministically in CI rather than relying on prompt reminders alone. Why: Open-source rule sets already exist—Dylan Moroy's Cloudflare `anti-slop` (~100 TypeScript rules), Factory's ESLint plugin, and the 200 Python quality rules from Slop Code Bench. #code-quality #ci #developer-tools #technical-debt
- [12:20](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=740s) Use unreviewed 'slop' intentionally as a discovery tool behind feature flags before investing engineering craft (*Slop as a tool*). Why: Fast vibe-coded prototypes gated by PostHog, Statsig, or LaunchDarkly let teams validate whether users actually want a feature before hardening the code. #product-design #strategy #deployment
- [12:50](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=770s) Unify your forge by co-locating designs, specs, and decision context next to code instead of copy-pasting AI chats across Slack, Notion, and Google Docs (*Unify your forge*). Why: Fragmented chat relays lose decision provenance and force teammates and agents to reconstruct why code was built. #context-management #developer-tools #architecture
- [13:20](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=800s) Buy undifferentiated factory layers (VMs, frontier harnesses, control planes) but own and build your own domain verification layer. Why: No external vendor can package the domain-specific opinions and acceptance tests required to verify your company's repositories. #strategy #verification #infrastructure #enterprise
- [15:53](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=953s) Fight slop proactively because it is economically asymmetric and compounds across every future agent run (*Anti-Slop Manifesto*). Why: Generating a 1,000-line PR or 10-page doc costs near zero while human review cost stays constant, and every piece of slop left in repos or docs is read and copied by the next agent. #code-quality #technical-debt #code-review #productivity
- [18:28](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=1108s) Preserve calibrated human review on high-leverage artifacts (plans, designs, or shipped results) because zero human thinking yields commodity AI output (*Anti-Slop Manifesto*). Why: Linters and AI reviewers are necessary but insufficient; owning intent, taste, and reader experience is where durable product alpha remains. #code-review #product-design #strategy

## Cases

- [1:14](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=74s) **Slop Code Bench (University of Wisconsin / Gabe Orlanski + Factory)**: Measure whether frontier coding models can evolve a real codebase cleanly across sequential feature checkpoints instead of one-shot clones. → Built a checkpoint-based benchmark with 200 code-quality rules (50 classic + 150 LLM-specific); GPT-5.5 scored 15% and Astra 16.3%, revealing anti-pattern regressions like Python 2 `%s` formatting and rising complexity. #benchmarks #code-quality #coding-agents
- [1:14](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=74s) **Faros Engineering Study**: Quantify real-world team quality impacts of rapid AI coding adoption. → Measured 30% of pull requests merging without review alongside longer comments, more incidents per PR, and more bugs per developer when back-pressure guardrails lag behind generation speed. #code-review #code-quality #enterprise
- [14:21](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=861s) **Anti-Slop Manifesto (`slopmanifesto.com`)**: Establish shared engineering norms against low-effort AI output flooding codebases, docs, and team chat. → Co-authored by Dex Horthy, Swyx, Philipp, and signers from OpenAI and ZoomInfo around five values: outcomes over outputs, understanding over speed, human thinking over model first drafts, better over easier, and improving systems over dispatching outputs. #code-quality #ai-industry #productivity

## Quotes

- [2:17](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=137s) "Software factories is just good engineering."
- [15:53](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=953s) "AI cannot replace human judgment. It can only amplify our judgment."
- [18:28](https://www.youtube.com/watch?v=-NFMsM2y0Vk&t=1108s) "I believe there will always be alpha in reviewing something."
