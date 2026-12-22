---
guru: refactoring-ui
id: GFhoSMD6idk
title: "RailsConf 2006 - Keynote: Resources on Rails by David Heinemeier Hansson"
date: 20150905
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 1:26:44
url: https://www.youtube.com/watch?v=GFhoSMD6idk
transcript: youtube-captions
tags: [api-design, http, routing, controllers, conventions, architecture, domain-modeling, relationships, data-modeling, subscriptions, validation, history, refactoring, tradeoffs, encapsulation, state, events, content-negotiation, progressive-enhancement, serialization, developer-experience, simplicity, urls, identifiers, mobile, reliability]
---

# RailsConf 2006 - Keynote: Resources on Rails by David Heinemeier Hansson

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20150905 · 1:26:44 · [watch](https://www.youtube.com/watch?v=GFhoSMD6idk)

This is a technical keynote by David Heinemeier Hansson, not a video by Steve Schoger or Adam Wathan. It explains how resource-oriented routing and CRUD constraints can reveal missing domain models, simplify controllers, and support multiple clients through shared application logic. The teaching concerns Rails backend architecture and APIs, not SaaS visual design or Tailwind.

This is a 1:26:44 video. These are selected points only; watch it for the full teaching.

## Lessons

- [11:24](https://www.youtube.com/watch?v=GFhoSMD6idk&t=684s) Let resource URLs identify objects and HTTP methods specify operations, rather than encoding both in action-heavy URLs (*REST*). Why: Putting actions such as showing or updating in the URL duplicates information already supplied by the HTTP method. #api-design #http #routing
- [19:05](https://www.youtube.com/watch?v=GFhoSMD6idk&t=1145s) Use consistent controller actions such as index, show, update, and destroy instead of inventing names for every operation (*Convention over Configuration*). Why: A predictable action vocabulary removes recurring placement and naming decisions and makes unfamiliar applications easier to navigate. #controllers #conventions #architecture
- [26:50](https://www.youtube.com/watch?v=GFhoSMD6idk&t=1610s) When group and user controllers accumulate joining and removal actions, introduce a membership model and create or delete memberships instead (*CRUD*). Why: Naming the relationship removes ambiguity about which controller owns it and gives each relationship an identity. #domain-modeling #relationships #controllers
- [29:23](https://www.youtube.com/watch?v=GFhoSMD6idk&t=1763s) Give a relationship its own model when it needs attributes such as creation time or the person who authorized it. Why: Those attributes belong to the relationship itself, not naturally to either of the objects it connects. #domain-modeling #relationships #data-modeling
- [31:56](https://www.youtube.com/watch?v=GFhoSMD6idk&t=1916s) Model the relationship between an account and a paid plan as a subscription, with upgrade eligibility handled there (*CRUD*). Why: A subscription isolates billing concerns from the account and lets ordinary record validation handle whether the change is allowed. #subscriptions #domain-modeling #validation
- [33:30](https://www.youtube.com/watch?v=GFhoSMD6idk&t=2010s) Represent plan changes as new subscription records when you need a history of an account's plans (*CRUD*). Why: Making subscriptions independently identifiable preserves previous plan relationships instead of merely overwriting the current one. #subscriptions #history #data-modeling
- [38:07](https://www.youtube.com/watch?v=GFhoSMD6idk&t=2287s) Treat scoped action names and custom error-handling paths as prompts to look for a missing domain concept (*CRUD*). Why: Departures from standard CRUD behavior can reveal responsibilities that deserve their own model and controller. #domain-modeling #refactoring #controllers
- [43:16](https://www.youtube.com/watch?v=GFhoSMD6idk&t=2596s) Use CRUD as a modeling default, but keep an explicit escape hatch for operations that do not fit cleanly (*CRUD*). Why: No abstraction covers every situation; prohibiting exceptions forces developers to build elaborate workarounds. #architecture #tradeoffs #domain-modeling
- [47:24](https://www.youtube.com/watch?v=GFhoSMD6idk&t=2844s) Keep a case-closing operation in the model when closing must also record a timestamp. Why: The state change and timestamp must happen together; making controllers or clients coordinate them leaks domain rules. #encapsulation #state #domain-modeling
- [49:26](https://www.youtube.com/watch?v=GFhoSMD6idk&t=2966s) Consider extracting a closure event once closing a case must track more than a timestamp, such as who closed it. Why: Additional closure-specific fields indicate a coherent concept that can hold its own associations and rules. #events #domain-modeling #refactoring
- [53:32](https://www.youtube.com/watch?v=GFhoSMD6idk&t=3212s) Share one action's data-loading logic across HTML, feeds, and API responses, changing only the representation (*Don't Repeat Yourself*). Why: Separate actions for each format repeatedly fetch the same records and handle the same concerns. #api-design #controllers #content-negotiation
- [56:07](https://www.youtube.com/watch?v=GFhoSMD6idk&t=3367s) Offer explicit format extensions when clients cannot reliably request a representation through the Accept header (*HTTP content negotiation*). Why: Some feed readers omit useful preferences or request HTML; an explicit extension can select the intended output. #http #api-design #content-negotiation
- [58:44](https://www.youtube.com/watch?v=GFhoSMD6idk&t=3524s) Reuse a create operation across browser forms, JavaScript interactions, and API clients, but tailor the success response to each. Why: A browser may need a redirect, an asynchronous interface an inline update, and an API client the new resource's location. #progressive-enhancement #api-design #controllers
- [1:01:19](https://www.youtube.com/watch?v=GFhoSMD6idk&t=3679s) Normalize different input formats into the same parameter structure before running application logic (*Don't Repeat Yourself*). Why: Turning form submissions and XML into equivalent hashes lets both use one processing path rather than separate implementations. #api-design #serialization #architecture
- [1:02:50](https://www.youtube.com/watch?v=GFhoSMD6idk&t=3770s) Make basic API operations practical to perform manually before adding sophisticated tooling. Why: Requiring an API to remain usable by hand encourages simpler interfaces and avoids making a large client stack mandatory. #api-design #developer-experience #simplicity
- [1:09:55](https://www.youtube.com/watch?v=GFhoSMD6idk&t=4195s) Avoid using mutable business names as the sole identity in resource URLs. Why: A company rename broke name-based client URLs in Basecamp, reproducing the instability of mutable database keys. #urls #identifiers #data-modeling

## Quotes

- [21:10](https://www.youtube.com/watch?v=GFhoSMD6idk&t=1270s) "constraints are liberating."
- [38:38](https://www.youtube.com/watch?v=GFhoSMD6idk&t=2318s) "You're not done modeling yet."
- [43:16](https://www.youtube.com/watch?v=GFhoSMD6idk&t=2596s) "CRUD is not a goal in itself. CRUD is an aspiration."
