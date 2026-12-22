---
guru: refactoring-ui
id: lkKGQVHrXzE
title: "Designing with Claude Code"
date: 20260320
kind: video
format: teaching
value: high
channel: @steveschoger
duration: 1:00:31
url: https://www.youtube.com/watch?v=lkKGQVHrXzE
transcript: youtube-captions
tags: [ai-workflow, landing-pages, layout, screenshots, visual-hierarchy, image-quality, color, consistency, borders, shadows, components, typography, fonts, headlines, spacing, buttons, alignment, css, navigation, simplification, social-proof, section-headings, copywriting, features, border-radius, design-tools, stats, testimonials, readability, footer]
---

# Designing with Claude Code

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20260320 · 1:00:31 · [watch](https://www.youtube.com/watch?v=lkKGQVHrXzE)

Steve builds and refines a finance-app marketing page using Claude Code, showing how targeted visual adjustments improve an AI-generated starting point. He demonstrates screenshot treatments, typography, button sizing, section layouts, spacing, and decorative borders, including temporary editing tools for precise image cropping.

This is a 1:00:31 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:40](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=220s) Use an actual product screenshot in the hero when you lack custom illustrations. Why: A screenshot adds visual interest while replacing the agent's guessed interface with the real product. #landing-pages #screenshots #visual-hierarchy
- [4:43](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=283s) Match the landing page's gray palette and screenshot framing to the product UI. Why: He notices a slate-versus-neutral mismatch and incorrect corner rounding that make the screenshot feel inconsistent with its surroundings. #color #consistency #screenshots
- [5:45](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=345s) For a crisp edge over a shadow, try an outer ring using gray 950 at 10% opacity instead of a solid gray border. Why: He finds that opaque borders and shadows produce a muddy edge, while a translucent ring blends more cleanly. #borders #shadows #components
- [7:17](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=437s) Explicitly request variable Inter when you need its display treatment, alternate glyphs, and intermediate weights. Why: The agent initially chooses a basic version that does not expose the typographic controls he wants. #typography #fonts #ai-workflow
- [8:50](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=530s) Use an intermediate variable-font weight such as 550 when 500 feels too light and 600 feels too heavy. Why: Variable fonts let him tune headline emphasis without choosing between two unsuitable preset weights. #typography #visual-hierarchy
- [9:21](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=561s) Try tighter letter spacing for display text once its size exceeds roughly 24–30 pixels. Why: He tightens the headline to give the larger type more visual impact. #typography #headlines #spacing
- [10:23](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=623s) Try a 3/5–2/5 hero split: headline on the left, supporting copy and buttons on the right, aligned at the top. Why: The uneven split gives the headline more weight and uses the available space more interestingly than a default centered layout. #landing-pages #layout #visual-hierarchy
- [12:58](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=778s) For compact hero buttons, try 14-pixel text and padding that produces about 38 pixels of height rather than fixing the height. Why: The initial buttons feel oversized and clunky relative to the rest of the hero. #buttons #spacing #typography
- [14:38](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=878s) Check buttons' visible outer dimensions, not just their nominal sizes, when mixing ringed and unringed styles. Why: A ring makes one button appear two pixels taller than its neighbor despite otherwise matching dimensions. #buttons #borders #alignment
- [18:51](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1131s) Group navigation links near the logo and make navigation buttons smaller than the hero CTA. Why: The centered links create a busy three-part header, and a large navigation button competes with the main action. #navigation #visual-hierarchy #buttons
- [23:35](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1415s) Consider removing a customer-logo section's heading when the logos already communicate its purpose. Why: He treats the label as unnecessary explanation and simplifies the section to the logos themselves. #landing-pages #simplification #social-proof
- [25:05](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1505s) Create an inline section heading by giving the title and supporting sentence the same size, then muting the supporting text. Why: The two parts read as one continuous block while color preserves their hierarchy. #typography #section-headings #color
- [27:06](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1626s) Size heading blocks in ch units to tune their reading width; he settles on about 40ch. Why: Character-based sizing follows the type more naturally than an unrelated fixed width. #typography #css #spacing
- [30:48](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1848s) Illustrate each feature with a crop of the relevant product area, including useful tooltips when appropriate. Why: He pairs revenue tracking with its chart and forecasting with its forecast panel instead of reusing an undifferentiated dashboard view. #screenshots #features #landing-pages
- [32:51](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1971s) When nesting a screenshot inside a rounded card, make the inner and outer corner radii concentric. Why: With an approximately 8-pixel inset, the inner curve should follow the outer curve rather than look independently rounded. #border-radius #components #spacing
- [35:26](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2126s) Ask the coding agent for a temporary inline crop-and-zoom editor when image positioning is easier to judge visually. Why: He adjusts the screenshots directly, copies the resulting values into the code, and removes the editing tool. #ai-workflow #screenshots #design-tools
- [38:03](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2283s) Use a softly tinted image well to separate screenshots from a white page without a heavy card border. Why: He tests gray 950 at 2.5% opacity, increases it to 5%, and removes the container border to help the image stand out. #color #screenshots #components
- [41:06](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2466s) Scale screenshot-well padding with the component: the large hero gets about 64 pixels rather than the feature cards' tight inset. Why: He wants the bigger presentation to have more breathing room while retaining the same visual treatment. #spacing #screenshots #landing-pages
- [42:07](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2527s) To anchor a hero screenshot at the bottom of its well, remove bottom padding, crop the lower edge, and remove the exposed bottom rounding. Why: He crops roughly 10 pixels to hide an unwanted gray edge, then adds a subtle overlaid container ring for definition. #screenshots #layout #borders
- [44:20](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2660s) Test text-pretty and text-balance against the actual copy rather than assuming one wrapping rule always works. Why: Text-pretty helps a section heading, but he later switches the CTA to text-balance because its trial wording still wraps awkwardly. #typography #css #copywriting
- [48:24](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=2904s) When placing white testimonial text over a photograph, darken the lower image area with a gradient. Why: The darker area behind the bottom-aligned quote improves text separation without darkening the entire portrait equally. #testimonials #color #readability
- [52:03](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3123s) Simplify a busy footer by removing redundant logo copy, reducing link text, and shrinking social icons. Why: He replaces the full logo with its mark, removes the description beneath it, and uses smaller elements to reduce visual clutter. #footer #simplification #visual-hierarchy
- [53:36](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3216s) Use a decorative page grid to add structure and visual interest when custom graphics are limited (*canvas grid*). Why: Thin container-edge lines and section dividers give the page an additional visual layer without requiring illustrations. #landing-pages #layout #borders
- [56:10](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3370s) Let decorative grid lines sit close to boxed content, but give unboxed headings and copy more padding (*canvas grid*). Why: He specifies 8-pixel spacing around containers while leaving extra room for text, rather than applying one spacing value everywhere. #spacing #layout #borders
- [58:17](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3497s) Extend horizontal section dividers across the viewport while keeping vertical grid lines aligned to the page container (*canvas grid*). Why: The wider horizontal lines add visual interest during scrolling without changing the content's vertical alignment. #layout #borders #landing-pages

## Quotes

- [4:11](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=251s) "Capture it at 3x so it's high resolution."
- [27:06](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=1626s) "Sometimes you got to Goldilocks it."
- [58:17](https://www.youtube.com/watch?v=lkKGQVHrXzE&t=3497s) "Keep the vertical lines where they are."
