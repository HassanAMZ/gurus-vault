---
guru: ai-engineer
id: MDI81OaZAD4
title: "How to build an agent that builds the culture — Zach Bruggeman, Ramp"
date: 20261120
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 14:28
url: https://www.youtube.com/watch?v=MDI81OaZAD4
transcript: youtube-captions
tags: [coding-agents, infrastructure, enterprise, productivity, developer-tools, strategy, product-design, context-management, ai-products, code-review, verification, customer-trust, debugging, automation, architecture]
---

# How to build an agent that builds the culture — Zach Bruggeman, Ramp

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261120 · 14:28 · [watch](https://www.youtube.com/watch?v=MDI81OaZAD4)

Zach Bruggeman (Engineer at Ramp) shares the cultural and organizational lessons behind Inspect, Ramp's multiplayer remote coding agent that now writes and ships roughly 75% of Ramp's code. He explains how standardizing on one shared company baseline, making agent sessions public by default, attaching living verification artifacts to PRs, and exposing extensible triggers eliminated setup silos, built engineering trust, and sparked bottom-up agents like Review Buddy.

## Lessons

- [0:12](https://www.youtube.com/watch?v=MDI81OaZAD4&t=12s) Embed a remote multiplayer coding agent directly into team tools and telemetry rather than isolating it on laptops. Why: Ramp's Inspect spins up sandboxes in under 5 seconds and wires directly into Slack, Linear, Datadog, databases, and verification flows—now shipping ~75% of all Ramp code. #coding-agents #infrastructure #enterprise
- [2:19](https://www.youtube.com/watch?v=MDI81OaZAD4&t=139s) Eliminate per-engineer agent setup overhead with one shared company-wide baseline (*Kill Information Silos*). Why: Even 15 minutes of individual setup repeated across hundreds of engineers as best practices evolve wastes days on rote work and creates uneven performance across teams. #enterprise #productivity #developer-tools
- [3:20](https://www.youtube.com/watch?v=MDI81OaZAD4&t=200s) Drive agent adoption through a superior shared default instead of top-down usage mandates. Why: Because improvements to the single shared Inspect instance ship invisibly to everyone at once, engineers adopt it organically without Ramp ever mandating its use. #enterprise #strategy #product-design
- [4:21](https://www.youtube.com/watch?v=MDI81OaZAD4&t=261s) Make every internal agent session public by default to replace formal AI training (*Default to Working in Public*). Why: Working in public inside existing Slack/Linear channels lets teammates watch how peers structure prompts and decompose problems—and even query Inspect on teammates' recent sessions. #enterprise #productivity #context-management
- [4:51](https://www.youtube.com/watch?v=MDI81OaZAD4&t=291s) Use public internal sessions as a continuous product-discovery loop for your agent platform team. Why: Observing unexpected workflows teammates invent in Inspect shows the team exactly which native primitives, tools, and data connections to build next. #product-design #developer-tools #ai-products
- [6:25](https://www.youtube.com/watch?v=MDI81OaZAD4&t=385s) Attach full agent conversations, tool calls, screenshots, and browser verification videos to every PR. Why: Replacing a cold 400-line diff with a living artifact showing how the change was derived and verified builds reviewer trust effortlessly. #code-review #verification #customer-trust
- [7:25](https://www.youtube.com/watch?v=MDI81OaZAD4&t=445s) Debug agent failures transparently in multiplayer threads to convert skeptics into co-builders. Why: When an engineer threatened to switch to Claude Code after Inspect blamed its own telemetry, investigating together in public uncovered a real Cloudflare Workers uncancelled-fetch bug and won him over in an hour. #debugging #customer-trust #enterprise
- [10:28](https://www.youtube.com/watch?v=MDI81OaZAD4&t=628s) Reject 'lone wolf operator' norms and invest in shared cultural identity for internal agents (*Think Bigger Together*). Why: Solo AI leverage collapses inward into an audience of one, whereas giving Inspect shared personality (holiday outfits, Easter eggs) turns it into a rallying tool everyone improves together. #strategy #enterprise #ai-products
- [12:00](https://www.youtube.com/watch?v=MDI81OaZAD4&t=720s) Expose automation triggers on your internal agent platform so non-core engineers can build new agents without permission. Why: Two Ramp engineers used Inspect's PR-open triggers to build Review Buddy on their own, replacing rotating third-party code-review tools and pushing Inspect's roadmap toward full-lifecycle automation. #automation #code-review #architecture

## Cases

- [0:12](https://www.youtube.com/watch?v=MDI81OaZAD4&t=12s) **Ramp (Inspect)**: Fragmented individual agent setups created uneven AI adoption, duplicated maintenance effort, and low trust in raw AI-generated PR diffs. → Built a single multiplayer remote coding agent with <5s sandboxes, org-wide integrations, public-by-default sessions, and PR verification videos—reaching ~75% of all Ramp code shipped with zero mandate and launching externally at inspect.com/aie. #coding-agents #enterprise #developer-tools
- [7:25](https://www.youtube.com/watch?v=MDI81OaZAD4&t=445s) **Ramp OpenTelemetry / Cloudflare Workers Bug**: Newly instrumented Inspect threw errors and claimed its own telemetry library was the culprit, causing a skeptical engineer to threaten switching to Claude Code. → Collaborated in a public multiplayer thread to inspect the library source, discovering an uncancelled fetch response body on Cloudflare Workers; Inspect patched and deployed the fix within an hour, turning the skeptic into an active contributor. #debugging #infrastructure #customer-trust
- [12:00](https://www.youtube.com/watch?v=MDI81OaZAD4&t=720s) **Ramp (Review Buddy)**: Ramp kept rotating through off-the-shelf code review products without finding a strong internal fit. → Two engineers (Daniel and Pranjal) leveraged Inspect's existing PR-open automation triggers without asking permission to build Review Buddy, outperforming external vendors and expanding Inspect beyond code generation. #code-review #automation #developer-tools

## Quotes

- [0:42](https://www.youtube.com/watch?v=MDI81OaZAD4&t=42s) "We now see around 75% of all of Ramp's code being written and shipped by Inspect."
- [4:21](https://www.youtube.com/watch?v=MDI81OaZAD4&t=261s) "It's actually easier to work in public than in private."
- [6:55](https://www.youtube.com/watch?v=MDI81OaZAD4&t=415s) "It makes it effortless to show not just what changed, but why you can trust it."
