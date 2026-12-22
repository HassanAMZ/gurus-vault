---
guru: theo-browne
id: c7W8jpsjtCc
title: "xAI just caught up (Grok 4.6 is here)"
date: 20260813
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 25:31
url: https://www.youtube.com/watch?v=c7W8jpsjtCc
transcript: youtube-captions
tags: [model-choice, ai-products, coding-agents, agent-harnesses, model-cost, developer-tools]
---

# xAI just caught up (Grok 4.6 is here)

[Theo Browne](../../cards/theo-browne.md) · video · 20260813 · 25:31 · [watch](https://www.youtube.com/watch?v=c7W8jpsjtCc)

Theo reviews xAI's Grok 4.6, a post-training update on Grok 4.5 aimed at long-running agent work. He compares its benchmarks and pricing with frontier models and tests it on UI design, a game port, a security audit and real T3 Code PRs. His verdict: it is smarter and better at orchestration, but it uses more tokens, which makes it slower and more expensive per task. That erodes the speed and cost edge that made Grok 4.5 worth using, though he is optimistic about 4.7.

## Lessons

- [0:00](https://www.youtube.com/watch?v=c7W8jpsjtCc) Grok 4.5 was the first model from a lab other than Anthropic or OpenAI that Theo would consider daily-driving, which makes Grok 4.6 worth evaluating seriously. Why: In his own use it was fast, cheap and reliable enough to compete for everyday work, even though it was not his default. #model-choice #ai-products
- [0:31](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=31s) Rate a model by whether it can run long tasks with many sub-agents and still come back with working results without losing track of the goal. Why: Agent workflows increasingly send models off for long stretches on hard problems, so staying on task over many steps now matters more than ever. #coding-agents #model-choice #agent-harnesses
- [3:36](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=216s) Grok 4.6 is new post-training on the same base model, and gains in long-running agent reliability mostly come from post-training and RL, not pre-training. Why: After acquiring Cursor, xAI gained Cursor's RL and post-training pipeline, which let it improve the model after pre-training was done. #model-choice #coding-agents
- [4:07](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=247s) Don't trust aggregate intelligence-index rankings. Judge a model by how its code holds up after you merge it over several days. Why: Opus 5 scored well and felt great on day one, but its merged code kept causing problems, so he moved to Fable. #model-choice #coding-agents
- [5:07](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=307s) Discount vendor results on Cursor Bench. Why: Cursor Bench data was accidentally trained into some models, and it is unclear whether a newer version of the benchmark fixed this. #model-choice
- [9:42](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=582s) Compare models on cost per real task, not on list price per token. Why: Grok 4.6 costs $2/M input and $6/M output and about $0.84 per task, versus $3.14 for Fable 5. But it is more than double Grok 4.5's per-task cost because it uses over 30% more tokens per run. #model-cost #model-choice
- [11:13](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=673s) Check cache-read pricing as well as headline rates, since it can quietly raise agent costs. Why: Grok 4.6 kept the same headline price and the same 500k-token context window, but cache reads rose from 3 to 5 cents per million tokens. #model-cost
- [11:13](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=673s) Expect lower token efficiency to show up as wall-clock delay: a chattier model means waiting instead of getting near-instant results. Why: Grok 4.5 ran almost immediately in his tests, while 4.6 is back to 'send the prompt and go do something else'. #model-choice #coding-agents
- [12:45](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=765s) Don't use Grok 4.6 for front-end design work. Fable 5, Opus 5 and even GPT 5.6 Soul produce clearly better pages. Why: Without skills, its landing pages had dated 'AI slop' traits: noise backgrounds, purple, too many cards and templated layouts. Claude's design skill helped only somewhat. #model-choice #ai-products
- [14:17](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=857s) Test a model end to end by having it rebuild an existing complex project from scratch, using the old codebase as a reference. Why: Porting a game shows whether the model understands how systems relate. Grok 4.6 got controls, sizing and pacing wrong, and its 3D port initially rendered only a black screen. #model-choice #coding-agents
- [16:54](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1014s) Consider cheaper or open-weight models before assuming the newest closed release is best for a given task. Why: On his game test, Muse12 (much cheaper) and the open-weight Kimi K3 produced working, far better 3D ports than Grok 4.6. #model-choice #model-cost
- [17:58](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1078s) Ask the agent for a launch-readiness security audit of a real codebase, including what to fix first. Treat the result as a useful first pass, not exhaustive. Why: Grok 4.6 found a previous audit in the git history and gave sensible fixes, such as not putting identity tokens in URLs and refusing sandbox-off flags in production. It still missed deeper issues. #coding-agents #developer-tools
- [19:00](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1140s) Use an agent to audit an integration migration, such as moving from a deprecated adapter to the vendor's maintained SDK, before you commit to it. Why: Asked about moving T3 Code from Cursor's ACP adapter to the Cursor SDK, it correctly flagged real issues: no GUI-level approve/deny, no blocking questions, no reuse of the agent login, and licensing. #agent-harnesses #developer-tools #coding-agents
- [20:33](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1233s) A workflow that holds up: have the agent plan, give feedback, then have it build the whole plan, open a PR and babysit it through review-bot comments. Why: Grok 4.6 followed these instructions on a roughly thousand-line PR and responded to the review feedback. #coding-agents #developer-tools
- [21:05](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1265s) In a skill for PR comments, require every agent to state which model is replying on your behalf when it posts from your account. Why: Agents reply using his GitHub account, so labeling keeps it clear who or what wrote each comment. #coding-agents #agent-harnesses
- [21:35](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1295s) Have the agent compare your real local event history against what your code handles, and fix the gaps in a stacked follow-up PR. Why: It grounds fixes in real usage and tests whether the model can juggle competing context, such as stacked PRs and earlier findings, in one thread. #coding-agents #agent-harnesses
- [22:37](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1357s) Score candidate models on five axes: cost, intelligence, speed, thoroughness and orchestration (*Model scorecard (cost, intelligence, speed, thoroughness, orchestration)*). Why: Each model has different strengths. Fable is smartest but slow and expensive. Soul is very thorough but writes too much code. Grok 4.5 won on cost and speed. #model-choice #model-cost
- [24:10](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1450s) A non-frontier model is worth using mainly when it is far cheaper or faster than the frontier. If it loses that edge to chase intelligence, it loses its reason to be picked. Why: Grok 4.6 regressed on cost and speed, Grok's only leading categories, because it is less token-efficient. That makes it much less interesting to him despite the smarts. #model-choice #model-cost

## Quotes

- [1:02](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=62s) "While Intelligence seems to be getting cheaper, my payroll isn't."
- [24:10](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1450s) "The cost went up, not per token, but since the token efficiency went down, it's now more expensive."
- [25:13](https://www.youtube.com/watch?v=c7W8jpsjtCc&t=1513s) "We need more competition. We need more good models and we need more people fighting to make them cheaper."
