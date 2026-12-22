---
guru: theo-browne
id: oPZLPUtmROo
title: "Did AI Kill React Native?"
date: 20260914
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 1:02:53
url: https://www.youtube.com/watch?v=oPZLPUtmROo
transcript: youtube-captions
tags: [model-choice, coding-agents, developer-tools, agent-harnesses, ai-products, typescript]
---

# Did AI Kill React Native?

[Theo Browne](../../cards/theo-browne.md) · video · 20260914 · 1:02:53 · [watch](https://www.youtube.com/watch?v=oPZLPUtmROo)

Theo reacts to Shopify's announcement that it is leaving React Native for Swift and Kotlin because coding agents make building twice cheap. He argues Shopify underrated React Native's real strengths (over-the-air updates, Expo's dev loop, Meta's elite native engineers) and over-engineered its agent migration setup. He also shares his own experience: agents ported his T3 Code app to Swift in a few hours, which shows that agents have shrunk the native-skill gap that once made React Native the safe default.

This is a 1:02:53 video. These are selected points only; watch it for the full teaching.

## Lessons

- [5:06](https://www.youtube.com/watch?v=oPZLPUtmROo&t=306s) Treat multiplatform code sharing as a secondary benefit of React Native, not its main justification. Why: Shopify's case rests on agents removing the cost of building twice, but he says sharing code was never React Native's biggest strength. #model-choice #coding-agents #developer-tools
- [11:14](https://www.youtube.com/watch?v=oPZLPUtmROo&t=674s) Don't assume agents can't handle a codebase just because it is large. A well-structured codebase should let you contribute without understanding all of it. Why: Shopify, a Fortune 500 company, rebuilt its Shop app from proof of concept to App Store release in 12 weeks with AI help. #coding-agents #developer-tools
- [12:45](https://www.youtube.com/watch?v=oPZLPUtmROo&t=765s) Be wary of elaborate checkpoint pipelines for agent ports that assume your existing code is precious. Why: He reads Shopify's Helix setup (reviewable checkpoints, two adversarial reviews, a human nod per step) as 'codebase worship' meant to reassure existing devs, not something needed for quality. #coding-agents #agent-harnesses
- [13:48](https://www.youtube.com/watch?v=oPZLPUtmROo&t=828s) For CRUD-style mobile apps, building a headless CLI so agents can test business logic is overkill. Expo's web and simulator support already gives agents a fast loop. Why: The part Shopify made headless is basically the API and data layer, and compiling the whole app for web is a better way to test logic. #agent-harnesses #coding-agents #developer-tools
- [17:24](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1044s) Plan for many live app versions at once. Mobile users update slowly, so a shipped bug lingers for months. Why: At Twitch, half or more of users were on a version at least two releases old at any time. His own phone showed 54 pending updates, and Apple rolls updates out over weeks. #developer-tools #ai-products
- [22:02](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1322s) Use over-the-air JavaScript bundle updates for hotfixes, toggles and time-boxed features instead of waiting on app review (*OTA (over-the-air) updates*). Why: A native app needs months of planning and hard-coded dates. An OTA push can turn something on in the morning and remove it at night without a new build. #developer-tools #typescript
- [19:30](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1170s) Think of React Native as a command layer that tells real native components what to render, not as a web alternative to native (*Two-chefs / recipe distribution analogy*). Why: His analogy is a second chef handing recipes to the native chef. You can swap the recipes (the JS bundle) without replacing the kitchen. #typescript #developer-tools
- [24:03](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1443s) Use Expo so only one dev deals with Apple signing to make a dev client. Everyone else scans a QR code and iterates on JS. Why: In his native Swift build, signing and permissions block local installs, so he keeps two build configs and his dev build still lacks features. #developer-tools #typescript
- [25:03](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1503s) If you run React Native without Expo, expect to rebuild Expo's tooling yourself. Why: He agrees with Jamon's point and notes Shopify skipped Expo, so it was maintaining a homemade version of it. That also made leaving React Native hurt less. #developer-tools #typescript
- [26:35](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1595s) Don't choose native over React Native for app size. The runtime adds little, and bloat usually comes from assets and localization. Why: Shopify's move to native shaved only about 1 MB. A default Expo app is roughly 20-30 MB, and a few PNGs can quadruple app size. #developer-tools
- [27:35](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1655s) Credit perf gains after a rewrite to the rewrite itself, not to the framework change. Why: Second-system learnings explain most of the differences seen when moving from React Native to native. #developer-tools
- [28:06](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1686s) Watch for React footguns on mobile, where one bad useEffect can wreck the experience. Why: React Native draws less experienced devs who found native too hard, so mistakes show up more often. #typescript #developer-tools
- [29:36](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1776s) For big React Native or Expo version bumps, delete package.json and the lockfile, reinstall, and rewrite whatever breaks rather than patching. Why: He has never had an Expo or React Native upgrade just work, and rewriting tends to be faster. #developer-tools #typescript
- [30:06](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1806s) Account for the lag before you can use new Apple features in React Native. Why: You must write your own shim or wait for Meta to support it, while native code can adopt it right away. #developer-tools
- [30:37](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1837s) Write native code for background connections and data processing in React Native apps. Why: The JavaScript engine dies when an iOS app sleeps, so pure-JS background work fails. His Swift ports kept data fresher for this reason. #developer-tools
- [33:09](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1989s) Discount React Native vs native benchmarks that skip the new architecture. Why: The new architecture is now the default and greatly speeds bridging and layout, but Shopify compared native against its old-architecture app. #developer-tools
- [35:11](https://www.youtube.com/watch?v=oPZLPUtmROo&t=2111s) Keep internal tools for small user counts simple, and don't split them into a headless API, GraphQL and SPA. Why: Shopify's internal tool served about 50 users yet needed front-end engineers for every change. He'd make it one full-stack TypeScript app. #typescript #developer-tools
- [36:43](https://www.youtube.com/watch?v=oPZLPUtmROo&t=2203s) As a leader, offer to be the one who announces hard decisions your team agrees with but fears voicing (*Founder mode as a service*). Why: Shopify's CEO calls this 'founder mode as a service' because it saves meetings and change management. Theo says he now does the same with his team. #ai-products
- [39:16](https://www.youtube.com/watch?v=oPZLPUtmROo&t=2356s) Download Xcode directly from Apple's CDN, not the Mac App Store. Why: Installing through the App Store is slow and painful. #developer-tools
- [41:20](https://www.youtube.com/watch?v=oPZLPUtmROo&t=2480s) With enough tokens, let an agent port a whole mobile app to native in a self-running loop with computer use. Why: Each of his UIKit and SwiftUI ports of the T3 Code React Native app took under 3 hours, fully automated. #coding-agents #agent-harnesses #model-choice
- [45:58](https://www.youtube.com/watch?v=oPZLPUtmROo&t=2758s) Test back-swipe gestures from the middle of the screen. SwiftUI's native navigation stack only accepts swipes from the left quarter. Why: Many users swipe from the middle, and Apple's own Settings app allows it, so users blame your app. He had to rebuild the navigation layer. #developer-tools
- [48:33](https://www.youtube.com/watch?v=oPZLPUtmROo&t=2913s) Give a porting agent a simulator, the source code and the existing implementation as reference, then correct it in plain words when it misses. Why: In his experience this gets a near-perfect port, and it fixes flagged mistakes on the first try almost always. #coding-agents #agent-harnesses
- [55:43](https://www.youtube.com/watch?v=oPZLPUtmROo&t=3343s) Ask whether your team or Meta has better native engineers. Agents now close most of that gap, which weakens the case for React Native. Why: React Native had over 300 engineers at peak versus under 30 on React core, staffed by top native devs. Now agents write strong native code. #coding-agents #model-choice #developer-tools
- [58:48](https://www.youtube.com/watch?v=oPZLPUtmROo&t=3528s) Expect React Native to evolve more slowly and factor that into long-term stack bets. Why: Meta is shrinking the React and React Native teams. Key engineers are leaving for places like Cursor, and maintenance is shifting to agents. #developer-tools #typescript
- [1:00:48](https://www.youtube.com/watch?v=oPZLPUtmROo&t=3648s) Value React Native as 'learn once, understand everywhere': React knowledge plus a feel for mobile UX makes good apps (*Learn once, understand everywhere*). Why: He says the pitch was never write once, run everywhere. #typescript #developer-tools

## Quotes

- [18:59](https://www.youtube.com/watch?v=oPZLPUtmROo&t=1139s) "React Native is a command layer to control what native elements are rendered."
- [50:36](https://www.youtube.com/watch?v=oPZLPUtmROo&t=3036s) "I've not read a line of the code for this app to be very clear. And it runs great."
- [55:43](https://www.youtube.com/watch?v=oPZLPUtmROo&t=3343s) "do you know who else is really good at native code? I'll give you a hint. It's codecs."
