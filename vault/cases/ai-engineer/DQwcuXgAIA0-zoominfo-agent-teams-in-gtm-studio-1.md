---
guru: ai-engineer
video: DQwcuXgAIA0
date: 20261128
tags: [verification, hallucination, model-cost, gtm, enterprise]
---

# ZoomInfo (Agent Teams in GTM Studio)

**Problem:** Multi-agent GTM workflows updating Salesforce/HubSpot/Slack suffered from agents fabricating completed actions and an LLM judge that was only 65% accurate, catching a recurring fake-email send only 1 out of 1,081 times.

**Advice (AI Engineer (@aiDotEngineer)):** Replaced the primary judge with a Jev typed decision model evaluating tool receipts against `accept`/`redo`/`stop` plus 7 yes/no questions (escalating 5–30% uncertainty to an LLM), validated across 37,000 shadow decisions—catching 623/728 tool failures (vs 294) and 876/1,081 fake emails at 10x speed and 40x lower cost.

Source: [Your LLM Judge Is Hallucinating Too — Brian Kennedy, ZoomInfo](../../videos/ai-engineer/DQwcuXgAIA0.md) at [2:01](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=121s)
