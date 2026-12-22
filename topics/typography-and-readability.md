---
topic: typography-and-readability
gurus: [michal-malewicz, talia-wolf, refactoring-ui, jen-simmons, vitaly-friedman]
built: 2026-12-22
---

# Choose readable typography

Use fonts and headings that make interface text comfortable to read and scan. · [[cards/michal-malewicz|Michal Malewicz]] · [[cards/talia-wolf|Talia Wolf (GetUplift)]] · [[cards/refactoring-ui|Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)]] · [[cards/jen-simmons|Jen Simmons (Layout Land)]] · [[cards/vitaly-friedman|Vitaly Friedman (Smashing Magazine)]]

## December 2026 update

- **Michal Malewicz** · Step 4 (Typography): Move off the ubiquitous default font pairing and pick deliberate typefaces suited to the product's content (such as clean aligned tabular numerals for dates/invoices). ([[videos/michal-malewicz/nX3S6_wGu_Q|8:11]] [▶](https://www.youtube.com/watch?v=nX3S6_wGu_Q&t=491s))

## In short
- **Keep the type system small.** Use one typeface (optionally one display face for the main title only), about 3–4 sizes and about 3 weights. Pick sizes from a predefined scale instead of choosing each one by hand. ([[videos/michal-malewicz/Kqg3vN1ms2E|3:43:10]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=13390s)) ([[videos/michal-malewicz/mJ1l0loj8aU|7:14]] [▶](https://www.youtube.com/watch?v=mJ1l0loj8aU&t=434s)) ([[videos/michal-malewicz/B9SuB7o8lIc|2:36]] [▶](https://www.youtube.com/watch?v=B9SuB7o8lIc&t=156s)) ([[videos/michal-malewicz/MpHWVoeTntc|9:15]] [▶](https://www.youtube.com/watch?v=MpHWVoeTntc&t=555s)) ([[videos/refactoring-ui/5tzS5IGNUvk|56:06]] [▶](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=3366s)) ([[videos/refactoring-ui/EjEYTRD-W-M|15:50]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=950s))
- **Readable minimums.** Body text should be 14–16 px. Never go below 12 px, with narrow exceptions for 10 px tab labels and badge counts. Avoid thin weights. Mobile form inputs must be 16 px, or iOS zooms in on focus. ([[videos/michal-malewicz/ThmHV38Ecqk|8:16]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=496s)) ([[videos/michal-malewicz/ThmHV38Ecqk|4:12:02]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=15122s)) ([[videos/michal-malewicz/ThmHV38Ecqk|1:33:18]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=5598s)) ([[videos/refactoring-ui/7lf6dwipRYg|46:47]] [▶](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2807s)) ([[videos/talia-wolf/QISuUorbL_o|3:04]] [▶](https://www.youtube.com/watch?v=QISuUorbL_o&t=184s)) ([[videos/refactoring-ui/qKRq-tFixWE|24:53]] [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1493s)) ([[videos/refactoring-ui/ert-VyDRFtY|29:15]] [▶](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1755s))
- **Build hierarchy with size, then weight and color.**
  - Make headline and supporting copy visibly different.
  - Make values louder than their labels.
  - Make secondary text lighter but still accessible.
  - On colored backgrounds, use a tint of that background color, not neutral gray.

  ([[videos/michal-malewicz/P2_8dTsno1s|4:07]] [▶](https://www.youtube.com/watch?v=P2_8dTsno1s&t=247s)) ([[videos/michal-malewicz/Za-7ZSUR7GI|35:14]] [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=2114s)) ([[videos/refactoring-ui/EjEYTRD-W-M|14:48]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=888s)) ([[videos/refactoring-ui/7lf6dwipRYg|1:03:42]] [▶](https://www.youtube.com/watch?v=7lf6dwipRYg&t=3822s)) ([[videos/michal-malewicz/ThmHV38Ecqk|2:53:30]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=10410s)) ([[videos/refactoring-ui/hlI6xGfBjkQ|9:39]] [▶](https://www.youtube.com/watch?v=hlI6xGfBjkQ&t=579s)) ([[videos/refactoring-ui/VfRE0ah3NxE|14:20]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=860s)) ([[videos/refactoring-ui/UvF56fPGVt4|8:44]] [▶](https://www.youtube.com/watch?v=UvF56fPGVt4&t=524s))
- **Limit line length.** Aim for about 65–80 characters (Malewicz: about 12 words or fewer). Size `ch`-based widths from the element's own font. Left-align any block longer than about 3 lines. ([[videos/refactoring-ui/SK27unk2UuI|2:35]] [▶](https://www.youtube.com/watch?v=SK27unk2UuI&t=155s)) ([[videos/refactoring-ui/RC9cYdbQ-_c|1:33]] [▶](https://www.youtube.com/watch?v=RC9cYdbQ-_c&t=93s)) ([[videos/michal-malewicz/uDvi4Qxj3I4|7:14]] [▶](https://www.youtube.com/watch?v=uDvi4Qxj3I4&t=434s)) ([[videos/refactoring-ui/lkKGQVHrXzE|26:36]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1596s)) ([[videos/refactoring-ui/lkKGQVHrXzE|30:12]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1812s)) ([[videos/michal-malewicz/P2_8dTsno1s|6:11]] [▶](https://www.youtube.com/watch?v=P2_8dTsno1s&t=371s)) ([[videos/refactoring-ui/hlI6xGfBjkQ|17:22]] [▶](https://www.youtube.com/watch?v=hlI6xGfBjkQ&t=1042s))
- **Recheck everything after a font swap.** The same nominal size and weight render differently across typefaces. Also check wrapping on real copy, at every breakpoint, and on real devices. ([[videos/refactoring-ui/hlI6xGfBjkQ|7:37]] [▶](https://www.youtube.com/watch?v=hlI6xGfBjkQ&t=457s)) ([[videos/refactoring-ui/EjEYTRD-W-M|44:23]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=2663s)) ([[videos/refactoring-ui/5tzS5IGNUvk|19:12]] [▶](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=1152s)) ([[videos/refactoring-ui/lkKGQVHrXzE|50:30]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3030s)) ([[videos/michal-malewicz/-xKgBgGOAqs|7:35]] [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=455s)) ([[videos/michal-malewicz/q8yUIbRiNRc|9:46]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=586s)) ([[videos/jen-simmons/IoC-4GpBaiA|50:57]] [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=3057s))
- **Check contrast in context.** Test the actual text/background pairs, with small and large text checked separately. Size and weight change what counts as readable. ([[videos/michal-malewicz/N-34Q9mhwvs|2:44:47]] [▶](https://www.youtube.com/watch?v=N-34Q9mhwvs&t=9887s)) ([[videos/michal-malewicz/iKUJ0onre6A|2:39]] [▶](https://www.youtube.com/watch?v=iKUJ0onre6A&t=159s)) ([[videos/jen-simmons/NACMm72oKCk|10:13]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=613s)) ([[videos/refactoring-ui/EjEYTRD-W-M|23:30]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1410s))

## By guru

### Michal Malewicz
- **AI-generated defaults (Nov 2026).** He calls these out by name:
  - Inter at 400/500/700. Try 300/600/900 instead.
  - Original UI Inter scaled up to a 64 px headline. Use Inter Display or Inter Variable.
  - Heavy negative tracking applied by default. Tune tracking to the actual size.

  He also suggests a paid typeface when it fits the brand better than the common default. ([[videos/michal-malewicz/uJ3KtEEM66I|7:48]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=468s)) ([[videos/michal-malewicz/uJ3KtEEM66I|7:48]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=468s)) ([[videos/michal-malewicz/uJ3KtEEM66I|8:18]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=498s)) ([[videos/michal-malewicz/uJ3KtEEM66I|8:48]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=528s))
- **Hierarchy and alignment (Nov 2026).** Headline and supporting copy need clearly different emphasis. Don't center text blocks longer than 3 lines. This tightens his Sep 2025 rule, which allowed centering up to 4–5 lines. ([[videos/michal-malewicz/P2_8dTsno1s|4:07]] [▶](https://www.youtube.com/watch?v=P2_8dTsno1s&t=247s)) ([[videos/michal-malewicz/P2_8dTsno1s|6:11]] [▶](https://www.youtube.com/watch?v=P2_8dTsno1s&t=371s)) ([[videos/michal-malewicz/ThmHV38Ecqk|3:46:28]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=13588s))
- **Data and tables (2026).**
  - Bold what the user's task needs, such as revenue amounts or the primary identifier. Quiet the secondary fields. ([[videos/michal-malewicz/w2mNSOWiZbU|2:50:19]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=10219s)) ([[videos/michal-malewicz/w2mNSOWiZbU|4:22:17]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=15737s))
  - In proof points, emphasize the number itself, not the "+" or suffix. ([[videos/michal-malewicz/3BvDDjmzYY8|3:09]] [▶](https://www.youtube.com/watch?v=3BvDDjmzYY8&t=189s))
  - Alternating row fills: in Feb 2026 he recommended subtle fills (brightness 100 to 97, plus a hint of brand hue). By Sep 2026 he called fills and dividers optional when whitespace already separates rows. ([[videos/michal-malewicz/_PJLefMZwko|44:43]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=2683s)) ([[videos/michal-malewicz/w2mNSOWiZbU|2:52:53]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=10373s))
- **Restraint (consistent since 2022).** Use one typeface, about 3 sizes and about 3 weights. A contrasting display face is acceptable only for the main title. When cleaning up a screen, simplify the type first, then rework spacing around it. ([[videos/michal-malewicz/Kqg3vN1ms2E|3:43:10]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=13390s)) ([[videos/michal-malewicz/mJ1l0loj8aU|7:14]] [▶](https://www.youtube.com/watch?v=mJ1l0loj8aU&t=434s)) ([[videos/michal-malewicz/nS1UrJnncWc|2:04]] [▶](https://www.youtube.com/watch?v=nS1UrJnncWc&t=124s)) ([[videos/michal-malewicz/MpHWVoeTntc|4:10]] [▶](https://www.youtube.com/watch?v=MpHWVoeTntc&t=250s)) ([[videos/michal-malewicz/B9SuB7o8lIc|2:36]] [▶](https://www.youtube.com/watch?v=B9SuB7o8lIc&t=156s))
- **Sizing rules.**
  - Body text: 14–16 pt. Most UI text: 12–24 pt. Reserve 32–40 pt for key information.
  - Mobile body text: at least 14 pt, 16 pt when there is room.
  - Button labels: at least 16 pt, at roughly one-third of the button's height.
  - Avoid thin or light weights.

  ([[videos/michal-malewicz/ThmHV38Ecqk|8:16]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=496s)) ([[videos/michal-malewicz/FBDVzr0peO4|3:45:00]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=13500s)) ([[videos/michal-malewicz/FBDVzr0peO4|3:39:52]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=13192s)) ([[videos/michal-malewicz/ThmHV38Ecqk|4:12:02]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=15122s))
- **Line height and line length.**
  - On Sep 2, 2025 he suggested 1.3–1.4× font size (14 pt text at about 20 pt line height).
  - On Sep 29, 2025 he used the golden ratio, 1.618× rounded. Treat both as starting points.
  - Line spacing inside a block should be smaller than the gaps between blocks.
  - Keep body lines at about 12 words or fewer.

  ([[videos/michal-malewicz/ThmHV38Ecqk|2:48:22]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=10102s)) ([[videos/michal-malewicz/FBDVzr0peO4|3:53:10]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=13990s)) ([[videos/michal-malewicz/ThmHV38Ecqk|2:03:26]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=7406s)) ([[videos/michal-malewicz/uDvi4Qxj3I4|7:14]] [▶](https://www.youtube.com/watch?v=uDvi4Qxj3I4&t=434s))
- **Responsive type.** Choose sizes and line breaks yourself at each breakpoint rather than letting AI decide. On mobile, rewrite the copy shorter instead of shrinking the text. Test on real Android and iOS phones, at night and in bright sun. ([[videos/michal-malewicz/-xKgBgGOAqs|7:35]] [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=455s)) ([[videos/michal-malewicz/q8yUIbRiNRc|6:12]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=372s)) ([[videos/michal-malewicz/wPECbPCVHgA|1:08:23]] [▶](https://www.youtube.com/watch?v=wPECbPCVHgA&t=4103s)) ([[videos/michal-malewicz/q8yUIbRiNRc|9:46]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=586s))
- **Process.** "Type-frame" first: real copy at real sizes before any graphics. Fix things in passes: spacing, then color and contrast, then typography. Manually inspect AI output for inconsistent wrapping, cramped text and near-white-on-white text. ([[videos/michal-malewicz/FXht-QOFCck|6:43]] [▶](https://www.youtube.com/watch?v=FXht-QOFCck&t=403s)) ([[videos/michal-malewicz/nWbBZPjev_0|3:34]] [▶](https://www.youtube.com/watch?v=nWbBZPjev_0&t=214s)) ([[videos/michal-malewicz/MpHWVoeTntc|8:45]] [▶](https://www.youtube.com/watch?v=MpHWVoeTntc&t=525s)) ([[videos/michal-malewicz/qEwzCPGt9BQ|3:04]] [▶](https://www.youtube.com/watch?v=qEwzCPGt9BQ&t=184s)) ([[videos/michal-malewicz/foIzSN_xOXo|2:02]] [▶](https://www.youtube.com/watch?v=foIzSN_xOXo&t=122s)) ([[videos/michal-malewicz/vUuOlCjP8VY|10:15]] [▶](https://www.youtube.com/watch?v=vUuOlCjP8VY&t=615s))

### Steve Schoger and Adam Wathan (Refactoring UI)
- **Dark dashboards (Apr 2026).**
  - Try regular-weight metric values instead of bold.
  - Set monospace at 11 px beside 12 px regular text, since monospace looks larger.
  - Use smaller text inside badges.
  - Avoid all-caps for routine labels.

  The all-caps point reverses their 2019 and 2022 advice to style supporting table headings as small, bold, uppercase labels. ([[videos/refactoring-ui/lQCWuOT5ENQ|26:01]] [▶](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1561s)) ([[videos/refactoring-ui/lQCWuOT5ENQ|45:50]] [▶](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=2750s)) ([[videos/refactoring-ui/lQCWuOT5ENQ|47:23]] [▶](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=2843s)) ([[videos/refactoring-ui/lQCWuOT5ENQ|24:58]] [▶](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1498s)) ([[videos/refactoring-ui/7Z9rrryIOC4|25:21]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1521s)) ([[videos/refactoring-ui/VfRE0ah3NxE|32:55]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1975s))
- **Variable fonts (Mar 2026).** Load variable Inter with its display styles and font features instead of the agent's default setup. Use in-between weights such as 550. Tighten tracking once headings pass about 24–30 px. ([[videos/refactoring-ui/lkKGQVHrXzE|7:17]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=437s)) ([[videos/refactoring-ui/lkKGQVHrXzE|8:50]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=530s)) ([[videos/refactoring-ui/lkKGQVHrXzE|9:21]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=561s))
- **Line breaks.**
  - 2019–2021: conditional `<br class="hidden lg:inline">` tags.
  - 2023: prefer `text-wrap: balance` over manual breaks.
  - 2026: compare `pretty` and `balance` on the actual copy.

  ([[videos/refactoring-ui/Ff_n_QClipQ|12:53]] [▶](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=773s)) ([[videos/refactoring-ui/xTCx8PNdGD0|21:52]] [▶](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1312s)) ([[videos/refactoring-ui/CLkxRnRQtDE|17:29]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=1049s)) ([[videos/refactoring-ui/lkKGQVHrXzE|50:30]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3030s))
- **Measure.** Aim for 65–75 characters per line. In 2018 they took a guide from about 102 to about 75 characters by narrowing it to about 40rem. Heading blocks work at 35–45ch (they settled on 40ch). ([[videos/refactoring-ui/SK27unk2UuI|2:35]] [▶](https://www.youtube.com/watch?v=SK27unk2UuI&t=155s)) ([[videos/refactoring-ui/RC9cYdbQ-_c|1:33]] [▶](https://www.youtube.com/watch?v=RC9cYdbQ-_c&t=93s)) ([[videos/refactoring-ui/lkKGQVHrXzE|26:36]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1596s))
- **Hierarchy toolkit.**
  - Labels at 14 px medium gray; values at 16 px regular and dark.
  - About three text-color levels.
  - On colored backgrounds, use a tinted secondary color.
  - If small text passes contrast but still reads poorly, add weight before adding size.

  ([[videos/refactoring-ui/7lf6dwipRYg|1:03:42]] [▶](https://www.youtube.com/watch?v=7lf6dwipRYg&t=3822s)) ([[videos/refactoring-ui/EjEYTRD-W-M|18:53]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1133s)) ([[videos/refactoring-ui/VfRE0ah3NxE|14:20]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=860s)) ([[videos/refactoring-ui/EjEYTRD-W-M|23:30]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1410s))
- **Numbers.** Right-align money columns and enable tabular numerals (`tnum`). Use a limited scale (12/14/16/18/20/24/30/36/48) and extend it only when an element genuinely needs another size. ([[videos/refactoring-ui/VfRE0ah3NxE|31:23]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1883s)) ([[videos/refactoring-ui/7Z9rrryIOC4|24:21]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1461s)) ([[videos/refactoring-ui/5tzS5IGNUvk|56:06]] [▶](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=3366s)) ([[videos/refactoring-ui/Y8fufuQOIgY|42:56]] [▶](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=2576s))
- **Sizes and leading.**
  - Nothing below 12 px; one dashboard used 14 px minimum.
  - Start body copy at 16 px with 1.5 line height.
  - Tighten leading on large headings.
  - Mobile inputs at 16 px.

  ([[videos/refactoring-ui/7lf6dwipRYg|46:47]] [▶](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2807s)) ([[videos/refactoring-ui/EjEYTRD-W-M|28:07]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1687s)) ([[videos/refactoring-ui/xTCx8PNdGD0|12:58]] [▶](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=778s)) ([[videos/refactoring-ui/qKRq-tFixWE|24:53]] [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1493s)) ([[videos/refactoring-ui/d-qirQ5QmrI|18:03]] [▶](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1083s))
- **Font choice.** System fonts work well in the app, with a distinctive face for marketing. In 2024 they moved away from reusing Inter everywhere. After any font swap, recheck sizes, weights and wrapping. ([[videos/refactoring-ui/BMHUKij1yUE|15:17]] [▶](https://www.youtube.com/watch?v=BMHUKij1yUE&t=917s)) ([[videos/refactoring-ui/VfRE0ah3NxE|46:11]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=2771s)) ([[videos/refactoring-ui/t1NINqzg1DM|2:34]] [▶](https://www.youtube.com/watch?v=t1NINqzg1DM&t=154s)) ([[videos/refactoring-ui/hlI6xGfBjkQ|7:37]] [▶](https://www.youtube.com/watch?v=hlI6xGfBjkQ&t=457s)) ([[videos/refactoring-ui/EjEYTRD-W-M|44:23]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=2663s))

### Talia Wolf (GetUplift)
- **Mobile (Apr 2026, repeating 2021).** If text looks small, raise it to 14–16 px and add generous spacing. Backgrounds and images must support the copy, not compete with it. ([[videos/talia-wolf/QISuUorbL_o|3:04]] [▶](https://www.youtube.com/watch?v=QISuUorbL_o&t=184s)) ([[videos/talia-wolf/lD-mhSKqzdA|3:32]] [▶](https://www.youtube.com/watch?v=lD-mhSKqzdA&t=212s)) ([[videos/talia-wolf/QISuUorbL_o|2:03]] [▶](https://www.youtube.com/watch?v=QISuUorbL_o&t=123s)) ([[videos/talia-wolf/lD-mhSKqzdA|2:32]] [▶](https://www.youtube.com/watch?v=lD-mhSKqzdA&t=152s))
- **Mobile hero fixes.** Lighten the background image, replace it, or move it above the copy. ([[videos/talia-wolf/QISuUorbL_o|6:07]] [▶](https://www.youtube.com/watch?v=QISuUorbL_o&t=367s)) ([[videos/talia-wolf/lD-mhSKqzdA|6:36]] [▶](https://www.youtube.com/watch?v=lD-mhSKqzdA&t=396s))
- **Headlines (Feb 2026).**
  - Each headline should convey value on its own within the 3–5 seconds a skimmer gives it. She estimates skimmers are 20–25% of readers.
  - Pair it with a subhead that supports a 30–60-second selective read.
  - Headlines must make sense when read out of order.

  ([[videos/talia-wolf/dO6aWa3t2LA|2:04]] [▶](https://www.youtube.com/watch?v=dO6aWa3t2LA&t=124s)) ([[videos/talia-wolf/dO6aWa3t2LA|4:06]] [▶](https://www.youtube.com/watch?v=dO6aWa3t2LA&t=246s)) ([[videos/talia-wolf/dO6aWa3t2LA|6:39]] [▶](https://www.youtube.com/watch?v=dO6aWa3t2LA&t=399s))
- **Proof and imagery.** Make proof points visually prominent. Use imagery that reinforces the adjacent message. ([[videos/talia-wolf/dO6aWa3t2LA|8:13]] [▶](https://www.youtube.com/watch?v=dO6aWa3t2LA&t=493s))
- **Space.** Add breathing room above and beside hero content, even if the page gets longer. ([[videos/talia-wolf/6kbXW3f8IfA|18:57]] [▶](https://www.youtube.com/watch?v=6kbXW3f8IfA&t=1137s))
- **Testing.** Run a five-second test with people unfamiliar with the site to check text over images. Don't cut copy just because "nobody reads"; make it relevant and easy to read first. ([[videos/talia-wolf/3flvbKYAFWA|25:21]] [▶](https://www.youtube.com/watch?v=3flvbKYAFWA&t=1521s)) ([[videos/talia-wolf/3flvbKYAFWA|26:22]] [▶](https://www.youtube.com/watch?v=3flvbKYAFWA&t=1582s))

### Jen Simmons (Layout Land)
- **Contrast.** Judge contrast together with size and weight, and consider APCA. Size and contrast are accessibility basics. White on black is not easier for every reader. ([[videos/jen-simmons/NACMm72oKCk|10:13]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=613s)) ([[videos/jen-simmons/FSRzD_s25Ng|25:25]] [▶](https://www.youtube.com/watch?v=FSRzD_s25Ng&t=1525s)) ([[videos/jen-simmons/FSRzD_s25Ng|26:27]] [▶](https://www.youtube.com/watch?v=FSRzD_s25Ng&t=1587s))
- **Line length.** Constrain it as screens widen. One pattern is an article track bounded at 40ch–65ch, with flexible `fr` spacer tracks that give up space first. ([[videos/jen-simmons/t0b3uBoDkBs|55:34]] [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=3334s)) ([[videos/jen-simmons/Gn3JOE6qMuE|1:02:04]] [▶](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=3724s)) ([[videos/jen-simmons/jreccgYLfx8|1:09]] [▶](https://www.youtube.com/watch?v=jreccgYLfx8&t=69s))
- **Viewport-based type.**
  - 2015: reserve tuned viewport type for predictable text.
  - 2018: combine viewport units with other units via `calc()` so user zoom still works.
  - 2019: demoed a 6vw headline.

  ([[videos/jen-simmons/ZNpn7FBp_9U|41:58]] [▶](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2518s)) ([[videos/jen-simmons/aYgMExb-mlo|19:00]] [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1140s)) ([[videos/jen-simmons/iZsvEg0uWec|27:41]] [▶](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1661s))
- **Rhythm.** Use `lh`/`rlh` units so spacing tracks the line height. ([[videos/jen-simmons/NACMm72oKCk|1:03:46]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=3826s)) ([[videos/jen-simmons/nn3vYS_msc0|1:02:42]] [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=3762s))
- **Resilience.**
  - Match fallback fonts with `font-size-adjust: from-font`.
  - Design for missing fonts and reader mode.
  - Test on real devices.
  - Make final font decisions on the real site, not in a sandbox.

  ([[videos/jen-simmons/nn3vYS_msc0|1:07:56]] [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=4076s)) ([[videos/jen-simmons/jBwBACbRuGY|52:19]] [▶](https://www.youtube.com/watch?v=jBwBACbRuGY&t=3139s)) ([[videos/jen-simmons/IoC-4GpBaiA|50:57]] [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=3057s)) ([[videos/jen-simmons/8rl8QzN_yuU|25:49]] [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1549s))
- **Hierarchy.** Set importance with size, weight and visual strength, not top-left position. ([[videos/jen-simmons/t0b3uBoDkBs|17:33]] [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=1053s)) ([[videos/jen-simmons/Gn3JOE6qMuE|22:35]] [▶](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1355s))
- **Columns.** Use multicolumn layout only for short text. Long columns force readers to scroll down and back up. ([[videos/jen-simmons/kRYrbcGWjzU|24:44]] [▶](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1484s)) ([[videos/jen-simmons/iZsvEg0uWec|34:16]] [▶](https://www.youtube.com/watch?v=iZsvEg0uWec&t=2056s))

### Vitaly Friedman (Smashing Magazine)
- His only material here: in dense tables, highlight the selected row or column so readers keep their place. ([[videos/vitaly-friedman/_sBWeX3u-Vw|21:56]] [▶](https://www.youtube.com/watch?v=_sBWeX3u-Vw&t=1316s))

## Where they disagree

- **Heading tracking.** Schoger tightens tracking on headings above about 24–30 px ([[videos/refactoring-ui/lkKGQVHrXzE|9:21]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=561s)) ([[videos/refactoring-ui/GLPD1z1ZIAw|10:41]] [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=641s)). Malewicz warns that heavy negative tracking applied by default makes AI headlines over-condensed; tune it to the real size ([[videos/michal-malewicz/uJ3KtEEM66I|7:48]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=468s)).
- **Line breaks.** Malewicz sets explicit breaks per breakpoint by hand ([[videos/michal-malewicz/-xKgBgGOAqs|7:35]] [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=455s)). Schoger moved from manual `<br>` tags to `text-wrap: balance` in 2023 ([[videos/refactoring-ui/xTCx8PNdGD0|21:52]] [▶](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1312s)) ([[videos/refactoring-ui/CLkxRnRQtDE|17:29]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=1049s)), though by 2026 he again controls breaks deliberately ([[videos/refactoring-ui/lkKGQVHrXzE|11:58]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=718s)).
- **Emphasizing metrics.** Malewicz bolds the important amounts ([[videos/michal-malewicz/w2mNSOWiZbU|2:50:19]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=10219s)) ([[videos/michal-malewicz/3BvDDjmzYY8|3:09]] [▶](https://www.youtube.com/watch?v=3BvDDjmzYY8&t=189s)). Schoger found bold metrics clunky on a dark dashboard and switched to regular weight ([[videos/refactoring-ui/lQCWuOT5ENQ|26:01]] [▶](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1561s)).
- **Inter and system fonts.** Schoger long recommended system fonts for app UI ([[videos/refactoring-ui/BMHUKij1yUE|15:17]] [▶](https://www.youtube.com/watch?v=BMHUKij1yUE&t=917s)) ([[videos/refactoring-ui/VfRE0ah3NxE|46:11]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=2771s)). Malewicz now treats default Inter as an AI-generic signal and suggests other weights or a paid face ([[videos/michal-malewicz/uJ3KtEEM66I|7:48]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=468s)) ([[videos/michal-malewicz/uJ3KtEEM66I|8:48]] [▶](https://www.youtube.com/watch?v=uJ3KtEEM66I&t=528s)). Schoger also stopped using Inter everywhere in 2024 ([[videos/refactoring-ui/t1NINqzg1DM|2:34]] [▶](https://www.youtube.com/watch?v=t1NINqzg1DM&t=154s)).
- **Fluid headline size.** Schoger uses viewport units capped with `min()` ([[videos/refactoring-ui/CLkxRnRQtDE|14:53]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=893s)). Simmons cautions that viewport-only sizes can break user text scaling ([[videos/jen-simmons/aYgMExb-mlo|19:00]] [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1140s)).
- **Headline completeness.** Talia wants headlines that deliver value on their own ([[videos/talia-wolf/dO6aWa3t2LA|2:04]] [▶](https://www.youtube.com/watch?v=dO6aWa3t2LA&t=124s)). Her 2017 guest, Joanna Wiebe, argued for withholding the payoff to keep people reading ([[videos/talia-wolf/f337Kp1tKTE|33:54]] [▶](https://www.youtube.com/watch?v=f337Kp1tKTE&t=2034s)).

## Cases

- **Tuple pairing guide.** Lines ran about 102 characters. The fix was a narrowed, centered column (about 75 characters), darker headings than body text, and more space above section headings than below. ([[videos/refactoring-ui/SK27unk2UuI|2:35]] [▶](https://www.youtube.com/watch?v=SK27unk2UuI&t=155s)) ([[cases/refactoring-ui/SK27unk2UuI-tuple-s-educational-pairing-guide-website-1|case]], [[videos/refactoring-ui/SK27unk2UuI|2:03]] [▶](https://www.youtube.com/watch?v=SK27unk2UuI&t=123s))
- **Agency founder's homepage.** Long text spanned about 950 px. It moved into a centered prose column while the image grid stayed wide. ([[cases/refactoring-ui/PUYvTrQTm2M-personal-website-of-a-design-and-development-agenc-1|case]], [[videos/refactoring-ui/PUYvTrQTm2M|55:49]] [▶](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=3349s))
- **PowerUp Toys.** Copy over the hero image broke on mobile, so the image moved above the copy. ([[cases/talia-wolf/QISuUorbL_o-toy-company-2|case]], [[videos/talia-wolf/QISuUorbL_o|6:37]] [▶](https://www.youtube.com/watch?v=QISuUorbL_o&t=397s)) ([[cases/talia-wolf/lD-mhSKqzdA-powerup-toys-2|case]], [[videos/talia-wolf/lD-mhSKqzdA|7:37]] [▶](https://www.youtube.com/watch?v=lD-mhSKqzdA&t=457s))
- **Gumroad mobile.** Bold, high-contrast type and thick outlines make sales statistics readable at a glance. ([[cases/michal-malewicz/yImWkiVB5fs-digital-product-sales-platform-2|case]], [[videos/michal-malewicz/yImWkiVB5fs|7:41]] [▶](https://www.youtube.com/watch?v=yImWkiVB5fs&t=461s))
- **Google transactional email.** Fixes: a consistent type scale, a real title, subtle button shadows, and uniform icon sizes. ([[cases/michal-malewicz/Za-7ZSUR7GI-google-transactional-email-1|case]], [[videos/michal-malewicz/Za-7ZSUR7GI|10:46]] [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=646s))
- **FX Pro (AI design).** An unnecessarily heavy multiline headline and competing buttons; he rated it 4/10. ([[cases/michal-malewicz/3BvDDjmzYY8-fx-pro-a-trading-business-2|case]], [[videos/michal-malewicz/3BvDDjmzYY8|4:42]] [▶](https://www.youtube.com/watch?v=3BvDDjmzYY8&t=282s))
- **The Verge redesign.** Extreme retro typography; he claims it lost about 1M users in the first month. ([[cases/michal-malewicz/WJvmUKCYlN0-technology-news-publication-1|case]], [[videos/michal-malewicz/WJvmUKCYlN0|7:10]] [▶](https://www.youtube.com/watch?v=WJvmUKCYlN0&t=430s))
- **Apple Liquid Glass.** Readability varies across backgrounds, so test glass effects against varied content. ([[videos/michal-malewicz/f3qjhQG2prU|2:04]] [▶](https://www.youtube.com/watch?v=f3qjhQG2prU&t=124s)) ([[cases/michal-malewicz/f3qjhQG2prU-consumer-electronics-and-mobile-operating-system-c-1|case]], [[videos/michal-malewicz/f3qjhQG2prU|3:34]] [▶](https://www.youtube.com/watch?v=f3qjhQG2prU&t=214s))
- **Smart TV platform.** Tested on at least a dozen devices because viewing distance changed legibility. ([[videos/michal-malewicz/hRC6lgQGV38|0:31]] [▶](https://www.youtube.com/watch?v=hRC6lgQGV38&t=31s)) ([[cases/michal-malewicz/hRC6lgQGV38-multi-device-smart-tv-platform-1|case]], [[videos/michal-malewicz/hRC6lgQGV38|0:31]] [▶](https://www.youtube.com/watch?v=hRC6lgQGV38&t=31s))
