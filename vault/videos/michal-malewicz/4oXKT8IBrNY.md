---
guru: michal-malewicz
id: 4oXKT8IBrNY
title: "Dynamic Island Animation in Figma Tutorial + Thoughts"
date: 20220908
kind: video
format: teaching
value: high
channel: @MalewiczHype
duration: 11:25
url: https://www.youtube.com/watch?v=4oXKT8IBrNY
transcript: youtube-captions
tags: [portfolio, interaction-design, mobile, alignment, imagery, spacing, geometry, visual-design, layout, hardware-constraints, buttons, figma, animation, prototyping, status-indicators, typography, transitions, timing, motion-design]
---

# Dynamic Island Animation in Figma Tutorial + Thoughts

[Michal Malewicz](../../cards/michal-malewicz.md) · video · 20220908 · 11:25 · [watch](https://www.youtube.com/watch?v=4oXKT8IBrNY)

Michal demonstrates how to recreate Apple's Dynamic Island interaction in Figma using Smart Animate and a fictional food-order confirmation. He covers matching nested corner radii, adapting content between expanded and collapsed states, and adding an intermediate frame to create a more fluid bounce.

## Lessons

- [1:01](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=61s) Add a current platform interaction to a relevant portfolio project to demonstrate that you explore new UI patterns. Why: He argues that incorporating Dynamic Island into an app concept can signal awareness of recent developments to recruiters. #portfolio #interaction-design #mobile
- [2:33](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=153s) Give a cutout product image a solid background, then align the image by eye rather than relying only on geometric centering. Why: The cutout needs a backing shape against the black island, and its visually balanced position may differ from its mathematical center. #alignment #imagery #mobile
- [3:05](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=185s) Check nested corner radii with a temporary outline whose stroke matches the inset; his 24-point inset produces an 8-point inner radius. Why: An excessively rounded inner shape creates uneven spacing around the corners compared with the horizontal and vertical gaps. #spacing #geometry #visual-design
- [4:06](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=246s) Keep content clear of the top-center camera area when designing an expanded Dynamic Island. Why: He positions the title lower so the interface does not overlap the phone's cameras. #mobile #layout #hardware-constraints
- [4:06](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=246s) In this layout, make the confirmation button 44 points high with 24-point side insets and 24-point gaps above and below. Why: Those dimensions maintain the surrounding spacing pattern and allow the button to use the same matched 8-point corner radius. #buttons #spacing #mobile
- [5:08](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=308s) Build both animation states and retain elements needed later at zero opacity in the initial frame (*Figma Smart Animate*). Why: Smart Animate interpolates between screen states; his delivery-time label starts invisible and becomes visible in the collapsed state. #figma #animation #prototyping
- [5:39](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=339s) Morph the confirmation button into a thin progress indicator instead of hiding the entire button (*Figma Smart Animate*). Why: The collapsed state can reuse the button shape to communicate delivery progress beside the time estimate. #animation #buttons #status-indicators
- [6:40](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=400s) Change the product-image container from a rounded square to a circle as the surrounding island collapses into a pill. Why: He finds that the circular image container fits the collapsed pill's geometry better than a small rounded square. #geometry #imagery #mobile
- [7:10](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=430s) Connect expanded and collapsed frames with click-triggered Smart Animate transitions while testing (*Figma Smart Animate*). Why: Manual triggering lets him inspect the transition and notice problems such as text remaining visible too long. #figma #prototyping #animation
- [7:43](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=463s) Move outgoing text into the collapsing island while fading it to zero opacity (*Figma Smart Animate*). Why: Simply fading the text leaves it lingering during the transition; moving it inward makes the content appear to collapse with the container. #animation #typography #transitions
- [8:15](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=495s) Insert an intermediate frame with a narrower pill and smaller progress indicator, then advance to the final frame after a 50-millisecond delay (*Figma Smart Animate*). Why: The extra state lets the progress bar grow into its final size and makes the transition more dynamic than a direct two-frame animation. #animation #prototyping #timing
- [9:18](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=558s) For a more visible bounce, make the intermediate pill 8 points smaller in both width and height, then realign its contents (*Figma Smart Animate*). Why: Briefly undershooting the final dimensions creates a stronger rebound, which he judges more fluid and natural. #animation #motion-design #geometry

## Quotes

- [5:08](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=308s) "because smart animate works by interpolating two different screen states"
- [9:49](https://www.youtube.com/watch?v=4oXKT8IBrNY&t=589s) "nothing really goes that linear in terms of animation"
