---
topic: ai-product-interfaces
gurus: [michal-malewicz, vitaly-friedman, talia-wolf, refactoring-ui]
built: 2026-12-22
---

# Design AI product interfaces

Plan AI search, conversations, agents, feedback, and safeguards around useful user workflows. · [[cards/michal-malewicz|Michal Malewicz]] · [[cards/vitaly-friedman|Vitaly Friedman (Smashing Magazine)]] · [[cards/talia-wolf|Talia Wolf (GetUplift)]] · [[cards/refactoring-ui|Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)]]

## December 2026 update

- **Michal Malewicz** · Use AI for a fast first draft if you like, but never let AI make the final design decisions across copy, color, visuals, typography, and personality. ([[videos/michal-malewicz/nX3S6_wGu_Q|0:00]] [▶](https://www.youtube.com/watch?v=nX3S6_wGu_Q))

## In short
- **Don't default to an empty prompt box.** Help users state their goal with guidance, presets, filters that become prompt constraints behind the scenes, and short clarifying questions before the AI does heavy work. Users routinely can't phrase intent or forget key details. ([[videos/vitaly-friedman/gJshCHxS0zU|3:04]] [▶](https://www.youtube.com/watch?v=gJshCHxS0zU&t=184s)) ([[videos/vitaly-friedman/jHra7xbnkgg|41:01]] [▶](https://www.youtube.com/watch?v=jHra7xbnkgg&t=2461s)) ([[videos/vitaly-friedman/ii_gpCkojew|28:20]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=1700s)) ([[videos/vitaly-friedman/gJshCHxS0zU|5:38]] [▶](https://www.youtube.com/watch?v=gJshCHxS0zU&t=338s)) ([[videos/vitaly-friedman/LPmOY2bcOjk|7:08]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=428s))
- **Tie every generated claim or number to its evidence.** Link to the exact supporting passage or chart, not the whole document, and let people ask for sources on one specific part of an answer. ([[videos/vitaly-friedman/LPmOY2bcOjk|9:13]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=553s)) ([[videos/vitaly-friedman/qWaYYDTLTgM|1:33:13]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=5593s)) ([[videos/vitaly-friedman/ii_gpCkojew|26:18]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=1578s)) ([[videos/vitaly-friedman/EEbpwEzB42w|3:03:04]] [▶](https://www.youtube.com/watch?v=EEbpwEzB42w&t=10984s))
- **Match the guardrails to the stakes.** Define the user problem first, then decide whether the failure rate is tolerable. A 10–15% error rate is fine for movie picks but not for investment advice. Before delegating, define what an agent may do and add choice-based checkpoints. ([[videos/vitaly-friedman/AervKrBZoI0|15:23]] [▶](https://www.youtube.com/watch?v=AervKrBZoI0&t=923s)) ([[videos/vitaly-friedman/jHra7xbnkgg|39:28]] [▶](https://www.youtube.com/watch?v=jHra7xbnkgg&t=2368s)) ([[videos/vitaly-friedman/LPmOY2bcOjk|19:56]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1196s)) ([[videos/vitaly-friedman/ii_gpCkojew|38:38]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=2318s))
- **Sell the outcome, not "AI".** Reliable task completion is the value proposition. AI fatigue makes the technology label weak, and one cited study found 28.8% lower purchase intent for products described as AI-designed. ([[videos/vitaly-friedman/ii_gpCkojew|6:47]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=407s)) ([[videos/vitaly-friedman/AervKrBZoI0|16:55]] [▶](https://www.youtube.com/watch?v=AervKrBZoI0&t=1015s)) ([[videos/michal-malewicz/Ni34Y2uSIF4|6:05]] [▶](https://www.youtube.com/watch?v=Ni34Y2uSIF4&t=365s)) ([[videos/talia-wolf/mkpINjnEZvs|18:31]] [▶](https://www.youtube.com/watch?v=mkpINjnEZvs&t=1111s))
- **Constrain generated UI with a real design system.** Use existing components, compact Markdown docs, accessibility rules and code examples, and keep a human reviewing the result. ([[videos/vitaly-friedman/qWaYYDTLTgM|39:05]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=2345s)) ([[videos/vitaly-friedman/LPmOY2bcOjk|33:18]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1998s)) ([[videos/michal-malewicz/9nXMEqZH35A|2:02]] [▶](https://www.youtube.com/watch?v=9nXMEqZH35A&t=122s)) ([[videos/michal-malewicz/ZNlVjEpAt3c|3:37]] [▶](https://www.youtube.com/watch?v=ZNlVjEpAt3c&t=217s))
- **Judge AI productivity by the finished, corrected result, not by first-draft speed.** Keep a person accountable for review. ([[videos/vitaly-friedman/ii_gpCkojew|5:46]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=346s)) ([[videos/michal-malewicz/3BvDDjmzYY8|7:49]] [▶](https://www.youtube.com/watch?v=3BvDDjmzYY8&t=469s)) ([[videos/michal-malewicz/FXht-QOFCck|13:23]] [▶](https://www.youtube.com/watch?v=FXht-QOFCck&t=803s)) ([[videos/talia-wolf/bOXeoc6MIdQ|28:38]] [▶](https://www.youtube.com/watch?v=bOXeoc6MIdQ&t=1718s))

## By guru

### Vitaly Friedman (Smashing Magazine)
- **Combine modalities.** Pointing at an object (for example, columns) while speaking "merge these" avoids switching to a chatbot and describing the targets in text. ([[videos/vitaly-friedman/WA8auilsv0M|43:39]] [▶](https://www.youtube.com/watch?v=WA8auilsv0M&t=2619s))
- **Help users who don't know what to ask** or who leave out context. ([[videos/vitaly-friedman/LPmOY2bcOjk|7:08]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=428s))
- **Link each claim and number to its source.** Page-level citations push the search work onto users, and some generated links don't exist. ([[videos/vitaly-friedman/LPmOY2bcOjk|9:13]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=553s))
- **Scope agents before delegating:**
  - State which tasks an agent may perform and which guardrails it must follow, because agents split goals into subtasks. ([[videos/vitaly-friedman/LPmOY2bcOjk|19:56]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1196s))
  - Before substantial work, confirm ambiguous intent with a quick choice-based checkpoint. ([[videos/vitaly-friedman/ii_gpCkojew|38:38]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=2318s))
- **Give AI tools a machine-readable design system.** Use compact Markdown docs rather than rendered pages; this is the Atlassian approach. ([[videos/vitaly-friedman/LPmOY2bcOjk|33:18]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1998s)) ([[cases/vitaly-friedman/LPmOY2bcOjk-enterprise-collaboration-software-1|case]], [[videos/vitaly-friedman/LPmOY2bcOjk|32:48]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1968s))
- **Replace the blank canvas:**
  - Match the interface to the task (writing, research, spreadsheets, code) with task-specific presets. ([[videos/vitaly-friedman/gJshCHxS0zU|3:04]] [▶](https://www.youtube.com/watch?v=gJshCHxS0zU&t=184s)) ([[videos/vitaly-friedman/gJshCHxS0zU|4:07]] [▶](https://www.youtube.com/watch?v=gJshCHxS0zU&t=247s))
  - Ask small clarifying questions before building, as Lovable does. ([[videos/vitaly-friedman/gJshCHxS0zU|5:38]] [▶](https://www.youtube.com/watch?v=gJshCHxS0zU&t=338s))
  - Turn free-form input into an editable structure with controls for emphasis and priority. ([[videos/vitaly-friedman/gJshCHxS0zU|8:12]] [▶](https://www.youtube.com/watch?v=gJshCHxS0zU&t=492s))
- **Make citations rigorous:**
  - Show the exact supporting passage inside the product. ([[videos/vitaly-friedman/qWaYYDTLTgM|1:33:13]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=5593s)) ([[videos/vitaly-friedman/ii_gpCkojew|26:18]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=1578s))
  - For consequential exports with roughly 5–7 claims, require explicit source confirmation; at 27 claims this becomes impractical. ([[videos/vitaly-friedman/qWaYYDTLTgM|1:34:13]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=5653s))
  - Make citations reachable by keyboard focus, not hover only. ([[videos/vitaly-friedman/qWaYYDTLTgM|1:53:36]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=6816s))
- **Use a review framework.** Assess AI UX across six areas: placement/scaffolding, interaction, input, output, refinement, and orchestration with safeguards. ([[videos/vitaly-friedman/ii_gpCkojew|20:40]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=1240s)) ([[videos/vitaly-friedman/AervKrBZoI0|26:22]] [▶](https://www.youtube.com/watch?v=AervKrBZoI0&t=1582s))
- **Labels and verification costs:**
  - Use explicit text labels for AI content, since sparkle icons are ambiguous (they also mean promotions and new features). ([[videos/vitaly-friedman/ii_gpCkojew|16:34]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=994s)) ([[videos/vitaly-friedman/AervKrBZoI0|22:47]] [▶](https://www.youtube.com/watch?v=AervKrBZoI0&t=1367s))
  - Weigh latency against accuracy: agents cross-checking each other for 3 minutes can ruin a time-sensitive interaction. ([[videos/vitaly-friedman/jHra7xbnkgg|40:30]] [▶](https://www.youtube.com/watch?v=jHra7xbnkgg&t=2430s))
- **Keep conventional search controls.** Filters, presets and a diverse spread of results stay necessary even in conversational search. ([[videos/vitaly-friedman/EEbpwEzB42w|2:54:08]] [▶](https://www.youtube.com/watch?v=EEbpwEzB42w&t=10448s))
- **Keep humans on high-stakes work.**
  - In expert tools, automate the groundwork but keep precise controls and human oversight. ([[videos/vitaly-friedman/GCJ6k3tD50A|2:05:05]] [▶](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=7505s))
  - Use AI personas only to support discovery, never to replace observing real users. ([[videos/vitaly-friedman/ZYaMbxnxxdg|1:01:27]] [▶](https://www.youtube.com/watch?v=ZYaMbxnxxdg&t=3687s))

### Michal Malewicz
- **Strip generic AI tells:**
  - Review generated pages for signs of low effort. ([[videos/michal-malewicz/uJ3KtEEM66I|0:30]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=30s))
  - Avoid default Inter weights 400/500/700; consider 300/600/900 instead. ([[videos/michal-malewicz/uJ3KtEEM66I|7:48]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=468s))
  - Drop the reflexive gradient on one headline line. ([[videos/michal-malewicz/uJ3KtEEM66I|8:48]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=528s))
  - Aim for 8–9/10 work. He says AI already produces the 6/10 baseline. ([[videos/michal-malewicz/ZNlVjEpAt3c|7:14]] [▶](https://www.youtube.com/watch?v=ZNlVjEpAt3c&t=434s)) ([[videos/michal-malewicz/9nXMEqZH35A|8:11]] [▶](https://www.youtube.com/watch?v=9nXMEqZH35A&t=491s))
- **Reserve standout areas for humans.** Hero sections and distinctive interactions stay human-designed, with AI leaving visible placeholders. Branding and copy also stay human; component assembly and code can go to AI. ([[videos/michal-malewicz/ZNlVjEpAt3c|11:19]] [▶](https://www.youtube.com/watch?v=ZNlVjEpAt3c&t=679s)) ([[videos/michal-malewicz/9nXMEqZH35A|0:31]] [▶](https://www.youtube.com/watch?v=9nXMEqZH35A&t=31s))
- **Use a layered workflow:**
  - Feed AI a single brand spec covering audience, problem, solution, allowed words, banned words and per-channel messaging. ([[videos/michal-malewicz/ZNlVjEpAt3c|10:18]] [▶](https://www.youtube.com/watch?v=ZNlVjEpAt3c&t=618s))
  - Write the user story yourself, including backend, storage and privacy notes. ([[videos/michal-malewicz/GzDBkU0irpA|7:11]] [▶](https://www.youtube.com/watch?v=GzDBkU0irpA&t=431s)) ([[videos/michal-malewicz/zatFKQqtmuw|8:47]] [▶](https://www.youtube.com/watch?v=zatFKQqtmuw&t=527s))
  - Let AI draft flow skeletons and surface edge cases. ([[videos/michal-malewicz/GzDBkU0irpA|7:11]] [▶](https://www.youtube.com/watch?v=GzDBkU0irpA&t=431s)) ([[videos/michal-malewicz/3BvDDjmzYY8|7:17]] [▶](https://www.youtube.com/watch?v=3BvDDjmzYY8&t=437s))
  - Audit the result: in his test only 20–30% of a generated flow's structure was right. ([[videos/michal-malewicz/3BvDDjmzYY8|6:16]] [▶](https://www.youtube.com/watch?v=3BvDDjmzYY8&t=376s))
- **Specify interactions precisely.** Example: a 13° tilt at 20% drag distance, with release-dependent easing and bounce. Prototype with placeholders and adjustable sliders before adding final art. ([[videos/michal-malewicz/LTsIKT9dslU|4:44]] [▶](https://www.youtube.com/watch?v=LTsIKT9dslU&t=284s)) ([[videos/michal-malewicz/YdgLBdbkR88|7:14]] [▶](https://www.youtube.com/watch?v=YdgLBdbkR88&t=434s)) ([[videos/michal-malewicz/psyw2_j_5jk|8:48]] [▶](https://www.youtube.com/watch?v=psyw2_j_5jk&t=528s))
- **Analytics UX (2025-12):** organize around the user's immediate question, surface findings, offer follow-up exploration rather than unguided dashboards, and verify AI findings because they can hallucinate. ([[videos/michal-malewicz/6_t66Ef0Llk|6:40]] [▶](https://www.youtube.com/watch?v=6_t66Ef0Llk&t=400s)) ([[videos/michal-malewicz/6_t66Ef0Llk|8:15]] [▶](https://www.youtube.com/watch?v=6_t66Ef0Llk&t=495s))
- **Changed view on design systems:**
  - 2025-12-02: suggested an AI-maintained codebase could make a separate manual UI library redundant. ([[videos/michal-malewicz/6_t66Ef0Llk|2:34]] [▶](https://www.youtube.com/watch?v=6_t66Ef0Llk&t=154s))
  - 2026-07-29 and 2026-10-21: gives the assistant a human-designed component library, and Markdown CSS and maintenance rules, to keep output consistent. ([[videos/michal-malewicz/9nXMEqZH35A|2:02]] [▶](https://www.youtube.com/watch?v=9nXMEqZH35A&t=122s)) ([[videos/michal-malewicz/ZNlVjEpAt3c|3:37]] [▶](https://www.youtube.com/watch?v=ZNlVjEpAt3c&t=217s))
- **Changed view on what AI generators produce:**
  - 2022: AI generators produced flat images, not editable interfaces with flows. ([[videos/michal-malewicz/bx_6l4rAH7k|2:34]] [▶](https://www.youtube.com/watch?v=bx_6l4rAH7k&t=154s)) ([[videos/michal-malewicz/bx_6l4rAH7k|3:35]] [▶](https://www.youtube.com/watch?v=bx_6l4rAH7k&t=215s))
  - 2026: they produce working code, which he rates at 6–8/10. ([[videos/michal-malewicz/IkspcJdeP3U|7:10]] [▶](https://www.youtube.com/watch?v=IkspcJdeP3U&t=430s)) ([[videos/michal-malewicz/zatFKQqtmuw|2:32]] [▶](https://www.youtube.com/watch?v=zatFKQqtmuw&t=152s)) ([[videos/michal-malewicz/ZNlVjEpAt3c|7:14]] [▶](https://www.youtube.com/watch?v=ZNlVjEpAt3c&t=434s))
- **Watch provider dependence:**
  - Stress-test workflows against 10× subscription costs. ([[videos/michal-malewicz/vUuOlCjP8VY|2:35]] [▶](https://www.youtube.com/watch?v=vUuOlCjP8VY&t=155s)) ([[videos/michal-malewicz/aLa-Anq4nuc|1:32]] [▶](https://www.youtube.com/watch?v=aLa-Anq4nuc&t=92s))
  - Keep proprietary data off external models. ([[videos/michal-malewicz/HQpQhmJi22s|8:48]] [▶](https://www.youtube.com/watch?v=HQpQhmJi22s&t=528s)) ([[videos/michal-malewicz/vUuOlCjP8VY|4:08]] [▶](https://www.youtube.com/watch?v=vUuOlCjP8VY&t=248s))
  - Use local models for narrow, asynchronous tasks under programmatic constraints. ([[videos/michal-malewicz/4ilJC-kfqBs|5:36]] [▶](https://www.youtube.com/watch?v=4ilJC-kfqBs&t=336s)) ([[cases/michal-malewicz/4ilJC-kfqBs-website-analysis-platform-2|case]], [[videos/michal-malewicz/4ilJC-kfqBs|5:36]] [▶](https://www.youtube.com/watch?v=4ilJC-kfqBs&t=336s))

### Talia Wolf (GetUplift)
- **AI search shapes buying decisions.** AI tools use outside conversations, so:
  - Publish pricing explanations. ([[videos/talia-wolf/aZWJ-OYTd3Y|14:49]] [▶](https://www.youtube.com/watch?v=aZWJ-OYTd3Y&t=889s)) ([[cases/talia-wolf/aZWJ-OYTd3Y-data-security-software-company-2|case]], [[videos/talia-wolf/aZWJ-OYTd3Y|13:49]] [▶](https://www.youtube.com/watch?v=aZWJ-OYTd3Y&t=829s))
  - Publish help and API docs that answer capability questions. ([[videos/talia-wolf/bOXeoc6MIdQ|14:17]] [▶](https://www.youtube.com/watch?v=bOXeoc6MIdQ&t=857s))
  - Answer negative comments. ([[videos/talia-wolf/hCTQQtRVScs|8:45]] [▶](https://www.youtube.com/watch?v=hCTQQtRVScs&t=525s))
  - Keep pain and desire language consistent across channels. ([[videos/talia-wolf/hCTQQtRVScs|7:43]] [▶](https://www.youtube.com/watch?v=hCTQQtRVScs&t=463s))
- **Audit your AI visibility:**
  - Ask ChatGPT about your brand and search "brand + Reddit/YouTube". ([[videos/talia-wolf/fp9efXoxeQI|4:42]] [▶](https://www.youtube.com/watch?v=fp9efXoxeQI&t=282s))
  - Cross-check visibility tools with repeated manual queries and a log of your own changes. ([[videos/talia-wolf/bOXeoc6MIdQ|19:23]] [▶](https://www.youtube.com/watch?v=bOXeoc6MIdQ&t=1163s))
  - Test changes against high-volume prompts. ([[videos/talia-wolf/bOXeoc6MIdQ|20:24]] [▶](https://www.youtube.com/watch?v=bOXeoc6MIdQ&t=1224s)) ([[videos/talia-wolf/bOXeoc6MIdQ|22:56]] [▶](https://www.youtube.com/watch?v=bOXeoc6MIdQ&t=1376s))
- **Weigh before promoting AI-made output.** Emphasizing AI production can undermine perceived value (the effort paradox). ([[videos/talia-wolf/mkpINjnEZvs|18:31]] [▶](https://www.youtube.com/watch?v=mkpINjnEZvs&t=1111s))
- **Treat AI analysis as a starting point.**
  - Feed it business context, seasonality, reporting dates and the exact question. ([[videos/talia-wolf/-oGe9ZdzkY0|8:43]] [▶](https://www.youtube.com/watch?v=-oGe9ZdzkY0&t=523s))
  - Use it for patterns and gaps, not arithmetic. ([[videos/talia-wolf/-oGe9ZdzkY0|44:36]] [▶](https://www.youtube.com/watch?v=-oGe9ZdzkY0&t=2676s))
  - Expect about a week of rule-setting before a workflow is reliable, and watch for stale events presented as current. ([[videos/talia-wolf/bOXeoc6MIdQ|34:11]] [▶](https://www.youtube.com/watch?v=bOXeoc6MIdQ&t=2051s)) ([[cases/talia-wolf/bOXeoc6MIdQ-global-link-management-saas-2|case]], [[videos/talia-wolf/bOXeoc6MIdQ|29:39]] [▶](https://www.youtube.com/watch?v=bOXeoc6MIdQ&t=1779s))
- **Watch AI's limits:**
  - It can reinforce your assumptions, so check against customer evidence. ([[videos/talia-wolf/aZWJ-OYTd3Y|40:25]] [▶](https://www.youtube.com/watch?v=aZWJ-OYTd3Y&t=2425s))
  - Summaries flatten customers' exact emotional language. ([[videos/talia-wolf/cK7m3RGPHDc|7:48]] [▶](https://www.youtube.com/watch?v=cK7m3RGPHDc&t=468s)) ([[videos/talia-wolf/dpDJnOSSS_0|15:34]] [▶](https://www.youtube.com/watch?v=dpDJnOSSS_0&t=934s))
- **Use AI for implementation, not strategy.** It can give step-by-step tag install guidance, but you decide which events matter. ([[videos/talia-wolf/qD9cEjDB-ho|9:44]] [▶](https://www.youtube.com/watch?v=qD9cEjDB-ho&t=584s))
- **Use bounded tasks:**
  - Source-only editing with outside context explicitly forbidden. ([[videos/talia-wolf/OY5Ijyl2OmA|7:13]] [▶](https://www.youtube.com/watch?v=OY5Ijyl2OmA&t=433s))
  - Stress-testing drafts for failed arguments and objections. ([[videos/talia-wolf/OY5Ijyl2OmA|6:10]] [▶](https://www.youtube.com/watch?v=OY5Ijyl2OmA&t=370s))
  - Abandon loops where output is always "nearly right". Hours lost there compare with about 10 minutes of thinking it through yourself. ([[videos/talia-wolf/OY5Ijyl2OmA|4:07]] [▶](https://www.youtube.com/watch?v=OY5Ijyl2OmA&t=247s))
- **Validate AI classifications.** Check AI query labels with an F1 score and a confusion matrix, not prompt tweaks alone. ([[videos/talia-wolf/dpDJnOSSS_0|28:38]] [▶](https://www.youtube.com/watch?v=dpDJnOSSS_0&t=1718s))

### Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)
- **Brief agents explicitly.** Give the coding agent a product description and an explicit section list: nav, hero, logos, two features, stats, testimonials, CTA, footer. ([[videos/refactoring-ui/lkKGQVHrXzE|2:37]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=157s))
- **Override default fonts.** Load variable Inter with display styling and font features instead of the agent's default setup. ([[videos/refactoring-ui/lkKGQVHrXzE|7:17]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=437s))
- **Build disposable tools.** Have the agent build a temporary inline crop-and-zoom control, tune visually, save the values, then remove the tool. ([[videos/refactoring-ui/lkKGQVHrXzE|35:26]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2126s))

## Where they disagree
- **Who writes the prompt.**
  - Friedman: have AI turn a spoken brief into the detailed prompt. One form went through 22 iterations in about 90 minutes. ([[videos/vitaly-friedman/qWaYYDTLTgM|28:23]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=1703s)) ([[videos/vitaly-friedman/aluBIa8aYYQ|1:00:05]] [▶](https://www.youtube.com/watch?v=aluBIa8aYYQ&t=3605s))
  - Malewicz: clarify your own idea first, and saved prompts aren't a skill. ([[videos/michal-malewicz/feJ_KsdSmkw|2:02]] [▶](https://www.youtube.com/watch?v=feJ_KsdSmkw&t=122s)) ([[videos/michal-malewicz/feJ_KsdSmkw|2:34]] [▶](https://www.youtube.com/watch?v=feJ_KsdSmkw&t=154s))
  - Wolf: prompt-refinement loops often waste hours versus about 10 minutes of thinking. ([[videos/talia-wolf/OY5Ijyl2OmA|4:07]] [▶](https://www.youtube.com/watch?v=OY5Ijyl2OmA&t=247s))
- **Label AI or play it down.**
  - Friedman: use explicit text labels so users can tell AI features and content apart. ([[videos/vitaly-friedman/ii_gpCkojew|16:34]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=994s))
  - Wolf and Malewicz: emphasizing AI can cut perceived value, so make it visually secondary to the benefit. ([[videos/talia-wolf/mkpINjnEZvs|18:31]] [▶](https://www.youtube.com/watch?v=mkpINjnEZvs&t=1111s)) ([[videos/michal-malewicz/Ni34Y2uSIF4|6:05]] [▶](https://www.youtube.com/watch?v=Ni34Y2uSIF4&t=365s))
- **Need for a human-maintained design system.**
  - Friedman: mature systems are what make generation work. ([[videos/vitaly-friedman/qWaYYDTLTgM|39:05]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=2345s)) ([[cases/vitaly-friedman/qWaYYDTLTgM-intercom-customer-support-software-2|case]], [[videos/vitaly-friedman/qWaYYDTLTgM|38:35]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=2315s))
  - Malewicz in 2025: the generator might maintain consistency itself. ([[videos/michal-malewicz/6_t66Ef0Llk|2:34]] [▶](https://www.youtube.com/watch?v=6_t66Ef0Llk&t=154s))
  - Malewicz later moved toward Friedman's position. ([[videos/michal-malewicz/9nXMEqZH35A|2:02]] [▶](https://www.youtube.com/watch?v=9nXMEqZH35A&t=122s)) ([[videos/michal-malewicz/ZNlVjEpAt3c|3:37]] [▶](https://www.youtube.com/watch?v=ZNlVjEpAt3c&t=217s))

## Cases
- **Elicit:** query suggestions, source screening, configurable extraction, and citations that open the exact passage, with results in a sortable, filterable table. ([[cases/vitaly-friedman/ii_gpCkojew-elicit-research-platform-3|case]], [[videos/vitaly-friedman/ii_gpCkojew|24:15]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=1455s))
- **Intercom:** about 90% of page scaffolding came from one prompt plus a Figma link, grounded in a design system, accessibility rules and code examples, followed by engineering review. ([[cases/vitaly-friedman/qWaYYDTLTgM-intercom-customer-support-software-2|case]], [[videos/vitaly-friedman/qWaYYDTLTgM|38:35]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=2315s))
- **Atlassian:** design system exposed as Markdown (tokens, components, guidelines) so LLMs get a compact reference. ([[cases/vitaly-friedman/LPmOY2bcOjk-enterprise-collaboration-software-1|case]], [[videos/vitaly-friedman/LPmOY2bcOjk|32:48]] [▶](https://www.youtube.com/watch?v=LPmOY2bcOjk&t=1968s))
- **Health insurance form:** a recorded brief was turned by AI into a Figma Make prompt. It took 2–3 hours and 4–6 rounds and still needed expert work before shipping. ([[cases/vitaly-friedman/qWaYYDTLTgM-multilingual-health-insurance-form-project-1|case]], [[videos/vitaly-friedman/qWaYYDTLTgM|29:54]] [▶](https://www.youtube.com/watch?v=qWaYYDTLTgM&t=1794s))
- **Bitly:** an AI workflow merges monthly sign-ups across 190+ countries with Search Console data into a top-10 report, used as a start point for human investigation. ([[cases/talia-wolf/bOXeoc6MIdQ-global-link-management-saas-2|case]], [[videos/talia-wolf/bOXeoc6MIdQ|29:39]] [▶](https://www.youtube.com/watch?v=bOXeoc6MIdQ&t=1779s))
- **Data security SaaS:** AI tools were already quoting wrong prices for the client and competitors, which made the case for publishing a pricing explanation. ([[cases/talia-wolf/aZWJ-OYTd3Y-data-security-software-company-2|case]], [[videos/talia-wolf/aZWJ-OYTd3Y|13:49]] [▶](https://www.youtube.com/watch?v=aZWJ-OYTd3Y&t=829s))
- **Web app flow:** the AI flow was only 20–30% correct. Two hours of generation saved about one day on a 2–3 day job after repairs. ([[cases/michal-malewicz/3BvDDjmzYY8-an-unnamed-web-application-under-development-3|case]], [[videos/michal-malewicz/3BvDDjmzYY8|6:16]] [▶](https://www.youtube.com/watch?v=3BvDDjmzYY8&t=376s))
- **Longevity app:** a vague prompt yielded a generic carousel. Explicit tilt, easing and bounce specs plus frame-by-frame review of about 25 recordings fixed it. ([[cases/michal-malewicz/LTsIKT9dslU-card-based-longevity-mobile-app-1|case]], [[videos/michal-malewicz/LTsIKT9dslU|3:43]] [▶](https://www.youtube.com/watch?v=LTsIKT9dslU&t=223s))
- **Website analysis platform:** local models process 4,500 sites in 18 hours, with Python enforcing constraints. ([[cases/michal-malewicz/4ilJC-kfqBs-website-analysis-platform-2|case]], [[videos/michal-malewicz/4ilJC-kfqBs|5:36]] [▶](https://www.youtube.com/watch?v=4ilJC-kfqBs&t=336s))
