---
guru: michal-malewicz
id: PFADyVTX97w
title: "Glassmorphism 2.0 - full style breakdown"
date: 20230626
kind: video
format: teaching
value: high
channel: @MalewiczHype
duration: 17:14
url: https://www.youtube.com/watch?v=PFADyVTX97w
transcript: youtube-captions
tags: [glassmorphism, readability, blur, lighting, borders, composition, backgrounds, gradients, texture, opacity, shadows, color, spatial-ui, depth, inner-shadows, app-design, navigation, visual-style, figma, blending-modes, buttons, menus]
---

# Glassmorphism 2.0 - full style breakdown

[Michal Malewicz](../../cards/michal-malewicz.md) · video · 20230626 · 17:14 · [watch](https://www.youtube.com/watch?v=PFADyVTX97w)

This tutorial shows how to build frosted-glass and thicker-looking “deep glass” interface elements in Sketch and Figma using blur, gradients, texture, and layered shadows. It emphasizes matching the background’s lighting and preserving readability, with deep glass best suited to playful controls rather than most everyday app interfaces.

## Lessons

- [2:05](https://www.youtube.com/watch?v=PFADyVTX97w&t=125s) Start a frosted panel with 50% fill opacity, then adjust background blur until underlying edges remain faintly visible without competing with the interface. Why: Excessive blur hides the glass effect, while insufficient blur makes content placed over the background harder to read. #glassmorphism #readability #blur
- [3:06](https://www.youtube.com/watch?v=PFADyVTX97w&t=186s) Use a near-white-to-light-gray border gradient at roughly 50% opacity, aligned with the background’s light source. Why: Matching the border highlights to the scene’s lighting makes the panel look physically consistent with its surroundings. #glassmorphism #lighting #borders
- [3:36](https://www.youtube.com/watch?v=PFADyVTX97w&t=216s) Position frosted panels across a visible background edge rather than entirely inside an already blurred area. Why: The change in the underlying image reveals the panel’s transparency and blur; an indistinct background can conceal the effect. #glassmorphism #composition #backgrounds
- [4:38](https://www.youtube.com/watch?v=PFADyVTX97w&t=278s) Use a radial fill with its brightest area near the light source, becoming darker and more transparent farther away. Why: Uneven illumination gives the surface a more natural appearance than a uniform translucent fill. #gradients #lighting #glassmorphism
- [5:39](https://www.youtube.com/watch?v=PFADyVTX97w&t=339s) Add a finely tiled noise texture at only 1–3% opacity. Why: Subtle grain improves the material effect, but large or conspicuous noise makes the surface look worse. #texture #opacity #glassmorphism
- [6:10](https://www.youtube.com/watch?v=PFADyVTX97w&t=370s) Match the drop shadow to the scene’s shadow direction, soften it, and tint it with a desaturated color sampled from the background object. Why: A restrained, locally colored shadow helps the panel look integrated rather than pasted onto the image. #shadows #color #lighting
- [8:11](https://www.youtube.com/watch?v=PFADyVTX97w&t=491s) For a floating spatial panel, replace the attached drop shadow with blurred shadows on nearby surfaces, adjusting their positions for different surface heights. Why: A panel floating in a room would cast shadows onto furniture or the floor; a raised object such as a book changes where its shadow lands. #spatial-ui #shadows #depth
- [10:14](https://www.youtube.com/watch?v=PFADyVTX97w&t=614s) Build deep glass with ordered inner shadows: white 70% at Y20/blur40, black 50% at Y4/blur4 in Overlay mode, white 40% at Y16/blur8, then white 70% at Y1/blur8 (*Deep glass*). Why: The ordered highlights and dark inset create rounded-looking edges and thickness beyond a flat frosted panel. #glassmorphism #inner-shadows #depth
- [11:15](https://www.youtube.com/watch?v=PFADyVTX97w&t=675s) Reserve deep glass for playful accents or small controls rather than treating it as a default surface for an entire app (*Deep glass*). Why: He explicitly limits its suitability for typical app scenarios and demonstrates it as a navigation accent. #app-design #navigation #visual-style
- [12:49](https://www.youtube.com/watch?v=PFADyVTX97w&t=769s) In Sketch, try increasing saturation beneath the background blur, then adjust blur so the stronger colors do not reduce readability. Why: Amplifying the underlying colors makes the panel appear to interact with light and occupy the scene more convincingly. #color #blur #readability
- [14:51](https://www.youtube.com/watch?v=PFADyVTX97w&t=891s) For the Figma workaround, duplicate the panel underneath, remove its blur and existing inner shadows, set a fully white fill to Overlay at 100%, then add the black Y4/blur4 inner shadow to that lower layer. Why: The extra layer approximates the background enhancement and inset effect that he cannot apply directly with Figma’s available controls. #figma #blending-modes #glassmorphism
- [15:52](https://www.youtube.com/watch?v=PFADyVTX97w&t=952s) Try deep glass on floating buttons or simple vertical and horizontal menus, and combine it with conventional frosted panels (*Deep glass*). Why: Small, bounded controls provide practical places for the stronger material effect without requiring the whole interface to use it. #buttons #menus #glassmorphism

## Quotes

- [12:18](https://www.youtube.com/watch?v=PFADyVTX97w&t=738s) "It still has to be readable. It still has to be visible."
- [16:52](https://www.youtube.com/watch?v=PFADyVTX97w&t=1012s) "It's all about experimenting."
