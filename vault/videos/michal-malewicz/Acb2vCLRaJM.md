---
guru: michal-malewicz
id: Acb2vCLRaJM
title: "Animate color change of real products - Figma Smart Animate Tutorial part 4"
date: 20221010
kind: video
format: teaching
value: high
channel: @MalewiczHype
duration: 10:32
url: https://www.youtube.com/watch?v=Acb2vCLRaJM
transcript: youtube-captions
tags: [figma, masking, product-imagery, shadows, lighting, gradients, image-cleanup, blend-modes, color, animation, prototyping, layer-structure, vector-editing, selection-states, color-selectors, sizing, ui-controls, smart-animate]
---

# Animate color change of real products - Figma Smart Animate Tutorial part 4

[Michal Malewicz](../../cards/michal-malewicz.md) · video · 20221010 · 10:32 · [watch](https://www.youtube.com/watch?v=Acb2vCLRaJM)

This tutorial shows how to prototype an animated product-color selector in Figma using a chair photograph, masks, color overlays, and Smart Animate. It also covers recreating realistic shadows, keeping the chair legs unchanged, and showing which color is selected.

## Lessons

- [1:03](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=63s) Isolate a photographed product by tracing its outline, adding a fill, and using the shape as a mask beneath the image. Why: The mask removes the original background so the product can sit inside a new interface. #figma #masking #product-imagery
- [1:35](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=95s) Build product shadows from small blurred ellipses beneath contact points and a larger, blurrier ellipse extending away from the light. Why: He follows the photograph's right-to-left lighting to make the isolated chair look naturally grounded. #shadows #lighting #product-imagery
- [2:07](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=127s) Recreate directional shadow shapes with pen-drawn wedges, fading linear gradients, and a little layer blur. Why: These shapes reproduce the directional shadows visible in the original photograph. #shadows #gradients #figma
- [4:11](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=251s) Soften an unwanted dark edge by placing a color-matched ellipse inside the mask and applying roughly 10 units of layer blur. Why: Duplicating the blurred patch creates a smoother blend over the distracting edge. #image-cleanup #masking #figma
- [5:12](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=312s) Copy the color swatch shapes into the product mask, place them above the photo, and set their blend mode to Color. Why: The overlays recolor the photographed product while retaining its visible photographic detail. #blend-modes #color #product-imagery
- [5:44](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=344s) Stack the color overlays at the same center point, with the initial color underneath, then enlarge the chosen overlay to cover the product. Why: Animating the overlay's expansion produces a spreading color-change effect rather than an abrupt replacement. #animation #color #prototyping
- [6:15](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=375s) Separate recolorable upholstery from fixed-color legs using two copies of the product group and a body-only mask. Why: The lower copy preserves the original legs while the upper masked copy receives the color overlays. #masking #color #layer-structure
- [6:47](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=407s) After deleting unwanted parts of a vector mask, reconnect the open nodes before flattening and applying the mask again. Why: Removing the legs leaves an incomplete shape that disappears until its remaining outline is connected. #vector-editing #masking #figma
- [7:51](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=471s) Put a white checkmark inside every color selector and set unselected checkmarks to zero opacity. Why: The visible checkmark identifies the active color while keeping matching elements available across animation states. #selection-states #color-selectors #prototyping
- [8:23](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=503s) Use a restrained size change for selection, increasing the active color selector from 60 × 60 to 70 × 70. Why: He presents a small enlargement as an optional additional indicator without making the selected control excessively large. #selection-states #sizing #ui-controls
- [8:57](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=537s) Connect the color states with Smart Animate set to 500 ms, and add a reverse interaction on the original color selector (*Figma Smart Animate*). Why: The linked frames animate the expanding overlay and let users switch back to the starting color. #smart-animate #animation #prototyping

## Quotes

- [9:58](https://www.youtube.com/watch?v=Acb2vCLRaJM&t=598s) "just play around explore and most of all have fun"
