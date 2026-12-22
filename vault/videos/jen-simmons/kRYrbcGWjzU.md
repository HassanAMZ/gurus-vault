---
guru: jen-simmons
id: kRYrbcGWjzU
title: "Jen Simmons: Getting Out of Our Ruts"
date: 20140922
kind: talk
format: teaching
value: high
channel: other
duration: 39:57
url: https://www.youtube.com/watch?v=kRYrbcGWjzU
transcript: youtube-captions
tags: [layout, design-process, content, visual-hierarchy, navigation, editorial, responsive-design, grids, proportion, composition, css, scrolling, layers, flexbox, browser-support, cards, alignment, spacing, typography, multicolumn, readability, web-standards, viewport-units, css-shapes, art-direction, inspiration, whitespace, interaction-design, prototyping, user-behavior, publishing]
---

# Jen Simmons: Getting Out of Our Ruts

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20140922 · 39:57 · [watch](https://www.youtube.com/watch?v=kRYrbcGWjzU)

Jen Simmons argues that web design has become trapped in repetitive column-and-sidebar templates and shows how content-led layouts can break that pattern. This 2014 talk explores alternative grids, Flexbox, viewport units, layering, and emerging CSS features, while explaining how to borrow ideas from print without copying interactions that work poorly on the web.

## Lessons

- [1:33](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=93s) Question the overall page structure before deciding which content belongs in each column. Why: Teams often assume the familiar blog-shaped layout is mandatory and only explore rearrangements within it. #layout #design-process #content
- [5:40](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=340s) Keep the main story and its imagery prominent instead of burying them behind oversized carousels and slideshow clicks. Why: The fashion-magazine examples separate photographs from writing and make carefully produced editorial work difficult to reach. #visual-hierarchy #navigation #editorial
- [15:27](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=927s) Choose where supporting content belongs at each screen width instead of automatically stacking whole sidebars below the article. Why: Her responsive examples move individual supporting elements into different positions according to what suits the content. #responsive-design #layout #content
- [18:03](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1083s) Use column proportions deliberately: equal widths feel orderly, while golden-ratio proportions can feel more dynamic (*Golden ratio*). Why: The comparison shows that changing the underlying column mathematics changes the visual character of otherwise similar layouts. #grids #proportion #visual-hierarchy
- [19:05](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1145s) Try a compound grid by overlaying six-column and four-column grids and positioning elements on their combined lines (*Compound grid*). Why: Combining two grids creates placement options beyond a single set of evenly spaced columns. #grids #layout #composition
- [20:08](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1208s) Explore fixed layers, stationary backgrounds, and translucency to create spatial relationships during scrolling. Why: Existing CSS already allowed content and imagery to move independently rather than behaving like a flat sheet of paper. #css #scrolling #layers
- [21:10](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1270s) Introduce newer layout capabilities with usable fallbacks rather than making the entire experience depend on them (*Progressive enhancement*). Why: She recommends progressive enhancement when adopting Flexbox so older browsers can retain a working layout. #css #flexbox #browser-support
- [21:42](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1302s) Use Flexbox for card rows that need equal heights despite unequal content, with remaining cards expanding into available space. Why: Her example keeps each row internally aligned while allowing different rows and incomplete final rows to size themselves differently. #flexbox #cards #layout
- [22:42](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1362s) Use Flexbox to control growth and alignment, including combining a fixed-size item with flexible siblings. Why: The demonstrations show horizontal and vertical distribution, centering, and baseline alignment without older positioning workarounds. #flexbox #alignment #spacing
- [24:44](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1484s) Reserve CSS multicolumn layouts for short text or compact link groups when readers cannot see the column bottoms. Why: Long columns force readers to scroll down and then back up to find the beginning of the next column. #typography #multicolumn #readability
- [27:16](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1636s) Distinguish usable CSS features from proposals before committing a production layout to them. Why: At the time of the talk, Regions remained disputed over markup and performance concerns, with fragmentation discussed as an alternative. #css #browser-support #web-standards
- [28:19](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1699s) Use viewport units when an element should scale with the visible browser frame rather than a fixed pixel measurement. Why: Her demonstration keeps an overlay at 50vh and scales typography with the viewport using CSS rather than JavaScript. #viewport-units #responsive-design #typography
- [29:51](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1791s) Explore CSS Shapes for text that follows an image contour, while checking support before relying on it. Why: She contrasts shape-aware wrapping with fragile, fixed-width handcrafting that breaks when text or production conditions change. #css-shapes #typography #art-direction
- [31:54](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1914s) Study print, film, and animation for compositional ideas without treating their conventions as web requirements. Why: These older media offer extensive design experimentation, but the web has different dimensions, interactions, and technical constraints. #art-direction #inspiration #composition
- [32:56](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=1976s) Do not compress a page merely to avoid additional vertical space. Why: Unlike printed pages, extra web-page height does not carry an additional paper or printing cost. #whitespace #spacing #layout
- [34:30](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=2070s) Test print-inspired interactions rather than assuming they translate well; simulated page turns may be worse than scrolling. Why: Her web-book experiments found page-flipping interfaces awkward and led her back to the web's natural scrolling behavior. #interaction-design #scrolling #prototyping
- [35:30](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=2130s) Do not assume the top of an article page receives the most attention or generalize fold findings to every page type. Why: She cites data from one million visitors across ten publisher sites showing greater interest around the fold, while explicitly limiting its applicability. #visual-hierarchy #scrolling #user-behavior
- [39:37](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=2377s) Judge a layout by how well it delivers the writing, imagery, or other material to its audience. Why: Her closing example uses enlarged garment details to reveal what matters in the photographs, making composition serve the subject. #content #art-direction #visual-hierarchy

## Cases

- [34:30](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=2070s) **Three book publishers exploring web-based books**: The projects needed to determine how books should behave when published directly on the web rather than inside ebook readers. → Prototype multiple approaches instead of copying a printed book. Their simulated page-turning versions felt awkward, so she favored exploring scrolling and the web's variable page dimensions. #publishing #prototyping #interaction-design

## Quotes

- [15:27](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=927s) "stop thinking about sidebars"
- [34:30](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=2070s) "the web wants to scroll"
- [39:37](https://www.youtube.com/watch?v=kRYrbcGWjzU&t=2377s) "the layout is really there to serve that"
