---
guru: refactoring-ui
id: -jix4KyxLuQ
title: "Building a command palette with Tailwind CSS, React, and Headless UI"
date: 20220222
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 37:59
url: https://www.youtube.com/watch?v=-jix4KyxLuQ
transcript: youtube-captions
tags: [command-palette, keyboard, navigation, react, components, accessibility, modals, headless-ui, state, layout, responsive, overflow, color, visual-hierarchy, css, stacking, borders, interaction, search, typography, contrast, architecture, filtering, javascript, empty-states, spacing, feedback, nextjs, performance, usability, browser, events, cleanup, animation]
---

# Building a command palette with Tailwind CSS, React, and Headless UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20220222 · 37:59 · [watch](https://www.youtube.com/watch?v=-jix4KyxLuQ)

This video builds a keyboard-first command palette using Tailwind CSS, React, and Headless UI. It covers accessible modal behavior, searchable results, active-state styling, keyboard shortcuts, client-side navigation, and transitions that avoid distracting state changes.

## Lessons

- [0:02](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=2s) Let users open the palette, search, move through results, and select a destination without touching the mouse. Why: Command palettes are intended to help frequent users access things quickly while staying on the keyboard. #command-palette #keyboard #navigation
- [1:35](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=95s) Mount an app-wide command palette in the shared layout and pass its searchable records through props. Why: The shared layout makes the palette available on every page rather than only within one screen. #react #components #navigation
- [2:36](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=156s) Use Headless UI's Dialog to manage modal accessibility instead of implementing the behavior from scratch. Why: It already handles keyboard navigation, focus trapping, and background scroll locking. #accessibility #modals #headless-ui
- [3:36](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=216s) Control the dialog with one boolean state value connected to its open and onClose props. Why: The dialog can then dismiss itself through Escape or an outside click while React remains responsible for its visibility. #react #modals #state
- [5:39](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=339s) Position the palette about 25vh from the top and make its fixed viewport wrapper vertically scrollable. Why: Viewport-relative placement adapts to screen height, while scrolling keeps oversized content accessible. #layout #responsive #overflow
- [6:41](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=401s) Separate a white modal from the page with a full-screen gray overlay at 75% opacity. Why: Without background contrast, the white palette blends into the underlying interface. #modals #color #visual-hierarchy
- [7:13](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=433s) Give the palette relative positioning so it appears above the fixed overlay. Why: The fixed overlay otherwise stacks in front of the unpositioned palette content. #css #stacking #modals
- [7:44](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=464s) Add a one-pixel black ring at 5% opacity to define the modal's edge subtly. Why: The faint outline adds depth without introducing a visually heavy border. #borders #color #components
- [8:45](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=525s) Set the combobox's as prop to div when applying classes directly to it. Why: Its default fragment produces no DOM element, so there is nowhere to attach those classes. #react #headless-ui #components
- [12:49](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=769s) Use static on Combobox.Options when the surrounding dialog should determine whether the results area is visible. Why: The default combobox behavior waits for interaction before displaying options, which conflicts with this modal-controlled design. #headless-ui #modals #interaction
- [14:51](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=891s) Cap the results list with max-h-96 and add overflow-y-auto. Why: A large result set should scroll inside the palette rather than create an excessively tall window. #layout #overflow #search
- [15:52](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=952s) Make result titles medium-weight and dark, with contextual team labels in a lighter gray. Why: Weight and color distinguish the destination name from supporting context within the same row. #typography #color #visual-hierarchy
- [16:52](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1012s) Style results from the combobox's active state so both arrow-key movement and pointer hovering produce visible feedback. Why: Headless UI already tracks the active option, but users cannot perceive that behavior until styles expose it. #keyboard #interaction #accessibility
- [17:53](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1073s) Switch active-row titles to white and supporting labels to light indigo against the indigo background. Why: The normal dark text loses contrast when the row receives its active background color. #color #contrast #visual-hierarchy
- [18:24](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1104s) Apply overflow-hidden to the rounded palette container when option backgrounds reach its edges. Why: Child backgrounds otherwise cover the parent's rounded corners. #css #borders #components
- [18:55](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1135s) Implement search separately from combobox behavior, choosing local matching, fuzzy search, or an API request as needed. Why: Headless UI intentionally leaves filtering unspecified so the search strategy can fit the application. #search #architecture #headless-ui
- [21:27](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1287s) Lowercase both the query and record title before using includes for simple text matching. Why: Case-sensitive matching incorrectly excludes results when users type a different capitalization. #search #filtering #javascript
- [22:29](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1349s) Render the options container only when the filtered array contains results. Why: An empty options container still contributes padding and leaves an unnecessary blank area below the input. #empty-states #spacing #search
- [23:00](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1380s) Show a no-results message only when the query is nonempty and the filtered result count is zero. Why: This distinguishes an unsuccessful search from the untouched initial state. #empty-states #search #feedback
- [24:01](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1441s) Assign the complete record as each option's value so selection handlers receive the data needed for navigation. Why: The combobox passes that value to onChange for either a click or an Enter-key selection. #react #navigation #components
- [25:34](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1534s) Use the Next.js router for palette navigation instead of assigning window.location.href. Why: Client-side navigation avoids the full-page reload and visible flash demonstrated with location assignment. #nextjs #navigation #performance
- [26:36](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1596s) Explicitly close the palette after a user selects a destination. Why: Client-side navigation preserves the mounted component, so changing routes does not automatically dismiss it. #navigation #state #modals
- [27:37](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1657s) Check browser shortcut conflicts before choosing a command-palette trigger. Why: Command-P already invokes printing on the web, so overriding it can remove an expected browser action. #keyboard #usability #browser
- [28:09](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1689s) Register the global keydown listener inside useEffect and remove the same named handler during cleanup. Why: A reusable handler reference allows the component to unregister its listener when it unmounts. #react #events #cleanup
- [28:40](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1720s) Support both Command-K and Control-K by checking the K key together with either metaKey or ctrlKey. Why: The shortcut should work for users on both Mac and Windows keyboards. #keyboard #accessibility #interaction
- [32:15](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1935s) Fade the overlay in over 300ms with ease-out and out over 200ms with ease-in. Why: The subtle transition makes opening and closing feel less abrupt than an immediate visibility change. #animation #modals #interaction
- [33:16](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1996s) Animate the palette panel separately, combining its opacity change with scaling between 95% and 100%. Why: The panel needs its own transition so it does not appear or disappear abruptly while the overlay fades. #animation #components #modals
- [35:17](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=2117s) Reset the search query in the transition's afterLeave callback rather than immediately on selection. Why: Immediate clearing removes results during the fade-out; delayed clearing preserves the exit animation and restores a clean next opening. #animation #state #search

## Quotes

- [17:22](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1042s) "headless ui doesn't have any styling opinions but it's going to give you the tools to make your own decisions"
- [27:37](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1657s) "be a good citizen and consider whether you're overriding a default browser behavior"
