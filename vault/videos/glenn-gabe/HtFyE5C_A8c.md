---
guru: glenn-gabe
id: HtFyE5C_A8c
title: "434 Days Later - Are AI Search Platforms Like ChatGPT and Claude Still Unable To Render JavaScript?"
date: 20261021
kind: talk
format: teaching
value: high
channel: other
duration: 14:54
url: https://www.youtube.com/watch?v=HtFyE5C_A8c
transcript: youtube-captions
tags: [ai-search, javascript, testing, crawling, html, content-accessibility, rendering, server-rendering, seo, developer-collaboration]
---

# 434 Days Later - Are AI Search Platforms Like ChatGPT and Claude Still Unable To Render JavaScript?

[Glenn Gabe](../../cards/glenn-gabe.md) · talk · 20261021 · 14:54 · [watch](https://www.youtube.com/watch?v=HtFyE5C_A8c)

Glenn repeats his JavaScript accessibility tests 434 days after his original research and finds that ChatGPT, Claude, and Perplexity still fail to retrieve important client-rendered content in the examples tested. Gemini succeeds across the examples, while Copilot fails on a heavily interactive page; he recommends testing actual retrieval and using server-side rendering to expose important content in the initial HTML.

## Lessons

- [2:37](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=157s) Test AI retrieval by supplying a page URL and checking whether the returned first and last paragraphs match the actual content. Why: This simple check exposed missing main content across pages with different levels of JavaScript dependence. #ai-search #javascript #testing
- [7:13](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=433s) A successful page fetch does not establish that an AI system can access client-rendered main content. Why: Claude retrieved the title and footer but reported using a plain HTML fetch that did not execute JavaScript. #crawling #javascript #html
- [7:43](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=463s) Verify the extracted text rather than trusting an AI platform's claim that it can read a page. Why: Perplexity claimed access while returning mostly the page shell and legal disclaimer instead of the main copy. #ai-search #testing #content-accessibility
- [5:41](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=341s) Evaluate JavaScript accessibility separately for each AI platform rather than assuming they share retrieval capabilities. Why: Gemini and Copilot returned the correct paragraphs where three other platforms failed; Glenn attributes their advantage to Google's and Bing's search systems. #ai-search #javascript #rendering
- [10:49](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=649s) Include heavily interactive pages in testing, even when simpler JavaScript pages work in the same AI platform. Why: Copilot passed the earlier examples but failed to retrieve the parallax site's content, while Gemini succeeded. #ai-search #javascript #testing
- [11:50](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=710s) Use server-side rendering to place main and important content in the initial HTML instead of requiring client-side execution. Why: His tests showed that JavaScript-dependent content could remain inaccessible even on a platform that handled other tested pages. #server-rendering #html #ai-search
- [12:20](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=740s) Disable JavaScript and reload key pages to identify which content disappears. Why: The missing elements reveal content that depends on JavaScript and may be unavailable to AI retrieval systems. #javascript #testing #content-accessibility
- [12:20](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=740s) Build AI visibility tests around top-performing content and queries already bringing search traffic to the site. Why: Testing those prompts shows whether commercially relevant existing content can be found through AI search. #ai-search #seo #testing
- [12:50](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=770s) Bring developers concrete retrieval failures and JavaScript-disabled page comparisons when requesting rendering changes. Why: Glenn recommends combining published research with the site's own results to align the team on exposing important content in HTML. #developer-collaboration #server-rendering #testing

## Quotes

- [12:20](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=740s) "Turn off JavaScript, reload the page."
- [13:53](https://www.youtube.com/watch?v=HtFyE5C_A8c&t=833s) "don't assume that everything's okay. Do your own testing."
