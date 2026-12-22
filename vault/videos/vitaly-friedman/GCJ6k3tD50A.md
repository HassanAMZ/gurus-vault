---
guru: vitaly-friedman
id: GCJ6k3tD50A
title: "Designing For Complex UIs"
date: 20260107
kind: talk
format: teaching
value: high
channel: other
duration: 2:16:15
url: https://www.youtube.com/watch?v=GCJ6k3tD50A
transcript: youtube-captions
tags: [complexity, defaults, enterprise, workflows, prioritization, research, legacy, errors, observation, task-analysis, requirements, design-systems, states, visualization, navigation, layout, hierarchy, ux-metrics, task-success, menus, interaction, keyboard, accessibility, filters, icons, labels, search, sorting, performance, batch-actions, control, exclusion, stability, autocomplete, affordances, pagination, tables, components, mobile, comparison, customization, alignment, readability, bulk-actions, selection, bulk-editing, imports, validation, cognitive-load, memory, panels, dashboards, tradeoffs, metrics, color, domain-learning, controls, ai, ux-impact, onboarding, query-builder, information-architecture, saas, e-commerce, forms, overlays]
---

# Designing For Complex UIs

[Vitaly Friedman (Smashing Magazine)](../../cards/vitaly-friedman.md) · talk · 20260107 · 2:16:15 · [watch](https://www.youtube.com/watch?v=GCJ6k3tD50A)

This video teaches how to improve complex enterprise interfaces without removing capabilities that experts need. It covers domain research and task analysis, navigation, filtering, search, data tables, bulk operations, and actionable dashboards, with examples showing how redesigns can reduce errors and task completion time.

This is a 2:16:15 video. These are selected points only; watch it for the full teaching.

## Lessons

- [30:23](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=1823s) Move complexity into defaults, presets, and system behavior rather than removing capabilities users need (*Tesler's Law of Conservation of Complexity*). Why: Software must accommodate the complexity of real work; the design decision is how much effort the user versus the technology carries. #complexity #defaults #enterprise
- [37:33](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=2253s) Preserve complexity required by the domain while removing complexity introduced by legacy design (*Essential vs. accidental complexity*). Why: Scientific rules can be necessary for accuracy, whereas accumulated UX debt causes avoidable mistakes and difficulty finding things. #complexity #legacy #errors
- [39:35](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=2375s) Observe people doing real work, alongside interviews, and identify operating procedures that must not change. Why: The simulation redesign combined 24 user interviews, 23 work observations, and nine stakeholder sessions to understand workflows and constraints. #research #observation #workflows
- [41:40](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=2500s) Inventory tasks by goal, frequency, difficulty, and required actions, then translate them into interface requirements (*Task analysis*). Why: The simulation team mapped 102 tasks because users followed nonlinear sequences that a single assumed journey could not represent. #task-analysis #requirements #workflows
- [46:44](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=2804s) Evaluate complex-interface redesigns using task completion time, error counts, and recovery time. Why: The simulation case reduced first-success time from four days to six hours and mistake recovery from four to six hours to 20 minutes. #ux-metrics #errors #task-success
- [50:47](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=3047s) Keep nested menus open while the pointer travels toward their submenu, using a safe triangle or a tighter path (*Safe triangle pattern*). Why: Crossing small hover boundaries can close menus accidentally; dense interfaces may need a narrower SVG path to avoid covering neighboring controls. #navigation #menus #interaction
- [58:00](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=3480s) Consider left-to-right relationship filtering when a tree reaches four or more levels (*Relationship filtering*). Why: Two or three nested levels can work, but deeper trees become difficult to navigate and fit into the available space. #navigation #filters #hierarchy
- [1:03:40](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=3820s) Start primary navigation with visible icon labels, removing them only when usage and testing justify it. Why: Few icons are universal, people forget unfamiliar actions, and scanning ten words can be faster than interpreting ten icons. #navigation #icons #labels
- [1:08:15](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=4095s) Design search, filtering, and sorting as connected parts of one finding task. Why: Users often experience them as one activity, even when they search first, filter second, and sort afterward. #search #filters #sorting
- [1:13:19](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=4399s) Keep filters interactive while results update asynchronously instead of blocking the interface after each selection. Why: Users commonly select several filters in one session, so repeated loading interruptions or closing overlays disrupt the task. #filters #performance #interaction
- [1:14:50](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=4490s) For batch filtering, let users make several selections and explicitly apply them together. Why: The Galaxus example lets users finish choosing before opting into a results update. #filters #batch-actions #control
- [1:17:22](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=4642s) Place applied-filter chips above results rather than inside the top of the filter sidebar. Why: A growing chip area in the sidebar shifts the remaining controls and forces users to repeatedly reposition their pointer. #filters #layout #stability
- [1:25:06](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=5106s) Visually distinguish autocomplete suggestions that refine a query from suggestions that immediately execute a search. Why: The small arrow that copies suggestion text into the search field is useful but poorly understood; distinct chips make the actions clearer. #search #autocomplete #affordances
- [1:31:47](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=5507s) Specify table behavior at the cell, row, column, and command levels before assembling the component. Why: Editable content, validation, selection, keyboard support, and error handling introduce different states that a visual table mockup alone misses. #tables #components #states
- [1:36:30](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=5790s) Design mobile table views around comparing one attribute across records and inspecting one record in detail. Why: These are two common table tasks, and supporting them directly is more useful than merely shrinking a desktop table. #tables #mobile #comparison
- [1:37:33](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=5853s) Split wide tables into task-relevant column groups with tabs, while allowing customization when cross-group comparison matters. Why: The example fits 15 columns into three five-column views, but users otherwise lose the ability to see all relevant columns together. #tables #mobile #customization
- [1:41:38](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=6098s) Let users choose both the records and fields involved in a bulk edit before changing values. Why: Shopify's spreadsheet-like editor supports store-wide selection, configurable fields, and edits across multiple cells without repeating individual forms. #bulk-editing #tables #customization
- [1:43:08](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=6188s) Structure bulk import into preparation, file upload, mapping, repair, and final import (*Five-stage bulk import workflow*). Why: Users need format guidance before uploading, and uploaded files or field mappings commonly contain errors that require a separate correction stage. #imports #workflows #validation
- [1:48:12](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=6492s) Make dashboard tradeoffs explicit across screen space, abstraction, page count, and interaction effort (*Dashboard design tradeoff model*). Why: Less space requires less detail, more pages, more interaction, or some combination; all four dimensions cannot be optimized independently. #dashboards #layout #tradeoffs
- [1:50:14](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=6614s) Define actionable ranges for each dashboard metric with stakeholders, and emphasize values that require a response (*Action Dots dashboards*). Why: Normal-range metrics need less attention, while an increase or decrease alone does not explain whether a user should act. #dashboards #metrics #prioritization
- [1:52:15](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=6735s) Pair dashboard status colors with shapes and choose a color-blind-friendly palette. Why: The IBM Carbon example communicates status through more than color, making indicators easier to distinguish accessibly. #dashboards #accessibility #color
- [1:58:54](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=7134s) Learn enough of the domain to explain and design the key user tasks before attempting broader mastery. Why: Full domain understanding can take years, but he considers a strong grasp of the main journeys the minimum needed to design responsibly. #domain-learning #research #task-analysis
- [2:01:26](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=7286s) Expose multi-column sorting as an ordered list of fields with a direction for each, under a simple Sort label. Why: Users need to control both precedence and direction; checkboxes alone leave the sort order ambiguous, and technical terminology adds confusion. #sorting #tables #controls
- [2:06:07](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=7567s) Justify investment in complex UX with evidence of mistakes, blocked tasks, and difficulty finding tools, separating novices from experts. Why: Experienced users may cope well while newcomers struggle, so expert familiarity alone can conceal serious usability problems. #ux-impact #errors #onboarding
- [2:13:01](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=7981s) Consider suggesting structured filters as users type into search, while keeping room for the query itself. Why: The Goldman Sachs example combines text and suggested filters successfully, but several selected chips can otherwise crowd out the search input. #search #filters #query-builder

## Quotes

- [31:56](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=1916s) "You can't enforce consistency in a world which is inconsistent."
- [32:57](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=1977s) "every product is like a city, which means it has islands."
- [1:45:10](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=6310s) "Complex does not mean that it's unmanageable if it makes sense to people who are using it."
