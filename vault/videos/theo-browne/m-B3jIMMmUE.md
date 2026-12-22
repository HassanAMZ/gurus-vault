---
guru: theo-browne
id: m-B3jIMMmUE
title: "Your prompts kinda suck"
date: 20261018
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 31:47
url: https://www.youtube.com/watch?v=m-B3jIMMmUE
transcript: youtube-captions
tags: [coding-agents, prompting, developer-tools, agent-harnesses, ai-products, product-design, model-cost, context-management, model-choice, workflow, productivity, observability, mcp, engineering-careers]
---

# Your prompts kinda suck

[Theo Browne](../../cards/theo-browne.md) · video · 20261018 · 31:47 · [watch](https://www.youtube.com/watch?v=m-B3jIMMmUE)

Theo argues that engineers are bad at prompting because they over-engineer. Much of what they think needs to be built as a product feature, especially features that just surface information, can be had by asking an agent directly. He then turns this into a product philosophy: replace complex flows with a single prompt piped into the user's coding agent, and spend engineering effort on primitives, data access and MCP interfaces that let prompts do more.

## Lessons

- [0:00](https://www.youtube.com/watch?v=m-B3jIMMmUE) The prompting problem is under-asking, not under-engineering: engineers default to building things instead of asking the agent for the outcome (*Get out of the engineering box*). Why: In his conversations with engineers, including a recent YC founder, most had never realized the agent could just do the thing they wanted. #coding-agents #prompting #developer-tools
- [5:05](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=305s) Have an agent audit your agents' own history to find recurring tool-call failures and environment mismatches. Why: His audit showed most of Claude's tool-call failures came from ripgrep commands written in Bash syntax, which broke on his Zsh machines. #coding-agents #agent-harnesses #developer-tools
- [7:35](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=455s) If a requested feature is really just information (tool-call timings, context usage), expose the data and let users ask an agent for it instead of building UI. Why: One prompt produced a tool-call timing report in minutes. It showed one home-directory search ran 41.7 minutes, data he never had because he never asked. #ai-products #developer-tools #product-design
- [8:35](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=515s) When a dashboard keeps accumulating buttons for every possible action, replace it with a chat or meta-agent that can act across everything and generate views on request. Why: His run-management dashboard kept growing new buttons. A meta thread connected to all instances covers every case, including making the dashboard itself. #ai-products #product-design #agent-harnesses
- [9:37](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=577s) Ask the agent to break down and visualize its current context window to catch hidden token bloat. Why: Doing this revealed his proxy setup had been injecting about 70k tokens into every request for two months without him noticing. #model-cost #coding-agents #context-management
- [10:08](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=608s) Run slow, high-effort models in the background and check results when ready, rather than optimizing for latency. Why: Duration stops mattering once you don't expect or need the answer immediately. #model-choice #coding-agents #workflow
- [10:38](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=638s) Use prompts for one-off tools that were never worth building, such as a bug-specific visualizer or a script merging two music-history exports. Why: Once something costs only a prompt, many low-value-but-useful tools become worth doing, so you do far more of them. #coding-agents #productivity #ai-products
- [11:39](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=699s) Fix agent-behavior complaints by instructing the model directly (e.g. which sub-agent models to delegate to) instead of adding a settings dropdown. Why: The model already chooses the sub-agent, so a sentence in the prompt can spin up specific delegates and hand off to another model. #agent-harnesses #model-choice #coding-agents
- [13:11](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=791s) When you repeat the same instruction, move it into skills or CLAUDE.md files, and turn useful one-off outputs into reusable skills. Why: Prompting first, then codifying only what proves repeatedly useful, avoids building things prematurely. #agent-harnesses #coding-agents #prompting
- [17:20](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1040s) For user debugging and support, ship a tiny CLI command that gathers machine facts and pipes a markdown playbook into the user's own Claude Code or Codex, instead of building a guided multi-step flow. Why: His planned triage feature would have been thousands of lines. It became about 5 lines of code plus 30 lines of markdown and works better, even when the app itself won't open. #ai-products #coding-agents #developer-tools
- [16:17](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=977s) Structure a support playbook prompt in steps: (1) ask the user to describe the issue and add screenshots; (2) push for repro steps; (3) read machine facts; (4) fetch the latest playbook; (5) clone the source; (6) check upstream for fixes; (7) scrub secrets; (8) prefer commenting on an existing issue over filing a new one. Why: Good repro steps are the most valuable output. Letting the agent ask for images removed the effort he was spending on routing image pastes. #prompting #ai-products #developer-tools
- [18:21](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1101s) Hand flows to agents when they have too many branches or unknown failure modes to encode as a feature. Why: If he knew all the ways the app could fail he would have fixed them. Agents handle the edge cases no feature anticipates. #ai-products #coding-agents #product-design
- [18:53](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1133s) Ask the agent whether it has the data to debug a class of issue and, if not, what logging or data you should add for it. Why: A rendering-flicker bug was hard to fix because the app didn't log enough render data, so he had the agent recommend what to expose. #coding-agents #observability #developer-tools
- [19:54](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1194s) Ask a competitor's agent to describe its capabilities in detail, then paste that description into your own agent as a spec to clone. Why: The capabilities are already in the agent's context. Codex's computer-use description fed to Opus produced a working PR. #coding-agents #ai-products #agent-harnesses
- [20:57](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1257s) When an agent fails or skips something, ask it why and what tool would let it succeed next time (e.g. adding screenshots to PRs). Why: You can prompt about prompts, programs and systems, so failures become requirements for better tooling. #coding-agents #agent-harnesses #prompting
- [23:00](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1380s) Focus engineering effort on primitives (workflows, pipelines, data access and connections) that let your prompts do more, rather than on end-user features. Why: He prompts the things he'd never have built, then builds the plumbing that expands what those prompts can reach. #ai-products #agent-harnesses #developer-tools
- [23:30](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1410s) Connect your email inboxes to an AI assistant and query it instead of checking the inbox manually. Why: Across five inboxes, he went from checking about 10 times a day to roughly once a day. #productivity #ai-products
- [24:02](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1442s) Chain agents across systems via MCP: an email watcher flags something like a big AWS bill, investigates the dashboard, and spins up coding threads to fix it. Why: Once he connected the T3 Code MCP to Codex, he could go from triaging an email to shipping real changes with other agents. #agent-harnesses #mcp #model-cost
- [25:34](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1534s) Expose your application's interface over MCP (and add web MCP to dashboards) so other agents can access and control it. Why: Agents need better systems to operate within, which makes this clever systems work more valuable than ever. #mcp #ai-products #developer-tools
- [27:05](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1625s) Triage feature requests by asking whether users could prompt for them. Build primitives like inline agent-generated visualizers instead of new buttons. Why: At least half of his feature requests and issues are things users could get by prompting. The missing piece is primitives that let users build their own dynamic features. #ai-products #product-design #developer-tools
- [29:07](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1747s) Expect a 'trough of despair' when AI makes old skills feel worthless. Past it, the leverage goes into harder problems like runtimes, compilers and connection layers (*Trough of despair*). Why: He no longer thinks about individual SQL queries, but now works on DB connection layers, his own JS runtime and Rust apps, because these are now viable to build alone. #coding-agents #engineering-careers

## Cases

- [5:35](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=335s) **Engineer at a newly founded YC startup**: Wanted a feature in T3 Code showing how long each tool call takes so he could optimize his environment. → It already exists, but more importantly you can just ask your agent to break down your tool calls and produce a report, without needing a built feature. #coding-agents #developer-tools #prompting
- [11:39](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=699s) **T3 Code user**: Requested a setting in the orchestration layer to pick which sub-agent models are used. → The model already chooses sub-agents, so just tell it which models to delegate to and where to hand off the work. #agent-harnesses #model-choice
- [14:14](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=854s) **T3 Code user on Windows**: Desktop app crashing repeatedly on their Windows machine. → He wrote debugging prompts for them to run in Claude Code locally, which became the `npx t3 triage` command that pipes a support playbook into the user's agent. #coding-agents #developer-tools #ai-products

## Quotes

- [0:00](https://www.youtube.com/watch?v=m-B3jIMMmUE) "I think that engineers suck at prompting, but I don't think it's cuz they're not engineering it enough."
- [21:27](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1287s) "You can prompt about your prompts and prompt about your programs."
- [31:11](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1871s) "there has never been more to build and there's never been more reason to build it."
