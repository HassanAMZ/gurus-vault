---
guru: ben-murray
id: y-eCFIVTMhM
title: "AI and SaaS Gross Margin: How to Account for AI in COGS | The SaaS CFO"
date: 20260519
kind: talk
format: teaching
value: high
channel: other
duration: 51:52
url: https://www.youtube.com/watch?v=y-eCFIVTMhM
transcript: youtube-captions
tags:
  [
    gross-margin,
    benchmarking,
    ai,
    arr,
    reporting,
    forecasting,
    model-selection,
    pricing,
    unit-economics,
    ltv,
    cac-payback,
    retention,
    cash-flow,
    accounting,
    cogs,
    usage,
    metrics,
    tokens,
    cost-control,
    model-routing,
    caching,
    instrumentation,
    engineering,
    roi,
    outcomes,
    budgeting,
  ]
---

# AI and SaaS Gross Margin: How to Account for AI in COGS | The SaaS CFO

[Ben Murray](../../cards/ben-murray.md) · talk · 20260519 · 51:52 · [watch](https://www.youtube.com/watch?v=y-eCFIVTMhM)

Ben Murray explains how AI delivery costs affect SaaS margins, payback and revenue reporting. These notes retain Ben’s teaching; Ed Bar’s separate explanations of infrastructure allocation, token forecasting and procurement are excluded from Ben’s card.

## Lessons

- [6:57](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=417s) Use different margin benchmarks for traditional SaaS and AI-native products rather than assuming both should reach 80%. Why: He cites traditional SaaS gross margins of 70–80%, subscription margins above 80%, and AI-native benchmarks around 50–60%, while noting that some AI products still achieve 70–80%. #gross-margin #benchmarking #ai
- [9:12](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=552s) Track AI recurring revenue separately from legacy recurring revenue, using distinct AI products or SKUs where possible. Why: Separate reporting makes AI adoption and growth visible to investors; AI embedded throughout an existing product is harder to isolate. #arr #reporting #ai
- [10:42](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=642s) Stress-test margins against premium-model requirements instead of assuming today's cheap model will remain sufficient. Why: His example moves from 95% to 74% gross margin when a premium model is required, reducing both margin percentage and gross profit dollars. #forecasting #gross-margin #model-selection
- [11:45](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=705s) For outcome-based pricing, track failed or human-escalated tasks alongside the margin on successful billable outcomes. Why: An AI failure may prevent charging the customer even when successful tasks remain profitable; his example shows gross profit falling from $47,000 to $32,000. #pricing #unit-economics #ai
- [21:24](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=1284s) Recalculate LTV and CAC payback when AI lowers gross margin, and revisit retention targets and growth spending. Why: Both metrics depend on gross margin, so lower gross profit reduces customer lifetime value, weakens payback economics, and leaves less cash to invest. #ltv #cac-payback #retention #cash-flow
- [25:05](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=1505s) Update the chart of accounts and cost centers to expose AI inference, vector database, and infrastructure costs. Why: Boards, investors, and diligence teams need to understand AI-specific margins rather than see all delivery costs buried in a general DevOps category. #accounting #reporting #cogs
- [25:39](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=1539s) Measure AI usage and margin by customer and feature before committing to an unlimited subscription. Why: Light users can subsidize heavy users; identifying that imbalance can reveal a need for platform-plus-usage pricing. #pricing #usage #unit-economics
- [30:38](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=1838s) Track recurring AI revenue divided by token spending, and aim to increase the revenue generated per dollar of tokens (_Inference efficiency ratio_). Why: This gives finance a simple measure of inference economics that should improve over time. #unit-economics #metrics #ai
- [31:08](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=1868s) Do not assume falling token prices will offset growing context windows, agentic workflows, or changes in tokenization (_Token treadmill_). Why: He describes consumption growing faster than model-price reductions, including a metrics application whose large data inputs quickly consumed a million tokens. #tokens #forecasting #cost-control
- [37:49](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=2269s) Route demanding orchestration tasks to stronger models and simpler research tasks to cheaper models; review caching with engineering. Why: Different tasks need different capabilities, and finance must understand these technical choices because they directly affect product economics. #model-routing #caching #cost-control
- [40:02](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=2402s) Build tracking for model, feature, customer, and token usage into the product before launch. Why: If finance waits until costs become material, engineering may not have collected the customer-level usage data needed for margin analysis. #instrumentation #engineering #unit-economics
- [42:24](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=2544s) Measure AI value in layers: consumption first, completed work units second, and business outcomes third. Why: Token usage alone does not prove ROI; defined work units connect consumption to activity, and outcome data connects that activity to business value. #roi #metrics #outcomes
- [44:27](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=2667s) Establish AI cost accounts and expense tagging, then calculate cost per user, request, and feature before budget planning. Why: Reliable board discussions about future margins require both accounting classifications and engineering usage data; retroactive reclassification creates extra work. #budgeting #accounting #unit-economics

## Quotes

- [12:54](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=774s) "we have to get more serious about how we're measuring AI margins."
- [25:50](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=1550s) "our light users could be subsidizing the heavy users"
- [43:36](https://www.youtube.com/watch?v=y-eCFIVTMhM&t=2616s) "you can't have outcomes without work units being defined."
