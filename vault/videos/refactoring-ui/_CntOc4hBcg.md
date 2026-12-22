---
guru: refactoring-ui
id: _CntOc4hBcg
title: "Sorting Tailwind CSS Classes Automatically with Prettier"
date: 20220204
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 9:59
url: https://www.youtube.com/watch?v=_CntOc4hBcg
transcript: youtube-captions
tags: [tooling, formatting, workflow, editor, tailwind, css, organization, spacing, debugging, layout, responsive, consistency]
---

# Sorting Tailwind CSS Classes Automatically with Prettier

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20220204 · 9:59 · [watch](https://www.youtube.com/watch?v=_CntOc4hBcg)

This video shows how to set up Prettier and its Tailwind CSS plugin to sort utility classes automatically, including formatting on save and updating an existing project in bulk. It explains the sorting rules and why class order in HTML is an organizational choice, not what determines which styles win.

## Lessons

- [1:05](https://www.youtube.com/watch?v=_CntOc4hBcg&t=65s) Install Prettier as a development dependency and add a root .prettierrc.json file to establish project-level formatting. Why: The configuration file both accepts formatting options and signals that the project uses Prettier. #tooling #formatting
- [1:36](https://www.youtube.com/watch?v=_CntOc4hBcg&t=96s) Use npx prettier --check index.html to detect formatting problems without modifying the file. Why: The check command reports style issues but leaves the source untouched. #tooling #formatting
- [2:08](https://www.youtube.com/watch?v=_CntOc4hBcg&t=128s) Use Prettier's --write flag to apply formatting, targeting one file, a directory such as src, or the whole project with a period. Why: The write command overwrites the selected files with consistently formatted versions. #tooling #formatting #workflow
- [3:09](https://www.youtube.com/watch?v=_CntOc4hBcg&t=189s) In VS Code, select Prettier as the default formatter and enable Format on Save. Why: Saving then fixes indentation, spacing, and line breaks without a separate terminal command. #editor #formatting #workflow
- [3:39](https://www.youtube.com/watch?v=_CntOc4hBcg&t=219s) Install prettier-plugin-tailwindcss as a development dependency alongside Prettier in the same node_modules directory. Why: In the setup demonstrated, Prettier automatically discovers the plugin when both packages are installed together. #tailwind #tooling #formatting
- [4:39](https://www.youtube.com/watch?v=_CntOc4hBcg&t=279s) Expect Tailwind classes to follow the generated stylesheet's layer order: base, components, then utilities. Why: The plugin mirrors Tailwind's CSS ordering, so a component class such as container precedes utility classes. #tailwind #css #organization
- [5:09](https://www.youtube.com/watch?v=_CntOc4hBcg&t=309s) Within utilities, expect a broad padding class such as p-4 before a more specific class such as pt-2. Why: That sequence mirrors the CSS output, where the top-padding rule follows and overrides the all-sides padding rule. #tailwind #css #spacing
- [5:39](https://www.youtube.com/watch?v=_CntOc4hBcg&t=339s) Do not rearrange classes in HTML to resolve conflicting styles; inspect the generated CSS order instead. Why: Stylesheet source order determines precedence, while class sorting only improves organization and consistency. #tailwind #css #debugging
- [6:10](https://www.youtube.com/watch?v=_CntOc4hBcg&t=370s) Read sorted classes roughly from outside to inside: margin, layout and dimensions, borders, padding, then decoration (*CSS box model*). Why: The order loosely follows the box model and prioritizes structural effects, while keeping related properties such as border width and color together. #tailwind #layout #spacing
- [6:40](https://www.youtube.com/watch?v=_CntOc4hBcg&t=400s) Expect modifier classes after plain utilities, with responsive classes grouped in the breakpoint order defined by the theme. Why: The plugin groups conditional styling rather than scattering hover and responsive variants among ordinary utilities. #tailwind #responsive #organization
- [7:11](https://www.youtube.com/watch?v=_CntOc4hBcg&t=431s) Look at the beginning of a sorted class list for custom classes that Tailwind does not generate. Why: The plugin puts these first to make elements using custom or third-party styling easier to identify. #tailwind #css #organization
- [7:42](https://www.youtube.com/watch?v=_CntOc4hBcg&t=462s) Adopt the plugin's fixed sorting convention rather than trying to configure a team-specific order. Why: Its non-customizable ordering deliberately removes recurring discussions about how classes should be arranged. #tooling #workflow #consistency
- [9:15](https://www.youtube.com/watch?v=_CntOc4hBcg&t=555s) After adding the plugin to an existing project, run npx prettier --write src to sort classes across the source directory at once. Why: The demonstration updates three files in one command instead of opening and saving each template manually. #tailwind #formatting #workflow

## Quotes

- [5:39](https://www.youtube.com/watch?v=_CntOc4hBcg&t=339s) "it's the source order of the generated css that matters"
- [7:42](https://www.youtube.com/watch?v=_CntOc4hBcg&t=462s) "by design there is no way to customize the sort order"
