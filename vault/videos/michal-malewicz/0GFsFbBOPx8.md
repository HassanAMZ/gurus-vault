---
guru: michal-malewicz
id: 0GFsFbBOPx8
title: "Claymorphism in Figma Tutorial"
date: 20211221
kind: video
format: teaching
value: medium
channel: @MalewiczHype
duration: 9:44
url: https://www.youtube.com/watch?v=0GFsFbBOPx8
transcript: whisper-large-v3-turbo
tags: [claymorphism, shapes, figma, color, shadows, visual-hierarchy, buttons, spacing, illustration, icons, layout, consistency, typography, conversion]
---

# Claymorphism in Figma Tutorial

[Michal Malewicz](../../cards/michal-malewicz.md) · video · 20211221 · 9:44 · [watch](https://www.youtube.com/watch?v=0GFsFbBOPx8)

A step-by-step Figma tutorial for a claymorphic pop-up card: an inflated white card with a 'Hi!' button, 3D hand icons and custom shadows. He gives exact corner radii, inner and drop shadow values, and color rules. He also explains how to tone the style down for real interfaces. It opens with a plug for his paid mobile-app course.

## Lessons

- [0:34](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=34s) Give a clay card a corner radius well above 50. On this card 200 made a full pill, so he aimed between, at about 100 to 120 (*claymorphism*). Why: The style needs heavy rounding without collapsing into a pill shape. #claymorphism #shapes #figma
- [1:08](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=68s) Make the 'inflated' look by bowing the edges outward. Either Ctrl/Cmd-drag an edge, or enter edit mode, add a point at the middle of the top edge and drag its handles. Bow the top and bottom edges most; the sides are optional. Why: Most of the puffy effect comes from the curved top and bottom edges. He notes Sketch handles this more smoothly than Figma. #claymorphism #figma #shapes
- [1:44](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=104s) Set the clay card's fill to pure white, not Figma's default gray. Why: He says gray simply doesn't work in this style. #claymorphism #color
- [2:16](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=136s) Main inner shadow: x and y at -24, blur at double that (48). Color it with a blue from the background, but not the topmost gradient shade. Why: Tying the shadow color to the background keeps it consistent. The negative offset spills shadow onto the top and left edges, which creates the depth. #shadows #claymorphism #color
- [2:16](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=136s) Optionally add a second, lighter inner shadow at half the values (12/12, blur 24). Use a lighter shade of the first shadow's color. Why: One inner shadow already works. The second makes the effect more visible. #shadows #claymorphism
- [2:52](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=172s) Drop shadow: use the background blue but darker, offset bottom-right (same direction as the large inner shadow), sized 24/24 with blur 48. Then tune brightness and saturation. Why: The drop shadow should follow the same implied light direction as the inner shadow. #shadows #claymorphism #visual-hierarchy
- [3:22](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=202s) Make sure the edge where the inner shadow meets the drop shadow stays crisp and visible, not blurry. Why: The shape needs a clear edge to stand out from the background. #shadows #claymorphism
- [3:55](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=235s) Round the button to about 40 at this size so it isn't a pill. Make its fill a darker, more saturated version of the background blue by shifting the hue. Why: The button must be more visible than the card it sits on. Bowing its edges is optional when the card already has that shape. #buttons #color #claymorphism
- [4:27](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=267s) Scale shadows to the object's size. On the smaller button, use -12/-12 with blur 24 for the main inner shadow and 6/6 with blur 12 for the secondary one. Why: A smaller object needs proportionally smaller shadows to look right. #shadows #buttons #spacing
- [5:00](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=300s) Color shadows with a more saturated or darker version of the object's own color, never black at low opacity. Why: He calls this one of the better ways to make nice-looking buttons. #shadows #color #buttons
- [5:30](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=330s) Give the button's drop shadow a y-offset only, with no x-offset and blur around 24. Use the darker blue from its inner shadow, and raise opacity only while the edge stays clean. Why: He says the button looks a lot nicer with shadow only on the y axis. #buttons #shadows
- [6:00](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=360s) Don't inflate every element. If the card is already very puffy, keep the button's edges straight and let its inner shadow supply the depth. Why: The card is already over the top, so a standard button balances it. #visual-hierarchy #buttons #claymorphism
- [6:31](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=391s) Add 3D icons as transparent PNGs, rotated or flipped to fit. He used Icons8. Place the pointing finger about mid-height on the button and slightly left of center. Why: Offsetting it slightly distributes optical weight and looks more natural. #illustration #icons #layout
- [7:06](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=426s) Make custom contact shadows for 3D objects from a blurred oval. Color it from the object's darker parts, put it beneath the object in the layer list, lower its opacity, and match the scene's light direction. Why: Shadows and highlights must agree with the light source already set on the card, or the scene looks wrong. #shadows #illustration #consistency
- [7:36](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=456s) Put a darker-blue, layer-blurred oval under the fingertip so the button looks pushed in. Why: With enough blur it reads as a balloon-like button being pressed. This only suits exploratory illustration, not real UI. #illustration #buttons
- [8:07](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=487s) Replace black text with the brand blue, desaturated and darkened to a dark gray with a hint of blue. Why: Tinted dark text is far more consistent with the rest of the palette than pure black. #typography #color #consistency
- [8:07](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=487s) Use spacer squares to optically center button text. In an illustration, half-pixel positions like 436.5 are fine because nothing will be coded. Why: Exact optical centering matters visually. Pixel-grid limits only apply when the design will be built. #typography #spacing #buttons
- [9:10](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=550s) For a real interface, tone the clay effect down from illustration level. Keep the clay-style buttons (*claymorphism*). Why: He asserts these buttons are 'proven to be quite effective' but gives no data. #buttons #conversion #claymorphism

## Quotes

- [1:44](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=104s) "gray is really not gonna work in this style"
- [5:00](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=300s) "don't go with a black shadow that has some opacity"
- [6:00](https://www.youtube.com/watch?v=0GFsFbBOPx8&t=360s) "the card itself the window itself is actually pretty over the top already so the button can be pretty standard"
