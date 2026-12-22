---
guru: theo-browne
id: zl_Z5TNJB3U
title: "The unexpected death of Codex"
date: 20260711
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 26:50
url: https://www.youtube.com/watch?v=zl_Z5TNJB3U
transcript: youtube-captions
tags: [coding-agents, developer-tools, agent-harnesses, ai-products, usage-limits, model-choice]
---

# The unexpected death of Codex

[Theo Browne](../../cards/theo-browne.md) · video · 20260711 · 26:50 · [watch](https://www.youtube.com/watch?v=zl_Z5TNJB3U)

Theo reacts to OpenAI folding the Codex desktop app into a new ChatGPT app with Work, Codex and chat modes. He covers the real improvements (computer use, unified plugins, chat-to-agent context handoff, better performance) and argues the rebrand is a mistake. His case is that Codex won developers because it was a separate, clearly branded surface built for devs, and that he built his open-source T3 Code clone as a hedge against this kind of vendor change.

## Lessons

- [0:30](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=30s) If your daily workflow depends on a closed vendor app, keep an open-source fallback you control so you can patch it, pin old versions or swap models. Why: He built T3 Code because early Codex app performance issues showed he couldn't fix it himself, and he didn't trust OpenAI not to break it. #coding-agents #developer-tools #agent-harnesses
- [4:34](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=274s) Agent harnesses built for coding are also valuable for non-dev work (files, browser, slides, spreadsheets) once they get computer access and can run commands. Why: The non-developers on his team use Claude Cowork heavily, and both labs are now moving coding-harness power to non-devs. #agent-harnesses #ai-products #coding-agents
- [9:12](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=552s) A built-in handoff that carries context from a planning chat on a strong model into a coding-agent task removes copy-paste friction. Why: He often reasons through ideas with a pro model and then has to copy the context over manually. #coding-agents #developer-tools #ai-products
- [10:14](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=614s) A tool stays good when its makers use it daily. Once internal usage moves to another surface, the old product quietly degrades. Why: The Codex app started overheating and regressing, and he believes OpenAI had already moved internally to the unified app. #developer-tools #ai-products
- [12:46](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=766s) Give a product name one clear meaning. Reusing one name across a model, a CLI, an app and a website creates confusion that hurts adoption. Why: When he polled his audience, 'Claude Code' clearly meant the CLI, while 'Codex' could mean five different things. #ai-products #developer-tools
- [14:18](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=858s) Small UX bugs left unfixed signal the team has shifted focus. Fixes worth roughly 20 minutes and 50–100 lines can stay broken for months. Why: In the Codex CLI, typing /model too fast at startup failed while MCP servers were still connecting, and nobody bothered to fix it. #developer-tools #coding-agents
- [15:20](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=920s) Exposing an agent through a local app server lets third-party front ends reuse the same agent and subscription without depending on the vendor's UI. Why: The open-source Codex CLI hosts the server that both the official app and T3 Code connect to, which is now the main thing keeping devs unblocked. #agent-harnesses #coding-agents #developer-tools
- [15:51](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=951s) Developer tools grow fast when strong models, generous subscriptions and unique capabilities like computer use come together. Why: Codex was seeing 5x or more growth every month and got Super Bowl ads once the app, subscription limits and models all got good. #usage-limits #model-choice #coding-agents
- [20:02](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=1202s) A product for developers wins partly because it is separate from the mass-market product. Folding it into the general app removes what users chose it for. Why: Codex users wanted a dev-focused surface, and if they had wanted ChatGPT they would already have used it. #ai-products #developer-tools
- [20:33](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=1233s) A distinct brand builds community allegiance (merch, meetups, word of mouth), and that allegiance disappears when the brand becomes a mode toggle. Why: 'You've got to try Codex' turned into 'try the Codex mode in the new ChatGPT desktop app,' which nobody gets excited to repeat. #ai-products #developer-tools
- [22:35](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=1355s) Making an open-source tool easy to fork and modify builds trust and adoption, because users can make it behave however they need. Why: T3 Code has forks with thousands of users, and about a quarter of its users run a fork or a patched version. #developer-tools #coding-agents
- [24:08](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=1448s) A rebrand that buries a beloved product hurts the motivation of both the users who promote it and the team who joined to build it. Why: Many people joined OpenAI specifically to work on Codex, and now it is a toggle inside ChatGPT. #ai-products
- [24:39](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=1479s) Teams working full-time on one product lose sight of how outsiders perceive changes, so check rebrands against how users actually talk about the product. Why: Internally the layers made sense, but users experienced an update that silently replaced their Codex app with ChatGPT. #ai-products #developer-tools

## Cases

- [1:30](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=90s) **OpenAI's Codex coding app**: The company planned to merge the dev-focused Codex app and brand into a general ChatGPT app, and staff were worried about the backlash. → He told them ahead of time that he opposed the change. He argued Codex should stay a separate developer brand and surface, and that its app server should stay open for other tools. #ai-products #developer-tools #coding-agents

## Quotes

- [17:26](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=1046s) "The harsh reality is that Codeex was too good for Codeex."
- [19:30](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=1170s) "Codex users didn't want Chat GBT. If they did, they would be using Chat GBT."
- [25:40](https://www.youtube.com/watch?v=zl_Z5TNJB3U&t=1540s) "I've never been so thankful to have done a sloppy open-source project as I have with T3 Code."
