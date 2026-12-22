---
guru: refactoring-ui
id: 5tzS5IGNUvk
title: "Refactoring UI: Laracon AU [Livestream]"
date: 20190315
kind: stream
format: teaching
value: high
channel: @steveschoger
duration: 1:39:48
url: https://www.youtube.com/watch?v=5tzS5IGNUvk
transcript: youtube-captions
tags: [images, color, visual-hierarchy, landing-pages, layout, branding, workflow, gradients, typography, research, buttons, iteration, forms, components, spacing, grids, content, design-systems, tailwind, links, accessibility, consistency, borders, empty-states, logos]
---

# Refactoring UI: Laracon AU [Livestream]

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190315 · 1:39:48 · [watch](https://www.youtube.com/watch?v=5tzS5IGNUvk)

Steve redesigns the Laracon AU conference website in Figma, exploring hero treatments, speaker layouts, schedules, venue imagery, and sponsor sections. He demonstrates practical ways to improve contrast, typography, visual hierarchy, and consistency while preserving alternative designs rather than polishing the first idea.

This is a 1:39:48 video. These are selected points only; watch it for the full teaching.

## Lessons

- [4:19](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=259s) For text over a busy photograph, reduce image contrast and saturation, then add a colored overlay using multiply blending. Why: Changing the text to white was insufficient; simplifying and darkening the image made the lettering easier to distinguish. #images #color #visual-hierarchy #landing-pages
- [6:57](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=417s) Choose a hero photograph whose empty areas accommodate the intended text alignment. Why: With left-aligned copy, placing the recognizable landmark on the right avoids competition between the subject and the words. #layout #images #landing-pages
- [9:33](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=573s) Check whether the hero image makes the page appear to promote the wrong subject. Why: A strongly emphasized landmark made the conference page resemble a website for the landmark itself. #images #branding #landing-pages
- [10:03](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=603s) Collect reference screenshots in the design workspace and borrow specific attributes such as palette or layout. Why: Keeping references beside the work lets him consult the particular details he liked while exploring alternatives. #workflow #color #layout
- [11:36](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=696s) For a restrained gradient, start with the base color and shift its HSL hue by no more than about 30 degrees. Why: Nearby hues create a subtle transition; he tests both directions and chooses the more appealing result. #color #gradients
- [13:47](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=827s) Find useful typefaces by inspecting fonts on well-designed live sites and reviewing examples of fonts in use. Why: Seeing typography in a finished design helps him discover fonts and build a small collection of dependable choices. #typography #research #workflow
- [19:12](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=1152s) After changing typefaces, reassess both size and weight instead of retaining the previous settings. Why: DIN appeared smaller than San Francisco at the same nominal size, so the replacement needed enlargement. #typography #visual-hierarchy
- [20:13](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=1213s) Choose contrasting accent colors by perceived brightness, not merely by picking a different hue. Why: Purple remained too dark against the green background, whereas a brighter yellow could stand out. #color #buttons #visual-hierarchy
- [21:46](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=1306s) On a light colored button, use a dark shade from the same color family for the label. Why: White text lacked contrast on the yellow-orange fill; a darker related shade improved readability without defaulting to black. #buttons #color #typography
- [30:52](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=1852s) Duplicate the current design before trying a substantially different direction. Why: Separate versions preserve earlier ideas and make experimentation possible without overwriting the existing option. #workflow #iteration
- [31:22](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=1882s) When text-over-photo contrast is troublesome, try a split hero with copy on a plain background and imagery beside it. Why: Separating the text from the image provides clear contrast while allowing the photograph to remain prominent. #layout #landing-pages #images
- [34:00](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=2040s) Use a softer text color to distinguish supporting copy from the headline, rather than relying on size alone. Why: He wanted stronger separation between the title and description than their size difference was providing. #typography #visual-hierarchy #color
- [35:03](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=2103s) On white backgrounds, combine a very light input fill with a subtle border, checking that the field still looks enabled. Why: The field needs enough definition to be visible, but an overly gray treatment can resemble a disabled control. #forms #components #color
- [40:50](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=2450s) Use a column grid as a design guide without treating its exact measurements as implementation requirements. Why: His 12-column grid, with 80-pixel columns and 20-pixel gutters, helps alignment but is not intended to dictate the coded layout. #layout #spacing #grids
- [42:31](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=2551s) Evaluate repeated-content layouts against the expected number of items before refining their appearance. Why: A treatment that works for six speakers may consume too much vertical space when the conference needs roughly twelve. #layout #content #spacing
- [51:33](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=3093s) Alternate section backgrounds to give a long marketing page visual rhythm. Why: Moving among white, off-white, strong colors, and occasional photography keeps successive sections visually interesting. #landing-pages #color #layout
- [56:06](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=3366s) Use a predefined type scale with tighter steps at small sizes and larger jumps for headings (*Tailwind default type scale*). Why: He selects from the Tailwind sequence of 12, 14, 16, 18, 20, 24, 30, 36, and 48 rather than choosing arbitrary sizes. #typography #design-systems #tailwind
- [58:45](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=3525s) Adjust link colors for their actual background instead of reusing the same brand shade everywhere. Why: The purple used elsewhere needed a lighter variant to remain distinct on a dark section. #color #links #accessibility
- [59:46](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=3586s) For secondary buttons, consider either an outline or a fill only slightly different from the surrounding background. Why: Both treatments can communicate clickability without giving the secondary action the prominence of a primary button. #buttons #components #visual-hierarchy
- [1:01:48](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=3708s) Desaturate a mixed collection of portraits when inconsistent photography makes the group feel disjointed. Why: The speaker images mixed color, monochrome, studio portraits, and informal scenes; reducing saturation made them more cohesive. #images #consistency #color
- [1:07:48](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=4068s) Test the exact foreground and background color pair with a contrast checker. Why: He verifies the chosen purple link against its dark background instead of relying only on how readable it appears. #accessibility #color #typography
- [1:13:08](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=4388s) Use restrained row dividers to group related schedule details, with a border shade close to the section background. Why: The dividers make each time and speaker easier to associate while avoiding excessively bright rules. #layout #borders #visual-hierarchy
- [1:20:28](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=4828s) Design a useful incomplete-content state using known structure rather than repeating missing-information labels. Why: Even before speakers are confirmed, a visual schedule can show registration and session blocks so visitors understand the day's shape. #empty-states #content #layout
- [1:33:42](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=5622s) Place differently proportioned sponsor logos inside consistent containers with generous surrounding space. Why: Uncontained logos look cluttered; boxes balance their apparent sizes and give each mark room to stand apart. #logos #spacing #layout
- [1:36:44](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=5804s) Separate page sections into interchangeable artboards when you want to compare section-level alternatives. Why: Stacked section artboards let him remove one speaker layout and substitute another without replacing the whole page. #workflow #iteration #layout

## Quotes

- [19:12](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=1152s) "fonts are not necessarily transferable"
- [22:16](https://www.youtube.com/watch?v=5tzS5IGNUvk&t=1336s) "quantity over quality at this point"
