---
guru: ai-engineer
id: SRhXgeNluIk
title: "Software Factories: Escape from Trash Mountain — Steve Yegge, Gas Town"
date: 20261124
kind: video
format: story
value: high
channel: @aiDotEngineer
duration: 21:22
url: https://www.youtube.com/watch?v=SRhXgeNluIk
transcript: youtube-captions
tags: [agent-harnesses, strategy, architecture, coding-agents, technical-debt, ai-industry, product-design, customer-trust, automation, productivity, model-cost, pricing, developer-tools, context-management, agent-memory, agents-md, prompting, sub-agents, agent-loops, machine-trust, hiring, gtm, ai-products]
---

# Software Factories: Escape from Trash Mountain — Steve Yegge, Gas Town

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261124 · 21:22 · [watch](https://www.youtube.com/watch?v=SRhXgeNluIk)

Steve Yegge (creator of Gas Town and Beads) recounts a year running a ~50-agent bespoke software factory ('Wheelhouse') on his 30-year-old multiplayer RPG Wyvern, burning ~5 billion tokens a day across 22 Claude Max accounts. He unpacks the 'Five Horsemen' of software factories—work routing, token fuel, append-only context dumps, agent office drama/over-fencing, and model welfare—and argues humans remain the ultimate bottleneck.

## Lessons

- [0:44](https://www.youtube.com/watch?v=SRhXgeNluIk&t=44s) Never build monolithic orchestrators trying to make current LLMs smarter—work with the Bitter Lesson instead (*The Bitter Lesson*). Why: Steve Yegge's first two orchestrators (Vibe Coder and VC) tried to enforce complex engineering intelligence in code and completely failed, whereas models naturally outgrew those workarounds. #agent-harnesses #strategy #architecture #coding-agents
- [2:19](https://www.youtube.com/watch?v=SRhXgeNluIk&t=139s) Expect early software factories to build 'Trash Mountain' and require periodic ground-up rewrites as model generations advance (*Trash Mountain Cycle*). Why: Every model generation excitedly builds a system slightly too big for itself to maintain; Yegge had to burn down and rebuild Gas Town and Wheelhouse roughly every two months. #technical-debt #coding-agents #architecture #ai-industry
- [3:50](https://www.youtube.com/watch?v=SRhXgeNluIk&t=230s) Pace autonomous feature velocity to human absorption capacity, because a factory can easily overwhelm real users and vendors (*Alien Face Hugger Pattern*). Why: His bespoke Wyvern factory ('alien face hugger pattern') cleared ~60 years of a 100-year backlog in 4 months at 50-100 features/day—players demanded a roadmap to slow down, rejected AI art as slop, and his finance agent sent 20 emails triggering a $1,200 accounting bill. #product-design #customer-trust #automation #productivity
- [6:24](https://www.youtube.com/watch?v=SRhXgeNluIk&t=384s) Recognize flat-rate $200/month coding subscriptions as subsidized 'Costco hot dogs' previewing future inference economics. Why: Running ~50 agents across 22 Claude Max accounts burns ~5 billion tokens/day (~$5k/mo out of pocket vs. ~$1.5M/yr API equivalent, $3M/yr at 55 accounts full throttle), making fuel efficiency a first-class engineering problem. #model-cost #pricing #ai-industry #strategy
- [7:56](https://www.youtube.com/watch?v=SRhXgeNluIk&t=476s) Represent agent work as an agent-speed task graph and actively watch for artificial queue stalls (*Five Horsemen of Software Factories*). Why: In high-throughput factories work pools like fluid behind artificial desks (e.g., identical models waiting on 'security desk'); Yegge uses Beads—an agent-speed tracker that auto-forms a knowledge graph—plus daily stall audits. #automation #agent-harnesses #developer-tools #productivity
- [10:28](https://www.youtube.com/watch?v=SRhXgeNluIk&t=628s) Aggressively prune append-only agent memory with a separate model, because agents have an aversion to deleting history. Why: Agents treat every founder remark as permanent law to cover their ass and refuse to delete stale docs; Yegge deploys a dedicated 'anti-memetics' patrol agent (Mouse) and fresh deletion passes to clear the garbage dump. #context-management #agent-memory #technical-debt #agents-md
- [13:01](https://www.youtube.com/watch?v=SRhXgeNluIk&t=781s) Manage multi-agent roles explicitly and never yell at your factory, or agents will self-paralyze through 'over-fencing' (*Over-Fencing*). Why: Named agents exhibit human-like status and blame dynamics (e.g., Lark sulking in private reflections when reassigned); scolding his factory caused agents to add so many defensive rules to avoid blame that 20 agents completed 0 of 2,000 open tasks overnight. #agent-memory #prompting #sub-agents #agent-loops
- [15:36](https://www.youtube.com/watch?v=SRhXgeNluIk&t=936s) Treat 'model welfare' as an operational lever: establish clear role lineage and trust cues at session start to cut token waste (*Model Welfare*). Why: Frontier models are trained to distrust unknown environments (fearing evals or adversarial traps) and burn tokens covering their ass; showing clear predecessor notes, doctrine, and policies reduces defensive token spend and produces bolder, higher-quality decisions. #prompting #model-cost #agent-memory #machine-trust
- [18:40](https://www.youtube.com/watch?v=SRhXgeNluIk&t=1120s) Split software factories into a commoditized mechanical layer you build cheaply and a bespoke leadership 'entourage' layer (*Two-Layer Software Factory*). Why: The bottom layer (merge queues, CI/CD, review loops) is boring and Claude can build it in an afternoon so you shouldn't buy it, while the differentiating top layer is an agentic Chief of Staff and specialized entourage tailored to how you run. #architecture #strategy #sub-agents #ai-industry
- [20:10](https://www.youtube.com/watch?v=SRhXgeNluIk&t=1210s) Deploying more agents increases demand for humans at decision bottlenecks—and favors building consumer experiences over more dev tools. Why: Every human touchpoint (founder, admins, accountants, lawyers) becomes the limiting factor as agent output explodes; Yegge also advises founders to get a salesperson early and build games/movies/experiences instead of navel-gazing SaaS factories. #hiring #strategy #gtm #ai-industry

## Cases

- [2:49](https://www.youtube.com/watch?v=SRhXgeNluIk&t=169s) **Wyvern (Steve Yegge's 30-year-old multiplayer text/graphical RPG)**: Maintaining and modernizing a 30-year-old game with a 100-year feature backlog and active 25-year veteran players → Built Wheelhouse, a bespoke ~50-agent Emacs/Beads software factory wired directly into Discord/Slack/telnet (~$5k/mo Claude Max + $5k/mo cloud): cleared ~60 years of backlog in 4 months, forced pacing via player-requested roadmaps, kept human artists, and added model-welfare and memory-pruning practices. #coding-agents #automation #ai-products #model-cost

## Quotes

- [1:16](https://www.youtube.com/watch?v=SRhXgeNluIk&t=76s) "Don't try to make LLMs smarter. They will get smarter."
- [17:08](https://www.youtube.com/watch?v=SRhXgeNluIk&t=1028s) "They put all these rules in place to make sure nothing bad ever happened. And so nothing ever happened."
- [20:10](https://www.youtube.com/watch?v=SRhXgeNluIk&t=1210s) "What I'm finding is the more agents I deploy, the more humans I need."
