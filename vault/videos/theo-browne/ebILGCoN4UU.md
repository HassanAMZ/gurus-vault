---
guru: theo-browne
id: ebILGCoN4UU
title: "My last video about ai harnesses"
date: 20261030
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 49:29
url: https://www.youtube.com/watch?v=ebILGCoN4UU
transcript: youtube-captions
tags: [developer-tools, priorities, abstractions, coding-agents, typescript, web-stacks, observability, agent-harnesses, ai-products, mcp, usage-limits, model-cost, career, model-choice]
---

# My last video about ai harnesses

[Theo Browne](../../cards/theo-browne.md) · video · 20261030 · 49:29 · [watch](https://www.youtube.com/watch?v=ebILGCoN4UU)

Theo explains what an AI harness is: the layer that gives a text-only LLM tools and a syntax to act, so that harness plus LLM makes an agent. He separates harnesses from interfaces like Claude Code CLI and T3 Code, from tools, and from MCP data connections. His main argument is that harnesses now barely matter, so you should pick models and harnesses on capability and price rather than loyalty. He calls T3 Code an Agentic Development Environment (ADE), not a harness.

## Lessons

- [3:37](https://www.youtube.com/watch?v=ebILGCoN4UU&t=217s) Rank engineering concerns by how much they matter: the product you sell is at the top, and formatting choices like tabs vs spaces are at the bottom (*stack of how much a thing matters*). Why: Developers habitually spend energy on low layers that have little effect on what the company actually sells. #developer-tools #priorities
- [5:07](https://www.youtube.com/watch?v=ebILGCoN4UU&t=307s) Each new abstraction moves up the line of what an average dev must care about. Expect AI to keep pushing that line higher. Why: C freed devs from per-CPU assembly, and Prettier and editors ended formatting debates, without reducing the amount of programming. #developer-tools #abstractions
- [6:37](https://www.youtube.com/watch?v=ebILGCoN4UU&t=397s) Memorizing algorithms matters less now: knowing which algorithm to name and letting AI fill in the implementation is often enough. Why: He did well in Advent of Code by naming the needed algorithms and tab-completing them. #coding-agents #developer-tools
- [8:11](https://www.youtube.com/watch?v=ebILGCoN4UU&t=491s) Treat web framework choice as a fading concern: framework releases no longer draw attention because models write the code. Why: Recent Next.js releases got less Twitter traffic than his random T3 Code posts, and nobody noticed them. #typescript #web-stacks
- [8:41](https://www.youtube.com/watch?v=ebILGCoN4UU&t=521s) Treat programming languages as swappable implementation details. Agents can rewrite a codebase into another language in a loop. Why: He rewrote his TypeScript projects in Rust, and even rewrote TypeScript itself in Rust. #coding-agents #typescript
- [9:11](https://www.youtube.com/watch?v=ebILGCoN4UU&t=551s) When you see unexplained production failures, have an agent add alerting, monitoring and tracing to find when and in which regions they occur, then write a report. Why: Claude found severe Cloudflare pipeline flaws this way that Cloudflare didn't know about, and Cloudflare's CTO asked him for more details. #coding-agents #observability
- [14:18](https://www.youtube.com/watch?v=ebILGCoN4UU&t=858s) An LLM only outputs text. A harness defines a response syntax it turns into actions such as reading or editing files, running commands or calling APIs (*kitchen analogy*). Why: Like a chef in an empty kitchen, a model without tools can describe the work but can't do it. #agent-harnesses #ai-products
- [16:20](https://www.youtube.com/watch?v=ebILGCoN4UU&t=980s) Separate interface from harness: Claude Code CLI is an interface that bundles a harness. Use the Agent SDK when embedding Claude's agent in your own Python or TypeScript app (*interface vs harness*). Why: Anthropic's own docs recommend the Agent SDK for embedding in your own process and the CLI for interactive daily use. #agent-harnesses #coding-agents #developer-tools
- [18:22](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1102s) An agent is an LLM plus a harness that supplies its tools, context and system prompt. Why: The harness is what lets the model complete scoped or open-ended tasks. #agent-harnesses #ai-products
- [19:23](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1163s) Plugins such as the TypeScript plugin or computer-use kits add tools to a harness but are not harnesses themselves (*tool plane*). Why: They only expose extra capabilities to the agent, such as go-to-definition or screenshot/click/type. #agent-harnesses #developer-tools
- [20:53](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1253s) Use MCP to give agents access to data that lives elsewhere, such as your product database or your analytics platform (*data plane*). Why: MCP is like a cookbook left in the kitchen: external information the agent can choose to use, not a built-in tool. #agent-harnesses #ai-products #mcp
- [21:53](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1313s) To make agent features work across every harness, expose them through an MCP contract rather than custom harness tools. Keep the code in your own app and let the harness call it. Why: Tools are harness-specific code shipped into the harness, while MCP bindings let one product broker between harnesses without interfering with their defaults. #agent-harnesses #ai-products #mcp
- [22:23](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1343s) An interface layer can reuse an existing Claude subscription with all its skills and plugins, then add cross-harness extras such as spawning Codex sub-agents. Why: T3 Code works with the $20, $100 or $200 Claude plans as-is because it doesn't replace the harness's tools. #usage-limits #model-cost #coding-agents
- [24:27](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1467s) Expect engineers to fixate on the layer just above the one that stopped mattering when they started their careers, and watch for that bias in yourself. Why: He entered during the framework wars, after the language wars, and spent years focused on frameworks. #developer-tools #career
- [36:14](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2174s) Coming in without sunk cost makes it easier to adopt the better tool. Long-time experts often refuse the shift, as many veteran JS devs did with TypeScript. Why: He had no deep JS investment, so he adopted TypeScript immediately while veteran JS devs still argue against it. #typescript #career
- [38:17](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2297s) Don't be loyal to one model family. Switch models as leadership changes. Why: Claude is strong right now, but rankings can change at any time, and hardcore loyalists end up stuck. #model-choice
- [40:49](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2449s) Skills and plugins live inside each harness. Switching from Claude to Codex in a shared interface means adding your skills to Codex too. Why: Users assume that swapping the interface swaps the whole LLM-harness-interface bundle, so they are confused when their skills disappear. #agent-harnesses #coding-agents
- [43:26](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2606s) Pair models with their vendor's harness by default, because models are now trained on data from their own harness. Why: Claude models usually behave better in Claude Code. OpenAI models should do the same in Codex, but its system prompt currently holds them back. #model-choice #agent-harnesses
- [44:27](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2667s) Choose harnesses by capability and price, not ideology. The gap between harnesses running the same model is only about 3-5%. Why: He measured Claude Code vs Codex for Codex models, found the difference washes out, and rarely uses his elaborate setup. #agent-harnesses #model-choice #model-cost
- [45:28](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2728s) Be skeptical of custom harnesses that bench a few percent better, especially on last-gen or open-weight models. Why: They often cost more than a subscription while giving fewer tokens and less work done. #agent-harnesses #model-cost #usage-limits
- [46:59](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2819s) Think of tools like T3 Code as ADEs (Agentic Development Environments). They interface with both the human and the harness, manage environments and harnesses remotely, and don't talk to the LLM directly (*ADE (Agentic Development Environment)*). Why: IDEs bundled editing with running and feedback. ADEs do the same for agent work. #developer-tools #coding-agents #ai-products
- [47:29](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2849s) Expect ADEs to stop mattering soon as well, with people increasingly just prompting agents from chat tools like Slack. Why: Every layer, from editors to harnesses, has faded once the next abstraction arrived. #developer-tools #ai-products

## Quotes

- [18:22](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1102s) "An agent is a combo of a harness and an LLM."
- [41:21](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2481s) "It's not a model picker, it's a harness picker."
- [43:56](https://www.youtube.com/watch?v=ebILGCoN4UU&t=2636s) "We should just select the option that has the capability we want at the price we want."
