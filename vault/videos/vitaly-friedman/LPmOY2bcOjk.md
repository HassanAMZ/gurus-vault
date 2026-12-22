---
guru: vitaly-friedman
id: LPmOY2bcOjk
title: "Designing AI Products | Vitaly Friedman | #72"
date: 20260514
kind: talk
format: interview
value: high
channel: other
duration: 37:53
url: https://www.youtube.com/watch?v=LPmOY2bcOjk
transcript: youtube-captions
tags: [ai, privacy, interaction-design, prompting, guidance, voice, input, error-recovery, trust, sources, filters, sorting, onboarding, discoverability, reliability, product-strategy, analytics, anomaly-detection, agents, automation, guardrails, approvals, decision-support, evidence, data-quality, governance, workflows, integration, productivity, collaboration, research, ux-impact, accuracy, simplification, design-systems, prototyping, accessibility, documentation, content-design, ux-writing, strategy, human-oversight]
---

# Designing AI Products | Vitaly Friedman | #72

[Vitaly Friedman (Smashing Magazine)](../../cards/vitaly-friedman.md) · talk · 20260514 · 37:53 · [watch](https://www.youtube.com/watch?v=LPmOY2bcOjk)

Vitaly explains how to design useful AI products by starting with users’ tasks, deciding what must remain predictable, and choosing AI capabilities only where they add value. He covers alternatives to prompting, verifiable answers, human approval, data quality, integrated workflows, and design systems that help both people and AI work reliably.

## Lessons

- [5:04](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=304s) Treat data privacy, expressing intent, interpreting answers, and refining results as core AI product requirements. Why: Adding AI technically does not resolve the difficulties people face when actually using it. #ai #privacy #interaction-design
- [7:08](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=428s) Help users clarify their goal and supply missing context instead of requiring a perfectly written prompt. Why: People may not know what they need, struggle to explain it, or forget details even after learning prompting techniques. #ai #prompting #guidance
- [8:12](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=492s) Design voice correction separately from text editing rather than treating the two inputs as interchangeable. Why: Text can be copied and revised, while correcting spoken instructions often requires restarting or learning commands. #voice #input #error-recovery
- [9:13](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=553s) Link individual claims and numbers directly to the source passage, chart, or document segment that supports them. Why: A link to an entire page leaves users searching for evidence, and some generated page links do not exist. #ai #trust #sources
- [10:45](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=645s) Use filters, sorting, and buttons when they express user intent more efficiently than a prompt. Why: Familiar interface controls retain their value even when the underlying product uses AI. #filters #sorting #ai #interaction-design
- [12:48](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=768s) Expose useful capabilities through onboarding and visible options instead of relying on an unrestricted chat box. Why: Users cannot request capabilities they do not know exist, and a plausible answer may still miss their actual needs. #onboarding #discoverability #ai
- [17:54](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1074s) Before choosing a model, decide which parts of the user journey must be deterministic and which can tolerate probabilistic results. Why: Tasks requiring the same result every time need predictable behavior rather than unrestricted AI generation. #ai #reliability #product-strategy
- [18:25](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1105s) Consider targeted capabilities such as anomaly detection, classification, or clustering before defaulting to an LLM. Why: AI can identify items needing attention without a conversational interface or a large generative model. #ai #analytics #anomaly-detection
- [19:56](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1196s) Define which tasks an agent may perform and establish guardrails before delegating goals to it. Why: Agents can decompose goals into subtasks and execute work in the background, making their operating boundaries important. #agents #automation #guardrails
- [20:27](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1227s) Identify where human judgment is essential and design explicit approval points for proactive AI. Why: Trust depends on understanding what is happening and retaining appropriate control over consequential decisions. #agents #approvals #trust
- [20:57](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1257s) Support decisions by showing evidence-backed benefits, drawbacks, and implications rather than only one answer. Why: Users need to weigh risks, and a standalone answer does not necessarily explain the consequences of acting on it. #decision-support #evidence #trust
- [23:01](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1381s) Audit data structure and quality before connecting AI, including duplicates, contradictions, and missing information. Why: AI amplifies existing organizational data problems rather than automatically resolving them. #data-quality #ai #governance
- [25:03](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1503s) Embed AI where people already work and provide a safe way to use the information their tasks require. Why: Separate tools with incomplete data force users to reconcile systems manually and may push them to paste sensitive information into third-party AI. #workflows #privacy #integration
- [27:08](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1628s) Account for the cleanup work AI output creates for colleagues, not just the time saved by its author. Why: Poor generated work shifts effort to recipients, and fragmented systems can compound that burden across a team. #productivity #collaboration #ai
- [28:42](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1722s) Analyze users’ goals, underlying needs, and task sequences before deciding where AI belongs (*Task analysis / workflow analysis*). Why: Observing actual work reveals repetitive tasks, wasted time, and places where assistance can remove meaningful friction. #research #workflows #automation
- [29:42](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1782s) Evaluate AI improvements on both reduced frustration and better outcomes, allowing slower work when accuracy matters more. Why: Success can mean higher accuracy rather than faster completion, so speed alone is an inadequate optimization target. #ux-impact #accuracy #productivity
- [30:12](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1812s) Look for entire groups of steps to eliminate instead of adding AI to every existing step. Why: A broader view of the journey can reveal opportunities to bypass work rather than merely accelerate each interaction. #workflows #automation #simplification
- [31:46](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1906s) Give AI prototyping a documented design system with components, flows, examples, accessibility rules, and voice guidelines (*Design systems*). Why: Consistent prototypes require clear instructions and established patterns, increasing the importance of standardization. #design-systems #prototyping #accessibility #ai
- [33:18](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1998s) Offer concise, machine-readable design-system documentation containing tokens, components, and usage guidelines. Why: Focused Markdown files reduce irrelevant page markup and token consumption when language models consume the system. #design-systems #documentation #agents
- [34:50](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=2090s) Use content design expertise to specify situations, examples, and conditions that guide AI behavior. Why: Even when AI can generate instructions, people still need to shape what the system should produce. #content-design #ux-writing #ai
- [36:23](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=2183s) Keep strategic direction under human control even when agents execute work rapidly. Why: Faster automation and prototyping do not determine where the organization should go or which decisions it should make. #strategy #agents #human-oversight

## Cases

- [32:48](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1968s) **Enterprise collaboration software provider**: Language models need to consume an established design system without navigating noisy website markup. → He highlights Atlassian’s approach: publish a model-friendly Markdown version containing tokens, components, and guidelines. This supplies compact context while reducing parsing noise and token use. #design-systems #documentation #ai

## Quotes

- [25:03](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1503s) "AI should happen where the work is happening."
- [29:42](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1782s) "Often accuracy is more important than speed."
- [36:23](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=2183s) "But ultimately, you need to know where you're going."
