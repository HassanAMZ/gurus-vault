---
guru: theo-browne
id: zqOrriq20Tc
title: "Apple Changed..."
date: 20260805
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 58:40
url: https://www.youtube.com/watch?v=zqOrriq20Tc
transcript: youtube-captions
tags: [developer-tools, ai-products, typescript, model-cost, coding-agents]
---

# Apple Changed...

[Theo Browne](../../cards/theo-browne.md) · video · 20260805 · 58:40 · [watch](https://www.youtube.com/watch?v=zqOrriq20Tc)

An extended rant arguing that Apple's iOS restrictions (App Store review, the 30% cut, signing and provisioning, sandboxing, a single browser engine, and Xcode) hold back software experimentation and especially AI-native experiences that need OS-level access. Along the way Theo shares concrete, hard-won facts about shipping iOS apps for T3 Chat and T3 Code, and argues that the best AI products will be layers that augment the whole device rather than features inside one app.

## Lessons

- [3:35](https://www.youtube.com/watch?v=zqOrriq20Tc&t=215s) Judge any piece of software on three separate axes: how important it is, how much it costs to build, and how capable it is (*Importance / Cost / Capability*). Why: He says the three are not tied together. Software can be important and cheap, or capable and unimportant, so each needs its own assessment. #developer-tools #ai-products
- [2:05](https://www.youtube.com/watch?v=zqOrriq20Tc&t=125s) Evaluate a vendor or company on three things: how important the problem is, how good the solution is, and, above all, the quality of the team (*Problem / Solution / Team*). Why: This is his stated rubric, given during a sponsor read. He treats team quality as the deciding factor. #developer-tools #ai-products
- [9:16](https://www.youtube.com/watch?v=zqOrriq20Tc&t=556s) Expect a platform to stay developer-friendly only while it is the underdog. Once it dominates, it stops competing on developer experience. Why: The original iPhone pitch was web apps with no SDK and instant distribution. After the App Store and market dominance, capabilities shrank year over year. #developer-tools #ai-products
- [10:18](https://www.youtube.com/watch?v=zqOrriq20Tc&t=618s) If you sell through a mobile app, prioritize iOS despite Android's larger device share, because iOS dominates actual spending. Why: He cites Apple at under 20% of global share but over 60% of mobile spend. Chat members (not Theo) reported iOS driving 60-70% of revenue for apps doing $100M+ a year. #ai-products #developer-tools
- [12:18](https://www.youtube.com/watch?v=zqOrriq20Tc&t=738s) Register test devices on your Apple developer account well before you need them. A new iPad sat in a pending provisioning state for 36 hours. Why: He could not install his own team's app on a device he owned until Apple's approval cleared. #developer-tools
- [13:52](https://www.youtube.com/watch?v=zqOrriq20Tc&t=832s) Don't count on TestFlight as a fast path around Apple. It requires full app review too, so build review time into the schedule even for internal testing. Why: He notes the only routes to a phone are a device-ID-signed build, TestFlight, or the App Store. TestFlight and the App Store both need Apple's approval. #developer-tools
- [14:24](https://www.youtube.com/watch?v=zqOrriq20Tc&t=864s) Building for iOS needs a Mac (or a cloud Mac), and developer-signed builds stop opening unless the device reconnects to the build machine at least every 7 days. Why: This is his first-hand experience with the signed-app process. #developer-tools
- [14:55](https://www.youtube.com/watch?v=zqOrriq20Tc&t=895s) Expect account- and team-specific signing data in iOS project files to cause git noise and open-source PR friction. Keep it out of shared commits. Why: He says signing credentials sit in project config tied to the developer account. Contributors must edit them to build, and those edits can accidentally get checked in. #developer-tools
- [15:26](https://www.youtube.com/watch?v=zqOrriq20Tc&t=926s) Prefer the blessed Expo/React Native path, a web app, or Electron over raw Xcode-native development to avoid most iOS tooling pain. Why: He says modern toolchains shield you from much of the signing, project-file and Xcode trouble he describes. #developer-tools #typescript
- [17:28](https://www.youtube.com/watch?v=zqOrriq20Tc&t=1048s) If device signing suddenly fails after WWDC, check developer.apple.com for a new agreement to accept, then allow 20-30 minutes for it to propagate. Why: An obscure error blocked him until he found the agreement in a buried banner and waited for Apple's servers to update. #developer-tools
- [18:59](https://www.youtube.com/watch?v=zqOrriq20Tc&t=1139s) On iOS, plan for your own backend if your apps need to talk to each other, and don't plan features that rely on JIT, plugins/extensions, or a non-WebKit browser engine. Why: He says apps cannot communicate except through external servers, dynamic execution is banned, extensibility is effectively blocked, and every browser must use WebKit. #developer-tools
- [24:05](https://www.youtube.com/watch?v=zqOrriq20Tc&t=1445s) If your iOS app offers any third-party login (Google, Microsoft, enterprise SSO), you must also offer Sign in with Apple or the app will be rejected. Why: He describes it as a hard rule that applies even when 0% of your users would use it. #developer-tools
- [24:36](https://www.youtube.com/watch?v=zqOrriq20Tc&t=1476s) Digital goods and credits sold in an iOS app must go through Apple's payment system at a 30% cut. Physical goods and in-person services can use your own payments at 0%. Why: He cites the V-Bucks example versus Uber, DoorDash and TaskRabbit. He adds that the video partner program drops the cut to 15%, and says only Amazon has ever gotten in. #model-cost #ai-products
- [27:11](https://www.youtube.com/watch?v=zqOrriq20Tc&t=1631s) Low-take-rate marketplace or creator-payment models break on iOS, because Apple's 30% sits on top of your own platform fee. Why: He works through the math: Twitch's 30% plus Apple's 30% leaves the creator about 40%, and even a 3% Stripe-only donation app would still owe Apple 30%. #ai-products #model-cost
- [28:42](https://www.youtube.com/watch?v=zqOrriq20Tc&t=1722s) Assume App Store review can reject updates arbitrarily, including for features approved earlier, and that you cannot tell users to pay outside the app. Why: He reports three blocked updates because reviewers typoed the test-account email he provided. He also says Apple bans apps that steer users outside the app. #developer-tools
- [33:51](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2031s) With Expo, build the native shell once, install it, then scan a QR code to load JS from your dev machine. That lets you iterate without a full Xcode rebuild each time. Why: He calls this much less painful, though the 7-day re-tethering still applies and Expo's App Store client can no longer be updated. #developer-tools #typescript
- [34:21](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2061s) Apps that generate code or run dynamic or 'vibe-coded' software face real App Store rejection risk, even thin remote clients for desktop agents. Why: He expects T3 Code to fail its first review even though it only relays messages to the user's computer, and says Apple hard-bans app-generation tools. #coding-agents #developer-tools
- [35:22](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2122s) In large Swift/SwiftUI codebases, expect incremental builds that can be slower than clean ones and 'unable to type check in reasonable time' errors that force refactors. Why: He reads an AI-generated list of Xcode pain points and confirms several from his own use. He also says companies he knows have builds over a day and a half. #developer-tools
- [39:30](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2370s) Treat project.pbxproj as a constant source of merge conflicts and unreadable diffs. It is not meant to be hand-edited. Why: He says Xcode keeps a pre-git model of project state, and a malformed file can stop the project from opening at all. #developer-tools
- [42:32](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2552s) Design AI products as layers that augment how people use the whole device, not as features bolted into a single app. Why: His examples are Whisper Flow's system-wide dictation overlay and Codex's computer use, which drives the browser and other apps in the background. #ai-products #coding-agents
- [44:35](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2675s) Customize your desktop with tools like Raycast and alternative window managers. Coding with AI exposes weak OS navigation, and Linux felt dramatically better to him. Why: He says macOS workspaces became painful once he coded with AI. He calls Raycast one of the best things he's installed and Spotlight slow by comparison. #developer-tools #coding-agents
- [46:07](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2767s) Expect AI features on iOS to need awkward workarounds that degrade the experience. Why: Whisper Flow's iOS keyboard can't use the mic itself, so it bounces to the app and leaves the mic on as a live activity until manually turned off. #ai-products
- [48:39](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2919s) Don't expect Android to be the open alternative. It largely copies iOS restrictions, so about two-thirds of the same problems apply there. Why: He says Google mirrors Apple's 30% cut, review process and OS-level limits out of imitation rather than need. #developer-tools
- [52:46](https://www.youtube.com/watch?v=zqOrriq20Tc&t=3166s) For now, treat the phone as a thin client that sends work to a computer or server, where the real capability lives. Why: He says the coolest current phone use is messaging a computer to do real work, which is how T3 Code's mobile app works. #coding-agents #ai-products

## Cases

- [27:41](https://www.youtube.com/watch?v=zqOrriq20Tc&t=1661s) **Live-streaming platform (Theo's former employer)**: Apple's 30% cut on iOS subscriptions stacked on the platform's own cut, and it couldn't offer a cheaper price via the website. → He describes the fix his team found: first block subs on iOS, then sell subs as an in-app currency at $6.50 so Apple's 30% is absorbed and the remainder is spent on a subscription. #ai-products #model-cost
- [41:31](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2491s) **iOS-only app team serving 20,000 users (chat viewer)**: The viewer argued iOS isn't meant for fast iteration and that you just get used to Xcode's quirks. → Theo rejects normalizing broken tooling: git not working, hours-long builds, no package concept. He says he'd rather write software like it's 2026. #developer-tools

## Quotes

- [0:00](https://www.youtube.com/watch?v=zqOrriq20Tc) "iOS is holding back the entirety of software, not just for iPhone users, but for everybody."
- [40:00](https://www.youtube.com/watch?v=zqOrriq20Tc&t=2400s) "Xcode can never be good because the Xcode team has never experienced good."
- [55:20](https://www.youtube.com/watch?v=zqOrriq20Tc&t=3320s) "Let the children cook."
