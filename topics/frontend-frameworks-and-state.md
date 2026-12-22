---
topic: frontend-frameworks-and-state
gurus: [michal-malewicz, refactoring-ui, vitaly-friedman, jen-simmons, talia-wolf]
built: 2026-11-13
---

# Implement the frontend and manage state

Build web applications with frameworks, routing, rendering, and state management. · [[cards/michal-malewicz|Michal Malewicz]] · [[cards/refactoring-ui|Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)]] · [[cards/vitaly-friedman|Vitaly Friedman (Smashing Magazine)]] · [[cards/jen-simmons|Jen Simmons (Layout Land)]] · [[cards/talia-wolf|Talia Wolf (GetUplift)]]

# Implement the frontend and manage state

## In short
- **Put shared state in the parent and keep controls stateless.** Store the value in the common parent. Have each control receive the value and emit changes. Do this whenever several components or a form submission depend on the value, such as billing frequency, the selected plan, the theme, or a list of notifications. ([[videos/refactoring-ui/Qm80M0HPxl8|26:21]] [▶](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1581s)) ([[videos/refactoring-ui/Qm80M0HPxl8|44:05]] [▶](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=2645s)) ([[videos/refactoring-ui/fx2lbOCAqrg|7:46]] [▶](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=466s)) ([[videos/refactoring-ui/pgtx4mtFlME|41:51]] [▶](https://www.youtube.com/watch?v=pgtx4mtFlME&t=2511s)) ([[videos/refactoring-ui/iQ-9EfQpoIE|37:49]] [▶](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2269s))
- **Use headless primitives for complex widgets.** Menus, dialogs and comboboxes carry a lot of hidden behaviour: focus trapping, keyboard handling, ARIA roles and scroll locking. Use a headless library for that work, use the WAI-ARIA pattern as your checklist, and keep the visual design and data logic (such as search) in your own code. ([[videos/refactoring-ui/-jix4KyxLuQ|2:36]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=156s)) ([[videos/refactoring-ui/qJnIJa-cF2M|1:32]] [▶](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=92s)) ([[videos/refactoring-ui/qJnIJa-cF2M|2:34]] [▶](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=154s)) ([[videos/refactoring-ui/-jix4KyxLuQ|18:55]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1135s))
- **Start with semantic HTML and CSS, and use JavaScript only where it does real work.** Don't adopt a framework, polyfill or JS-driven layout until you can name the problem it solves for your project. ([[videos/vitaly-friedman/4TPjXA_yWPs|45:41]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=2741s)) ([[videos/jen-simmons/u00FY9vADfQ|8:12]] [▶](https://www.youtube.com/watch?v=u00FY9vADfQ&t=492s)) ([[videos/jen-simmons/zb8sFmGUbOw|31:23]] [▶](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=1883s)) ([[videos/jen-simmons/PZPPwxumEzs|20:03]] [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1203s)) ([[videos/jen-simmons/PZPPwxumEzs|28:15]] [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1695s)) ([[videos/jen-simmons/75qGozU0DPY|9:43]] [▶](https://www.youtube.com/watch?v=75qGozU0DPY&t=583s))
- **Don't destroy the user's place when the UI updates.**
  - Refresh filtered results independently of the filter controls.
  - Keep scroll position and open sections.
  - Make long lists and infinite scroll bookmarkable or shareable.
  - Navigate with the client-side router instead of a full reload.

  ([[videos/vitaly-friedman/2hlQqMigGZg|24:29]] [▶](https://www.youtube.com/watch?v=2hlQqMigGZg&t=1469s)) ([[videos/vitaly-friedman/2hlQqMigGZg|39:49]] [▶](https://www.youtube.com/watch?v=2hlQqMigGZg&t=2389s)) ([[videos/vitaly-friedman/EEbpwEzB42w|2:07:29]] [▶](https://www.youtube.com/watch?v=EEbpwEzB42w&t=7649s)) ([[videos/refactoring-ui/-jix4KyxLuQ|25:34]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1534s))
- **Extract components only once you understand them.** Build interactive pieces inline first. Then pull them into small, unexported components in the same file. Move a component to its own file with props only when other pages need it. ([[videos/refactoring-ui/nMsR7N251EM|1:32]] [▶](https://www.youtube.com/watch?v=nMsR7N251EM&t=92s)) ([[videos/refactoring-ui/xIuXxB7qG2Y|42:48]] [▶](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=2568s)) ([[videos/refactoring-ui/u2jiRjyUbwA|3:04]] [▶](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=184s)) ([[videos/refactoring-ui/v-mkUxhaFVA|7:07]] [▶](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=427s))
- **Remove every global listener you add.** Pair each document-level keydown listener with cleanup on unmount or destroy, using the same named handler for both. ([[videos/refactoring-ui/-jix4KyxLuQ|28:09]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1689s)) ([[videos/refactoring-ui/If6XdbBQqmY|9:47]] [▶](https://www.youtube.com/watch?v=If6XdbBQqmY&t=587s)) ([[videos/refactoring-ui/nMsR7N251EM|17:59]] [▶](https://www.youtube.com/watch?v=nMsR7N251EM&t=1079s))

## By guru

### Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)
- **2023–2025: keep work out of the framework's state where the platform can handle it.**
  - Drive scroll-linked opacity through Framer Motion values, which update outside React's render loop. ([[videos/refactoring-ui/UPmToW0kqVw|3:44]] [▶](https://www.youtube.com/watch?v=UPmToW0kqVw&t=224s))
  - Style a checked radio's label with CSS `:has()` instead of duplicating the selection in React state. ([[videos/refactoring-ui/CLkxRnRQtDE|20:32]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=1232s))
  - Use the no-script CSS variant to style for disabled JavaScript. ([[videos/refactoring-ui/HTFHoA12MJk|11:19]] [▶](https://www.youtube.com/watch?v=HTFHoA12MJk&t=679s))
  - Keep an element mounted and toggle its display so CSS exit transitions can finish. ([[videos/refactoring-ui/vhcntygYBsI|52:57]] [▶](https://www.youtube.com/watch?v=vhcntygYBsI&t=3177s))
- **Visibility: choose between hiding and removing deliberately.** Use `v-show` or display toggling for panels that open and close often. Use conditional rendering when hidden nodes could still interfere with selectors or DOM logic (2019-06-12). ([[videos/refactoring-ui/YY2IM7tMEh4|33:32]] [▶](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=2012s)) ([[videos/refactoring-ui/YY2IM7tMEh4|34:05]] [▶](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=2045s))
- **Command palette pattern (2022-02-22):**
  - Mount the palette in the shared layout and pass its searchable data as props. ([[videos/refactoring-ui/-jix4KyxLuQ|1:35]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=95s))
  - Use each full project object as the option value, so the selection handler has what it needs to navigate. ([[videos/refactoring-ui/-jix4KyxLuQ|24:01]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1441s))
  - Navigate with the client-side router, then close the palette explicitly. Client routing keeps state, so the palette won't close on its own. ([[videos/refactoring-ui/-jix4KyxLuQ|24:01]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1441s)) ([[videos/refactoring-ui/-jix4KyxLuQ|25:34]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1534s))
  - Clear the search query only after the closing transition ends, so results don't vanish mid-fade. ([[videos/refactoring-ui/-jix4KyxLuQ|34:16]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=2056s))
  - Register the keydown handler inside an effect and remove it in cleanup. ([[videos/refactoring-ui/-jix4KyxLuQ|28:09]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1689s))
- **Changed approach on dropdown state.**
  - In 2019-10-01 and 2020-05-21 they built dropdowns from a single `isOpen` boolean, a toggle button and conditional rendering. ([[videos/refactoring-ui/If6XdbBQqmY|0:00]] [▶](https://www.youtube.com/watch?v=If6XdbBQqmY)) ([[videos/refactoring-ui/xIuXxB7qG2Y|1:07:12]] [▶](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=4032s))
  - By 2021-04-15 they replaced that manual toggle state with Headless UI's Menu components, using WAI-ARIA as the checklist. ([[videos/refactoring-ui/qJnIJa-cF2M|2:34]] [▶](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=154s)) ([[videos/refactoring-ui/qJnIJa-cF2M|1:32]] [▶](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=92s))
- **Headless UI gotchas:**
  - Menu and Combobox render as fragments by default. Set `as="div"` when the wrapper needs a class such as `relative`. ([[videos/refactoring-ui/-jix4KyxLuQ|8:45]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=525s)) ([[videos/refactoring-ui/qJnIJa-cF2M|3:35]] [▶](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=215s))
  - Use `static` mode when an outer Transition or dialog controls visibility. ([[videos/refactoring-ui/-jix4KyxLuQ|12:49]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=769s)) ([[videos/refactoring-ui/qJnIJa-cF2M|11:15]] [▶](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=675s))
  - Bind `show` only on TransitionRoot. Its children inherit visibility and keep their own animation classes. ([[videos/refactoring-ui/8G-1NW5NqO0|7:11]] [▶](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=431s))
- **Design component APIs that expose state, not visual choices.**
  - Expose open, selected and focus state, for example through scoped slots, and let consumers pick v-show, v-if or no animation. ([[videos/refactoring-ui/fx2lbOCAqrg|15:13]] [▶](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=913s)) ([[videos/refactoring-ui/fx2lbOCAqrg|24:08]] [▶](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1448s)) ([[videos/refactoring-ui/nMsR7N251EM|40:00]] [▶](https://www.youtube.com/watch?v=nMsR7N251EM&t=2400s))
  - Base the active row on shared mouse-and-keyboard state rather than CSS hover alone. ([[videos/refactoring-ui/fx2lbOCAqrg|25:10]] [▶](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1510s))
  - Handle a null value with a placeholder, plus a clearable null option. ([[videos/refactoring-ui/fx2lbOCAqrg|40:59]] [▶](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=2459s))
  - Offer a `size` prop instead of accepting class overrides. ([[videos/refactoring-ui/xIuXxB7qG2Y|1:00:08]] [▶](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=3608s))
- **Lists and parent-owned data:**
  - Map over an array, giving each item a unique key. ([[videos/refactoring-ui/v-mkUxhaFVA|4:07]] [▶](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=247s)) ([[videos/refactoring-ui/v-mkUxhaFVA|5:07]] [▶](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=307s))
  - Give notifications stable IDs rather than relying on array indexes. The child emits its ID and the parent filters it out of the array. ([[videos/refactoring-ui/iQ-9EfQpoIE|37:49]] [▶](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2269s)) ([[videos/refactoring-ui/iQ-9EfQpoIE|41:08]] [▶](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2468s))
  - Scoped slots work like functions: slot props are their keyed arguments. ([[videos/refactoring-ui/GWdOucfAzTo|9:08]] [▶](https://www.youtube.com/watch?v=GWdOucfAzTo&t=548s)) ([[videos/refactoring-ui/GWdOucfAzTo|5:08]] [▶](https://www.youtube.com/watch?v=GWdOucfAzTo&t=308s))
- **Adding Vue to a server-rendered app, one piece at a time (2017-05-13):**
  - Add Vue only to the image-upload preview; the normal form submission keeps working. ([[videos/refactoring-ui/XUXpcbYQ_iQ|11:38]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=698s))
  - Reserve the component's final size with a placeholder until it mounts. ([[videos/refactoring-ui/XUXpcbYQ_iQ|43:00]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2580s)) ([[videos/refactoring-ui/XUXpcbYQ_iQ|43:30]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2610s))
  - Serialize PHP values into proper JS expressions for props. ([[videos/refactoring-ui/XUXpcbYQ_iQ|51:42]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=3102s))
  - Use an explicit removal flag instead of treating an empty file input as "delete". ([[videos/refactoring-ui/XUXpcbYQ_iQ|36:00]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2160s))

### Vitaly Friedman (Smashing Magazine)
- If you use infinite scroll, preserve a shareable position and keep the footer reliably reachable (2024-03-19). ([[videos/vitaly-friedman/EEbpwEzB42w|2:07:29]] [▶](https://www.youtube.com/watch?v=EEbpwEzB42w&t=7649s))
- Update filtered results without refreshing or freezing the filter panel. Preserve scroll position, expanded sections and selections that are still in progress (2023-01-26). ([[videos/vitaly-friedman/2hlQqMigGZg|24:29]] [▶](https://www.youtube.com/watch?v=2hlQqMigGZg&t=1469s))
- Give users of long lists a bookmarkable link to their current position, so they can resume later or on another device. ([[videos/vitaly-friedman/2hlQqMigGZg|39:49]] [▶](https://www.youtube.com/watch?v=2hlQqMigGZg&t=2389s))
- Build a working semantic HTML base first, then layer CSS and JavaScript on top. Content should stay usable if JS fails to load (2018-07-12). ([[videos/vitaly-friedman/4TPjXA_yWPs|45:41]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=2741s))

### Michal Malewicz
- Write out the product structure and its content in text, and revise it until the sections fit, before drawing any screens (2026-09-21). ([[videos/michal-malewicz/w2mNSOWiZbU|5:16]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=316s))
- Use a 12-column grid for flexible splits such as 8+4, 6+6, and three- or four-up rows. Use plain typefaces such as Inter, Plus Jakarta Sans or Satoshi. ([[videos/michal-malewicz/w2mNSOWiZbU|18:06]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=1086s)) ([[videos/michal-malewicz/w2mNSOWiZbU|1:01:42]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=3702s))
- Building with AI (2026-03-02):
  - Let the AI-driven build stay messy while you make visual tweaks.
  - Then have the AI split the styles and JS into organized files.
  - Finish the cleanup yourself and check it.

  ([[videos/michal-malewicz/-xKgBgGOAqs|8:35]] [▶](https://www.youtube.com/watch?v=-xKgBgGOAqs&t=515s))
- When pages load slowly, check user pages heavy with images first, and budget developer time for the fix. That fix is code, not content edits (2025-03-26). ([[videos/michal-malewicz/eOuOWSmTH2o|3:03]] [▶](https://www.youtube.com/watch?v=eOuOWSmTH2o&t=183s))
- Review early flow diagrams with developers before detailed design, to drop infeasible ideas (for example, AI interactions) (2024-09-30). ([[videos/michal-malewicz/5G4mB9MQzlo|1:32]] [▶](https://www.youtube.com/watch?v=5G4mB9MQzlo&t=92s))
- For simple, one-off mobile tasks, offer a focused web experience instead of requiring an app download (2023-12-18). ([[videos/michal-malewicz/AvHR33OCIWE|2:31]] [▶](https://www.youtube.com/watch?v=AvHR33OCIWE&t=151s))
- A small startup can use one custom design across mobile platforms. Check developer constraints first: native components or existing design systems may justify separate versions (2022-06-29). ([[videos/michal-malewicz/hRC6lgQGV38|28:36]] [▶](https://www.youtube.com/watch?v=hRC6lgQGV38&t=1716s))

### Jen Simmons (Layout Land)
- Don't adopt a large framework until you can name the problems it solves and confirm your project has them. Tooling built for 75 contributors burdens a 7-person team (2020-05-16). ([[videos/jen-simmons/zb8sFmGUbOw|31:23]] [▶](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=1883s))
- Write layout CSS for your own project. Frameworks mostly packaged fragile float code, and Grid removes most of that need (2019-09-28). ([[videos/jen-simmons/CfXH5b5FpHA|30:01]] [▶](https://www.youtube.com/watch?v=CfXH5b5FpHA&t=1801s))
- Treat a Grid-based copy of a symmetrical 12-column framework as a migration step, not the end goal. ([[videos/jen-simmons/8rl8QzN_yuU|43:28]] [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2608s)) ([[videos/jen-simmons/aYgMExb-mlo|9:45]] [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=585s))
- Avoid Bootstrap- or Foundation-style default layouts adopted only to dodge column math, because they ignore your content and brand (2018-04-19). ([[videos/jen-simmons/ZPtpzuRajzM|3:04]] [▶](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=184s))
- HTML, CSS and JS are the materials; frameworks and build systems are the tools you use on them (2018-07-31). ([[videos/jen-simmons/nCDWzV9wzW4|2:05]] [▶](https://www.youtube.com/watch?v=nCDWzV9wzW4&t=125s))
- Build a resilient HTML/CSS foundation and use JS only for tasks it does well (2018-02-26). ([[videos/jen-simmons/u00FY9vADfQ|8:12]] [▶](https://www.youtube.com/watch?v=u00FY9vADfQ&t=492s))
- Avoid JS for layout:
  - Prefer CSS-native feature queries over Modernizr-style JS detection.
  - Don't use JS layout polyfills, which cause slow scrolling and long loading states (2016-03-07).

  ([[videos/jen-simmons/PZPPwxumEzs|20:03]] [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1203s)) ([[videos/jen-simmons/PZPPwxumEzs|28:15]] [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1695s))
- Don't reduce HTML to an empty shell in pursuit of programmatic control (2014-03-13). ([[videos/jen-simmons/75qGozU0DPY|9:43]] [▶](https://www.youtube.com/watch?v=75qGozU0DPY&t=583s))

### Talia Wolf (GetUplift)
- Before using tag managers or visual test editors to get around developers, check whether the real problem is broken communication. The workarounds produce fragile JavaScript (2018-05-08). ([[videos/talia-wolf/QKdvQ7O_sq8|4:08]] [▶](https://www.youtube.com/watch?v=QKdvQ7O_sq8&t=248s))
- Connect the owners of systems that must exchange data, such as CRM to campaigns or backend to analytics. Disconnected teams build disconnected systems. ([[videos/talia-wolf/QKdvQ7O_sq8|20:08]] [▶](https://www.youtube.com/watch?v=QKdvQ7O_sq8&t=1208s))
- For a first UI review, use Nielsen's 10 heuristics instead of mixing several frameworks (2019-03-07). ([[videos/talia-wolf/2Z2srDifJp0|9:20]] [▶](https://www.youtube.com/watch?v=2Z2srDifJp0&t=560s))

## Where they disagree
- **The 12-column grid.**
  - Malewicz recommends it for flexible splits. ([[videos/michal-malewicz/w2mNSOWiZbU|18:06]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=1086s))
  - Simmons sees symmetrical 12-column systems as a leftover of float-era constraints. Grid's native capabilities should replace them, not imitate them. ([[videos/jen-simmons/8rl8QzN_yuU|43:28]] [▶](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2608s)) ([[videos/jen-simmons/aYgMExb-mlo|9:45]] [▶](https://www.youtube.com/watch?v=aYgMExb-mlo&t=585s)) ([[videos/jen-simmons/ZPtpzuRajzM|3:04]] [▶](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=184s))
- **How much to rely on a framework.**
  - Schoger/Wathan build directly on React, Vue, Next.js and headless libraries, and treat them as the default. ([[videos/refactoring-ui/xNMYz74zNHM|21:01]] [▶](https://www.youtube.com/watch?v=xNMYz74zNHM&t=1261s)) ([[videos/refactoring-ui/qJnIJa-cF2M|1:32]] [▶](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=92s)) ([[videos/refactoring-ui/-jix4KyxLuQ|1:35]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=95s))
  - Simmons asks you to justify every framework against problems you actually have, and to keep HTML and CSS as the foundation. ([[videos/jen-simmons/zb8sFmGUbOw|31:23]] [▶](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=1883s)) ([[videos/jen-simmons/u00FY9vADfQ|8:12]] [▶](https://www.youtube.com/watch?v=u00FY9vADfQ&t=492s)) ([[videos/jen-simmons/75qGozU0DPY|9:43]] [▶](https://www.youtube.com/watch?v=75qGozU0DPY&t=583s))
  - Friedman takes the same foundation-first position as Simmons. ([[videos/vitaly-friedman/4TPjXA_yWPs|45:41]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=2741s))

## Cases
- **Command palette:** shared-layout mount, Headless UI combobox inside a dialog, router navigation plus explicit close, and the query cleared after the fade-out. ([[videos/refactoring-ui/-jix4KyxLuQ|1:35]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=95s)) ([[videos/refactoring-ui/-jix4KyxLuQ|12:49]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=769s)) ([[videos/refactoring-ui/-jix4KyxLuQ|25:34]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=1534s)) ([[videos/refactoring-ui/-jix4KyxLuQ|34:16]] [▶](https://www.youtube.com/watch?v=-jix4KyxLuQ&t=2056s))
- **Pricing page:** billing frequency and selected plan lifted to the parent, so the toggle updates every card and the registration form can submit them. ([[videos/refactoring-ui/Qm80M0HPxl8|26:21]] [▶](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1581s)) ([[videos/refactoring-ui/Qm80M0HPxl8|44:05]] [▶](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=2645s))
- **Notification stack:** each item emits its ID, the parent filters the array, IDs are kept separate from indexes, and TransitionGroup animates the reflow. ([[videos/refactoring-ui/iQ-9EfQpoIE|25:19]] [▶](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=1519s)) ([[videos/refactoring-ui/iQ-9EfQpoIE|37:49]] [▶](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2269s)) ([[videos/refactoring-ui/iQ-9EfQpoIE|41:08]] [▶](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2468s))
- **Laravel upload form:** Vue added only for the FileReader preview, with a same-size placeholder to prevent layout shift and an explicit flag for deleting the image. ([[videos/refactoring-ui/XUXpcbYQ_iQ|11:38]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=698s)) ([[videos/refactoring-ui/XUXpcbYQ_iQ|36:00]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2160s)) ([[videos/refactoring-ui/XUXpcbYQ_iQ|43:00]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2580s)) ([[videos/refactoring-ui/XUXpcbYQ_iQ|47:07]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2827s))
- **Account switcher:** a hand-rolled dropdown (boolean state, Esc/Escape handler with cleanup) later replaced by Headless UI Menu. ([[videos/refactoring-ui/If6XdbBQqmY|0:00]] [▶](https://www.youtube.com/watch?v=If6XdbBQqmY)) ([[videos/refactoring-ui/If6XdbBQqmY|8:46]] [▶](https://www.youtube.com/watch?v=If6XdbBQqmY&t=526s)) ([[videos/refactoring-ui/If6XdbBQqmY|9:47]] [▶](https://www.youtube.com/watch?v=If6XdbBQqmY&t=587s)) ([[videos/refactoring-ui/qJnIJa-cF2M|2:34]] [▶](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=154s))
- **Radio cards:** `:has()` styles the checked option's label, so React doesn't hold a duplicate copy of the state. ([[videos/refactoring-ui/CLkxRnRQtDE|20:32]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=1232s))
- **Slow profile pages:** traced to huge images, which needed developer optimization rather than content edits. ([[videos/michal-malewicz/eOuOWSmTH2o|3:03]] [▶](https://www.youtube.com/watch?v=eOuOWSmTH2o&t=183s))
- **JS layout polyfill demos:** delayed scrolling and long loading states undermined the design they were meant to deliver. ([[videos/jen-simmons/PZPPwxumEzs|28:15]] [▶](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1695s))
- **AI-feature flow diagrams:** reviewed with developers before detailed design, to filter out infeasible interactions. ([[videos/michal-malewicz/5G4mB9MQzlo|1:32]] [▶](https://www.youtube.com/watch?v=5G4mB9MQzlo&t=92s))
