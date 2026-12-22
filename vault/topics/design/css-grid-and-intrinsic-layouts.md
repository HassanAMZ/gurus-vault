---
topic: css-grid-and-intrinsic-layouts
gurus: [michal-malewicz, refactoring-ui, jen-simmons]
built: 2026-11-13
---

# Build layouts with Grid and Flexbox

Use modern layout primitives and intrinsic sizing instead of brittle positioning rules. · [Michal Malewicz](../../cards/michal-malewicz.md) · [Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · [Jen Simmons (Layout Land)](../../cards/jen-simmons.md)

## In short

- **Pick the layout tool per container, not per site.** Use Grid when items must line up in shared rows and columns. Use Flexbox for one-dimensional, content-sized rows such as nav, toolbars, tags and the inside of a card. Nest them freely: a card can be a grid item and a flex container at the same time. ([1:09:44](../../videos/refactoring-ui/0o8Co529t4o.md) [▶](https://www.youtube.com/watch?v=0o8Co529t4o&t=4184s)) ([27:17](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1637s)) ([33:31](../../videos/jen-simmons/CfXH5b5FpHA.md) [▶](https://www.youtube.com/watch?v=CfXH5b5FpHA&t=2011s)) ([26:50](../../videos/jen-simmons/jBwBACbRuGY.md) [▶](https://www.youtube.com/watch?v=jBwBACbRuGY&t=1610s)) ([1:33](../../videos/jen-simmons/dQHtT47eH0M.md) [▶](https://www.youtube.com/watch?v=dQHtT47eH0M&t=93s)) ([7:12](../../videos/jen-simmons/FEnRpy9Xfes.md) [▶](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=432s)) ([18:41](../../videos/jen-simmons/HjMQ8b9S4iU.md) [▶](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1121s)) ([28:39](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1719s)) ([32:43](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1963s))
- **Space with `gap` and let the browser do the arithmetic.** Prefer `gap` over sibling margins and percentage gutters. Use `1fr` tracks with a fixed gap such as 2em instead of hand-computing percentages. Percentages plus gaps overflow, and sibling margins break when rows wrap. ([17:17](../../videos/refactoring-ui/ymCML1d32Ck.md) [▶](https://www.youtube.com/watch?v=ymCML1d32Ck&t=1037s)) ([58:07](../../videos/refactoring-ui/v_1casra9g4.md) [▶](https://www.youtube.com/watch?v=v_1casra9g4&t=3487s)) ([59:10](../../videos/refactoring-ui/v_1casra9g4.md) [▶](https://www.youtube.com/watch?v=v_1casra9g4&t=3550s)) ([18:15](../../videos/refactoring-ui/GLPD1z1ZIAw.md) [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1095s)) ([21:06](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1266s)) ([52:59](../../videos/jen-simmons/t0b3uBoDkBs.md) [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=3179s)) ([3:34](../../videos/jen-simmons/ZPtpzuRajzM.md) [▶](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=214s)) ([37:08](../../videos/jen-simmons/Qof0XB0yaDs.md) [▶](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=2228s))
- **Declare the grid and spacing system before placing elements.** Common baselines are an 8-pt spacing scale and, for marketing pages, 12 columns of 64px with 32px gutters (1,120px wide). Self-contained sections may use their own local grid. ([18:06](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=1086s)) ([19:41](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=1181s)) ([6:35](../../videos/michal-malewicz/-xKgBgGOAqs.md) [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=395s)) ([2:11:03](../../videos/michal-malewicz/N-34Q9mhwvs.md) [▶](https://www.youtube.com/watch?v=N-34Q9mhwvs&t=7863s)) ([3:56:51](../../videos/michal-malewicz/N-34Q9mhwvs.md) [▶](https://www.youtube.com/watch?v=N-34Q9mhwvs&t=14211s)) ([7:10](../../videos/michal-malewicz/1sC_KA3kTTo.md) [▶](https://www.youtube.com/watch?v=1sC_KA3kTTo&t=430s)) ([3:10:12](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=11412s)) ([16:29](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=989s))
- **Protect fixed things and let flexible things shrink.**
  - Put `shrink-0` on icons, avatars, fixed cards and columns.
  - Put `flex-1 min-w-0` (or `w-0`) on the text area so truncation works.
  - Use `flex-1 min-h-0 overflow-auto` for scrolling panes.
  
  ([21:17](../../videos/refactoring-ui/qKRq-tFixWE.md) [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1277s)) ([20:40](../../videos/refactoring-ui/0o8Co529t4o.md) [▶](https://www.youtube.com/watch?v=0o8Co529t4o&t=1240s)) ([14:17](../../videos/refactoring-ui/d-qirQ5QmrI.md) [▶](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=857s)) ([10:27](../../videos/refactoring-ui/DXJFp-wRF4M.md) [▶](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=627s)) ([59:01](../../videos/refactoring-ui/DXJFp-wRF4M.md) [▶](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3541s)) ([5:40](../../videos/refactoring-ui/_H38A6E8Nsg.md) [▶](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=340s)) ([1:21:27](../../videos/refactoring-ui/_H38A6E8Nsg.md) [▶](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=4887s)) ([1:47:16](../../videos/refactoring-ui/6xgMkGMIudE.md) [▶](https://www.youtube.com/watch?v=6xgMkGMIudE&t=6436s)) ([1:02:18](../../videos/refactoring-ui/ymCML1d32Ck.md) [▶](https://www.youtube.com/watch?v=ymCML1d32Ck&t=3738s))
- **Make collections respond to content and space.** Two common patterns:
  - `repeat(auto-fit, minmax(Npx, 1fr))` with no media queries.
  - Mobile-first: a one-column grid with a gap that becomes multi-column at a breakpoint (often 1024px).
  
  Keep HTML in logical reading order and let grid placement handle the visuals. ([55:03](../../videos/jen-simmons/t0b3uBoDkBs.md) [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=3303s)) ([3:38](../../videos/jen-simmons/dQHtT47eH0M.md) [▶](https://www.youtube.com/watch?v=dQHtT47eH0M&t=218s)) ([59:00](../../videos/refactoring-ui/qKRq-tFixWE.md) [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=3540s)) ([18:15](../../videos/refactoring-ui/GLPD1z1ZIAw.md) [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1095s)) ([20:17](../../videos/refactoring-ui/GLPD1z1ZIAw.md) [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1217s)) ([9:40](../../videos/refactoring-ui/hX1zUdj4Dw4.md) [▶](https://www.youtube.com/watch?v=hX1zUdj4Dw4&t=580s)) ([1:33](../../videos/refactoring-ui/WJDw1J7FZnE.md) [▶](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=93s)) ([25:53](../../videos/jen-simmons/HjMQ8b9S4iU.md) [▶](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1553s))
- **Make the grid visible when debugging.** Use a grid overlay or inspector to tell a wrong track definition from a wrong item placement. ([13:49](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=829s)) ([26:17](../../videos/jen-simmons/CfXH5b5FpHA.md) [▶](https://www.youtube.com/watch?v=CfXH5b5FpHA&t=1577s)) ([10:24](../../videos/jen-simmons/8rl8QzN_yuU.md) [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=624s)) ([50:33](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3033s)) ([38:05](../../videos/jen-simmons/HjMQ8b9S4iU.md) [▶](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=2285s))

## By guru

### Michal Malewicz
- **Default desktop grid (2026-09):** 12 columns, because 12 divides into 8+4, 6+6, thirds and quarters. Columns are 64px with 32px gutters, giving 1,120px of content width. Information-dense specialist apps may need narrower gutters. He used the same 1120/64/32 grid in 2024-10, and in 2026-03 made it the first instruction when building a page, rather than open-ended prompting. ([18:06](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=1086s)) ([19:41](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=1181s)) ([7:10](../../videos/michal-malewicz/1sC_KA3kTTo.md) [▶](https://www.youtube.com/watch?v=1sC_KA3kTTo&t=430s)) ([6:35](../../videos/michal-malewicz/-xKgBgGOAqs.md) [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=395s))
- **Local grids are allowed (2026-09).** This softens his 2024 "one consistent grid" stance ([7:10](../../videos/michal-malewicz/1sC_KA3kTTo.md) [▶](https://www.youtube.com/watch?v=1sC_KA3kTTo&t=430s)). A self-contained section with nothing above or below to align with may use its own grid. For example, four cards with 32pt outer margins and three 32pt gaps, with the remaining width divided by four. Measure row gaps from card backgrounds, not from product images that stick out. ([3:10:12](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=11412s)) ([3:25:50](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=12350s)) ([3:33:44](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=12824s))
- **Small-format layouts (2025-11):**
  - For a 600pt document, use 12 columns, 24pt margins and 16pt gutters.
  - Create a visual break by shifting a section to another column while staying on the grid.
  - When one metadata item needs more room, swap equal columns for one wide plus narrow ones.
  
  ([17:30](../../videos/michal-malewicz/N-34Q9mhwvs.md) [▶](https://www.youtube.com/watch?v=N-34Q9mhwvs&t=1050s)) ([33:25](../../videos/michal-malewicz/N-34Q9mhwvs.md) [▶](https://www.youtube.com/watch?v=N-34Q9mhwvs&t=2005s)) ([3:06:38](../../videos/michal-malewicz/N-34Q9mhwvs.md) [▶](https://www.youtube.com/watch?v=N-34Q9mhwvs&t=11198s))
- **8-pt spacing (2020-03 → 2025-11, consistent):**
  - Within groups, use 8 or 16 (occasionally 12).
  - Between groups, use 24, 32 or 48.
  - When something feels tight, nudge by 4.
  - Declare the base grid before annotating measurements.
  
  ([2:11:03](../../videos/michal-malewicz/N-34Q9mhwvs.md) [▶](https://www.youtube.com/watch?v=N-34Q9mhwvs&t=7863s)) ([3:56:51](../../videos/michal-malewicz/N-34Q9mhwvs.md) [▶](https://www.youtube.com/watch?v=N-34Q9mhwvs&t=14211s)) ([2:07](../../videos/michal-malewicz/S5TBoyknnco.md) [▶](https://www.youtube.com/watch?v=S5TBoyknnco&t=127s)) ([2:35](../../videos/michal-malewicz/nS1UrJnncWc.md) [▶](https://www.youtube.com/watch?v=nS1UrJnncWc&t=155s)) ([16:29](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=989s)) ([1:30:45](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=5445s))
- **Compute equal columns by subtraction (2025-09, 2020-03).**
  - 390 − 2×32 margins − 24 gutter = 302, split in two = 151pt cards.
  - 375 − 64 = 311. If that doesn't divide evenly, add 1px gaps: 311 − 2 = 309, giving three columns of 103.
  - Check spacing with helper squares of 4, 8, 16, 24 and 32. ([13:22](../../videos/michal-malewicz/ThmHV38Ecqk.md) [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=802s)) ([1:50:17](../../videos/michal-malewicz/ThmHV38Ecqk.md) [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=6617s)) ([1:12:00](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=4320s))
- **Composition choices:**
  - Split a desktop hero into two horizontal grid cells for control (2025-04).
  - On a narrower desktop, run video full-width and put comments and related items in two columns below, which shortens comment lines (2022-11). ([4:07](../../videos/michal-malewicz/uNUues1oQ_A.md) [▶](https://www.youtube.com/watch?v=uNUues1oQ_A&t=247s)) ([9:51](../../videos/michal-malewicz/4NeEXuZO3w4.md) [▶](https://www.youtube.com/watch?v=4NeEXuZO3w4&t=591s))
- **Photo grids (2024-01):** they work for showing several products or customers, but only if every image shares one photographic style. ([8:30](../../videos/michal-malewicz/DpIVGR6-EZ4.md) [▶](https://www.youtube.com/watch?v=DpIVGR6-EZ4&t=510s))
- **Alignment audit (2020-03):** overlay a grid derived from one existing offset and see what fails to snap. On popular apps this revealed text about 2px off. ([13:49](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=829s))

### Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)
- **Current Tailwind practice (2024):**
  - Tailwind v4 accepts any numeric `grid-cols-*` directly, so there is no need to extend the theme just to get a column count (2024-11).
  - For a bento of two cards over three, use 6 columns: span 3+3 on top and 2+2+2 below (2024-06).
  
  ([1:15:46](../../videos/refactoring-ui/vhcntygYBsI.md) [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=4546s)) ([27:56](../../videos/refactoring-ui/UPmToW0kqVw.md) [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1676s))
- **Changed mind on gap vs margins.**
  - 2020-04: sibling margins are fine only on a single line, because wrapped badges keep their left margin. Native flex `gap` was preferred but browser support still limited it.
  - 2024-06: use `gap` for flex layouts, and keep negative `space-x` only for deliberate overlap such as avatar stacks.
  
  ([58:07](../../videos/refactoring-ui/v_1casra9g4.md) [▶](https://www.youtube.com/watch?v=v_1casra9g4&t=3487s)) ([59:10](../../videos/refactoring-ui/v_1casra9g4.md) [▶](https://www.youtube.com/watch?v=v_1casra9g4&t=3550s)) ([17:17](../../videos/refactoring-ui/ymCML1d32Ck.md) [▶](https://www.youtube.com/watch?v=ymCML1d32Ck&t=1037s))
- **Shifted from Flexbox toward Grid for column layouts.**
  - 2019-06: Flexbox for simple rows and columns, Grid only for minmax or template areas.
  - 2020-01: use real Grid for column layouts, which avoids negative-margin gutter hacks.
  - 2020-03: use Grid even for a single-column mobile list, so one gap value carries through to desktop.
  - 2020-04 rule of thumb: Grid for regular 2D layouts, Flexbox for unequal widths and wrapping tags.
  
  ([19:40](../../videos/refactoring-ui/MrWPAGDxvxA.md) [▶](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1180s)) ([54:22](../../videos/refactoring-ui/7lf6dwipRYg.md) [▶](https://www.youtube.com/watch?v=7lf6dwipRYg&t=3262s)) ([18:15](../../videos/refactoring-ui/GLPD1z1ZIAw.md) [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1095s)) ([59:00](../../videos/refactoring-ui/qKRq-tFixWE.md) [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=3540s)) ([14:36](../../videos/refactoring-ui/z9Tw-R3yMyU.md) [▶](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=876s)) ([1:09:44](../../videos/refactoring-ui/0o8Co529t4o.md) [▶](https://www.youtube.com/watch?v=0o8Co529t4o&t=4184s))
- **Mobile-first breakpoints:**
  - Stack by default and switch at `lg` (1024px) when content fits side by side.
  - Cap card width during the single-column stage, and remove the cap when going multi-column.
  - Keep font sizes unchanged when only the grid changes.
  - At `2xl`, a 5-column split gives text 2 columns and the image 3.
  - Use an unprefixed `grid` but `lg:grid-cols-2`, so mobile doesn't split.
  
  ([1:01:56](../../videos/refactoring-ui/mK-ePxnfcJw.md) [▶](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3716s)) ([20:17](../../videos/refactoring-ui/GLPD1z1ZIAw.md) [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1217s)) ([21:18](../../videos/refactoring-ui/GLPD1z1ZIAw.md) [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1278s)) ([16:52](../../videos/refactoring-ui/z9Tw-R3yMyU.md) [▶](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=1012s)) ([9:40](../../videos/refactoring-ui/hX1zUdj4Dw4.md) [▶](https://www.youtube.com/watch?v=hX1zUdj4Dw4&t=580s)) ([16:19](../../videos/refactoring-ui/hX1zUdj4Dw4.md) [▶](https://www.youtube.com/watch?v=hX1zUdj4Dw4&t=979s))
- **Translate measured designs into spans.** A 580/418px dashboard inside 1,000px becomes 7/5 on a 12-column grid. A card becomes 3/7 of a 10-column grid. Two-thirds/one-third becomes a 3-column grid with the form spanning 2. ([3:30](../../videos/refactoring-ui/xIuXxB7qG2Y.md) [▶](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=210s)) ([9:51](../../videos/refactoring-ui/oG6XPy1t1KA.md) [▶](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=591s)) ([24:32](../../videos/refactoring-ui/d-qirQ5QmrI.md) [▶](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1472s))
- **Flex sizing rules for real data:**
  - `shrink-0` on icons, carousel cards and Kanban columns.
  - `flex-1 min-w-0` on the text container so long names truncate.
  - `w-0` on a growing pane that a long title forces wider.
  - On narrow headers, let search shrink while neighbouring controls don't.
  
  ([20:40](../../videos/refactoring-ui/0o8Co529t4o.md) [▶](https://www.youtube.com/watch?v=0o8Co529t4o&t=1240s)) ([14:17](../../videos/refactoring-ui/d-qirQ5QmrI.md) [▶](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=857s)) ([1:02:18](../../videos/refactoring-ui/ymCML1d32Ck.md) [▶](https://www.youtube.com/watch?v=ymCML1d32Ck&t=3738s)) ([1:21:27](../../videos/refactoring-ui/_H38A6E8Nsg.md) [▶](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=4887s)) ([21:17](../../videos/refactoring-ui/qKRq-tFixWE.md) [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1277s)) ([1:47:16](../../videos/refactoring-ui/6xgMkGMIudE.md) [▶](https://www.youtube.com/watch?v=6xgMkGMIudE&t=6436s)) ([59:01](../../videos/refactoring-ui/DXJFp-wRF4M.md) [▶](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3541s))
- **Full-height app shells:**
  - `h-screen` flex column with a non-shrinking header.
  - A `flex-1 min-h-0 overflow-auto` body.
  - A sidebar that scrolls separately.
  - Overflow on the list alone fails without this column structure.
  
  ([2:29](../../videos/refactoring-ui/_H38A6E8Nsg.md) [▶](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=149s)) ([1:28:10](../../videos/refactoring-ui/_H38A6E8Nsg.md) [▶](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=5290s)) ([44:27](../../videos/refactoring-ui/6xgMkGMIudE.md) [▶](https://www.youtube.com/watch?v=6xgMkGMIudE&t=2667s)) ([1:28:52](../../videos/refactoring-ui/6xgMkGMIudE.md) [▶](https://www.youtube.com/watch?v=6xgMkGMIudE&t=5332s)) ([10:27](../../videos/refactoring-ui/DXJFp-wRF4M.md) [▶](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=627s)) ([25:28](../../videos/refactoring-ui/MrWPAGDxvxA.md) [▶](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1528s))
- **Alignment tricks that replace positioning:**
  - Cards as flex columns with a growing description, so action rows and author metadata line up at the bottom.
  - `grid place-items-center` for two-axis centering.
  - Side sections at `w-0 flex-1` for truly centred nav.
  - A full-height wrapper instead of a fixed `top` offset to centre input icons.
  
  ([58:19](../../videos/refactoring-ui/mK-ePxnfcJw.md) [▶](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3499s)) ([26:02](../../videos/refactoring-ui/GLPD1z1ZIAw.md) [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1562s)) ([1:18:00](../../videos/refactoring-ui/eSDRc6kyqBA.md) [▶](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=4680s)) ([6:38](../../videos/refactoring-ui/qyBexrnBz_I.md) [▶](https://www.youtube.com/watch?v=qyBexrnBz_I&t=398s)) ([3:35](../../videos/refactoring-ui/WJDw1J7FZnE.md) [▶](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=215s)) ([57:28](../../videos/refactoring-ui/bsS15ZHc4hc.md) [▶](https://www.youtube.com/watch?v=bsS15ZHc4hc&t=3448s)) ([1:25:04](../../videos/refactoring-ui/2sn600Rw6f4.md) [▶](https://www.youtube.com/watch?v=2sn600Rw6f4&t=5104s)) ([39:19](../../videos/refactoring-ui/0aTRN9CSCY0.md) [▶](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2359s))
- **Source order and placement.**
  - Write HTML in reading order, then move items with `row-start` and `col-start`.
  - Override earlier breakpoint placements explicitly.
  - Give a nested grid the same gap as its parent so edges align.
  - Use `col-start` to create an intentional empty cell.
  
  ([1:33](../../videos/refactoring-ui/WJDw1J7FZnE.md) [▶](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=93s)) ([7:43](../../videos/refactoring-ui/WJDw1J7FZnE.md) [▶](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=463s)) ([9:50](../../videos/refactoring-ui/WJDw1J7FZnE.md) [▶](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=590s)) ([5:39](../../videos/refactoring-ui/WJDw1J7FZnE.md) [▶](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=339s)) ([11:20](../../videos/refactoring-ui/WJDw1J7FZnE.md) [▶](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=680s))

### Jen Simmons (Layout Land)
- **Latest view (2024-02):**
  - Lean on Grid's content-based track sizing, so columns can fit images and text rather than equal fractions.
  - The experimental masonry proposal keeps Grid's column sizing and sets `grid-template-rows: masonry` for unequal-height items.
  
  ([38:36](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2316s)) ([39:36](../../videos/jen-simmons/IoC-4GpBaiA.md) [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2376s))
- **Refactoring older layouts (2020):**
  - Replace float layouts that rely on guessed percentages and clearfixes.
  - Prefer `fr` over percentages, because `fr` keeps a content minimum while percentages can crush content, and gaps push percentage grids past 100%.
  - Recheck margins, since they stop collapsing inside Grid.
  - If a wrapping nav won't wrap, its grid track is probably `max-content`; switch it to `auto`.
  
  ([10:51](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=651s)) ([20:04](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1204s)) ([21:06](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1266s)) ([13:27](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=807s)) ([26:44](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1604s))
- **Choose per container, and mix normal flow, multi-column, Flexbox and Grid (2017–2020).**
  - Flexbox sizes each line independently, which suits nav, toolbars and card internals.
  - Grid shares column boundaries across rows, which suits card collections.
  - Only direct children become grid items, so nest grids or flex containers rather than flattening HTML.
  
  ([27:17](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1637s)) ([33:31](../../videos/jen-simmons/CfXH5b5FpHA.md) [▶](https://www.youtube.com/watch?v=CfXH5b5FpHA&t=2011s)) ([35:32](../../videos/jen-simmons/CfXH5b5FpHA.md) [▶](https://www.youtube.com/watch?v=CfXH5b5FpHA&t=2132s)) ([26:50](../../videos/jen-simmons/jBwBACbRuGY.md) [▶](https://www.youtube.com/watch?v=jBwBACbRuGY&t=1610s)) ([21:58](../../videos/jen-simmons/4O2FSuLkTSc.md) [▶](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1318s)) ([42:26](../../videos/jen-simmons/8rl8QzN_yuU.md) [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2546s)) ([2:05](../../videos/jen-simmons/FEnRpy9Xfes.md) [▶](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=125s)) ([9:50](../../videos/jen-simmons/Qof0XB0yaDs.md) [▶](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=590s)) ([1:33](../../videos/jen-simmons/dQHtT47eH0M.md) [▶](https://www.youtube.com/watch?v=dQHtT47eH0M&t=93s)) ([11:24](../../videos/jen-simmons/-hmOZU7Zk10.md) [▶](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=684s))
- **Changed mind on card rows.**
  - 2014-09 and 2015-05: she recommended Flexbox for card rows (shared height, final row expanding) and used it in production.
  - 2016-11 and 2018-02: she preferred Grid whenever an incomplete last row should keep the same column widths. Flexbox stays inside each card.
  
  ([21:42](../../videos/jen-simmons/kRYrbcGWjzU.md) [▶](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1302s)) ([50:46](../../videos/jen-simmons/ZNpn7FBp_9U.md) [▶](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3046s)) ([case](../../cases/jen-simmons/ZNpn7FBp_9U-developer-documentation-website-3.md), [50:16](../../videos/jen-simmons/ZNpn7FBp_9U.md) [▶](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3016s)) ([20:14](../../videos/jen-simmons/HjMQ8b9S4iU.md) [▶](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1214s)) ([0:31](../../videos/jen-simmons/dQHtT47eH0M.md) [▶](https://www.youtube.com/watch?v=dQHtT47eH0M&t=31s)) ([32:43](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1963s)) ([4:08](../../videos/jen-simmons/dQHtT47eH0M.md) [▶](https://www.youtube.com/watch?v=dQHtT47eH0M&t=248s))
- **Intrinsic responsive collections:**
  - Example: `repeat(auto-fit, minmax(300px, 1fr))` with a 1rem gap. In her demo, 580px holds two 200px-min columns and 600px holds three.
  - Equal columns are `1fr` with a 2em gap. Adding a column re-divides automatically.
  - Use `minmax(0, 1fr)` when tracks must shrink below their content.
  
  ([3:38](../../videos/jen-simmons/dQHtT47eH0M.md) [▶](https://www.youtube.com/watch?v=dQHtT47eH0M&t=218s)) ([55:03](../../videos/jen-simmons/t0b3uBoDkBs.md) [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=3303s)) ([5:39](../../videos/jen-simmons/qNtJ5p3h2A4.md) [▶](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=339s)) ([5:40](../../videos/jen-simmons/tFKrK4eAiUQ.md) [▶](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=340s)) ([7:15](../../videos/jen-simmons/tFKrK4eAiUQ.md) [▶](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=435s)) ([3:34](../../videos/jen-simmons/ZPtpzuRajzM.md) [▶](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=214s)) ([4:06](../../videos/jen-simmons/ZPtpzuRajzM.md) [▶](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=246s)) ([52:59](../../videos/jen-simmons/t0b3uBoDkBs.md) [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=3179s)) ([42:10](../../videos/jen-simmons/jBwBACbRuGY.md) [▶](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2530s)) ([36:14](../../videos/jen-simmons/4O2FSuLkTSc.md) [▶](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2174s))
- **Staged responsiveness instead of breakpoints:**
  - An article track bounded at 40ch–65ch, with `fr` spacer tracks that empty first.
  - Three `1fr` columns plus `minmax(250px, 600px)`.
  - Vertically: auto text rows, a 100–350px image row, and 3fr/1fr empty rows. Whitespace collapses first, then the image shrinks, then the page scrolls.
  
  ([55:34](../../videos/jen-simmons/t0b3uBoDkBs.md) [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=3334s)) ([1:02:04](../../videos/jen-simmons/Gn3JOE6qMuE.md) [▶](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=3724s)) ([45:14](../../videos/jen-simmons/jBwBACbRuGY.md) [▶](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2714s)) ([37:47](../../videos/jen-simmons/4O2FSuLkTSc.md) [▶](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2267s)) ([48:16](../../videos/jen-simmons/jBwBACbRuGY.md) [▶](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2896s)) ([44:59](../../videos/jen-simmons/4O2FSuLkTSc.md) [▶](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2699s)) ([11:47](../../videos/jen-simmons/EEOJZy_Gge4.md) [▶](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=707s)) ([12:18](../../videos/jen-simmons/EEOJZy_Gge4.md) [▶](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=738s))
- **Don't default to 12 equal columns (2015–2019).**
  - Choose counts and ratios (e.g. 1:1.6, golden ratio) for the tone you want.
  - Define grids only around elements that must align.
  - Treat a Grid copy of a 12-column framework as a migration step at most.
  
  ([5:35](../../videos/jen-simmons/0Gr1XSyxZy0.md) [▶](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=335s)) ([47:39](../../videos/jen-simmons/jreccgYLfx8.md) [▶](https://www.youtube.com/watch?v=jreccgYLfx8&t=2859s)) ([55:56](../../videos/jen-simmons/ZNpn7FBp_9U.md) [▶](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3356s)) ([14:59](../../videos/jen-simmons/5Z7lSSMwRgo.md) [▶](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=899s)) ([9:00](../../videos/jen-simmons/TUBWDP-ZS1I.md) [▶](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=540s)) ([16:50](../../videos/jen-simmons/4O2FSuLkTSc.md) [▶](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1010s)) ([43:28](../../videos/jen-simmons/8rl8QzN_yuU.md) [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2608s)) ([9:45](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=585s))
- **Mechanics to internalise:**
  - Placement numbers are lines, not columns: `1 / 3` spans two.
  - Track size and item size are separate, so align items within their areas.
  - Overlap by placing items in intersecting areas instead of absolute positioning.
  - Turn on the grid inspector.
  
  ([36:00](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2160s)) ([21:52](../../videos/jen-simmons/TUBWDP-ZS1I.md) [▶](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1312s)) ([10:47](../../videos/jen-simmons/FEnRpy9Xfes.md) [▶](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=647s)) ([8:14](../../videos/jen-simmons/OxrsO4aIjyc.md) [▶](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=494s)) ([16:06](../../videos/jen-simmons/Qof0XB0yaDs.md) [▶](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=966s)) ([22:09](../../videos/jen-simmons/t0b3uBoDkBs.md) [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=1329s)) ([27:40](../../videos/jen-simmons/Gn3JOE6qMuE.md) [▶](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1660s)) ([31:06](../../videos/jen-simmons/TUBWDP-ZS1I.md) [▶](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1866s)) ([26:17](../../videos/jen-simmons/CfXH5b5FpHA.md) [▶](https://www.youtube.com/watch?v=CfXH5b5FpHA&t=1577s)) ([50:33](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3033s))
- **Fallbacks and subgrid.**
  - 2016–2018: keep a usable baseline outside `@supports (display: grid)` and reset fallback widths and margins inside it.
  - 2018-02: without subgrid, she aligned nested grids via shared viewport units.
  - 2019-07: she uses subgrid for that.
  - 2020-05: adopt a new feature early only if the unsupported rendering is still acceptable.
  
  ([9:50](../../videos/jen-simmons/5Z7lSSMwRgo.md) [▶](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=590s)) ([5:08](../../videos/jen-simmons/dQHtT47eH0M.md) [▶](https://www.youtube.com/watch?v=dQHtT47eH0M&t=308s)) ([4:40](../../videos/jen-simmons/-hmOZU7Zk10.md) [▶](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=280s)) ([11:24](../../videos/jen-simmons/-hmOZU7Zk10.md) [▶](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=684s)) ([12:25](../../videos/jen-simmons/-hmOZU7Zk10.md) [▶](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=745s)) ([29:35](../../videos/jen-simmons/TUBWDP-ZS1I.md) [▶](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1775s)) ([34:49](../../videos/jen-simmons/TUBWDP-ZS1I.md) [▶](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=2089s)) ([37:33](../../videos/jen-simmons/zb8sFmGUbOw.md) [▶](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2253s))

## Where they disagree

- **12 columns as the default.** Malewicz builds on 12 columns (8+4, 6+6, 64/32 at 1,120px), and Schoger/Wathan did in 2018 (3+9 nav/content). Simmons calls 12 equal columns a legacy of float-era percentage math and says to pick counts and ratios per design. ([18:06](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=1086s)) ([7:10](../../videos/michal-malewicz/1sC_KA3kTTo.md) [▶](https://www.youtube.com/watch?v=1sC_KA3kTTo&t=430s)) ([9:12](../../videos/refactoring-ui/S6-q5BheEYU.md) [▶](https://www.youtube.com/watch?v=S6-q5BheEYU&t=552s)) ([5:35](../../videos/jen-simmons/0Gr1XSyxZy0.md) [▶](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=335s)) ([9:45](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=585s)) ([16:50](../../videos/jen-simmons/4O2FSuLkTSc.md) [▶](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1010s))
  - They partly converge. Malewicz now allows local section grids, and Schoger treats his 12×80/20 design grid as a guide rather than a contract. ([3:10:12](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=11412s)) ([3:25:50](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=12350s)) ([40:50](../../videos/refactoring-ui/5tzS5IGNUvk.md) [▶](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=2450s))
- **Hand arithmetic vs browser arithmetic.** Malewicz computes exact card widths by subtraction, even inserting 1px gaps. Simmons argues the browser should do that maths with `fr` and `gap`. Malewicz's numbers are design-tool specs; Simmons is talking about the shipped CSS. ([1:50:17](../../videos/michal-malewicz/ThmHV38Ecqk.md) [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=6617s)) ([1:12:00](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=4320s)) ([3:25:50](../../videos/michal-malewicz/w2mNSOWiZbU.md) [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=12350s)) ([0:00](../../videos/jen-simmons/ZPtpzuRajzM.md) [▶](https://www.youtube.com/watch?v=ZPtpzuRajzM)) ([3:34](../../videos/jen-simmons/ZPtpzuRajzM.md) [▶](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=214s)) ([37:08](../../videos/jen-simmons/Qof0XB0yaDs.md) [▶](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=2228s))
- **Breakpoints vs intrinsic sizing.** Schoger/Wathan switch column counts at explicit breakpoints (`lg` = 1024px, `2xl`). Simmons favours `auto-fit` with `minmax` and bounded tracks that adapt without media queries. ([20:17](../../videos/refactoring-ui/GLPD1z1ZIAw.md) [▶](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1217s)) ([16:52](../../videos/refactoring-ui/z9Tw-R3yMyU.md) [▶](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=1012s)) ([9:40](../../videos/refactoring-ui/hX1zUdj4Dw4.md) [▶](https://www.youtube.com/watch?v=hX1zUdj4Dw4&t=580s)) ([16:19](../../videos/refactoring-ui/hX1zUdj4Dw4.md) [▶](https://www.youtube.com/watch?v=hX1zUdj4Dw4&t=979s)) ([55:03](../../videos/jen-simmons/t0b3uBoDkBs.md) [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=3303s)) ([40:51](../../videos/jen-simmons/aYgMExb-mlo.md) [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=2451s)) ([48:16](../../videos/jen-simmons/jBwBACbRuGY.md) [▶](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2896s))
- **Absolute positioning inside layouts.** Schoger/Wathan still absolutely position a cover image and a play control inside grid children. Simmons pushes Grid overlap specifically to avoid absolute positioning. ([10:52](../../videos/refactoring-ui/oG6XPy1t1KA.md) [▶](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=652s)) ([11:47](../../videos/refactoring-ui/qyBexrnBz_I.md) [▶](https://www.youtube.com/watch?v=qyBexrnBz_I&t=707s)) ([22:09](../../videos/jen-simmons/t0b3uBoDkBs.md) [▶](https://www.youtube.com/watch?v=t0b3uBoDkBs&t=1329s)) ([27:40](../../videos/jen-simmons/Gn3JOE6qMuE.md) [▶](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1660s)) ([24:25](../../videos/jen-simmons/Orgz5cOIXIg.md) [▶](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1465s))

## Cases

- **mObywatel government app.** Nothing sat on a grid, so the screen read poorly. A 30-minute rework onto an 8-pt grid, with spacing derived from font sizes, made it clearer. ([case](../../cases/michal-malewicz/Za-7ZSUR7GI-government-id-app-mobywatel-3.md), [15:59](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=959s))
- **Popular apps audit.** Overlaying a grid taken from one icon offset exposed text lines about 2px off and icons at arbitrary distances. ([13:49](../../videos/michal-malewicz/Za-7ZSUR7GI.md) [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=829s))
- **Developer docs site.** Cards had uneven titles, descriptions and images. Simmons used Flexbox in production so each row sized to its tallest card. ([case](../../cases/jen-simmons/ZNpn7FBp_9U-developer-documentation-website-3.md), [50:16](../../videos/jen-simmons/ZNpn7FBp_9U.md) [▶](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3016s))
- **Simmons's book site redesign.** A one-column grid with flexible empty rows and a 100–350px image row keeps nav links visible on short screens. ([case](../../cases/jen-simmons/EEOJZy_Gge4-author-s-book-and-writing-website-1.md), [4:40](../../videos/jen-simmons/EEOJZy_Gge4.md) [▶](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=280s))
- **Uneven dashboard.** Measured columns of 580px and 418px within 1,000px became a 7/5 split on a 12-column grid. ([3:30](../../videos/refactoring-ui/xIuXxB7qG2Y.md) [▶](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=210s))
- **Long-name test.** Truncation failed until the text container got `flex-1 min-w-0` and avatars and actions got `shrink-0`. ([21:17](../../videos/refactoring-ui/qKRq-tFixWE.md) [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1277s))
- **Nav that wouldn't wrap.** Flex wrapping was blocked by a `max-content` parent grid track. Switching the track to `auto` fixed it. ([26:44](../../videos/jen-simmons/AMPKmh98XLY.md) [▶](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1604s))
- **Cards with protruding icons.** Moving the protrusion inside each grid item (padding plus flow-root) let the gap return to its intended value instead of being inflated. ([57:17](../../videos/refactoring-ui/oQhVNja7Trw.md) [▶](https://www.youtube.com/watch?v=oQhVNja7Trw&t=3437s))
