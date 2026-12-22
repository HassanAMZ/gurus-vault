---
guru: jen-simmons
id: NACMm72oKCk
title: "667 - Jen Simmons on Declarative Web Push, Form Control Styling, & More"
date: 20250602
kind: talk
format: interview
value: high
channel: other
duration: 1:07:47
url: https://www.youtube.com/watch?v=NACMm72oKCk
transcript: youtube-captions
tags: [color, accessibility, css, typography, design-systems, testing, web-push, browser-support, mobile, privacy, analytics, progressive-enhancement, javascript, permissions, performance, reliability, notifications, user-experience, user-control, forms, html, web-standards, scope, devtools, spacing, release-planning]
---

# 667 - Jen Simmons on Declarative Web Push, Form Control Styling, & More

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20250602 · 1:07:47 · [watch](https://www.youtube.com/watch?v=NACMm72oKCk)

Jen Simmons explains newer Safari and web-platform capabilities for accessible color choices, simpler push notifications, and richer color inputs. She also outlines proposed cross-browser form styling, typography improvements, and how to distinguish experimental features from features planned for release.

This is a 1:07:47 video. These are selected points only; watch it for the full teaching.

## Lessons

- [7:08](https://www.youtube.com/watch?v=NACMm72oKCk&t=428s) Manually check your palette before relying on contrast-color() to choose black or white text (*WCAG 2 contrast algorithm*). Why: Its underlying WCAG 2 contrast calculation can produce poor choices for some midtone colors even when the browser implements it correctly. #color #accessibility #css
- [10:13](https://www.youtube.com/watch?v=NACMm72oKCk&t=613s) Evaluate text contrast alongside font size and weight; consider APCA for more contextual guidance (*APCA*). Why: Large or bold text can tolerate different contrast levels than thin text, so a simple passing result does not capture every readability concern. #typography #color #accessibility
- [15:52](https://www.youtube.com/watch?v=NACMm72oKCk&t=952s) For a fixed design-system palette, test every color before deciding whether contrast-color() is suitable. Why: A function that fails for some colors may still work correctly for all 14 colors in a particular palette. #design-systems #color #testing
- [18:53](https://www.youtube.com/watch?v=NACMm72oKCk&t=1133s) Account for platform restrictions when planning declarative push: on iOS and iPadOS, it requires a home-screen web app. Why: At the time of the interview, support had shipped in iOS and iPadOS 18.4 and Safari 18.5 on Mac, with mobile web push limited to installed home-screen apps. #web-push #browser-support #mobile
- [21:29](https://www.youtube.com/watch?v=NACMm72oKCk&t=1289s) Do not use web push as an invisible background execution channel. Why: Safari expects a visible notification and can unsubscribe a site that repeatedly wakes the device without displaying one. #web-push #privacy #analytics
- [24:09](https://www.youtube.com/watch?v=NACMm72oKCk&t=1449s) Introduce declarative web push as progressive enhancement while retaining existing push delivery for unsupported browsers (*Progressive enhancement*). Why: The standardized JSON path can simplify ordinary notifications without removing support for other browsers or more complex service-worker workflows. #web-push #progressive-enhancement #javascript
- [26:11](https://www.youtube.com/watch?v=NACMm72oKCk&t=1571s) Use declarative push to reduce service-worker startup work, not to bypass notification permission. Why: Users still subscribe through the existing permission process, but delivery can avoid starting a service worker and consume less battery. #web-push #permissions #performance
- [26:42](https://www.youtube.com/watch?v=NACMm72oKCk&t=1602s) Consider declarative push when notification reliability would otherwise depend on retained service-worker JavaScript. Why: Safari intentionally expires JavaScript for privacy protection; declarative delivery avoids that particular dependency. #web-push #reliability #privacy
- [33:22](https://www.youtube.com/watch?v=NACMm72oKCk&t=2002s) Choose notification categories deliberately and provide an easy way to opt out. Why: Notification usefulness is a product-design decision, and users can disable a site's notifications through operating-system settings regardless. #notifications #user-experience #user-control
- [39:32](https://www.youtube.com/watch?v=NACMm72oKCk&t=2372s) For a progressively enhanced switch, add the switch attribute to a checkbox rather than replacing the control entirely (*Progressive enhancement*). Why: Supporting browsers display a switch, while browsers without support retain the checkbox. #forms #html #progressive-enhancement
- [40:32](https://www.youtube.com/watch?v=NACMm72oKCk&t=2432s) Prefer built-in HTML controls over custom recreations when possible. Why: Correct behavior must account for operating-system conventions, label interactions, and different accessibility input and output devices. #forms #accessibility #html
- [41:02](https://www.youtube.com/watch?v=NACMm72oKCk&t=2462s) Distinguish the newer select control's appearance: base-select from the broader, still-proposed appearance: base. Why: The temporary select-specific value lets select styling advance without prematurely creating compatibility constraints for all controls. #forms #css #web-standards
- [42:04](https://www.youtube.com/watch?v=NACMm72oKCk&t=2524s) Treat appearance: base as a future opt-in styling model, not an available cross-browser reset. Why: The proposal combines standardized internal structure, consistent default styles, and targetable subparts, but the interview states that implementation had not yet begun in browsers. #forms #css #browser-support
- [51:54](https://www.youtube.com/watch?v=NACMm72oKCk&t=3114s) Separate styling the in-page portion of a form control from styling its popup picker. Why: The proposed broad form-styling effort initially covers embedded controls; calendar and color-picker overlays require separate, potentially multiyear standardization work. #forms #scope #web-standards
- [59:11](https://www.youtube.com/watch?v=NACMm72oKCk&t=3551s) In supporting browsers, add colorspace="display-p3" and alpha to a color input when users need wide-gamut colors and transparency. Why: The first attribute enables P3 color selection, while the second exposes an opacity slider in the native picker. #color #forms #html
- [1:01:13](https://www.youtube.com/watch?v=NACMm72oKCk&t=3673s) Initialize supported color inputs with modern color values such as OKLCH, Lab, or Display P3 rather than assuming hex is required. Why: The enhanced input accepts these color formats as its value, including colors outside sRGB; without an initial value, selection starts at black. #color #forms #css
- [1:02:16](https://www.youtube.com/watch?v=NACMm72oKCk&t=3736s) Define reusable colors in CSS variables to make them available in Safari Web Inspector's color palette. Why: Web Inspector detects color-valued variables and adds them as selectable swatches. #design-systems #color #devtools
- [1:03:46](https://www.youtube.com/watch?v=NACMm72oKCk&t=3826s) Use line-height-relative units to coordinate spacing with text and establish vertical rhythm. Why: Modern typography features allow layout measurements to follow the text's line height instead of relying on older web typography limitations. #typography #spacing #css
- [1:06:20](https://www.youtube.com/watch?v=NACMm72oKCk&t=3980s) Use Safari beta release notes, not Technology Preview availability alone, to plan around an upcoming release. Why: A Technology Preview feature may or may not reach the next Safari version; beta release notes identify what is included in that release. #browser-support #release-planning #testing

## Quotes

- [11:48](https://www.youtube.com/watch?v=NACMm72oKCk&t=708s) "Is this contrast good enough yet? Well, it depends."
- [40:32](https://www.youtube.com/watch?v=NACMm72oKCk&t=2432s) "building this UI is really hard and complicated"
- [1:04:16](https://www.youtube.com/watch?v=NACMm72oKCk&t=3856s) "people should raise their expectations"
