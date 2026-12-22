---
guru: vitaly-friedman
id: jhZ3el3n-u0
title: "Designing A Perfect Language Selector UX — Smart Interface Design Patterns (Smashing TV)"
date: 20221214
kind: talk
format: teaching
value: high
channel: other
duration: 35:12
url: https://www.youtube.com/watch?v=jhZ3el3n-u0
transcript: youtube-captions
tags: [localization, user-control, navigation, settings, e-commerce, pricing, checkout, personalization, dialogs, interaction, discoverability, layout, forms, autocomplete, information-architecture, search, sorting, scrolling, mobile, icons, labels, translation, edge-cases, recommendations, consistency, redirects, shipping, currency, clarity]
---

# Designing A Perfect Language Selector UX — Smart Interface Design Patterns (Smashing TV)

[Vitaly Friedman (Smashing Magazine)](../../cards/vitaly-friedman.md) · talk · 20221214 · 35:12 · [watch](https://www.youtube.com/watch?v=jhZ3el3n-u0)

The video explains how to design language and region selectors without trapping users in settings inferred from their location or browser. It covers separating language, country and currency preferences, choosing suitable layouts and autocomplete behavior, and making language choices recognizable and easy to change.

## Lessons

- [4:41](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=281s) Suggest a localized site rather than automatically redirecting visitors, and always let them override inferred settings. Why: IP addresses and browser locales cannot reliably establish intent, and unwanted redirects can leave visitors unable to navigate back. #localization #user-control #navigation
- [10:50](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=650s) Make language, country and currency independently selectable instead of treating them as one preference. Why: Travel, VPNs, overseas gifts and company payment requirements create legitimate combinations that location-based defaults cannot predict. #localization #settings #e-commerce
- [12:23](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=743s) Use shipping and currency preferences to update displayed prices and available payment methods. Why: These choices can help shoppers understand final prices in a familiar currency before reaching checkout. #pricing #checkout #localization
- [15:25](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=925s) Consider localizing units, date and time formats, time zones and expertise levels alongside language. Why: A usable regional experience depends on more than translated text; users also need familiar conventions and relevant information. #localization #settings #personalization
- [15:57](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=957s) Test a dismissible, collapsible non-modal selector instead of automatically blocking the page with a modal. Why: Visitors may dismiss blocking dialogs before reading them, while a non-modal panel lets them continue browsing. #dialogs #interaction #localization
- [25:34](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1534s) Keep the selector available in both the upper-right header and the footer. Why: Users need a discoverable way to revisit their choice after dismissing a prompt or entering the wrong locale. #navigation #discoverability #layout
- [26:37](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1597s) Use links, a toggle or a dropdown for a few options; consider autocomplete or a larger selection surface as the list grows. Why: The interaction should match the number of choices rather than forcing every locale list into the same control. #forms #autocomplete #interaction
- [18:59](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1139s) Use tabs or accordions to make large regional lists manageable, but examine ambiguous regional groupings. Why: Countries such as Turkey may be sought in different regions, so geographic grouping can make an option harder to locate. #information-architecture #navigation #localization
- [21:02](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1262s) Make locale autocomplete recognize abbreviations, shorthand and names in different languages, and show both country and language in suggestions. Why: People search using different representations of the same destination, so matching only one official label is insufficient. #autocomplete #search #localization
- [25:04](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1504s) Show popular choices when the field receives focus, but keep those choices in the complete alphabetical list too. Why: Frequent destinations become quicker to select without disappearing from the predictable full-list location. #autocomplete #sorting #forms
- [24:33](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1473s) Make it obvious that a long selector scrolls, using a visible scrollbar where feasible or partially revealing the next item. Why: A neatly clipped list can look complete, and platforms such as iOS may hide the scrollbar. #scrolling #discoverability #mobile
- [22:33](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1353s) Reserve flags for country choices; use a globe or translation icon for language selection. Why: Languages cross national borders, so a national flag is not a reliable representation of a language. #icons #localization #labels
- [29:13](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1753s) Write each language option in that language's own name rather than translating every option into the current interface language. Why: Someone who cannot read the current interface still needs to recognize and select their preferred language. #labels #localization #navigation
- [30:14](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1814s) Display full language names instead of short codes or initials. Why: Browser translation can mistranslate language abbreviations, making the selector confusing or unusable. #labels #translation #localization
- [26:06](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1566s) Agree with the team on how to handle searches for countries or territories that are not available as separate options. Why: Accepting the input or nudging users toward another country can involve political decisions, not merely search implementation. #search #localization #edge-cases
- [31:14](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1874s) Explain why a location-based language recommendation is highlighted when it differs from the language being viewed. Why: A German-IP recommendation inside an English-translated interface can otherwise look inconsistent or incorrect. #recommendations #labels #localization

## Cases

- [2:36](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=156s) **Lululemon apparel store**: Selecting Belgium produces inconsistent country and shipping indicators, and the choice only appears to work after being made again. → Keep the selected country, shipping destination and visible locale state consistent so users are not misled about their selection. #e-commerce #settings #consistency
- [5:44](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=344s) **Audi automotive website**: A visitor is redirected to a German interface, and a later Lithuanian destination has no apparent way to switch back. → Provide an obvious way to override the redirect and change locale without requiring users to understand the destination language. #redirects #navigation #localization
- [7:45](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=465s) **Dyson appliance store**: The visitor's previously selected Belgian locale differs from their current German connection location. → Use the location to suggest Germany without forcing a redirect, while preserving access to the prior locale and other regions. #localization #user-control #recommendations
- [8:47](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=527s) **IKEA furniture store**: A flexible country search leads to sites where country and language are tightly coupled. → Keep the useful autocomplete, but let visitors change language without having to change the country website. #autocomplete #localization #settings
- [11:21](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=681s) **Adidas online store**: Ordering to a Polish address requires using the Polish-language site, leaving non-Polish speakers dependent on translation tools. → Allow users to keep Poland as the delivery destination while choosing another interface language, such as English. #e-commerce #shipping #localization
- [12:54](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=774s) **Airbnb accommodation marketplace**: Travelers need language and currency choices that do not necessarily match the same region. → Separate language and currency settings, label language choices locally, and offer automatic translation of descriptions and reviews. #localization #currency #translation
- [13:55](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=835s) **iHerb online store**: International shoppers need control over shipping destination, language, currency and measurement units. → Expose these as separate settings and use the destination and shipping choice to show relevant payment methods and final prices. #e-commerce #settings #pricing
- [17:27](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1047s) **Patagonia apparel store**: Locale preferences need adjustment without interrupting browsing. → Test a non-modal selector that permits scrolling and preference overrides, with additional access through navigation and the footer. #dialogs #navigation #user-control
- [30:44](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1844s) **Wise money transfer website**: An English-translated page still highlights German because the visitor is connecting from a German IP address. → Explain the reason for the highlighted recommendation so it is not mistaken for the current language or a translation error. #localization #recommendations #clarity

## Quotes

- [4:41](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=281s) "we cannot confidently infer users preferences without actually asking them explicitly first"
- [22:33](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=1353s) "flags are not languages"
- [33:48](https://www.youtube.com/watch?v=jhZ3el3n-u0&t=2028s) "the most important thing about all of this though is that users need to have choice"
