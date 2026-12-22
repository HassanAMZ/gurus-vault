---
guru: ai-engineer
id: UCL4K36SHp0
title: "How I cloned Adobe with AI — Brandon Thomas, ArtCraft"
date: 20261116
kind: video
format: story
value: high
channel: @aiDotEngineer
duration: 19:55
url: https://www.youtube.com/watch?v=UCL4K36SHp0
transcript: youtube-captions
tags: [strategy, gtm, open-source, ai-products, product-design, architecture, coding-agents, mcp, customer-trust, ci, automation, migrations, evals, productivity]
---

# How I cloned Adobe with AI — Brandon Thomas, ArtCraft

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261116 · 19:55 · [watch](https://www.youtube.com/watch?v=UCL4K36SHp0)

Brandon Thomas (Founder of ArtCraft / storyteller.ai, formerly 8 years on payments and auth infrastructure at Square) tells how his team used coding agents to build open-source native Rust clones of Adobe Photoshop, InDesign, Premiere, Microsoft Office, Figma, PDF, and CAD tools—sparking 300k+ GitHub stars, 4,000 contributors, and 1.7 million daily downloads. He shares technical lessons on Rust for agentic development, MCP/CLI-first app architecture, splitting human-in-the-loop backend work from fully autonomous immutable desktop builds, and turning autonomous factory decision trees into evals and post-training data.

## Lessons

- [5:37](https://www.youtube.com/watch?v=UCL4K36SHp0&t=337s) Target extractive, rent-seeking incumbent software where user resentment creates instant organic distribution. Why: Frustration over Web 2.0 lock-in—like Adobe charging up to $200 to cancel a monthly plan early—turned ArtCraft's open-source clones into a viral movement with zero paid push. #strategy #gtm #open-source
- [7:40](https://www.youtube.com/watch?v=UCL4K36SHp0&t=460s) Ship open desktop APIs even to non-technical creative verticals because power users now vibe-code bespoke workflows. Why: Despite advisor skepticism, micro-drama studios doing $30k-$50k/month in fulfillment used Claude Code against ArtCraft's open APIs to build tailored delivery UIs no SaaS vendor would ever ship. #ai-products #open-source #gtm
- [8:42](https://www.youtube.com/watch?v=UCL4K36SHp0&t=522s) Use open-source foundations to decompose bloated monolithic suites into slim, role-specific apps. Why: Studios can strip unused Creative Suite surface area and generate 5-10 focused, faster interfaces tailored to each specialist on a production team. #product-design #architecture #open-source
- [9:42](https://www.youtube.com/watch?v=UCL4K36SHp0&t=582s) Leverage LLM training-data familiarity plus upfront architectural prompting to clone mature software rapidly. Why: Because LLMs absorbed decades of Photoshop tutorials, one large prompt specifying separated UI/UX, MCP/CLI interfaces, tool plans, data structures, and file importers yielded a functional Photoshop clone starting 10x faster in 24 hours (now past 60% parity). #coding-agents #architecture #mcp
- [10:43](https://www.youtube.com/watch?v=UCL4K36SHp0&t=643s) Match incumbent UI muscle memory first to win adoption and prove capability, then evolve toward agentic interfaces. Why: Replicating Adobe's familiar UI converted even anti-AI artists into active users and bug reporters, creating a bridge to teach them MCP and agentic workflows later. #product-design #gtm #customer-trust
- [14:16](https://www.youtube.com/watch?v=UCL4K36SHp0&t=856s) Win underserved OS ecosystems, unsupported languages, and end-of-life tools as high-pull open-source wedges. Why: 25% of ArtCraft's 1.7M daily downloads come from Linux (plus NetBSD/tablets), contributors added Arabic InDesign support Adobe lacked, and studios adopted ArtCraft to rescue EOL Adobe Animate. #gtm #open-source #strategy
- [14:47](https://www.youtube.com/watch?v=UCL4K36SHp0&t=887s) Make MCP and CLI control first-class primitives inside every desktop GUI application. Why: Building MCP and CLI hooks from day one lets agents command creative, CAD, and document apps directly so users watch projects assemble live. #mcp #architecture #ai-products
- [16:19](https://www.youtube.com/watch?v=UCL4K36SHp0&t=979s) Choose Rust for agent-built native apps even if your engineers have never written Rust before. Why: Rust avoids Electron bloat, delivers fast startup, low defect rates, and native OS + Wasm targets, and coding agents drive it reliably—leaving compile time and GitHub CI limits (solved with self-hosted co-located RAM servers) as the main friction. #architecture #coding-agents #ci
- [17:21](https://www.youtube.com/watch?v=UCL4K36SHp0&t=1041s) Keep humans in the loop on mutable backend schemas and APIs, but run agents fully autonomously on immutable client apps. Why: Backend migrations and API design carry irreversible state risk requiring human oversight, whereas desktop apps, games, and engines can run unattended—like a community member rebuilding Unreal Engine in Rust across 40 machines. #architecture #automation #migrations
- [18:21](https://www.youtube.com/watch?v=UCL4K36SHp0&t=1101s) Log every decision tree from autonomous software factories as training data for evals and model post-training (*Autocraft Autonomous Software Factory*). Why: ArtCraft's upcoming open-source Autocraft factory ingests issues, triages, codes, and reviews while feeding its captured decision trees straight back into evals and post-training. #evals #automation #open-source

## Cases

- [7:40](https://www.youtube.com/watch?v=UCL4K36SHp0&t=460s) **Micro-Drama Fulfillment Studios**: Studios executing $30k-$50k/month in order fulfillment needed custom delivery workflows that no off-the-shelf creative SaaS supported. → Used Claude Code on top of ArtCraft's open-source local desktop APIs to vibe-code bespoke internal interfaces tailored to their exact team workflow. #ai-products #open-source #productivity
- [9:42](https://www.youtube.com/watch?v=UCL4K36SHp0&t=582s) **ArtCraft (Photoshop, InDesign, Premiere, PDF Craft, Figma, SolidCraft, Office Clones)**: Creative and office software suffered from bloated Electron/legacy apps, high fees, poor Linux/Arabic support, and end-of-life abandonments like Adobe Animate. → Rebuilt suites natively in Rust with first-class MCP/CLI support and open-source Raft/Paxos collaboration infra, scaling to 60%+ Photoshop parity starting 10x faster, 300k+ GitHub stars, 4,000 contributors, 300 community apps, and 1.7M daily downloads (25% on Linux). #open-source #architecture #mcp
- [17:51](https://www.youtube.com/watch?v=UCL4K36SHp0&t=1071s) **ArtCraft Community (Unreal Engine Rust Rebuild)**: Rebuilding a massive game engine manually would take enormous engineering headcount. → A community developer spun up 40 machines running autonomous coding agents with minimal human-in-the-loop oversight to rebuild Unreal Engine in Rust. #coding-agents #automation #open-source

## Quotes

- [1:02](https://www.youtube.com/watch?v=UCL4K36SHp0&t=62s) "We're going to open source the entire world."
- [16:51](https://www.youtube.com/watch?v=UCL4K36SHp0&t=1011s) "Do you need to know Rust to start using Rust today as an engineer? Definitely not."
- [18:52](https://www.youtube.com/watch?v=UCL4K36SHp0&t=1132s) "All of the decisions made by it are training data that we're going to use for evals and post training."
