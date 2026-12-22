---
topic: css-and-browser-compatibility
gurus: [michal-malewicz, refactoring-ui, talia-wolf, jen-simmons, vitaly-friedman]
built: 2026-11-13
---

# Write CSS that works across browsers

Apply modern CSS and web standards with sensible fallbacks and predictable styling rules. · [Michal Malewicz](../../cards/michal-malewicz.md) · [Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · [Talia Wolf (GetUplift)](../../cards/talia-wolf.md) · [Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · [Vitaly Friedman (Smashing Magazine)](../../cards/vitaly-friedman.md)

# Write CSS that works across browsers

## In short
- **Start with a usable baseline, then add enhancements on top.** Browsers skip CSS they don't understand. So write the plain version first and let capable browsers override it. For example, set `min-height: 500px` before `height: 100vh`, or a 75%-opaque card before a 25% one behind a backdrop-filter check. ([0:00](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q)) ([3:02](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=182s)) ([3:33](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=213s)) ([27:40](../../videos/refactoring-ui/nOQyWbPO2Ds.md) [▶](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1660s)) ([59:32](../../videos/jen-simmons/ZNpn7FBp_9U.md) [▶](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3572s))
- **Put each enhancement and its dependent styles together in one `@supports` block.** Test a property *and* a value, such as `display: grid`. Use `and`/`or` for multi-feature or prefixed checks. Leave the baseline outside the block. ([15:52](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=952s)) ([2:35](../../videos/jen-simmons/T8uxmUQZsck.md) [▶](https://www.youtube.com/watch?v=T8uxmUQZsck&t=155s)) ([4:38](../../videos/jen-simmons/T8uxmUQZsck.md) [▶](https://www.youtube.com/watch?v=T8uxmUQZsck&t=278s)) ([8:13](../../videos/jen-simmons/T8uxmUQZsck.md) [▶](https://www.youtube.com/watch?v=T8uxmUQZsck&t=493s)) ([8:43](../../videos/jen-simmons/T8uxmUQZsck.md) [▶](https://www.youtube.com/watch?v=T8uxmUQZsck&t=523s)) ([17:55](../../videos/jen-simmons/PZPPwxumEzs.md) [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1075s))
- **Aim for usable, not identical.** The fallback goal is visible controls and readable content, not the same pixels everywhere. Give the full design to the 80–90% of visitors who can render it. ([7:12](../../videos/refactoring-ui/HTFHoA12MJk.md) [▶](https://www.youtube.com/watch?v=HTFHoA12MJk&t=432s)) ([50:08](../../videos/jen-simmons/zb8sFmGUbOw.md) [▶](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=3008s)) ([7:13](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=433s)) ([4:35](../../videos/jen-simmons/u00FY9vADfQ.md) [▶](https://www.youtube.com/watch?v=u00FY9vADfQ&t=275s))
- **Decide support from your own visitors, not global averages.** Filter Can I Use by country or your own analytics. Look beyond IE: at one point UC Browser had about 9% global share versus about 4% for IE. Keep a usable baseline even at 98% support. ([4:36](../../videos/jen-simmons/WM_cKHH7bZ0.md) [▶](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=276s)) ([5:06](../../videos/jen-simmons/WM_cKHH7bZ0.md) [▶](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=306s)) ([8:49](../../videos/jen-simmons/7msERxu7ivg.md) [▶](https://www.youtube.com/watch?v=7msERxu7ivg&t=529s)) ([31:18](../../videos/jen-simmons/nn3vYS_msc0.md) [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1878s)) ([6:11](../../videos/refactoring-ui/HTFHoA12MJk.md) [▶](https://www.youtube.com/watch?v=HTFHoA12MJk&t=371s))
- **Check support before you commit.** Compatibility tables can be stale. Safari Technology Preview and even beta inclusion don't guarantee a feature ships. The carousel case shows support gaps can force a JavaScript fallback. ([9:18](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=558s)) ([1:06:20](../../videos/jen-simmons/NACMm72oKCk.md) [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=3980s)) ([6:13](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=373s)) ([3:14](../../videos/refactoring-ui/UPmToW0kqVw.md) [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=194s))
- **Make styling predictable through the cascade, not class order.** Order is base → components → utilities, and cascade layers are resolved before specificity. Reordering class names in HTML changes nothing. ([27:44](../../videos/refactoring-ui/SK27unk2UuI.md) [▶](https://www.youtube.com/watch?v=SK27unk2UuI&t=1664s)) ([56:29](../../videos/refactoring-ui/y4i_CXXWLoQ.md) [▶](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=3389s)) ([5:39](../../videos/refactoring-ui/_CntOc4hBcg.md) [▶](https://www.youtube.com/watch?v=_CntOc4hBcg&t=339s)) ([43:25](../../videos/refactoring-ui/PUYvTrQTm2M.md) [▶](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2605s))

## By guru

### Jen Simmons (Layout Land)
- **contrast-color(): she changed her view.**
  - Feb 2024: she warned not to treat Safari's experimental contrast-color() as a dependable accessibility fix, because its algorithm could pick low-contrast text. ([34:28](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2068s))
  - Jun 2025: she presents it as a way to auto-pick black or white text against variable-driven backgrounds. ([4:03](../../videos/jen-simmons/NACMm72oKCk.md) [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=243s))
- **Prefer native controls, enhanced progressively (2024–2025).**
  - Use built-in HTML controls over custom replacements. ([40:32](../../videos/jen-simmons/NACMm72oKCk.md) [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2432s))
  - Add the `switch` attribute to a checkbox; unsupported browsers keep a plain checkbox. ([39:32](../../videos/jen-simmons/NACMm72oKCk.md) [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2372s)) ([47:21](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2841s))
  - Treat `appearance: base` as a future opt-in, not a production reset. ([42:04](../../videos/jen-simmons/NACMm72oKCk.md) [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2524s))
- **Plan from release notes, not previews (2024–2025).** Plan from Safari *beta* release notes, not Technology Preview. Even beta features can be pulled: the iOS fullscreen API was dropped from 17.2. ([1:06:20](../../videos/jen-simmons/NACMm72oKCk.md) [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=3980s)) ([6:13](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=373s))
- **Don't wait years for new features if a safe fallback exists (Jan 2024).**
  - Separate developer-only conveniences from optional polish. Unsupported nesting or cascade layers would need duplicate stylesheets; polish can simply be missing. ([27:12](../../videos/jen-simmons/nn3vYS_msc0.md) [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1632s)) ([29:14](../../videos/jen-simmons/nn3vYS_msc0.md) [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1754s))
  - Put an old-unit value before a new-unit declaration. ([30:46](../../videos/jen-simmons/nn3vYS_msc0.md) [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1846s))
  - Use `@supports not` to keep manual font-size corrections only in browsers without the new font-size-adjust syntax. ([1:09:29](../../videos/jen-simmons/nn3vYS_msc0.md) [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=4169s))
- **Verify support and report problems in the right place (Feb 2024).**
  - Check surprising support gaps yourself; compatibility tables can lag. ([9:18](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=558s))
  - File browser defects at bugs.webkit.org and broken sites at webcompat.com. ([18:33](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1113s))
- **Redefine "support" (2020).**
  - Browser support is a commitment to test and fix, not control over which browsers people use. ([33:28](../../videos/jen-simmons/zb8sFmGUbOw.md) [▶](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2008s))
  - Allow differences in font rendering, color and display density. ([50:08](../../videos/jen-simmons/zb8sFmGUbOw.md) [▶](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=3008s))
  - Add pixel-dimension `width`/`height` attributes to images. Older browsers just keep their old shifting. Pair any CSS `width: 100%` with `height: auto`. ([1:01](../../videos/jen-simmons/YM3KszYmn58.md) [▶](https://www.youtube.com/watch?v=YM3KszYmn58&t=61s)) ([9:13](../../videos/jen-simmons/YM3KszYmn58.md) [▶](https://www.youtube.com/watch?v=YM3KszYmn58&t=553s)) ([10:45](../../videos/jen-simmons/YM3KszYmn58.md) [▶](https://www.youtube.com/watch?v=YM3KszYmn58&t=645s))
- **Test fallbacks cheaply and keep them (2018).**
  - Toggle properties in devtools, or misspell `grid` in the query to view the fallback. ([7:44](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=464s)) ([7:42](../../videos/jen-simmons/dQHtT47eH0M.md) [▶](https://www.youtube.com/watch?v=dQHtT47eH0M&t=462s))
  - Test partial-support mixes too, such as viewport units without Flexbox. ([4:04](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=244s)) ([13:19](../../videos/jen-simmons/PZPPwxumEzs.md) [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=799s))
  - Leave fallback lines in place permanently. ([6:39](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=399s))
  - A Grid fallback can be as small as 16 lines. ([7:11](../../videos/jen-simmons/T8uxmUQZsck.md) [▶](https://www.youtube.com/watch?v=T8uxmUQZsck&t=431s))
- **Read compatibility data carefully (2016–2018).**
  - Expand Can I Use's hidden browsers and read its footnotes. ([1:36](../../videos/jen-simmons/WM_cKHH7bZ0.md) [▶](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=96s)) ([6:12](../../videos/jen-simmons/PZPPwxumEzs.md) [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=372s))
  - Use MDN for value-level detail. ([6:38](../../videos/jen-simmons/WM_cKHH7bZ0.md) [▶](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=398s))
  - Don't polyfill Grid just to make every browser match. ([37:34](../../videos/jen-simmons/HjMQ8b9S4iU.md) [▶](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=2254s))

### Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)
- **Check typography choices on the real content (Mar 2026).**
  - Compare `text-pretty` and `text-balance` on the actual copy. ([50:30](../../videos/refactoring-ui/lkKGQVHrXzE.md) [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3030s))
  - Set `ch`-based max widths (they settled on 40ch) on the element whose font defines the width. ([26:36](../../videos/refactoring-ui/lkKGQVHrXzE.md) [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1596s)) ([30:12](../../videos/refactoring-ui/lkKGQVHrXzE.md) [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1812s))
- **Test older browsers even if your framework doesn't target them (Apr 2025).** Tailwind v4.0 left controls effectively invisible on Safari 15. v4.1 restored backgrounds and colors there and kept the visual extras for newer browsers. ([6:11](../../videos/refactoring-ui/HTFHoA12MJk.md) [▶](https://www.youtube.com/watch?v=HTFHoA12MJk&t=371s)) ([7:12](../../videos/refactoring-ui/HTFHoA12MJk.md) [▶](https://www.youtube.com/watch?v=HTFHoA12MJk&t=432s))
- **Expect modern features to degrade (Nov 2024).**
  - A `starting:` fade simply shows the element immediately in unsupported browsers. ([42:36](../../videos/refactoring-ui/vhcntygYBsI.md) [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=2556s))
  - Wide-gamut colors render as approximations on ordinary displays. ([17:24](../../videos/refactoring-ui/vhcntygYBsI.md) [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=1044s))
  - Declare `color-scheme` in CSS, not only the meta tag. Tailwind's `light-dark()` compatibility processing (Lightning CSS) depends on it. ([40:01](../../videos/refactoring-ui/vhcntygYBsI.md) [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=2401s)) ([41:33](../../videos/refactoring-ui/vhcntygYBsI.md) [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=2493s))
- **Debug cascade layers before specificity (Sep 2024).** Utilities beat base-layer rules regardless of selector strength. ([56:29](../../videos/refactoring-ui/y4i_CXXWLoQ.md) [▶](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=3389s)) ([11:41](../../videos/refactoring-ui/y4i_CXXWLoQ.md) [▶](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=701s))
- **Verify browser support before choosing a technique.**
  - 2024: they chose JavaScript for a carousel because CSS scroll animations lacked coverage. ([3:14](../../videos/refactoring-ui/UPmToW0kqVw.md) [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=194s))
  - 2021: they kept `space-x` instead of flex `gap` because of older Safari. In 2020 they had said gap is better once target browsers support it. ([22:18](../../videos/refactoring-ui/qKRq-tFixWE.md) [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1338s)) ([59:10](../../videos/refactoring-ui/v_1casra9g4.md) [▶](https://www.youtube.com/watch?v=v_1casra9g4&t=3550s))
- **Use a supports-gated fallback for visual effects (Jun 2022).** Cards stay 75% opaque, and drop to 25% only when backdrop-filter is confirmed. ([27:40](../../videos/refactoring-ui/nOQyWbPO2Ds.md) [▶](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1660s))
- **Font setup moved from the JS config into CSS.**
  - 2021: extend the JS config, spreading the default mono stack. ([5:37](../../videos/refactoring-ui/sOnBG2wUm1s.md) [▶](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=337s))
  - 2023 onward: write `@font-face` and theme fonts directly in one CSS entry point. ([57:15](../../videos/refactoring-ui/CLkxRnRQtDE.md) [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=3435s)) ([8:11](../../videos/refactoring-ui/vhcntygYBsI.md) [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=491s)) ([38:00](../../videos/refactoring-ui/y4i_CXXWLoQ.md) [▶](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=2280s))
- **Check cross-browser rendering details yourself.**
  - Autoprefixer, not Tailwind, adds vendor prefixes. ([2:04](../../videos/refactoring-ui/21HuwjmuS7A.md) [▶](https://www.youtube.com/watch?v=21HuwjmuS7A&t=124s)) ([5:40](../../videos/refactoring-ui/qYgogv4R8zg.md) [▶](https://www.youtube.com/watch?v=qYgogv4R8zg&t=340s))
  - Native selects ignore shared utilities and vary by browser. ([3:37](../../videos/refactoring-ui/pONeWAzDsQg.md) [▶](https://www.youtube.com/watch?v=pONeWAzDsQg&t=217s))
  - Retest nested scrolling in Firefox. ([15:48](../../videos/refactoring-ui/DXJFp-wRF4M.md) [▶](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=948s))
  - Check browser zoom before chasing hairline seams. ([1:44:25](../../videos/refactoring-ui/oQhVNja7Trw.md) [▶](https://www.youtube.com/watch?v=oQhVNja7Trw&t=6265s))
  - Figma blur values can differ from CSS by about 2×. ([38:17](../../videos/refactoring-ui/0EAEbDq9xS8.md) [▶](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=2297s))

### Michal Malewicz
- **Give AI written styling rules (Oct 2026).** Document component CSS rules and maintenance instructions in Markdown so AI-generated interfaces stay consistent. ([3:37](../../videos/michal-malewicz/ZNlVjEpAt3c.md) [▶](https://www.youtube.com/watch?v=ZNlVjEpAt3c&t=217s))
- **Learn enough HTML/CSS to direct AI precisely (Mar 2026).** ([2:03](../../videos/michal-malewicz/-xKgBgGOAqs.md) [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=123s))
- **Tune visually, then hand AI exact values (Mar 2026).**
  - Experiment in browser Inspect, then give AI the resulting CSS values. ([7:35](../../videos/michal-malewicz/-xKgBgGOAqs.md) [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=455s))
  - Use inline styles temporarily for 1px tweaks. ([8:05](../../videos/michal-malewicz/-xKgBgGOAqs.md) [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=485s))
- **Clean up after the tweaks (Mar 2026).** Have AI split CSS and JS into organized files, then check the cleanup yourself. ([8:35](../../videos/michal-malewicz/-xKgBgGOAqs.md) [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=515s))
- **Design gradients that code can reproduce (Jan 2022).** Keep gradient handles inside the element. ([1:01](../../videos/michal-malewicz/DPM_pOmWrVk.md) [▶](https://www.youtube.com/watch?v=DPM_pOmWrVk&t=61s))

### Talia Wolf (GetUplift)
- **Find weak browser segments that matter (Mar 2019).** Compare conversion by browser plus operating system, and prioritize weak combinations with real traffic. Safari on iOS was one client's biggest segment. ([32:02](../../videos/talia-wolf/mL2XtQJMGvM.md) [▶](https://www.youtube.com/watch?v=mL2XtQJMGvM&t=1922s))
- **Check tracking before blaming a browser (Mar 2019).** Add a Tag Manager conversion linker when Safari under-reports Google Ads conversions. ([19:52](../../videos/talia-wolf/mL2XtQJMGvM.md) [▶](https://www.youtube.com/watch?v=mL2XtQJMGvM&t=1192s))
- **Drill down to versions (Dec 2017).** Go from browser to version, then either support the important versions or warn affected visitors. ([34:03](../../videos/talia-wolf/PhNvxng7J_w.md) [▶](https://www.youtube.com/watch?v=PhNvxng7J_w&t=2043s))

### Vitaly Friedman (Smashing Magazine)
- **Build components in layers (Nov 2018).** Order: accessibility, then performance, then responsive styling, then animation. Removing the top layers should leave usable content. ([54:09](../../videos/vitaly-friedman/hdC7NRKXBpI.md) [▶](https://www.youtube.com/watch?v=hdC7NRKXBpI&t=3249s))
- **Start simple, add richer controls when they fit (Oct 2015).** Begin with a basic selector, and load an interactive map only when there is room to use it. ([34:14](../../videos/vitaly-friedman/_sBWeX3u-Vw.md) [▶](https://www.youtube.com/watch?v=_sBWeX3u-Vw&t=2054s))

## Where they disagree
- **CSS enhancement vs. JavaScript fallback.**
  - Jen says to ship new CSS with a fallback rather than polyfill or wait. ([27:12](../../videos/jen-simmons/nn3vYS_msc0.md) [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1632s)) ([37:34](../../videos/jen-simmons/HjMQ8b9S4iU.md) [▶](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=2254s))
  - Steve and Adam sometimes avoid the feature when support is thin: JavaScript for a carousel, `space-x` instead of `gap`. ([3:14](../../videos/refactoring-ui/UPmToW0kqVw.md) [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=194s)) ([22:18](../../videos/refactoring-ui/qKRq-tFixWE.md) [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1338s))
- **Native controls vs. restyled controls.**
  - Jen favors built-in controls and waits for standardized styling hooks. ([40:32](../../videos/jen-simmons/NACMm72oKCk.md) [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2432s)) ([42:04](../../videos/jen-simmons/NACMm72oKCk.md) [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2524s))
  - Steve and Adam strip native select styling and rebuild the arrow with a form-reset plugin. ([4:08](../../videos/refactoring-ui/pONeWAzDsQg.md) [▶](https://www.youtube.com/watch?v=pONeWAzDsQg&t=248s)) ([6:44](../../videos/refactoring-ui/pONeWAzDsQg.md) [▶](https://www.youtube.com/watch?v=pONeWAzDsQg&t=404s))
- **Where styling lives.**
  - Jen frames HTML, CSS and JS as separate concerns, with organization chosen to fit the team. ([16:05](../../videos/jen-simmons/jBwBACbRuGY.md) [▶](https://www.youtube.com/watch?v=jBwBACbRuGY&t=965s)) ([29:51](../../videos/jen-simmons/zb8sFmGUbOw.md) [▶](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=1791s))
  - Steve and Adam keep ordinary component styling in the markup as utilities. ([15:38](../../videos/refactoring-ui/D84pmKtQB3w.md) [▶](https://www.youtube.com/watch?v=D84pmKtQB3w&t=938s)) ([49:11](../../videos/refactoring-ui/18I7bYe-e3o.md) [▶](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2951s))

## Cases
- **Tailwind v4.0 on Safari 15.** Buttons lost backgrounds and colors on Safari 15. v4.1 restored usable controls without flattening the design for newer browsers. ([6:11](../../videos/refactoring-ui/HTFHoA12MJk.md) [▶](https://www.youtube.com/watch?v=HTFHoA12MJk&t=371s)) ([7:12](../../videos/refactoring-ui/HTFHoA12MJk.md) [▶](https://www.youtube.com/watch?v=HTFHoA12MJk&t=432s))
- **Translucent cards.** Cards fall back to 75% opacity and go to 25% only under a backdrop-filter `@supports` check, so text stays readable. ([27:40](../../videos/refactoring-ui/nOQyWbPO2Ds.md) [▶](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1660s))
- **Hero header in three tiers.**
  - `min-height: 500px` before `100vh` keeps the header tall where vh isn't supported. ([3:02](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=182s))
  - Symmetric 2em padding handles browsers that have vh but no Flexbox. ([5:06](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=306s))
  - One stylesheet gave modern browsers, IE9 and IE6–8/Opera Mini three good results. ([6:07](../../videos/jen-simmons/0X6zrW2QW8Q.md) [▶](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=367s))
- **Drop cap.** Ungated color, weight and margin left a small, ugly first letter when `initial-letter` failed. Moving them into `@supports` fixed it. ([17:24](../../videos/jen-simmons/PZPPwxumEzs.md) [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1044s)) ([2:35](../../videos/jen-simmons/T8uxmUQZsck.md) [▶](https://www.youtube.com/watch?v=T8uxmUQZsck&t=155s))
- **Podcast guest photo.** A circular CSS Shapes wrap falls back to rectangular wrapping with no extra work. ([case](../../cases/jen-simmons/jreccgYLfx8-web-design-podcast-website-2.md), [17:23](../../videos/jen-simmons/jreccgYLfx8.md) [▶](https://www.youtube.com/watch?v=jreccgYLfx8&t=1043s)) ([9:16](../../videos/jen-simmons/LZsEzjsOUZI.md) [▶](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=556s))
- **Safari 17.2 fullscreen API.** The iOS fullscreen API appeared in beta notes but was pulled from 17.2 before release. ([6:13](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=373s))
- **Carousel animation.** CSS scroll animations lacked browser coverage, so the carousel was built in JavaScript. ([3:14](../../videos/refactoring-ui/UPmToW0kqVw.md) [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=194s))
- **Safari on iOS client.** The largest-traffic weak segment was fixed first, because it carried the most revenue potential. ([32:02](../../videos/talia-wolf/mL2XtQJMGvM.md) [▶](https://www.youtube.com/watch?v=mL2XtQJMGvM&t=1922s))
- **Image space reservation.** HTML `width`/`height` attributes stop layout shift in supporting browsers and change nothing elsewhere. ([1:01](../../videos/jen-simmons/YM3KszYmn58.md) [▶](https://www.youtube.com/watch?v=YM3KszYmn58&t=61s)) ([9:13](../../videos/jen-simmons/YM3KszYmn58.md) [▶](https://www.youtube.com/watch?v=YM3KszYmn58&t=553s))
