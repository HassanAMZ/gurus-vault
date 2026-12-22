---
topic: surfaces-depth-and-effects
gurus: [michal-malewicz, refactoring-ui, jen-simmons]
built: 2026-11-13
---

# Add borders, depth, and visual effects

Use surface treatments and dimensional cues to distinguish elements without unnecessary decoration. · [[cards/michal-malewicz|Michal Malewicz]] · [[cards/refactoring-ui|Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)]] · [[cards/jen-simmons|Jen Simmons (Layout Land)]]

## In short

- **Use depth sparingly.** Give one object per screen a large, attention-grabbing shadow. Apply effects like glass, neumorphism, and skeuomorphism to one or two chosen elements, not the whole interface. Remove decoration that pulls attention away from the content or the task. ([[videos/michal-malewicz/FBDVzr0peO4|23:00]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=1380s)) ([[videos/michal-malewicz/Kqg3vN1ms2E|3:12:50]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=11570s)) ([[videos/michal-malewicz/AvHR33OCIWE|5:05]] [▶](https://www.youtube.com/watch?v=AvHR33OCIWE&t=305s)) ([[videos/michal-malewicz/Kqg3vN1ms2E|1:30:09]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=5409s)) ([[videos/michal-malewicz/FBDVzr0peO4|4:38:28]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=16708s)) ([[videos/refactoring-ui/18I7bYe-e3o|34:14]] [▶](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2054s))
- **Model one light source above the interface.** Offset shadows downward, keep them soft, and make every shadow on a screen point the same way. A good starting point is no X offset with blur about twice the Y offset. Tint shadows toward the background or accent hue instead of using flat black. ([[videos/refactoring-ui/EjEYTRD-W-M|25:02]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1502s)) ([[videos/michal-malewicz/ThmHV38Ecqk|1:22:02]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=4922s)) ([[videos/michal-malewicz/H4aDr7uEpU0|3:05]] [▶](https://www.youtube.com/watch?v=H4aDr7uEpU0&t=185s)) ([[videos/michal-malewicz/FBDVzr0peO4|4:35:26]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=16526s)) ([[videos/michal-malewicz/_PJLefMZwko|2:15:28]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=8128s)) ([[videos/michal-malewicz/0GFsFbBOPx8|5:00]] [▶](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=300s)) ([[videos/refactoring-ui/mSC6GwizOag|4:35]] [▶](https://www.youtube.com/watch?v=mSC6GwizOag&t=275s))
- **Express hierarchy through elevation.**
  - Use a small set of shadow sizes: small for controls, medium for menus and panels, largest for modals.
  - Put white cards on a slightly darker page, about 2% darker, because lighter surfaces read as closer.
  - Keep that rule in dark mode: raised surfaces should be lighter than what sits behind them.
  
  ([[videos/refactoring-ui/VfRE0ah3NxE|27:48]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1668s)) ([[videos/refactoring-ui/7Z9rrryIOC4|20:46]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1246s)) ([[videos/refactoring-ui/EjEYTRD-W-M|38:17]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=2297s)) ([[videos/refactoring-ui/7Z9rrryIOC4|23:20]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1400s)) ([[videos/michal-malewicz/i3eTxLbz9N8|10:15]] [▶](https://www.youtube.com/watch?v=i3eTxLbz9N8&t=615s)) ([[videos/refactoring-ui/hlI6xGfBjkQ|25:35]] [▶](https://www.youtube.com/watch?v=hlI6xGfBjkQ&t=1535s))
- **Use translucent edges, not opaque gray borders.** A 1px gray-950 ring at about 10% opacity, or a white ring at 10% on dark or decorative backgrounds, blends into the shadow instead of looking muddy. Don't pile borders, inner shadows, and drop shadows onto the same card. ([[videos/refactoring-ui/CLkxRnRQtDE|1:19:45]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=4785s)) ([[videos/refactoring-ui/lkKGQVHrXzE|5:45]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=345s)) ([[videos/refactoring-ui/vhcntygYBsI|35:25]] [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=2125s)) ([[videos/refactoring-ui/lQCWuOT5ENQ|8:44]] [▶](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=524s)) ([[videos/michal-malewicz/FBDVzr0peO4|2:25:31]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=8731s)) ([[videos/michal-malewicz/ThmHV38Ecqk|3:54:08]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=14048s))
- **Try spacing before borders.** Once typography and alignment set the hierarchy, many dividers and card outlines become redundant. Spacing, a subtle background fill, or zebra striping can do the same job with less clutter. ([[videos/refactoring-ui/EjEYTRD-W-M|30:09]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1809s)) ([[videos/refactoring-ui/EjEYTRD-W-M|36:14]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=2174s)) ([[videos/refactoring-ui/ZT4WRRhacWk|9:40]] [▶](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=580s)) ([[videos/refactoring-ui/7Z9rrryIOC4|19:44]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1184s)) ([[videos/refactoring-ui/7Z9rrryIOC4|24:51]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1491s)) ([[videos/michal-malewicz/FBDVzr0peO4|8:44]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=524s))
- **Retest every effect in its real context.** Check it zoomed out, on the actual background (including gradients), in dark mode, with real content in place, and over busy imagery. Settings that worked in one place often fail in another. ([[videos/michal-malewicz/w2mNSOWiZbU|3:03:21]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=11001s)) ([[videos/refactoring-ui/UPmToW0kqVw|33:18]] [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1998s)) ([[videos/refactoring-ui/t1NINqzg1DM|31:59]] [▶](https://www.youtube.com/watch?v=t1NINqzg1DM&t=1919s)) ([[videos/michal-malewicz/FBDVzr0peO4|4:42:02]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=16922s)) ([[videos/michal-malewicz/txSi2ckCkEo|4:10]] [▶](https://www.youtube.com/watch?v=txSi2ckCkEo&t=250s)) ([[videos/refactoring-ui/TQFW3AtrDw4|8:45]] [▶](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=525s)) ([[videos/michal-malewicz/f3qjhQG2prU|2:04]] [▶](https://www.youtube.com/watch?v=f3qjhQG2prU&t=124s)) ([[videos/michal-malewicz/VsmJN4uri3k|7:44]] [▶](https://www.youtube.com/watch?v=VsmJN4uri3k&t=464s))

## By guru

### Michal Malewicz
- **Zoom-out check (Sep 2026).** View the full screen zoomed out. If borders on controls fade away, darken them or make them thicker. Even a flat UI may need a small shadow for markers on a busy map; his settings are Y 4, blur 4, 25% opacity. ([[videos/michal-malewicz/w2mNSOWiZbU|3:03:21]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=11001s)) ([[videos/michal-malewicz/w2mNSOWiZbU|3:16:26]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=11786s))
- **Effects on selected elements only (Jul 2026).** Glassmorphism and neumorphism belong on a few elements. A screen can have good alignment and icons and still be hard to look at because effects overwhelm it. Cut decoration that outshines the work. ([[videos/michal-malewicz/Kqg3vN1ms2E|3:12:50]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=11570s)) ([[videos/michal-malewicz/Kqg3vN1ms2E|1:30:09]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=5409s))
- **His views on glass and neumorphism have narrowed over time.** This is a shift in emphasis rather than a reversal:
  - Aug 2021: he taught full neumorphic cards built from a background-matched fill plus opposing shadows (+8/+8 and −8/−8, blur 32).
  - Sep 2025: he limited neumorphism to decoration, because its contrast is too weak to carry buttons.
  - Jun 2026: if you use it, the structure must come from contrast, hierarchy, and typography. Translucency should exist to show the content beneath, not just to imitate glass.
  
  ([[videos/michal-malewicz/txSi2ckCkEo|2:35]] [▶](https://www.youtube.com/watch?v=txSi2ckCkEo&t=155s)) ([[videos/michal-malewicz/txSi2ckCkEo|3:07]] [▶](https://www.youtube.com/watch?v=txSi2ckCkEo&t=187s)) ([[videos/michal-malewicz/FBDVzr0peO4|5:15:47]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=18947s)) ([[videos/michal-malewicz/psyw2_j_5jk|4:11]] [▶](https://www.youtube.com/watch?v=psyw2_j_5jk&t=251s)) ([[videos/michal-malewicz/psyw2_j_5jk|3:08]] [▶](https://www.youtube.com/watch?v=psyw2_j_5jk&t=188s))
- **Corners (Jun 2026).** Sharp corners feel formal or luxurious; soft ones feel friendly. For repeated rounded items, squircles avoid the distracting gaps between stacked circles. ([[videos/michal-malewicz/psyw2_j_5jk|6:15]] [▶](https://www.youtube.com/watch?v=psyw2_j_5jk&t=375s)) ([[videos/michal-malewicz/psyw2_j_5jk|6:45]] [▶](https://www.youtube.com/watch?v=psyw2_j_5jk&t=405s))
- **Card and button shadows (2025):**
  - Card: Y 16, blur of at least 32, negative spread.
  - Button: X 0, blur about twice Y, color derived from the accent.
  - Grids: use smaller shadows that never fall onto neighboring cards.
  - Toggles and checkboxes: no outer shadows.
  - Retune shadow color whenever the background changes.
  
  ([[videos/michal-malewicz/FBDVzr0peO4|12:49]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=769s)) ([[videos/michal-malewicz/ThmHV38Ecqk|1:22:02]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=4922s)) ([[videos/michal-malewicz/FBDVzr0peO4|16:51]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=1011s)) ([[videos/michal-malewicz/FBDVzr0peO4|1:21:10]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=4870s)) ([[videos/michal-malewicz/FBDVzr0peO4|20:57]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=1257s)) ([[videos/michal-malewicz/FBDVzr0peO4|4:42:02]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=16922s))
- **Mockup shadows (Feb 2026):**
  - Frameless screens: equal X/Y offsets of 16 with blur 64.
  - Foreground device: gets the strongest, most offset shadow.
  - Background devices: drop opacity from about 25% to 15%.
  - Nested frames: give the inner and outer shapes different corner radii.
  - Spacing and export: leave gaps above 50pt between devices, and check radii and shadow strength before exporting.
  
  ([[videos/michal-malewicz/_PJLefMZwko|2:11:24]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=7884s)) ([[videos/michal-malewicz/_PJLefMZwko|2:27:12]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=8832s)) ([[videos/michal-malewicz/_PJLefMZwko|2:27:42]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=8862s)) ([[videos/michal-malewicz/_PJLefMZwko|2:05:16]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=7516s)) ([[videos/michal-malewicz/_PJLefMZwko|1:42:43]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=6163s)) ([[videos/michal-malewicz/_PJLefMZwko|2:24:09]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=8649s))
- **Glass recipe (2022–2023):**
  - Fill: start at 20–50% opacity.
  - Background blur: enough that background edges stay faintly recognizable (5–10 in 2022).
  - Edge: a 1pt white border at about 10%, with its gradient aligned to the light source.
  - Texture: noise at 1–3%, always under 5%.
  - Placement: position the panel across visible detail, never over a flat area.
  
  ([[videos/michal-malewicz/PFADyVTX97w|2:05]] [▶](https://www.youtube.com/watch?v=PFADyVTX97w&t=125s)) ([[videos/michal-malewicz/gg8ki_rjceo|2:01]] [▶](https://www.youtube.com/watch?v=gg8ki_rjceo&t=121s)) ([[videos/michal-malewicz/gg8ki_rjceo|2:31]] [▶](https://www.youtube.com/watch?v=gg8ki_rjceo&t=151s)) ([[videos/michal-malewicz/gg8ki_rjceo|5:06]] [▶](https://www.youtube.com/watch?v=gg8ki_rjceo&t=306s)) ([[videos/michal-malewicz/PFADyVTX97w|3:06]] [▶](https://www.youtube.com/watch?v=PFADyVTX97w&t=186s)) ([[videos/michal-malewicz/PFADyVTX97w|5:39]] [▶](https://www.youtube.com/watch?v=PFADyVTX97w&t=339s)) ([[videos/michal-malewicz/gg8ki_rjceo|4:03]] [▶](https://www.youtube.com/watch?v=gg8ki_rjceo&t=243s)) ([[videos/michal-malewicz/PFADyVTX97w|3:36]] [▶](https://www.youtube.com/watch?v=PFADyVTX97w&t=216s)) ([[videos/michal-malewicz/gg8ki_rjceo|9:42]] [▶](https://www.youtube.com/watch?v=gg8ki_rjceo&t=582s))
- **Use skeuomorphism sparingly, but learn lighting (2023).** Keep skeuomorphic touches to one or two elements in an otherwise minimal UI, while still building real skill in light, texture, and shadow. In dark mode, raised layers get lighter and shadows point down. ([[videos/michal-malewicz/AvHR33OCIWE|5:05]] [▶](https://www.youtube.com/watch?v=AvHR33OCIWE&t=305s)) ([[videos/michal-malewicz/WDBLKbGGUTM|5:16]] [▶](https://www.youtube.com/watch?v=WDBLKbGGUTM&t=316s)) ([[videos/michal-malewicz/WDBLKbGGUTM|2:05]] [▶](https://www.youtube.com/watch?v=WDBLKbGGUTM&t=125s)) ([[videos/michal-malewicz/i3eTxLbz9N8|10:15]] [▶](https://www.youtube.com/watch?v=i3eTxLbz9N8&t=615s)) ([[videos/michal-malewicz/i3eTxLbz9N8|10:47]] [▶](https://www.youtube.com/watch?v=i3eTxLbz9N8&t=647s))

### Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)
- **Translucent edges on marketing pages (Mar–Apr 2026):**
  - Dividers over decorative backgrounds: 1px white at 10%.
  - Shadowed screenshots and buttons: an outer gray-950/10 ring.
  - Screenshot edges: a 5% inset ring placed *above* the image, not behind it.
  - Pages with no illustrations: a decorative grid works, with vertical lines on the content container and horizontal dividers running full-width.
  
  ([[videos/refactoring-ui/lQCWuOT5ENQ|8:44]] [▶](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=524s)) ([[videos/refactoring-ui/lkKGQVHrXzE|5:45]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=345s)) ([[videos/refactoring-ui/lkKGQVHrXzE|43:11]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2591s)) ([[videos/refactoring-ui/lkKGQVHrXzE|33:21]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2001s)) ([[videos/refactoring-ui/lkKGQVHrXzE|53:36]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3216s)) ([[videos/refactoring-ui/lkKGQVHrXzE|58:17]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3497s))
- **Concentric radii.** Inner radius = outer radius − padding (20/8 → 12; 32/8 → 24). In a bento grid, give each card 8px corners and round only the group's four outer corners to 32px. ([[videos/refactoring-ui/UPmToW0kqVw|20:02]] [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1202s)) ([[videos/refactoring-ui/t1NINqzg1DM|25:14]] [▶](https://www.youtube.com/watch?v=t1NINqzg1DM&t=1514s)) ([[videos/refactoring-ui/lkKGQVHrXzE|32:51]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1971s)) ([[videos/refactoring-ui/UPmToW0kqVw|32:12]] [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1932s))
- **His border-and-shadow approach changed over time:**
  - Mar 2018: replace card borders with layered shadows.
  - Aug 2019: omit the border when shadow plus background already separate the card.
  - Feb 2021: add a subtle 1px border back when the shadow alone leaves the edge unclear.
  - Jul 2023 and Nov 2024: settled on a translucent ring stacked with the shadow, which blends with it instead of competing.
  
  ([[videos/refactoring-ui/5gdYHlYAKDY|9:18]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=558s)) ([[videos/refactoring-ui/ZT4WRRhacWk|9:40]] [▶](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=580s)) ([[videos/refactoring-ui/mK-ePxnfcJw|56:46]] [▶](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3406s)) ([[videos/refactoring-ui/CLkxRnRQtDE|1:19:45]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=4785s)) ([[videos/refactoring-ui/vhcntygYBsI|35:25]] [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=2125s))
- **Layered depth (2024).** Shadow, inset-shadow, ring, and inset-ring are independent layers you can combine; these used to require wrapper elements. Don't copy Figma blur values into CSS directly, as they can differ by roughly 2×. ([[videos/refactoring-ui/vhcntygYBsI|38:28]] [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=2308s)) ([[videos/refactoring-ui/0EAEbDq9xS8|34:03]] [▶](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=2043s)) ([[videos/refactoring-ui/y4i_CXXWLoQ|47:50]] [▶](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=2870s)) ([[videos/refactoring-ui/0EAEbDq9xS8|38:17]] [▶](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=2297s))
- **Dark mode.** Faint dark shadows disappear on dark surfaces. Use a light inset ring or an inner top highlight instead. Dropdowns on dark backgrounds need larger shadows (shadow-xl). ([[videos/refactoring-ui/vhcntygYBsI|36:56]] [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=2216s)) ([[videos/refactoring-ui/CLkxRnRQtDE|1:26:27]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=5187s)) ([[videos/refactoring-ui/TQFW3AtrDw4|8:45]] [▶](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=525s))
- **Shadow fundamentals (2019–2022):**
  - Offset downward.
  - Keep shadows subtle (about 8%) and consistent across panels.
  - Combine a tight dark layer with a larger, softer, more offset layer.
  - Scale elevation from controls to menus to modals.
  - Reserve the strongest shadow for the most important panel.
  
  ([[videos/refactoring-ui/EjEYTRD-W-M|25:02]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1502s)) ([[videos/refactoring-ui/EjEYTRD-W-M|25:33]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1533s)) ([[videos/refactoring-ui/VfRE0ah3NxE|28:50]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1730s)) ([[videos/refactoring-ui/7Z9rrryIOC4|21:47]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1307s)) ([[videos/refactoring-ui/VfRE0ah3NxE|27:48]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1668s)) ([[videos/refactoring-ui/VfRE0ah3NxE|30:21]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1821s))
- **Moderate defaults.** Pick shadow-xl or shadow-lg and rounded-lg rather than the maximum options. Beginners tend to overshoot just so the shadow is clearly visible. ([[videos/refactoring-ui/UvF56fPGVt4|4:08]] [▶](https://www.youtube.com/watch?v=UvF56fPGVt4&t=248s)) ([[videos/refactoring-ui/UvF56fPGVt4|10:18]] [▶](https://www.youtube.com/watch?v=UvF56fPGVt4&t=618s)) ([[videos/refactoring-ui/PUYvTrQTm2M|48:33]] [▶](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2913s)) ([[videos/refactoring-ui/18I7bYe-e3o|34:14]] [▶](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2054s)) ([[videos/refactoring-ui/Ybybd3GCNn4|4:32]] [▶](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=272s))
- **Use fewer borders:**
  - Tinted input fills instead of extra borders.
  - Spacing between repeated groups.
  - Shared dividers instead of borders around every card.
  - Fewer table borders, plus zebra stripes where rows still need separation.
  - Lighten a border's color if you make it 2px thick.
  - Attach each divider to the element it should disappear with.
  
  ([[videos/refactoring-ui/EjEYTRD-W-M|33:43]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=2023s)) ([[videos/refactoring-ui/EjEYTRD-W-M|36:14]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=2174s)) ([[videos/refactoring-ui/hlI6xGfBjkQ|24:04]] [▶](https://www.youtube.com/watch?v=hlI6xGfBjkQ&t=1444s)) ([[videos/refactoring-ui/7Z9rrryIOC4|24:51]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1491s)) ([[videos/refactoring-ui/ZT4WRRhacWk|11:12]] [▶](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=672s)) ([[videos/refactoring-ui/ymCML1d32Ck|35:36]] [▶](https://www.youtube.com/watch?v=ymCML1d32Ck&t=2136s)) ([[videos/refactoring-ui/YY2IM7tMEh4|54:05]] [▶](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=3245s))

### Jen Simmons (Layout Land)
- **Separate the image's silhouette from its text wrap (2018–2019).** Clip-path sets what is visible; shape-outside sets where text wraps; shape-margin adds clearance. ([[videos/jen-simmons/8rl8QzN_yuU|17:35]] [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1055s)) ([[videos/jen-simmons/iZsvEg0uWec|17:42]] [▶](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1062s)) ([[videos/jen-simmons/pOB75oTNhw0|2:37]] [▶](https://www.youtube.com/watch?v=pOB75oTNhw0&t=157s))
- **Start readable, then enhance.** Begin with a floated image and margin. Adding shape-outside: circle() or ellipse() changes the wrap, and browsers without support simply fall back to a rectangular wrap. ([[videos/jen-simmons/iZsvEg0uWec|16:05]] [▶](https://www.youtube.com/watch?v=iZsvEg0uWec&t=965s)) ([[videos/jen-simmons/iZsvEg0uWec|16:36]] [▶](https://www.youtube.com/watch?v=iZsvEg0uWec&t=996s)) ([[videos/jen-simmons/pOB75oTNhw0|3:10]] [▶](https://www.youtube.com/watch?v=pOB75oTNhw0&t=190s)) ([[videos/jen-simmons/FSRzD_s25Ng|37:15]] [▶](https://www.youtube.com/watch?v=FSRzD_s25Ng&t=2235s)) ([[videos/jen-simmons/PZPPwxumEzs|9:14]] [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=554s))
- **Tools and CMS images.** Drag shape points in the browser's shape editor and copy the generated CSS. For images managed in a CMS, generate mask images and reference them with shape-outside: url(). ([[videos/jen-simmons/8rl8QzN_yuU|20:09]] [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1209s)) ([[videos/jen-simmons/iZsvEg0uWec|19:12]] [▶](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1152s)) ([[videos/jen-simmons/pOB75oTNhw0|5:44]] [▶](https://www.youtube.com/watch?v=pOB75oTNhw0&t=344s)) ([[videos/jen-simmons/LZsEzjsOUZI|10:17]] [▶](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=617s)) ([[videos/jen-simmons/jreccgYLfx8|19:24]] [▶](https://www.youtube.com/watch?v=jreccgYLfx8&t=1164s))
- **Grid decoration (2018–2019).** Grid tracks can't take borders, so draw decorative rules with a dedicated element placed on the grid. For overlaps, assign items intersecting grid areas and order them with z-index. ([[videos/jen-simmons/OxrsO4aIjyc|4:36]] [▶](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=276s)) ([[videos/jen-simmons/FEnRpy9Xfes|14:24]] [▶](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=864s)) ([[videos/jen-simmons/TUBWDP-ZS1I|31:06]] [▶](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1866s))
- **Scroll depth (2014).** Fixed positioning, stationary backgrounds, and translucent layers can make a scrolling page feel like a space rather than a flat sheet. ([[videos/jen-simmons/kRYrbcGWjzU|20:08]] [▶](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1208s))

## Where they disagree

- **Combining borders with shadows.**
  - Malewicz warns that a light border plus a light shadow merge into a fuzzy edge, and that stacking border, inner shadow, and drop shadow gets messy.
  - Schoger regularly pairs a faint 5–10% ring with a shadow.
  - The difference is that Schoger's ring is translucent and sits inside the shadow stack, which is exactly what keeps it crisp.
  
  ([[videos/michal-malewicz/ThmHV38Ecqk|3:54:08]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=14048s)) ([[videos/michal-malewicz/FBDVzr0peO4|2:25:31]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=8731s)) ([[videos/refactoring-ui/mK-ePxnfcJw|56:46]] [▶](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3406s)) ([[videos/refactoring-ui/-jix4KyxLuQ|7:44]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=464s)) ([[videos/refactoring-ui/vhcntygYBsI|35:25]] [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=2125s)) ([[videos/refactoring-ui/lkKGQVHrXzE|5:45]] [▶](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=345s))
- **Shadow color.**
  - Malewicz says never use black at low opacity; derive shadows from the object or background color.
  - Schoger defaults to neutral gray-950 or black at 5–10% for rings and shadows, and uses tinted shadows (e.g. pink-600/20) mainly on colored surfaces.
  
  ([[videos/michal-malewicz/0GFsFbBOPx8|5:00]] [▶](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=300s)) ([[videos/michal-malewicz/_PJLefMZwko|2:15:28]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=8128s)) ([[videos/refactoring-ui/CLkxRnRQtDE|1:19:45]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=4785s)) ([[videos/refactoring-ui/-jix4KyxLuQ|7:44]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=464s)) ([[videos/refactoring-ui/mSC6GwizOag|4:35]] [▶](https://www.youtube.com/watch?v=mSC6GwizOag&t=275s))
- **Shadow direction.**
  - Schoger keeps UI shadows straight below the element.
  - Malewicz does the same for buttons and his overhead-light dark-mode model, but uses equal diagonal offsets for device mockups and 45° hard shadows for neubrutalism.
  
  ([[videos/refactoring-ui/EjEYTRD-W-M|25:02]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=1502s)) ([[videos/michal-malewicz/0GFsFbBOPx8|5:30]] [▶](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=330s)) ([[videos/michal-malewicz/i3eTxLbz9N8|10:47]] [▶](https://www.youtube.com/watch?v=i3eTxLbz9N8&t=647s)) ([[videos/michal-malewicz/_PJLefMZwko|2:11:24]] [▶](https://www.youtube.com/watch?v=_PJLefMZwko&t=7884s)) ([[videos/michal-malewicz/yImWkiVB5fs|3:03]] [▶](https://www.youtube.com/watch?v=yImWkiVB5fs&t=183s))

## Cases

- **Design education platform (Malewicz):** a spatial grading interface. Combined spatial movements confused users, so he kept vertical rating gestures and made browsing flat and horizontal. ([[cases/michal-malewicz/VsmJN4uri3k-design-education-platform-1|case]], [[videos/michal-malewicz/VsmJN4uri3k|0:32]] [▶](https://www.youtube.com/watch?v=VsmJN4uri3k&t=32s))
- **Jazz record label site (Simmons):** clip-path gave the artist portraits varied polygon shapes instead of plain rectangles. ([[cases/jen-simmons/8rl8QzN_yuU-jazz-record-label-website-1|case]], [[videos/jen-simmons/8rl8QzN_yuU|17:35]] [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1055s))
- **Web design podcast site (Simmons):** guest photos got a float plus circular shape-outside, with a readable rectangular fallback. ([[cases/jen-simmons/jreccgYLfx8-web-design-podcast-website-2|case]], [[videos/jen-simmons/jreccgYLfx8|17:23]] [▶](https://www.youtube.com/watch?v=jreccgYLfx8&t=1043s))
- **Map markers (Malewicz):** brand-colored markers vanished on parts of the map. A white border plus a subtle shadow (Y4, blur 4, 25%) restored separation. ([[videos/michal-malewicz/FBDVzr0peO4|2:34:44]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=9284s)) ([[videos/michal-malewicz/w2mNSOWiZbU|3:16:26]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=11786s))
- **Dark dropdown (Schoger):** regular and medium shadows were invisible on a dark UI; shadow-xl was needed to read as floating. ([[videos/refactoring-ui/TQFW3AtrDw4|8:45]] [▶](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=525s))
- **Reused component (Schoger):** a red outline and white inset highlight were copied onto a white section where they served no purpose. ([[videos/refactoring-ui/t1NINqzg1DM|31:59]] [▶](https://www.youtube.com/watch?v=t1NINqzg1DM&t=1919s))
- **Emoji shadow on dark (Malewicz):** a yellow shadow that was subtle on white became too loud on dark until he retuned it. ([[videos/michal-malewicz/FBDVzr0peO4|4:42:02]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=16922s))
- **Bento grid (Schoger):** 8px corners on each card and 32px on the group's outer corners made the collection read as one shape. ([[videos/refactoring-ui/UPmToW0kqVw|32:12]] [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1932s))
