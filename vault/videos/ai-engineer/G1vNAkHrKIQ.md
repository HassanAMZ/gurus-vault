---
guru: ai-engineer
id: G1vNAkHrKIQ
title: "AFK Engineering (Part 3): Gemini Audio & Live API — Thor Schaeff, Google DeepMind"
date: 20261209
kind: video
format: teaching
value: medium
channel: @aiDotEngineer
duration: 40:27
url: https://www.youtube.com/watch?v=G1vNAkHrKIQ
transcript: youtube-captions
tags: [ai-products, model-choice, prompting, developer-tools, agent-skills, agent-harnesses, automation, debugging, benchmarks, product-design, architecture, security, infrastructure, coding-agents, enterprise, evals]
---

# AFK Engineering (Part 3): Gemini Audio & Live API — Thor Schaeff, Google DeepMind

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261209 · 40:27 · [watch](https://www.youtube.com/watch?v=G1vNAkHrKIQ)

Thor Schaeff from Google DeepMind's Gemini API developer experience team demonstrates how to add voice understanding, custom speech synthesis, real-time native audio, and music generation to coding and remote agents. He shares practical architecture patterns for orchestrating async sandbox tasks behind Gemini Live, reveals why humans preferred less-smart voice models in blind Elo tests, and candidly compares native audio models against cascaded voice pipelines for enterprise production.

## Lessons

- [1:02](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=62s) Leverage native multimodal audio models when speech context requires speaker separation, emotion, or dialect awareness. Why: Gemini audio understanding reasons directly over overlapping speakers, emotional delivery, multiple languages, and local dialects rather than discarding acoustic cues in plain text transcription. #ai-products #model-choice #prompting
- [3:34](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=214s) Use smart transcription to reason over spoken rambling and extract final user intent instead of raw verbatim text (*Smart Transcription*). Why: Gemini 3.5 Transcribe strips mid-sentence self-corrections (like changing milk and temperature mid-order) in real time, making voice-to-agent commands cleaner without manual editing. #ai-products #developer-tools #prompting
- [14:52](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=892s) Extend text-and-image-only managed agents with voice I/O by equipping their Linux sandbox with Gemini API skills and credentials. Why: Even when a managed agent lacks native audio support, giving it skills, scripts, and a Credentials API key lets it transcribe incoming Telegram/WhatsApp voice notes and generate spoken replies. #agent-skills #agent-harnesses #automation
- [10:16](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=616s) Specify spoken language explicitly when designing custom TTS voices from text prompts. Why: In Thor Schaeff's live demo of Gemini 3.8 Flash TTS, prompting for a Buenos Aires Argentine accent without explicitly naming Spanish as the spoken language caused the first generated voice sample to output garbled non-English/non-Spanish audio. #prompting #ai-products #debugging
- [17:57](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1077s) Do not assume higher reasoning intelligence improves subjective user preference in real-time voice agents. Why: In blind human Arena Preference Elo evaluations, users preferred standard Gemini 3.8 Live over Gemini 3.8 Live with Extended Thinking because orchestrating a background reasoning model degrades conversational fluidity. #benchmarks #model-choice #product-design
- [19:31](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1171s) Decouple conversational voice responsiveness from heavy agent execution using asynchronous tool calls and status injection (*Foreground-Background Voice Orchestration*). Why: Pairing a fast foreground Gemini Live WebSocket session with a background managed agent lets users keep talking while sandbox progress (files edited, PR status) streams back and is narrated in real time. #agent-harnesses #architecture #ai-products
- [24:27](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1467s) Use ephemeral tokens to connect client applications directly to stateful real-time voice WebSockets. Why: Ephemeral tokens allow browsers or IDEs (such as Antigravity) to connect directly to Gemini Live and execute client-side tool calls without proxying audio streams or exposing permanent API keys. #security #infrastructure #developer-tools
- [32:52](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1972s) Multi-speaker room agents can listen to collaborative product meetings and trigger live implementation plans or UI edits. Why: Gemini Live distinguishes multiple speakers in one room, accumulates discussion context natively, and invokes tool calls to build specs or live frontend changes as people speak. #coding-agents #ai-products #automation
- [37:11](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=2231s) Choose a cascaded STT-LLM-TTS pipeline over end-to-end native audio for enterprise voice apps that require strict observability and guardrails (*Cascaded vs. Native Audio Trade-off*). Why: Thor Schaeff cautions that native audio models remain black boxes with weaker observability and tool-call reliability; cascaded pipelines let teams benchmark each stage independently, swap models, and rewrite disallowed outputs before speaking. #architecture #enterprise #evals

## Cases

- [28:03](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1683s) **Google DeepMind Live Jukebox DJ (AI Studio demo)**: Long-running generative jobs (like music generation or sandbox coding) stall synchronous voice conversations. → Connected client audio directly to Gemini Live as a conversational DJ that triggers async Lyria 3.5 song generation (or analogously a remote coding agent) via tool calls while staying responsive. #ai-products #agent-harnesses
- [24:58](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1498s) **Google Antigravity**: Developers want hands-free voice control over coding agents without blocking on text typing. → Integrated Gemini 3.5 smart transcription for voice notes and Gemini Live real-time WebSocket voice control with tool calls into Antigravity. #developer-tools #coding-agents

## Quotes

- [17:57](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1077s) "Funnily enough they prefer to talk to Gemini that is less smart."
- [36:40](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=2200s) "Real-time native audio models are still a bit of future music because they are a bit of a black box."
- [37:41](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=2261s) "If you're building enterprise applications where you need deep insight and control, today you're still better off using a cascade."
