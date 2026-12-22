---
topic: selling-to-enterprise
gurus: [ai-engineer, theo-browne]
built: 2026-12-13
---

# Selling to enterprise

What enterprise buyers need and expect · [[cards/ai-engineer|AI Engineer (@aiDotEngineer)]] · [[cards/theo-browne|Theo Browne]]

# Selling to enterprise

These lessons concern **enterprise AI purchasing**, not a complete enterprise SaaS buying checklist.

## December 2026 update

- **AI Engineer (@aiDotEngineer)** · Ramp coding-agent autonomy one checkpoint at a time instead of handing over full lights-out control on day one (*Software Factory Loop*). ([[videos/ai-engineer/PEkRWqhBbl4|0:01]] [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=1s))
- **AI Engineer (@aiDotEngineer)** · Coding agents went autonomous first because software repos already provide unified context, automated tests, git history, code review, and instant rollback. ([[videos/ai-engineer/UexsaUJzmjg|2:18]] [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=138s))
- **AI Engineer (@aiDotEngineer)** · Open-web crawling misses most high-value business knowledge locked behind paywalls and private sources. ([[videos/ai-engineer/4P4T9fvAsmA|6:48]] [▶](https://www.youtube.com/watch?v=4P4T9fvAsmA&t=408s))
- **AI Engineer (@aiDotEngineer)** · Make agent credentials write-only and decoupled by reference for zero-downtime key rotation (*Credentials API*). ([[videos/ai-engineer/8y9S9nh60zQ|33:35]] [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=2015s))
- **AI Engineer (@aiDotEngineer)** · Choose a cascaded STT-LLM-TTS pipeline over end-to-end native audio for enterprise voice apps that require strict observability and guardrails (*Cascaded vs. Native Audio Trade-off*). ([[videos/ai-engineer/G1vNAkHrKIQ|37:11]] [▶](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=2231s))
- **AI Engineer (@aiDotEngineer)** · Autonomous remediation on live production data pipelines is unsafe without full-stack isolation. ([[videos/ai-engineer/1KedACPCONk|5:05]] [▶](https://www.youtube.com/watch?v=1KedACPCONk&t=305s))

## In short

- **Compatibility with the buyer’s existing cloud can decide the purchase.** Theo argues that Anthropic benefits from being available inside AWS and GCP, while OpenAI models are hosted on Azure. ([[videos/theo-browne/q88yYhLSPC0|4:36]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=276s))
- **Make total cost explicit—not just the seat price.** Enterprise AI plans have shifted from usage-inclusive seats toward seat fees plus metered usage; renewals can therefore bring substantial increases. ([[videos/theo-browne/q88yYhLSPC0|21:31]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1291s))
- **Budget for actual workloads and capability changes.** More autonomous models can consume budgets much faster than autocomplete-style tools; do not assume a large spending commitment will secure a large discount. ([[videos/theo-browne/q88yYhLSPC0|22:01]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1321s)) ([[cases/theo-browne/q88yYhLSPC0-ride-hailing-company-uber-2|case]], [[videos/theo-browne/q88yYhLSPC0|25:34]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1534s))
- **Enterprise willingness to pay is substantial, but not universal.** Theo places the commercial opportunity in businesses paying $200+ per user per month rather than mass-market consumer subscriptions; this is an AI-market observation, not a pricing benchmark for every SaaS product. ([[videos/theo-browne/q88yYhLSPC0|23:33]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1413s))

## By guru

### Theo Browne

All supplied material is dated **2026-05-28**; it shows no documented change of mind.

- **Cloud availability is a distribution advantage.** In his assessment, Anthropic is the only strong frontier-model option hosted inside AWS or GCP, whereas OpenAI models are hosted on Azure. AWS’s prevalence among Fortune 500 companies and serious engineering teams gives Anthropic an enterprise purchasing advantage. ([[videos/theo-browne/q88yYhLSPC0|4:36]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=276s))
- **Review contracts at renewal.** Citing Simon Willison, he says Anthropic and OpenAI enterprise plans have moved away from usage-inclusive seats: Anthropic charges $20 per seat per month plus API-rate usage, while OpenAI’s enterprise credits correspond to API token costs. ([[videos/theo-browne/q88yYhLSPC0|21:31]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1291s))
- **Do not build the business case around negotiated discounts.** His experience with a roughly $40,000 monthly commitment yielded barely 5% off. Large committed spend did not produce dramatically better economics. ([[videos/theo-browne/q88yYhLSPC0|22:01]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1321s))
- **Businesses, rather than consumer subscribers, are the main monetization opportunity.** He contrasts businesses paying $200+ per user per month with approximately 50 million paying users among ChatGPT’s 900 million weekly users, and notes that enterprise sales accounts for roughly 27–30% of the labs’ open roles. ([[videos/theo-browne/q88yYhLSPC0|23:33]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1413s))
- **Re-budget when the work changes.** Moving from autocomplete-grade assistance to end-to-end agents can radically change consumption; Uber’s reported budget overrun illustrates why an old AI budget may not fit a new model or workflow. ([[cases/theo-browne/q88yYhLSPC0-ride-hailing-company-uber-2|case]], [[videos/theo-browne/q88yYhLSPC0|25:34]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1534s))

## Cases

- **Uber — annual AI budget consumed in three months:** Theo attributes the overrun to moving from autocomplete-grade models to more expensive end-to-end agentic models such as Opus 4.5 without resetting the budget. ([[cases/theo-browne/q88yYhLSPC0-ride-hailing-company-uber-2|case]], [[videos/theo-browne/q88yYhLSPC0|25:34]] [▶](https://www.youtube.com/watch?v=q88yYhLSPC0&t=1534s))
