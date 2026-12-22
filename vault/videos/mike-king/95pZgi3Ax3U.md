---
guru: mike-king
id: 95pZgi3Ax3U
title: "How Do We Move Forward if the SERP Is Generative?"
date: 20261015
kind: talk
format: interview
value: high
channel: other
duration: 16:41
url: https://www.youtube.com/watch?v=95pZgi3Ax3U
transcript: youtube-captions
tags: [rank-tracking, serp, search-measurement, ai-search, generative-ui, zero-click, query-fan-out, retrieval, rag, ai-architecture, latency, caching, structured-data, ai-visibility, content, seo, content-strategy, conversion, search-console]
---

# How Do We Move Forward if the SERP Is Generative?

[Mike King](../../cards/mike-king.md) · talk · 20261015 · 16:41 · [watch](https://www.youtube.com/watch?v=95pZgi3Ax3U)

Mike demonstrates a proof of concept in which search results include AI-generated calculators, comparison tools and other interactive features that can replace visits to websites. He argues that marketers should prepare for more variable results by measuring distributions across repeated checks, validating against Search Console and creating content that still gives users a reason to click. The demonstration explores a possible future SERP, not a confirmed Google rollout.

## Lessons

- [3:38](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=218s) Treat a plausible-looking rank-tracker result as potentially manipulated, rather than automatically representative of user results. Why: His demonstration produces different rankings by replacing the top 10 results with a random selection from positions 11–30. #rank-tracking #serp #search-measurement
- [4:40](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=280s) Plan for search interfaces that perform useful tasks directly, not just summarize information or list links (*Generative UI*). Why: His prototype generates a travel planner and cost calculator inside the results, reproducing functions that normally require visiting travel sites. #ai-search #generative-ui #zero-click
- [8:15](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=495s) Model AI-search generation as a pipeline: initial retrieval, query expansion, additional retrieval, page extraction and answer generation. Why: The prototype exposes multiple rounds of expanded queries and content fetching, with separate timings for research and writing. #query-fan-out #retrieval #rag #ai-search
- [9:17](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=557s) Budget for interface-generation latency; consider caching, tuned models or reusable components instead of generating everything anew (*Generative UI*). Why: His open-ended prototype takes substantial time to generate interface code, and he identifies these as possible production optimizations. #ai-architecture #latency #caching
- [10:18](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=618s) Distinguish component selection, schema-driven interfaces and unconstrained interface generation when designing AI-search experiences (*Generative UI*). Why: He describes static, declarative and open-ended approaches, noting that his open-ended implementation takes longer to produce results. #generative-ui #ai-architecture #structured-data
- [11:50](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=710s) Repeat the same search measurement to test consistency before trusting a single ranking snapshot. Why: Potentially manipulated results and variable generated components mean one observation may not reflect the experience users receive. #rank-tracking #search-measurement #ai-visibility
- [13:23](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=803s) Keep improving retrieval relevance, content and structured data even if the search interface becomes generative. Why: He expects the underlying retrieval process to persist, although the types of components using the retrieved material may evolve. #retrieval #structured-data #content #seo
- [13:53](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=833s) Prioritize content that provides a concrete reason to leave the generated search experience and visit your site. Why: He frames material that still earns a click as the lower-funnel opportunity when the results page already answers many informational needs. #content-strategy #zero-click #conversion
- [14:56](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=896s) Run ranking checks multiple times daily and compare their distribution with Search Console averages for directional measurement. Why: Trackers cannot sample as many searches as real users perform, so he recommends interpreting distributions rather than one definitive rank. #search-measurement #search-console #rank-tracking #ai-visibility

## Quotes

- [13:53](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=833s) "So, what is the reason for a user to need to click through? Make that content first."
- [16:29](https://www.youtube.com/watch?v=95pZgi3Ax3U&t=989s) "It's not just SEO?"
