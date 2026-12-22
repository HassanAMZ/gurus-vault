---
guru: talia-wolf
id: XwjKZO-7KgY
title: "Top Google Tag Manager Tips to Track and Optimize your Funnels"
date: 20190405
kind: video
format: teaching
value: high
channel: @TaliaWolf
duration: 38:57
url: https://www.youtube.com/watch?v=XwjKZO-7KgY
transcript: youtube-captions
tags: [gtm, tracking, implementation, engagement, conversion, analytics, data-quality, audits, reporting, urls, testing, bounce-rate, scroll-depth, retargeting, content, segmentation, social-sharing, acquisition, forms, personalization, ctas, funnels, qualitative-research, customer-research, measurement-planning, prioritization, performance, wordpress, diagnostics, internal-traffic, filters]
---

# Top Google Tag Manager Tips to Track and Optimize your Funnels

[Talia Wolf (GetUplift)](../../cards/talia-wolf.md) · video · 20190405 · 38:57 · [watch](https://www.youtube.com/watch?v=XwjKZO-7KgY)

Guest presenter Magda, not Talia Wolf, teaches how to use Google Tag Manager to measure engagement, identify useful content and signup placements, and build more relevant advertising audiences. She demonstrates five tracking setups and explains how to audit data quality, segment reports, and add qualitative context before making decisions. The workshop uses 2019-era Google Analytics, so its bounce-rate, session-timing, and filtering instructions should be understood in that historical context.

## Lessons

- [3:14](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=194s) Manage analytics events, advertising pixels, and testing-tool tags through a GTM container rather than adding each snippet separately to website pages. Why: Centralizing tag changes reduces repeated developer work and lets marketers maintain tracking through one interface. #gtm #tracking #implementation
- [7:20](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=440s) Measure smaller engagement actions alongside revenue and conversion goals. Why: On-site behaviors help explain larger outcomes and reveal patterns that can inform advertising, content, and product decisions. #engagement #conversion #analytics
- [9:22](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=562s) Audit tracking accuracy before trusting reports, including duplicate tags and missing cross-domain or subdomain tracking. Why: The presenter says only one in ten businesses she audits has accurate tracking, and configuration gaps can substantially distort results. #data-quality #tracking #audits
- [10:26](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=626s) Clean up URL query parameters that unnecessarily fragment reporting. Why: For one client, unstripped parameters turned a report that should have taken ten minutes into roughly six hours of work. #data-quality #reporting #urls
- [11:27](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=687s) Adapt imported GTM templates to the site's structure and test them before relying on their data. Why: The supplied container is reusable, but its tags may need changes between websites; a technical colleague can help validate them. #gtm #testing #implementation
- [12:59](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=779s) In the demonstrated legacy analytics setup, use engagement events to better represent long visits that never reach a second page. Why: She explains that a visitor reading one article for 15 minutes could otherwise appear as a zero-time bounce. #engagement #data-quality #bounce-rate
- [14:34](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=874s) Fire the demonstrated engagement event only when a visitor both scrolls beyond 65% and spends more than one minute on the page. Why: Fast scrolling alone can indicate little attention, while elapsed time alone can come from leaving a page open. #engagement #scroll-depth #gtm
- [16:10](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=970s) Use combined scroll-and-time engagement to identify content worth expanding and audiences worth retargeting. Why: The event distinguishes visitors who meaningfully consumed a page, allowing ads to reference the content or products they viewed. #retargeting #content #segmentation
- [17:13](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1033s) Track social-sharing actions by page and examine the characteristics of people who share. Why: This helps identify content to distribute or repurpose and acquisition sources that bring visitors likely to share it. #social-sharing #content #acquisition
- [18:48](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1128s) Capture signup-form dropdown selections, such as job role, as analytics events. Why: Knowing whether visitors are entrepreneurs, analysts, or advertisers helps tailor content and advertising to their different challenges and language. #forms #segmentation #personalization
- [20:52](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1252s) Track blog comments and combine the event category with the page dimension to identify articles generating discussion. Why: Page-level comment data reveals which articles attract participation and provides a starting point for investigating why. #content #engagement #reporting
- [22:00](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1320s) Track signup-button clicks by placement and page rather than treating every signup CTA as identical. Why: Comparing header, sidebar, and other placements helps identify productive CTAs and potentially distracting elements that do not contribute. #ctas #funnels #conversion
- [24:03](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1443s) Use surveys, heatmaps, customer interviews, and page inspection to explain patterns found in analytics. Why: Knowing which page receives the most comments or signups does not establish why visitors behave that way. #qualitative-research #analytics #customer-research
- [25:39](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1539s) Start with the biggest traffic or conversion problem, then select five to ten meaningful actions to track. Why: A focused measurement plan prevents data overload; useful collection may take weeks or two to three months depending on traffic. #measurement-planning #prioritization #conversion
- [26:41](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1601s) Develop analysis questions by combining engagement metrics with dimensions such as device, acquisition channel, age, or gender. Why: Segmenting behavior makes a large volume of event data more manageable and helps surface meaningful differences between visitor groups. #segmentation #analytics #reporting
- [31:55](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1915s) Diagnose page-speed problems with PageSpeed Insights and review WordPress plugins rather than assuming GTM is the sole cause. Why: Multiple factors affect loading time, and the presenter highlights plugin load as another possible contributor. #performance #wordpress #diagnostics
- [32:59](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1979s) Use tag-checking tools to look for duplicate analytics implementations, even when the site does not use GTM. Why: She recommends GA Checker and Google's tag-assistance tool as ways to detect duplicate code that can affect sessions and metrics. #data-quality #audits #tracking
- [34:04](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=2044s) The presenter's preferred installation is to hard-code the GTM container snippet and manage other tracking tags inside GTM. Why: She advises against relying on WordPress tracking plugins because plugin issues can make implementation less dependable. #gtm #wordpress #implementation
- [37:45](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=2265s) In the legacy setup shown, exclude internal traffic for employees, agencies, developers, and contractors rather than filtering only the site owner. Why: Their testing and routine site activity can contaminate visitor data; she recommends analytics IP filters instead of extra site code. #internal-traffic #data-quality #filters

## Cases

- [18:48](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1128s) **House of Progress analytics consultancy**: The business wants to understand which professional roles engage with its signup form and content. → Track the form's job-role dropdown selections using two GTM tags. Use the resulting role segments to develop relevant content and tailor advertising language. #forms #segmentation #personalization
- [29:51](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1791s) **Audience member's WordPress website**: The owner reports slower page loading after adding GTM and worries about SEO and user experience. → Investigate the full set of performance contributors, including WordPress plugins, rather than attributing the slowdown to GTM alone. Use PageSpeed Insights to identify specific loading problems. #wordpress #performance #diagnostics
- [36:10](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=2170s) **Audience member's WordPress website**: The owner asks whether disabling GTM for logged-in WordPress administrators is an appropriate way to exclude their activity. → The presenter recommends legacy Google Analytics IP filters instead of additional disabling code. Include agencies, developers, and contractors in the internal-traffic exclusions, not just the owner. #wordpress #internal-traffic #data-quality

## Quotes

- [9:22](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=562s) "you are looking at the correct data"
- [25:07](https://www.youtube.com/watch?v=XwjKZO-7KgY&t=1507s) "give a bit more context to the data not only looking at the numbers"
