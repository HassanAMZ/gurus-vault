---
guru: vitaly-friedman
id: WA8auilsv0M
title: "JWC26  - Design Patterns For Complex UIs"
date: 20261109
kind: talk
format: teaching
value: high
channel: other
duration: 53:37
url: https://www.youtube.com/watch?v=WA8auilsv0M
transcript: youtube-captions
tags: [user-research, enterprise-ux, terminology, workflows, efficiency, filters, bulk-selection, search, navigation, menus, accessibility, responsive-design, progressive-disclosure, hierarchy, audience-segmentation, information-architecture, pagination, sorting, interaction-design, data-visualization, content-design, ai-interfaces, multimodal, comparison, data-tables, selection, mobile, drawers, drilldown, interaction-states, usability, complexity, legacy-systems, visual-hierarchy, links]
---

# JWC26  - Design Patterns For Complex UIs

[Vitaly Friedman (Smashing Magazine)](../../cards/vitaly-friedman.md) · talk · 20261109 · 53:37 · [watch](https://www.youtube.com/watch?v=WA8auilsv0M)

This talk explains how to make complex enterprise interfaces efficient without stripping away capabilities experts need. Friedman demonstrates navigation, filtering, pagination, and table-detail patterns, emphasizing clear interaction behavior and preservation of context. He also explores how voice, pointing, and foot-pedal controls could make AI-assisted editing faster than switching to a chatbot.

## Lessons

- [8:20](https://www.youtube.com/watch?v=WA8auilsv0M&t=500s) Learn the users' domain vocabulary before judging or redesigning an expert interface. Why: Specialized colors, symbols, and abbreviations can be meaningful to experienced users even when outsiders cannot interpret them. #user-research #enterprise-ux #terminology
- [10:20](https://www.youtube.com/watch?v=WA8auilsv0M&t=620s) Observe the whole working environment, including other screens, physical tools, and custom input devices. Why: An interface may be only one part of a six- or eight-screen workflow where expert efficiency depends on coordinated tools. #user-research #workflows #efficiency
- [13:53](https://www.youtube.com/watch?v=WA8auilsv0M&t=833s) Offer filter-group shortcuts for common sets, such as selecting all European Union countries at once. Why: Selecting members individually is slower and risks omissions; showing expected result counts also helps users assess their selection. #filters #bulk-selection #search
- [18:58](https://www.youtube.com/watch?v=WA8auilsv0M&t=1138s) For nested hover menus, preserve a safe pointer path but let clicks or taps override the currently open submenu (*Triangle pattern*). Why: Pointer-path protection prevents accidental dismissal, while explicit activation lets users intentionally change sections. #navigation #menus #accessibility
- [20:30](https://www.youtube.com/watch?v=WA8auilsv0M&t=1230s) Make hover-menu protection regions resize with the responsive menu layout (*Triangle pattern*). Why: A fixed triangle or SVG boundary stops matching the submenu when available space changes. #navigation #responsive-design #menus
- [23:38](https://www.youtube.com/watch?v=WA8auilsv0M&t=1418s) Consider a staged selection flow instead of exposing an entire deep navigation tree. Why: Choosing the relevant object first, such as a car, lets subsequent steps omit unrelated branches. #navigation #progressive-disclosure #hierarchy
- [25:10](https://www.youtube.com/watch?v=WA8auilsv0M&t=1510s) Use audience-specific navigation tabs only when the audiences genuinely need different navigation. Why: Clearly separated audience needs can justify distinct menus within one site rather than separate websites or an overloaded shared menu. #navigation #audience-segmentation #information-architecture
- [26:44](https://www.youtube.com/watch?v=WA8auilsv0M&t=1604s) Label pagination destinations with ranges from the active sort order, such as price, date, or alphabet (*Steps pagination*). Why: Page numbers alone do not tell users what they will find; a price range such as $83–122 makes the destination predictable. #pagination #sorting #navigation
- [29:17](https://www.youtube.com/watch?v=WA8auilsv0M&t=1757s) Make expanding a filter branch distinguishable from selecting that branch. Why: Nested checkbox controls behave inconsistently across products, so users cannot reliably predict whether a click expands, selects, or does both. #filters #interaction-design #hierarchy
- [33:22](https://www.youtube.com/watch?v=WA8auilsv0M&t=2002s) Support excluding filter values as well as including them. Why: Expressing everything except one value should not require selecting every other option in a long list. #filters #search #efficiency
- [33:52](https://www.youtube.com/watch?v=WA8auilsv0M&t=2032s) For large filter sets, combine option search with sorting and value-distribution visualizations. Why: Search helps users locate a known option, while counts and charts help them discover which values are relevant. #filters #data-visualization #sorting
- [35:55](https://www.youtube.com/watch?v=WA8auilsv0M&t=2155s) Organize a large filter picker into searchable groups rather than one undifferentiated list. Why: A structured overlay lets users navigate categories or search directly, supporting different ways of finding a filter. #filters #search #information-architecture
- [35:55](https://www.youtube.com/watch?v=WA8auilsv0M&t=2155s) When users are likely to add several filters, consider keeping the picker open after each application. Why: The Yahoo screener allows repeated additions without reopening the picker for every filter. #filters #workflows #efficiency
- [36:26](https://www.youtube.com/watch?v=WA8auilsv0M&t=2186s) Make applied-filter chips editable as well as removable. Why: Users can adjust a filter's values directly from its chip instead of navigating back through the full picker. #filters #interaction-design #search
- [38:29](https://www.youtube.com/watch?v=WA8auilsv0M&t=2309s) Give hierarchical search matches concise category context instead of displaying every ancestor by default. Why: Some context explains where a match belongs, but a full breadcrumb chain can overwhelm the result. #search #hierarchy #content-design
- [39:32](https://www.youtube.com/watch?v=WA8auilsv0M&t=2372s) For expert filtering workflows, consider keeping multiple filter lists visible at once (*List box pattern*). Why: DigiKey's list boxes let users make rapid consecutive selections and narrow tens of thousands of results without repeatedly opening controls. #filters #enterprise-ux #efficiency
- [43:39](https://www.youtube.com/watch?v=WA8auilsv0M&t=2619s) Explore AI editing that combines pointing at targets, speaking commands, and a separate control for starting voice input. Why: A foot pedal can initiate voice mode while the pointer identifies objects, avoiding repeated trips to a chat box and textual descriptions of targets. #ai-interfaces #multimodal #interaction-design
- [45:10](https://www.youtube.com/watch?v=WA8auilsv0M&t=2710s) Do not assume product comparison must start with a feature table; filtering can first reduce the comparison set. Why: ProductChart lets users narrow options through filters before directly comparing the remaining candidates. #comparison #filters #data-tables
- [46:14](https://www.youtube.com/watch?v=WA8auilsv0M&t=2774s) Let users collect selected items into a persistent comparison set (*Clipboard pattern*). Why: A clipboard-style collection preserves candidates while users continue exploring other results or views. #comparison #selection #data-tables
- [46:44](https://www.youtube.com/watch?v=WA8auilsv0M&t=2804s) For wide tables on small screens, consider tabs that switch between groups of columns while retaining a reference column. Why: Showing a limited group, such as five columns at a time, makes the table more readable without removing access to the other fields. #data-tables #responsive-design #mobile
- [47:14](https://www.youtube.com/watch?v=WA8auilsv0M&t=2834s) Consider a bottom detail drawer instead of a side drawer when users need to keep referring to a table. Why: Side drawers can obscure the reference data; his team's testing found bottom drawers performed better for the workflows discussed. #data-tables #drawers #drilldown
- [48:46](https://www.youtube.com/watch?v=WA8auilsv0M&t=2926s) Design bottom drawers with collapsed, expanded, maximized, and minimized states; typically use full height on mobile. Why: Users need different amounts of detail space and a way to temporarily tuck the drawer away without abandoning the workflow. #drawers #interaction-states #mobile
- [49:47](https://www.youtube.com/watch?v=WA8auilsv0M&t=2987s) Evaluate whether users understand and can operate a complex interface, not merely whether it looks simple. Why: Expert products often must reflect real-world complexity; difficulty arises when users cannot understand the available features or actions. #enterprise-ux #usability #complexity

## Cases

- [15:23](https://www.youtube.com/watch?v=WA8auilsv0M&t=923s) **European Parliament website consolidation**: Combining 199 websites exposed a mismatch between the team's navigation categories and users' understanding of navigation. → Treat search, filtering, sorting, drilldowns, and other movements through information as parts of one navigation experience. Research participants understood navigation as reaching their destination, not as separate interface mechanisms. #navigation #user-research #legacy-systems
- [21:31](https://www.youtube.com/watch?v=WA8auilsv0M&t=1291s) **Telecom provider website**: The Vodafone menu used many differently directed arrows, adding visual noise to ordinary navigation. → Use clearer, simpler link treatments, including underlines where appropriate, rather than decorating every destination with an arrow. #navigation #visual-hierarchy #links
- [29:48](https://www.youtube.com/watch?v=WA8auilsv0M&t=1788s) **Nonprofit organization search repository**: Candid needed hierarchical filters where expanding a branch and selecting its checkbox were easy to distinguish. → The redesign discussed with him separated checkbox selection from chevron expansion and added search. He regarded this as an improvement, but warned that adjacent controls still appeared connected and that the interaction remained unresolved. #filters #hierarchy #interaction-design
- [32:51](https://www.youtube.com/watch?v=WA8auilsv0M&t=1971s) **European patent search service**: Espacenet exposes a large, specialized dataset with many possible filter values. → Use its filtering tools as a reference: users can include or exclude selections, sort filter values, and inspect distributions through charts before applying filters. #filters #data-visualization #search
- [35:55](https://www.youtube.com/watch?v=WA8auilsv0M&t=2155s) **Financial market screener**: Yahoo's screener needs to support finding, adding, and adjusting many filters efficiently. → Use a searchable, structured filter picker that can stay open for repeated additions. Represent applied filters as chips that users can edit as well as remove. #filters #search #workflows

## Quotes

- [29:48](https://www.youtube.com/watch?v=WA8auilsv0M&t=1788s) "People obviously learn very quickly but at the same time people also forget very quickly"
- [49:47](https://www.youtube.com/watch?v=WA8auilsv0M&t=2987s) "complex doesn't mean unmanageable"
