---
guru: theo-browne
id: S9EGx6ik-18
title: "Stop letting your agents write Markdown."
date: 20260513
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 36:05
url: https://www.youtube.com/watch?v=S9EGx6ik-18
transcript: youtube-captions
tags: [coding-agents, prompting, design, agent-harnesses, skills, model-choice, ai-products, model-cost, developer-tools, typescript, code-review]
---

# Stop letting your agents write Markdown.

[Theo Browne](../../cards/theo-browne.md) · video · 20260513 · 36:05 · [watch](https://www.youtube.com/watch?v=S9EGx6ik-18)

Theo reacts to a Claude Code team member's article arguing agents should output HTML instead of Markdown, plus Karpathy's follow-up that visual output is how humans prefer to receive AI results. He partly agrees: HTML helps with side-by-side options, PR explainers, reports and throwaway interactive tools. He pushes back that much of HTML's current appeal is novelty, that it bloats output tokens, and that Markdown code blocks are already readable. Along the way he shares his own agent workflow habits: fresh sessions over compaction, prompting as a less-expert persona, and building disposable tools.

## Lessons

- [6:38](https://www.youtube.com/watch?v=S9EGx6ik-18&t=398s) When you want design or implementation alternatives, ask for several distinct options in one prompt (e.g. four variants on separate routes) instead of asking one after another. Why: Generating them together forces more variety; sequential asks drift down the same path. #coding-agents #prompting #design
- [4:04](https://www.youtube.com/watch?v=S9EGx6ik-18&t=244s) Remove a design skill once its output starts looking like the same stale template everywhere. Why: He deleted Claude Code's front-end design skill because everything it touched came out in the same copy-paste style. #agent-harnesses #skills #design
- [8:09](https://www.youtube.com/watch?v=S9EGx6ik-18&t=489s) Don't trust agents to supply images; they still hallucinate base64 data or URLs, or generate an image when asked to find one. Why: GPT 5.5 followed a system-prompt rule and generated a poor image instead of finding the real photo he asked for. #model-choice #ai-products #coding-agents
- [11:13](https://www.youtube.com/watch?v=S9EGx6ik-18&t=673s) Every extra HTML feature you request (mobile responsiveness, interactivity) adds bloat and output-token cost, so only ask for what the reader needs. Why: The article's own examples weren't mobile responsive, and fixing that kind of thing inflates the file until you're just burning output tokens. #model-cost #coding-agents #ai-products
- [11:43](https://www.youtube.com/watch?v=S9EGx6ik-18&t=703s) Discount the readership boost from HTML docs: much of it comes from novelty and will fade if everyone sends HTML links. Why: He argues people read HTML specs partly because they're unusual, not only because the format is better. #developer-tools #ai-products
- [13:15](https://www.youtube.com/watch?v=S9EGx6ik-18&t=795s) Give agents a skill that defines the HTML shape (e.g. Tailwind, structure) and a fixed output directory so generated files don't clutter git history. Why: HTML files end up scattered across machines and repos without a convention. #agent-harnesses #skills #developer-tools
- [13:45](https://www.youtube.com/watch?v=S9EGx6ik-18&t=825s) Use an output format if it makes you engage more with and steer the agent, even if that's the main benefit. Why: Being more involved in steering produces better results, the same reason he backs tools like Neovim if they make you build more. #coding-agents #developer-tools
- [15:16](https://www.youtube.com/watch?v=S9EGx6ik-18&t=916s) Before writing a skill, prompt the model directly, note what you must repeat every time, then encode only that; test a skill by pasting its text straight into the prompt. Why: A skill is just text injected into context, so pasting it reproduces its effect exactly. #agent-harnesses #skills #coding-agents
- [16:17](https://www.youtube.com/watch?v=S9EGx6ik-18&t=977s) Start new threads and branches rather than relying on compaction; copy the useful parts of an old thread into a fresh one. Why: He finds compaction got much worse with recent models; he ran 30+ threads for a simple Azure inference-speed benchmark. #coding-agents #agent-harnesses #model-choice
- [18:21](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1101s) Label Markdown code fences with the language (e.g. typescript) to get syntax highlighting instead of switching to HTML for code. Why: Most Markdown renderers, including VS Code's, highlight labeled blocks, and HTML code rendering costs more tokens and attention. Diffs are the real Markdown weakness. #typescript #developer-tools #model-cost
- [20:25](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1225s) Review PRs grouped by importance and related changes, not file order; have the agent produce an HTML summary with that hierarchy and focus areas. Why: AI-era code volume makes alphabetical file-by-file review worse than ever; Devin Review's regrouped view worked well for him. #coding-agents #developer-tools #code-review
- [22:25](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1345s) Have an agent read your ticket tracker (e.g. Jira) and generate a polished weekly HTML summary to present at standup. Why: One simple prompt makes leadership feel informed and makes you stand out. #ai-products #coding-agents
- [22:55](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1375s) Expect weak results when asking current models for SVG diagrams. Why: He hasn't seen models get good at SVGs yet. #model-choice #ai-products
- [23:25](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1405s) You don't need Claude Code for these report workflows; a simple in-house harness with direct API calls can do the same. Why: Harnesses are generic loops of model calls plus tools, which he covers in his harness video. #agent-harnesses #developer-tools
- [24:27](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1467s) Prompt as a less-knowledgeable persona (e.g. 'I don't understand how the rate limiter works') to get artifacts aimed at other audiences. Why: He says almost half his prompts do this; many devs only prompt in their own voice and so only get output pitched at themselves. #coding-agents #prompting
- [25:28](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1528s) Build disposable single-use tools (throwaway editors, visualizers) to make decisions, since code is now cheap. Why: 70%+ of the code he generates is thrown out after one run, and these tools lead to better end-user software. #coding-agents #developer-tools
- [28:01](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1681s) Design one-off tools around inputs and outputs: import your data (DB, CSV, JSON) and always include an export button (copy as JSON/CSV/prompt) to feed results back to the agent. Why: He built a Copilot-spend calculator with CSV import/export this way, and says the habit changed how he builds and manages his team. #coding-agents #developer-tools #model-cost
- [29:03](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1743s) Weigh the token cost of HTML output honestly; a large context window doesn't make the extra tokens free. Why: He calls the article's 'it fits in 1M context' defense silly, and HTML also has noisy diffs that hurt version control. #model-cost #coding-agents
- [33:38](https://www.youtube.com/watch?v=S9EGx6ik-18&t=2018s) Use a GUI agent client rather than a terminal when working with screenshots and rich output. Why: In a terminal you can't see the images you paste, and copy-paste formatting breaks; T3 Code's GUI shows both properly. #developer-tools #agent-harnesses #coding-agents

## Quotes

- [11:43](https://www.youtube.com/watch?v=S9EGx6ik-18&t=703s) "The novelty of HTML is a big portion of the value right now."
- [25:28](https://www.youtube.com/watch?v=S9EGx6ik-18&t=1528s) "Code is cheap now."
- [35:43](https://www.youtube.com/watch?v=S9EGx6ik-18&t=2143s) "I think MDX is an untapped market. All roads lead to React."
