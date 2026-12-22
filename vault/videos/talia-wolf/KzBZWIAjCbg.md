---
guru: talia-wolf
id: KzBZWIAjCbg
title: "Google Analytics Training with Annie Cushing"
date: 20170125
kind: video
format: live-qa
value: high
channel: @TaliaWolf
duration: 57:33
url: https://www.youtube.com/watch?v=KzBZWIAjCbg
transcript: youtube-captions
tags: [analytics, reporting, social, attribution, seo, landing-pages, conversion, content, revenue, tracking, data-quality, debugging, events, bounce-rate, segmentation, testing, prioritization, utm, naming, paid-social, retargeting, display, partnerships, urls, ecommerce, funnels, goals, dashboards, paid-search, email, spam, filters, tag-manager]
---

# Google Analytics Training with Annie Cushing

[Talia Wolf (GetUplift)](../../cards/talia-wolf.md) · video · 20170125 · 57:33 · [watch](https://www.youtube.com/watch?v=KzBZWIAjCbg)

In this webinar hosted by Talia Wolf, guest Annie Cushing explains how to use Google Analytics to evaluate acquisition channels, find funnel leaks, prioritize conversion tests, and diagnose unreliable tracking. The walkthrough covers campaign tagging, custom channels, duplicate tracking, fragmented page reports, and spam filtering; its report paths and metric definitions refer to the 2017 Universal Analytics interface, not GA4.

## Lessons

- [1:35](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=95s) Use standard analytics reports as starting templates, then build custom reports around the questions you need answered. Why: The default reports are predefined views of the data, while custom reports let you select the dimensions and metrics your analysis requires. #analytics #reporting
- [4:08](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=248s) In Universal Analytics, analyze social performance through Acquisition → All Traffic → Channels → Social. Why: The social-network dimension consolidates fragmented referrals, while this report also provides bounce rate and conversion metrics missing from the dedicated social reports. #social #attribution #reporting
- [7:45](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=465s) When examining organic search traffic, switch the primary dimension from keyword to landing page. Why: Hidden keyword data limits keyword analysis, but landing pages still reveal which entry points attract and convert organic visitors. #seo #landing-pages #analytics
- [9:48](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=588s) Use the Landing Pages report for entry-page conversion analysis rather than expecting conversion rates in All Pages. Why: In Universal Analytics, a landing page describes an entire session, whereas All Pages reports individual page hits. #landing-pages #conversion #reporting
- [10:49](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=649s) Use page value to identify pages associated with converting sessions, rather than judging content only by traffic. Why: Pages involved in sessions that produce conversions receive higher page values, revealing potentially valuable destinations. #content #revenue #analytics
- [11:50](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=710s) Reconcile analytics conversions against backend records and investigate overcounting separately from undercounting. Why: Tracking blockers can make analytics totals lower; higher totals can indicate duplicate tracking or refunds that were not recorded. #tracking #data-quality #revenue
- [14:23](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=863s) Validate tracking with a debugger and real-time reports while performing the actions you want to measure. Why: Inspecting outgoing tracking calls and isolating your own visit helps confirm that events and conversions fire, and exposes duplicate firing. #tracking #debugging #events
- [17:59](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1079s) Interpret bounce rate by acquisition channel and page purpose instead of applying one sitewide standard. Why: Blog readers arriving from social often leave after reading, while search and email visitors typically arrive with different intentions. #bounce-rate #segmentation #content
- [19:32](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1172s) Prioritize testing pages that already generate substantial revenue but also lose many visitors immediately. Why: Existing purchases demonstrate demand, while a high bounce rate suggests additional conversions may be recoverable. #testing #prioritization #revenue
- [23:08](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1388s) Audit Channels → Other using the Medium dimension to find campaign traffic that has been misclassified. Why: Unrecognized campaign mediums fall into Other, concealing activity that belongs in channels such as email or social. #utm #attribution #data-quality
- [24:39](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1479s) Standardize campaign-medium capitalization, especially for values such as email and display. Why: Universal Analytics default channel rules can fail to recognize capitalized mediums and route that traffic into Other. #utm #naming #attribution
- [25:43](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1543s) Give paid social its own custom medium and channel rather than accepting its classification as paid search. Why: Using CPC for social ads can place them in Paid Search, mixing social advertising with actual search-engine advertising. #paid-social #attribution #segmentation
- [26:45](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1605s) Separate retargeting from general display traffic, either with a custom channel or explicit segmentation. Why: Retargeted visitors can convert very differently from broad display audiences, so combining them obscures performance. #retargeting #display #segmentation
- [27:17](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1637s) Create custom channels for strategically important sources such as partners, guest posts, PR, or downloadable resources. Why: Default channels can blend valuable acquisition programs with unrelated referrals or classify document-originated visits as direct. #attribution #partnerships #reporting
- [28:49](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1729s) Find query-string duplication in content reports and exclude parameters that should not define separate pages. Why: Sorting and filtering parameters can split one page across many URLs; searching for an equals sign helps identify candidates for exclusion. #urls #ecommerce #data-quality
- [31:53](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1913s) For a multistep e-commerce funnel in Universal Analytics, enable Enhanced Ecommerce and inspect Shopping Behavior Analysis. Why: The report shows where shoppers drop out, making it useful when purchases involve a sequence of steps. #ecommerce #funnels #conversion
- [32:24](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1944s) Use Reverse Goal Path to inspect the common steps preceding goal completion, and configure goal funnels when appropriate. Why: The reverse path reveals common routes to conversion, while configured funnels provide a view of progression through intended steps. #goals #funnels #reporting
- [33:27](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=2007s) Check tracking implementation before treating apparent skipped funnel steps as genuine visitor behavior. Why: A tracking script placed too low on a page may not fire before someone advances, creating misleading exits and reentries. #funnels #tracking #debugging
- [35:32](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=2132s) Before rolling out broad changes, test a smaller group of pages, usually prioritizing those generating the most conversions or revenue. Why: Large automated changes can consume resources without improving business results; a smaller scope makes their impact easier to assess. #testing #prioritization #revenue
- [37:36](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=2256s) Build a dashboard for changed pages and a separate chart for unchanged pages, then monitor both over one or two months. Why: Filtering the page sets separately makes their performance easier to follow than relying on aggregate site metrics. #dashboards #testing #reporting
- [40:47](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=2447s) Separate blog, sales, homepage, and member content into content groupings before comparing performance. Why: Different page types serve different purposes, so grouping them helps explain differences such as high social-blog bounce rates. #content #segmentation #bounce-rate
- [42:24](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=2544s) Treat paid-search bounce rates above roughly 50% as an investigation trigger, not a universal benchmark for every channel. Why: The advertiser controls keywords and destinations; very high rates can indicate unsuitable keywords, overly broad matching, or weak landing pages. #paid-search #bounce-rate #landing-pages
- [43:25](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=2605s) Export paid-search destination URLs and crawl them for redirects and missing pages. Why: Redirects can lose advertising parameters and damage attribution, while broken destinations waste paid visits. #paid-search #urls #tracking
- [46:34](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=2794s) Before assuming direct traffic is spam, check whether every email link has campaign tags, including source and medium. Why: Email applications often pass no referral information, so untagged email visits can appear as direct instead of email. #email #utm #attribution
- [50:16](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=3016s) Enable the built-in bot-filtering option in every Universal Analytics reporting view you use. Why: The option was not enabled by default, leaving known bot and spider traffic in reports unless someone explicitly selected it. #spam #data-quality #analytics
- [51:20](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=3080s) Inspect reported hostnames, then create an include filter covering all legitimate domains used by your tracking setup. Why: A hostname allowlist excludes unexpected hosts without requiring a constantly updated blacklist; the filter affects future data, not historical reports. #spam #filters #data-quality
- [53:25](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=3205s) If spam persists after hostname filtering, add targeted exclusion rules for the specific field being abused. Why: Some spam can require additional filtering, such as excluding recurring junk strings in the language field. #spam #filters #debugging

## Cases

- [12:20](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=740s) **Client migrating to Google Tag Manager**: Analytics reported significantly more conversions than the backend because some pages fired tracking both directly and through Tag Manager. → Compare analytics with backend totals and inspect both tracking implementations for duplicate firing. #tracking #tag-manager #data-quality
- [11:20](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=680s) **Analytics education and resource site**: The site needed to identify which destinations were most closely associated with conversions. → Use page value to inform where visitors are sent: the resources page showed $3.93, versus $0.73 for the homepage and $0.31 for the blog landing page. #content #conversion #prioritization
- [25:11](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1511s) **Analytics audit client**: Other was the site's second-largest traffic channel, obscuring the actual sources of a substantial share of visits. → Inspect the mediums inside Other and correct unrecognized values and capitalization problems in campaign tagging. #utm #attribution #data-quality
- [27:48](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1668s) **Seller of marketing templates and guides**: Visits from shared Google documents and downloadable templates could be misclassified, including appearing as direct traffic. → Tag resource links with distinct custom mediums and create matching Google Docs and templates channels to measure those programs separately. #attribution #content #utm
- [30:20](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1820s) **Large e-commerce audit client**: Query parameters created many reported versions of important revenue-generating pages. → Search page reports for equals signs to identify parameters, then selectively exclude unnecessary parameters in view settings to consolidate reporting. #ecommerce #urls #data-quality

## Quotes

- [1:35](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=95s) "the real magic with uh Google analytics happens in the custom reports"
- [22:06](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=1326s) "this is basically Google's junk drawer"
- [42:24](https://www.youtube.com/watch?v=KzBZWIAjCbg&t=2544s) "that's just money I'm throwing away"
