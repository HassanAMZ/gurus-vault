---
guru: refactoring-ui
id: 0EAEbDq9xS8
title: "Building a landing page with Tailwind CSS"
date: 20240603
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:17:40
url: https://www.youtube.com/watch?v=0EAEbDq9xS8
transcript: youtube-captions
tags: [layout, landing-pages, workflow, html, components, spacing, decoration, css, svg, tailwind, color, gradients, visual-comparison, typography, buttons, flexbox, visual-hierarchy, borders, shadows, figma, debugging, maintainability, accessibility, positioning, navigation, interaction]
---

# Building a landing page with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20240603 · 1:17:40 · [watch](https://www.youtube.com/watch?v=0EAEbDq9xS8)

Adam implements a Figma marketing-page hero in Tailwind CSS, working through navigation, typography, buttons, gradients, and decorative grid lines. The stream teaches how to translate detailed visual designs into maintainable, content-aware HTML and CSS, while leaving responsive layouts and hover states unfinished.

This is a 1:17:40 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:07](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=187s) Start with the page structure and rough element sizes before polishing visual effects. Why: He first places navigation, headline, supporting text, and actions so later styling happens within an established layout. #layout #landing-pages #workflow
- [5:44](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=344s) Use anchors for calls to action that navigate, even when they look like buttons. Why: He identifies the hero actions as navigation links rather than choosing their HTML element from their appearance. #html #components #landing-pages
- [7:15](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=435s) Apply the hero's outer inset to its own wrapper instead of padding the entire main element. Why: Other sections in the design need to extend to the viewport edges. #layout #spacing #landing-pages
- [7:45](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=465s) Avoid adding bottom padding merely to make all four sides numerically equal. Why: An invisible 8-pixel bottom inset would complicate subsequent spacing calculations without creating a visible benefit. #spacing #layout
- [10:18](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=618s) Treat lines that extend beyond navigation boundaries as a separate decorative layer. Why: Their geometry does not match the navigation's normal content box, so separating them makes the layout easier to reason about. #layout #decoration #css
- [14:24](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=864s) Normalize an exported logo's frame to a useful sizing token without enlarging the artwork. Why: A 36-pixel frame accommodates the 34-pixel logo and allows the SVG to use Tailwind's h-9 utility. #svg #spacing #tailwind
- [20:03](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=1203s) Evaluate translucent component colors over their intended background, not a temporary flat fill. Why: The announcement pill's dark color at roughly 35% opacity looks much richer over the gradient than over the placeholder background. #color #components #gradients
- [28:20](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=1700s) Match the browser viewport and zoom to the design before comparing visual details. Why: He sets the browser to 1440 pixels wide and both views to 50% so size differences are meaningful. #workflow #layout #visual-comparison
- [29:25](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=1765s) Check text clipping when using a line height equal to the font size. Why: He flags that a line height of 1 can cut off descending letter shapes while implementing the button text. #typography #buttons #css
- [30:26](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=1826s) Place padded anchor buttons in a flex layout so their boxes participate properly in layout. Why: Inline anchors initially overlap adjacent text; making them flex items gives them block-like layout behavior. #buttons #flexbox #spacing
- [31:58](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=1918s) An outlined secondary button can extend slightly beyond a solid button while still looking correctly sized. Why: The reference places the secondary button's ring outside its box, and he judges that optical relationship more important than equal outer dimensions. #buttons #visual-hierarchy #borders
- [34:03](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=2043s) Compose button depth from independent outer shadows, inset shadows, and rings. Why: Tailwind 4 provides separate slots for these effects, letting him recreate the button without collapsing everything into one custom shadow. #tailwind #buttons #shadows
- [38:17](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=2297s) Verify Figma shadow blur visually rather than assuming its numeric value maps directly to CSS. Why: He notes that Figma blur values can differ from their CSS equivalents while recreating the inset shadow. #figma #shadows #css
- [43:04](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=2584s) Control supporting-copy wrapping with a maximum width, then set its surrounding spacing explicitly. Why: He uses max-w-lg for the paragraph and follows the design's 24-pixel headline gap and 48-pixel action gap. #typography #spacing #landing-pages
- [52:10](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=3130s) Tune a custom gradient's angle by comparing the resulting color placement with the reference. Why: Changing the trial angle from 125 to about 145 degrees makes the hero background look closer to the Figma design. #gradients #color #css
- [52:40](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=3160s) Use eight-digit hex colors when an arbitrary CSS color needs an alpha channel. Why: He explains that the final two digits encode opacity, using #ffffff4d for white at approximately 30%. #color #css #shadows
- [55:51](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=3351s) Inspect per-letter spacing in the design before assuming a browser font mismatch. Why: The headline's uneven spacing turns out to come from manual character adjustments in Figma rather than simply the wrong font. #typography #figma #debugging
- [1:00:09](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=3609s) Express decorative-layer offsets as calculations tied to the padding they compensate for. Why: Combining the two spacing values in calc makes the full-width extension easier to understand later than an unexplained total. #spacing #css #maintainability
- [1:01:41](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=3701s) Add a very low-opacity inset ring to give a gradient panel a subtle edge. Why: The roughly 5% black ring changes appearance with the underlying gradient instead of producing a heavy, uniform border. #borders #gradients #color
- [1:02:11](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=3731s) Mark purely decorative containers with aria-hidden="true". Why: He uses the attribute to explicitly identify the grid-line layer as visual decoration rather than meaningful content. #accessibility #html #decoration
- [1:05:56](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=3956s) Position decorative markers relative to the content item they belong to. Why: Plus signs attached to individual navigation wrappers move automatically when a logo or label changes width. #layout #positioning #decoration
- [1:10:06](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=4206s) Stretch navigation wrappers to a common height before positioning shared top and bottom decorations. Why: The logo and announcement have different heights; moving padding onto the wrappers makes marker offsets consistent. #flexbox #spacing #navigation
- [1:13:20](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=4400s) Decide whether navigation spacing belongs on a link or its wrapper by considering the intended hover treatment. Why: He puts 16-pixel horizontal padding on the wrappers and removes the parent gap, while noting that hover styles determine the correct boundary. #navigation #spacing #interaction
- [1:14:55](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=4495s) Get a complex visual treatment working before extracting reusable components around its stable structure. Why: After implementing the grid and markers, he proposes separating decoration from slotted content to simplify reuse and cleanup. #components #maintainability #workflow

## Quotes

- [20:03](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=1203s) "The gradient kind of makes it seem like it's more complicated than it is."
- [1:12:48](https://www.youtube.com/watch?v=0EAEbDq9xS8&t=4368s) "But, when you have a really particular design, kind of how it's got to be, I guess."
