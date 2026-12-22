---
guru: refactoring-ui
video: GFhoSMD6idk
date: 20150905
tags: [mobile, content-negotiation, duplication]
---

# Personal organization web app

**Problem:** Mobile, browser, and API interfaces repeated application logic three times despite mainly needing different representations.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Route the interfaces through shared actions and select the appropriate representation through format handling, including a dedicated mobile type.

Source: [RailsConf 2006 - Keynote: Resources on Rails by David Heinemeier Hansson](../../videos/refactoring-ui/GFhoSMD6idk.md) at [1:05:21](https://www.youtube.com/watch?v=GFhoSMD6idk&t=3921s)
