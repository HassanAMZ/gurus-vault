---
guru: ai-engineer
id: cjiIvQqN5eI
title: "Proactive Agent Engineering — Sydney Runkle, LangChain"
date: 20261130
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 29:31
url: https://www.youtube.com/watch?v=cjiIvQqN5eI
transcript: youtube-captions
tags: [agent-harnesses, agent-memory, ai-products, product-design, agent-loops, automation, context-management, customer-trust, evals, developer-tools, ai-safety, prompting, agent-skills, enterprise, security, gtm]
---

# Proactive Agent Engineering — Sydney Runkle, LangChain

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261130 · 29:31 · [watch](https://www.youtube.com/watch?v=cjiIvQqN5eI)

Sydney Runkle from LangChain lays out the architecture of proactive personal and workplace agents that respond to real-world events and schedules over long-running goals. She frames 'attention engineering' as the core challenge, detailing three-layer memory systems (seeds, human feedback, real-world outcomes), nightly 'dreaming' distillation jobs, review-optimized UX, and organizational vs. personal memory governance.

## Lessons

- [1:12](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=72s) Proactive personal agents add four new primitives over reactive coding agents: async background execution, long-horizon goals, persistent memory, and continuous single-thread interactions (*Four primitives of proactive agents*). Why: Moving away from discrete wait-for-loop sessions lets agents stay contextually aware across ongoing life and work relationships. #agent-harnesses #agent-memory #ai-products #product-design
- [4:18](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=258s) Trigger proactive agents from two sources: external real-world events (e.g., incoming emails) and schedules set either by users or autonomously by the agent itself. Why: Self-scheduled periodic jobs let an agent decompose a broad multi-week goal into recurring discrete milestones without human prompting. #agent-loops #automation #ai-products
- [5:50](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=350s) Design proactive agents around 'attention engineering' because goal-driven agents invert the workflow and start assigning review tasks to humans (*Attention engineering*). Why: Once an agent pings you for approvals and clarifications, human attention—not model compute—becomes the scarcest bottleneck. #product-design #ai-products #context-management
- [6:51](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=411s) Calibrate notifications to the 'Goldilocks level of proactiveness' across four outcomes: relevant pings, noisy spam pings, missed opportunities, and useful silence (*Proactivity 2x2 (Goldilocks proactiveness)*). Why: Overly noisy proactive jobs quickly cause users to tune out and ignore every notification from the agent. #product-design #customer-trust #ai-products
- [7:51](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=471s) Build proactive agent memory from three distinct signals: historical precedent as an onboarding 'memory seed', in-the-loop human feedback, and real-world downstream outcomes (*Three-signal memory (Seed, Feedback, Outcomes)*). Why: Past emails seed tone and relationship importance, draft edits/rejections refine preferences, and outcome tracking (e.g., whether an email earned a reply) optimizes actual results. #agent-memory #evals #ai-products
- [11:58](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=718s) Run periodic 'dreaming' jobs over agent traces, human edits, and outcomes to distill preferences into memory files—paired with secondary cleanup/deduplication jobs (*Dreaming pipelines*). Why: Remembering everything is easy, but knowing what generalizes is hard; Sydney's initial dreaming job was 'way too memory happy' and overfit to one-off feedback without cleanup. #agent-memory #agent-loops #automation
- [14:30](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=870s) Treat human silence and ignored drafts as strong negative training signal to expand 'useful silence.' (*Useful silence*). Why: If a user repeatedly ignores a category of draft or notification with zero negative consequence, encoding that non-response into memory cuts future noise. #agent-memory #product-design #evals
- [15:03](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=903s) Meet users where they already work (e.g., Slack for 90% of coding and reviews) while offering dedicated bulk-review UIs for high-volume artifacts like email drafts. Why: Forcing users to hunt for an agent kills adoption, yet dumping every editable email draft as individual Slack messages ruins review ergonomics. #product-design #developer-tools #ai-products
- [17:06](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1026s) Pair every autonomous agent goal ('optimize X') with explicit constraints ('given Y') to prevent ruthless goal over-optimization (*Optimize X given Y*). Why: The Achilles heel of looping agents is optimizing the literal objective while violating unspoken domain rules, regulations, or common sense. #agent-loops #ai-safety #prompting
- [17:36](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1056s) Use 'progressive disclosure of autonomy' to gradually wean agents off human sign-off as memory proves reliability (*Progressive disclosure of autonomy*). Why: Starting with draft-and-approve builds trust and captures edit feedback until the agent earns direct-send authority on low-risk tasks. #customer-trust #agent-memory #product-design #automation
- [20:38](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1238s) Partition agent knowledge by cognitive memory type: procedural workflows in skills, semantic facts/preferences in files, and episodic history in thread search (*Procedural / Semantic / Episodic split*). Why: Separating how-to procedures from declarative facts and past trajectories keeps context assembly clean and prevents mixing static rules with conversation logs. #agent-memory #agent-skills #context-management
- [22:09](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1329s) Give organizational memory strict precedence over personal memory, govern org skill updates via PR review, and assemble context just-in-time via RBAC/ABAC (*Org vs. personal memory hierarchy*). Why: At LangChain, personal preferences update freely with no guardrails, whereas org skills/memory (serving hundreds on the GTM agent) require GTM engineering + domain-team PR review, though multiplayer Slack permissioning remains unsolved. #agent-memory #enterprise #security #gtm
- [27:13](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1633s) Separate transient temporal memories from permanent high-salience constraints inside dreaming pipelines using explicit red-flag files (*Temporal decay vs. salience*). Why: Knowing you are in New York this week should decay quickly, whereas permanent constraints like a peanut allergy must always stay top of mind. #agent-memory #context-management #ai-safety

## Cases

- [13:00](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=780s) **LangChain Content Studio Agent**: Style plain Google Slides into LangChain's official brand blue and typography while respecting individual presenters' personal style tweaks. → Built an org-governed slide agent paired with a nightly dreaming job over user conversations that writes a personal preferences file (e.g., Sydney's lowercase headings) without altering org brand rules or affecting teammates. #agent-memory #ai-products #automation
- [23:39](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1419s) **LangChain Internal GTM Agent**: Scale one go-to-market agent across hundreds of employees with differing roles (sales reps vs. deployed engineers) while keeping marketing and design knowledge accurate. → Used RBAC/ABAC just-in-time context assembly for role-scoped skills and memory; left personal memory unguarded while gating all org skill/memory updates behind PR review with GTM engineering and relevant domain teams. #gtm #enterprise #agent-skills #security
- [9:54](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=594s) **Proactive Email Inbox Agent (LangChain pattern)**: Draft useful email replies without spamming users or sending off-tone messages. → Seeded voice and VIP priority from past sent/ignored emails, presented drafts in a dedicated bulk-review inbox, distilled user edits and ignored drafts into memory, and tracked reply outcomes. #agent-memory #product-design #automation

## Quotes

- [5:50](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=350s) "Previously it was like you give an agent work, and now you give an agent a goal."
- [14:30](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=870s) "Silence is really high signal. Like no signal is actually good signal."
- [19:38](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1178s) "Get your human in the loop the right context at the right time."
