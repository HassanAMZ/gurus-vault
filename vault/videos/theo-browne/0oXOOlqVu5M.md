---
guru: theo-browne
id: 0oXOOlqVu5M
title: "So I tried Matt's skills..."
date: 20260819
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 38:21
url: https://www.youtube.com/watch?v=0oXOOlqVu5M
transcript: youtube-captions
tags: [coding-agents, agent-harnesses, developer-tools, ai-products, model-choice, model-cost, usage-limits]
---

# So I tried Matt's skills...

[Theo Browne](../../cards/theo-browne.md) · video · 20260819 · 38:21 · [watch](https://www.youtube.com/watch?v=0oXOOlqVu5M)

Theo reviews two popular collections of AI coding-agent skills: Matt Pocock's skills repo and Lauren (Potato)'s P Stack. He shows how he audited them against his own agent usage, tested them live, and pulled only the ones that fit his work. He argues that skill descriptions work as triggers, that an 'unslop' writing skill makes agent output far more readable, and that you should curate and edit your own skill set rather than blindly install other people's setups.

## Lessons

- [3:03](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=183s) Treat published agent setups and skill packs as reference material to learn from, not steps to copy wholesale. Why: Blindly copying someone's setup is like paying for a code template; you learn nothing and muddy your own system. #coding-agents #agent-harnesses #developer-tools
- [4:03](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=243s) Before adopting a skill pack, have your agent read your usage history across machines and rank each skill by fit and benefit, using sub-agents for the audit. Why: This produced a ranked shortlist with reasons, which surfaced interrogate, blast radius, arena and prove-it-works as strong fits for him. #coding-agents #agent-harnesses #developer-tools
- [5:34](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=334s) Write a skill's description as a trigger that makes the right agent load it on the right task, not as a complete summary of what it does. Why: Models see only the name and description before deciding to pull the markdown into context. The description works like a thumbnail that gets the right viewer to click. #agent-harnesses #coding-agents #ai-products
- [7:06](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=426s) For writing-style skills, pair concrete bad examples with good rewrites, and also ask for voice: opinions, varied sentence rhythm, first person and specific claims (*unslop skill (scan, rewrite, preserve meaning, match tone, add soul, self-audit)*). Why: LLMs follow bad-to-good examples very well but keep doing bad patterns the examples don't cover. Sterile text reads as AI just as much as puffery does. #ai-products #coding-agents
- [9:07](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=547s) In agent-written docs and replies, state what a thing does, not how it feels, and cut any sentence that could appear unchanged in another project's docs. Why: He calls this his favorite part of unslop: concrete statements like 'returns the exact string sent to the database' beat vague phrasing. #ai-products #developer-tools
- [10:37](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=637s) Test a writing skill by giving the same model the same prompt with and without the skill, then compare readability side by side. Why: He ran the T3 Code explanation with and without unslop on the same model. The difference was large enough that the un-skilled output now 'hurts' to read. #model-choice #ai-products #coding-agents
- [14:11](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=851s) Disable model invocation for workflow skills the user should trigger by slash command, but leave helper skills like bug diagnosis model-invoked so they fire on their own. Why: User-invoked skills act like plugins you call deliberately. Model-invoked ones steer behavior, and his diagnosing-bugs skill auto-fired and improved root-cause finding. #agent-harnesses #coding-agents
- [16:12](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=972s) To try a text-only skill without installing it, paste its markdown into your prompt and say which skill it is. Why: This worked immediately for the grill skill. Skills with scripts need the script copied too, or the agent can fetch it. #coding-agents #developer-tools
- [18:13](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1093s) Run interview-style planning skills on a high reasoning setting and answer in shorthand (1A, 2B) rather than relying on the harness's question UI (*grilling / grill-with-docs (design tree worked in rounds)*). Why: The low setting gave weaker questions. High spun up sub-agents to gather repo facts, and harness question UIs aren't good enough yet. #model-choice #coding-agents #agent-harnesses
- [25:27](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1527s) A good planning grill should force hard tradeoff answers and propose defaults you sometimes reject. That friction is the value. Why: He often disagreed with the recommended answers, and the questions exposed a stale CLAUDE.md and competing execution models in his repo. #coding-agents #ai-products
- [21:50](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1310s) Keep one repo that holds all your skills and config, and have an agent sync it to every machine you run agents on. Why: His 'fleet' repo let him install a new skill across all machines, including a newly added Mac mini, in one thread. He says it has saved him many times. #developer-tools #agent-harnesses #coding-agents
- [22:51](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1371s) Matt's main pipeline runs grill-with-docs, then to-spec, to-tickets, implement and code review. Take the pieces you need if your workflow doesn't match (*grill with docs → to spec → to tickets → implement → code review*). Why: Theo finds the full sequence too prescriptive for his own workflows but keeps the individual skills that fit. #coding-agents #agent-harnesses
- [28:35](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1715s) Use a dedicated 'writing for agents' guide whenever agents write skills, CLAUDE.md files or sub-agent prompts. Why: Agents are bad at writing instructions for other agents. He has mostly used it for prompting sub-agents and found it helpful. #agent-harnesses #coding-agents
- [29:38](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1778s) Cure agent jargon by building a shared project glossary up front. A 'wait, what' re-explain skill only fixes one message (*domain modeling / shared language*). Why: Matt's docs note the re-explain fix doesn't carry to the next reply. Theo already keeps term glossaries with agents in every project. #coding-agents #ai-products
- [32:11](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1931s) For high-stakes tasks, fan out parallel attempts, cross-judge them, pick the best as a base, graft in the best ideas from the others, then verify. Budget for the cost (*Arena (frame, fan out, cross judge, pick, graft, verify)*). Why: The arena skill does a lot with little text, but it has cost him hundreds of dollars in inference because it repeats work. #model-cost #usage-limits #coding-agents
- [33:44](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=2024s) Before shipping a change, have the agent find what it could break elsewhere and prove the one or two key facts by running code, not by trusting its own write-up (*blast radius*). Why: A thread's own history isn't trustworthy. The blast radius skill caught issues that would have been miserable otherwise. #coding-agents #developer-tools
- [34:44](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=2084s) For long or unattended agent runs, have the agent log an append-only TSV with one row per decision (what, why, evidence, result), backed by rerunnable scripts (*show me your work*). Why: It leaves a reviewable trail. If a decision doesn't fit one line it isn't crisp yet, and wrong calls get superseding rows. #coding-agents #agent-harnesses
- [32:41](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1961s) Check whether a skill pack is tied to one harness before adopting it, and adapt harness-specific instructions. Why: His biggest issue with P Stack is that many skills are written for Cursor specifically. #agent-harnesses #developer-tools
- [35:44](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=2144s) Adoption order: install unslop first, have your agent match skill collections to your history, read each skill's markdown, then install only what fits. Why: Unslop makes the audit results readable, and reading before installing avoids pulling in hundreds of skills you don't understand. #coding-agents #developer-tools
- [37:16](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=2236s) Edit your .claude and .agents files freely. Curated markdown and environment variables are now most of his hands-on editing. Why: He credits this with enabling much more parallel agent work and shipping many PRs with little breakage. #agent-harnesses #coding-agents #developer-tools

## Quotes

- [27:01](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=1621s) "God, life post slop is unbelievably cool."
- [36:14](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=2174s) "But you should be managing it. You shouldn't be blindly copying someone else's setup."
- [37:16](https://www.youtube.com/watch?v=0oXOOlqVu5M&t=2236s) "I joke now that the only time I open my code editor is to edit markdown files"
