---
topic: forms-and-inputs
gurus: [michal-malewicz, vitaly-friedman, refactoring-ui, talia-wolf, jen-simmons]
built: 2026-11-13
---

# Design forms that are easy to complete

Choose clear inputs and labels while preventing errors and supporting recovery. · [[cards/michal-malewicz|Michal Malewicz]] · [[cards/vitaly-friedman|Vitaly Friedman (Smashing Magazine)]] · [[cards/refactoring-ui|Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)]] · [[cards/talia-wolf|Talia Wolf (GetUplift)]] · [[cards/jen-simmons|Jen Simmons (Layout Land)]]

## In short

- **Keep labels persistent and attached to their own field.** Use real labels, not placeholder-only ones. Put each label closer to its input than to the field above (for example, an 8pt label gap and 24–32pt between groups). Make the gaps between sections larger still. ([[videos/refactoring-ui/nJzKi6oIvBA|0:34]] [▶](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=34s)) ([[videos/refactoring-ui/5gdYHlYAKDY|0:31]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=31s)) ([[videos/michal-malewicz/ThmHV38Ecqk|45:16]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=2716s)) ([[videos/michal-malewicz/i3eTxLbz9N8|6:42]] [▶](https://www.youtube.com/watch?v=i3eTxLbz9N8&t=402s)) ([[videos/refactoring-ui/BMHUKij1yUE|3:04]] [▶](https://www.youtube.com/watch?v=BMHUKij1yUE&t=184s)) ([[videos/michal-malewicz/w2mNSOWiZbU|3:52:25]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=13945s)) ([[videos/michal-malewicz/Kqg3vN1ms2E|3:57:58]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=14278s)) ([[videos/refactoring-ui/5gdYHlYAKDY|1:02]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=62s))
- **Ask only for what is needed now and defer the rest.** Examples: email-first signup, product creation with just a name, a hidden second address line. Judge any field cut by downstream quality (sales, activation), not by submission count alone. ([[videos/michal-malewicz/Kqg3vN1ms2E|3:56:55]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=14215s)) ([[videos/michal-malewicz/q8yUIbRiNRc|7:43]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=463s)) ([[videos/vitaly-friedman/ZLoXXhzbq6Q|49:36]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=2976s)) ([[videos/refactoring-ui/XUXpcbYQ_iQ|3:22]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=202s)) ([[videos/vitaly-friedman/4TPjXA_yWPs|20:01]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=1201s)) ([[videos/talia-wolf/bNMvvN19-9g|7:46]] [▶](https://www.youtube.com/watch?v=bNMvvN19-9g&t=466s)) ([[videos/talia-wolf/AAa-oIHYeTg|2:34]] [▶](https://www.youtube.com/watch?v=AAa-oIHYeTg&t=154s))
- **Let the control fit the answer.**
  - Field width should hint at the expected length.
  - Use searchable autocomplete instead of long country lists.
  - Put typeable numbers beside sliders.
  - Allow typed birth dates.
  - Use a postal code to prefill city and state where the data is reliable.
  
  ([[videos/michal-malewicz/1sC_KA3kTTo|2:34]] [▶](https://www.youtube.com/watch?v=1sC_KA3kTTo&t=154s)) ([[videos/refactoring-ui/VfRE0ah3NxE|19:35]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1175s)) ([[videos/refactoring-ui/5gdYHlYAKDY|2:33]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=153s)) ([[videos/vitaly-friedman/Jl_3t1O6CIw|30:08]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1808s)) ([[videos/vitaly-friedman/4TPjXA_yWPs|23:15]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=1395s)) ([[videos/vitaly-friedman/_sBWeX3u-Vw|16:50]] [▶](https://www.youtube.com/watch?v=_sBWeX3u-Vw&t=1010s)) ([[videos/vitaly-friedman/Jl_3t1O6CIw|32:10]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1930s)) ([[videos/vitaly-friedman/Jl_3t1O6CIw|32:41]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1961s)) ([[videos/vitaly-friedman/4TPjXA_yWPs|24:16]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=1456s)) ([[videos/vitaly-friedman/_sBWeX3u-Vw|17:22]] [▶](https://www.youtube.com/watch?v=_sBWeX3u-Vw&t=1042s))
- **Prevent errors, then make recovery specific.**
  - Name the failing field(s) and say how to fix it, right next to the field.
  - Keep submit clickable so it can reveal errors.
  - Preserve entered data across refreshes.
  - Replace double email entry with a review step (about 60% paste the first entry into the second).
  
  ([[videos/michal-malewicz/ThmHV38Ecqk|1:17:58]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=4678s)) ([[videos/talia-wolf/2Z2srDifJp0|14:02]] [▶](https://www.youtube.com/watch?v=2Z2srDifJp0&t=842s)) ([[videos/vitaly-friedman/Jl_3t1O6CIw|30:38]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1838s)) ([[videos/vitaly-friedman/Jl_3t1O6CIw|33:11]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1991s)) ([[videos/vitaly-friedman/4TPjXA_yWPs|21:06]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=1266s)) ([[videos/vitaly-friedman/_sBWeX3u-Vw|14:49]] [▶](https://www.youtube.com/watch?v=_sBWeX3u-Vw&t=889s))
- **Make interaction states and access dependable.**
  - Show visible focus, and never remove the outline without a replacement.
  - Support full keyboard operation.
  - Use 16px input text on mobile and roughly 40–48px field heights.
  - Prefer native or familiar controls over novelty.
  
  ([[videos/refactoring-ui/0aTRN9CSCY0|43:24]] [▶](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2604s)) ([[videos/refactoring-ui/6xgMkGMIudE|43:23]] [▶](https://www.youtube.com/watch?v=6xgMkGMIudE&t=2603s)) ([[videos/michal-malewicz/wPECbPCVHgA|25:08]] [▶](https://www.youtube.com/watch?v=wPECbPCVHgA&t=1508s)) ([[videos/vitaly-friedman/Jl_3t1O6CIw|33:11]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1991s)) ([[videos/refactoring-ui/qKRq-tFixWE|24:53]] [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1493s)) ([[videos/refactoring-ui/VfRE0ah3NxE|20:37]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1237s)) ([[videos/refactoring-ui/ZT4WRRhacWk|10:42]] [▶](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=642s)) ([[videos/jen-simmons/NACMm72oKCk|40:32]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2432s)) ([[videos/vitaly-friedman/CrHVCFi7KGA|37:56]] [▶](https://www.youtube.com/watch?v=CrHVCFi7KGA&t=2276s))
- **Explain the request before and during the form.** Say what is needed, why sensitive fields are asked, and what happens next (who responds, how, when; no spam). ([[videos/michal-malewicz/HnTv9J9RYrw|4:07]] [▶](https://www.youtube.com/watch?v=HnTv9J9RYrw&t=247s)) ([[videos/vitaly-friedman/ZLoXXhzbq6Q|1:08:03]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=4083s)) ([[videos/vitaly-friedman/_sBWeX3u-Vw|13:49]] [▶](https://www.youtube.com/watch?v=_sBWeX3u-Vw&t=829s)) ([[videos/talia-wolf/bNMvvN19-9g|7:15]] [▶](https://www.youtube.com/watch?v=bNMvvN19-9g&t=435s)) ([[videos/talia-wolf/WPyG-8KmBXc|10:42]] [▶](https://www.youtube.com/watch?v=WPyG-8KmBXc&t=642s)) ([[videos/talia-wolf/6kbXW3f8IfA|30:44]] [▶](https://www.youtube.com/watch?v=6kbXW3f8IfA&t=1844s))

## By guru

### Michal Malewicz
- **2026-09, layout and density.**
  - Pick field density by use case: about 40pt for spacious consumer UIs, about 30pt for long professional forms. ([[videos/michal-malewicz/w2mNSOWiZbU|3:51:25]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=13885s))
  - Add 40pt before a functionally different section such as photo upload. ([[videos/michal-malewicz/w2mNSOWiZbU|3:51:25]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=13885s)) ([[videos/michal-malewicz/w2mNSOWiZbU|3:56:00]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=14160s))
  - Don't stretch login fields; he limits them to 4 of 12 columns. ([[videos/michal-malewicz/w2mNSOWiZbU|4:48:36]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=17316s))
  - Make the primary button distinct from the inputs (44pt button vs 40pt fields, different corner radius). ([[videos/michal-malewicz/w2mNSOWiZbU|4:48:36]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=17316s)) ([[videos/michal-malewicz/w2mNSOWiZbU|4:51:15]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=17475s))
- **2026-09, input details.**
  - Show the currency symbol inside price inputs. ([[videos/michal-malewicz/w2mNSOWiZbU|3:54:28]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=14068s))
  - State accepted formats and size limit (JPEG/PNG, 2 MB) beside the upload control. ([[videos/michal-malewicz/w2mNSOWiZbU|3:54:59]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=14099s))
  - Turn multi-value entries into removable tags, committed with Tab or Enter. ([[videos/michal-malewicz/w2mNSOWiZbU|3:59:09]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=14349s))
- **Refined his spacing.** In 2025-09 he used an 8pt label gap with 24pt group separation ([[videos/michal-malewicz/ThmHV38Ecqk|45:16]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=2716s)). In 2026-09 he judged 24pt too similar to the label spacing and raised group gaps to 32pt ([[videos/michal-malewicz/w2mNSOWiZbU|3:52:25]] [▶](https://www.youtube.com/watch?v=w2mNSOWiZbU&t=13945s)). Earlier rules still hold:
  - the largest gap sits just before submit ([[videos/michal-malewicz/SRg5ye1EIsw|8:16]] [▶](https://www.youtube.com/watch?v=SRg5ye1EIsw&t=496s))
  - about 48pt between form and primary button ([[videos/michal-malewicz/i3eTxLbz9N8|12:53]] [▶](https://www.youtube.com/watch?v=i3eTxLbz9N8&t=773s))
- **2026-07, require less.**
  - Require only what is needed now; defer profile details and notification preferences. ([[videos/michal-malewicz/Kqg3vN1ms2E|3:56:55]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=14215s))
  - Split long forms into groups such as identity, contact and address. ([[videos/michal-malewicz/Kqg3vN1ms2E|3:57:58]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=14278s))
  - For portfolios, show a copyable email instead of a contact form. He held this view in both 2022-08 and 2026-07. ([[videos/michal-malewicz/Kqg3vN1ms2E|1:31:12]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=5472s)) ([[videos/michal-malewicz/voTI0qi5dLU|6:03]] [▶](https://www.youtube.com/watch?v=voTI0qi5dLU&t=363s))
- **2025-09, hierarchy and backgrounds.**
  - Make the final action taller than the fields (60pt vs 44–50pt). ([[videos/michal-malewicz/FBDVzr0peO4|1:06:51]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=4011s))
  - Prefer outlined fields over shadow-only "floating" fields. ([[videos/michal-malewicz/FBDVzr0peO4|1:17:35]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=4655s))
  - Make a dropdown's selected value bolder and darker than its label. ([[videos/michal-malewicz/FBDVzr0peO4|1:16:34]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=4594s))
  - Keep busy photos out from behind the form; mask them into a header instead. ([[videos/michal-malewicz/FBDVzr0peO4|4:53:51]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=17631s)) ([[videos/michal-malewicz/FBDVzr0peO4|4:54:21]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=17661s))
- **2025-09, error recovery.**
  - When repeated passwords differ, mark both fields and explain the mismatch nearby. ([[videos/michal-malewicz/ThmHV38Ecqk|1:17:58]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=4678s))
  - For an existing account, show the email and offer "log in" or "use another address". ([[videos/michal-malewicz/ThmHV38Ecqk|1:19:30]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=4770s))
  - Put the recovery link in a 44pt-high control so it isn't crowded against the password field. ([[videos/michal-malewicz/ThmHV38Ecqk|46:49]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=2809s))
  - Use button labels that name the specific action. ([[videos/michal-malewicz/ThmHV38Ecqk|1:09:21]] [▶](https://www.youtube.com/watch?v=ThmHV38Ecqk&t=4161s))
- **2025-01, mobile signup.**
  - Use two fields or fewer, or email plus a magic link, and defer the password. ([[videos/michal-malewicz/q8yUIbRiNRc|7:13]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=433s)) ([[videos/michal-malewicz/q8yUIbRiNRc|7:43]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=463s))
  - Make checkboxes at least 32×32px. ([[videos/michal-malewicz/q8yUIbRiNRc|7:43]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=463s))
  - Don't swap toggles for checkboxes without understanding the difference. ([[videos/michal-malewicz/q8yUIbRiNRc|8:13]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=493s))
- **2023–2024, other details.**
  - Size fields to their expected length (short ZIP). ([[videos/michal-malewicz/1sC_KA3kTTo|2:34]] [▶](https://www.youtube.com/watch?v=1sC_KA3kTTo&t=154s))
  - Check that submit is visible on a 14" laptop. ([[videos/michal-malewicz/1sC_KA3kTTo|3:04]] [▶](https://www.youtube.com/watch?v=1sC_KA3kTTo&t=184s))
  - Highlight the active field. ([[videos/michal-malewicz/SRg5ye1EIsw|8:16]] [▶](https://www.youtube.com/watch?v=SRg5ye1EIsw&t=496s))
  - Allow separate billing and shipping addresses. ([[videos/michal-malewicz/SRg5ye1EIsw|6:12]] [▶](https://www.youtube.com/watch?v=SRg5ye1EIsw&t=372s))
  - Keep forms keyboard-operable while letting users mix keyboard and mouse. ([[videos/michal-malewicz/wPECbPCVHgA|25:08]] [▶](https://www.youtube.com/watch?v=wPECbPCVHgA&t=1508s))
  - Place action buttons closer to the content they control. ([[videos/michal-malewicz/wPECbPCVHgA|1:20:08]] [▶](https://www.youtube.com/watch?v=wPECbPCVHgA&t=4808s))
  - Tooltips must add information (for example, what a card number looks like), never repeat the label (2020-03). ([[videos/michal-malewicz/Za-7ZSUR7GI|25:44]] [▶](https://www.youtube.com/watch?v=Za-7ZSUR7GI&t=1544s))

### Vitaly Friedman (Smashing Magazine)
- **Measure accuracy and recovery, not just speed (2025–2026).**
  - Measure input accuracy, error rates and time to recover alongside speed. ([[videos/vitaly-friedman/jHra7xbnkgg|30:47]] [▶](https://www.youtube.com/watch?v=jHra7xbnkgg&t=1847s)) ([[videos/vitaly-friedman/ZYaMbxnxxdg|36:28]] [▶](https://www.youtube.com/watch?v=ZYaMbxnxxdg&t=2188s))
  - Take an error-rate baseline before rewriting messages. ([[videos/vitaly-friedman/ZYaMbxnxxdg|33:57]] [▶](https://www.youtube.com/watch?v=ZYaMbxnxxdg&t=2037s))
  - One redesign cut mistake-repair time from 4–6 hours to 20 minutes. ([[videos/vitaly-friedman/GCJ6k3tD50A|46:44]] [▶](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=2804s))
- **Import repair (2026-01).** Offer a view that shows only the rows with problems. ([[videos/vitaly-friedman/GCJ6k3tD50A|1:44:08]] [▶](https://www.youtube.com/watch?v=GCJ6k3tD50A&t=6248s))
- **AI and complex inputs (2025).**
  - Replace free-text prompting with selectable controls when the choices are known. ([[videos/vitaly-friedman/ii_gpCkojew|19:39]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=1179s)) ([[videos/vitaly-friedman/AervKrBZoI0|37:08]] [▶](https://www.youtube.com/watch?v=AervKrBZoI0&t=2228s))
  - Turn clarification questions into individually answerable controls, such as yes/no buttons. ([[videos/vitaly-friedman/ii_gpCkojew|35:04]] [▶](https://www.youtube.com/watch?v=ii_gpCkojew&t=2104s))
  - Ask for missing context before generating, not after a 20–30s wait. ([[videos/vitaly-friedman/AervKrBZoI0|35:35]] [▶](https://www.youtube.com/watch?v=AervKrBZoI0&t=2135s))
- **Pickers (2024-03).**
  - A typeable selector should look like an input. ([[videos/vitaly-friedman/EEbpwEzB42w|11:14]] [▶](https://www.youtube.com/watch?v=EEbpwEzB42w&t=674s))
  - Repeat "frequent" options in their normal alphabetical position. ([[videos/vitaly-friedman/EEbpwEzB42w|1:14:20]] [▶](https://www.youtube.com/watch?v=EEbpwEzB42w&t=4460s))
  - Leave a partial row visible so users know the list scrolls. ([[videos/vitaly-friedman/EEbpwEzB42w|1:15:52]] [▶](https://www.youtube.com/watch?v=EEbpwEzB42w&t=4552s))
  - Use explicit sort labels such as "price low to high". ([[videos/vitaly-friedman/EEbpwEzB42w|2:41:51]] [▶](https://www.youtube.com/watch?v=EEbpwEzB42w&t=9711s))
- **2023: favor the familiar.** Prefer recognizable controls, visible states and helpful errors over novelty. ([[videos/vitaly-friedman/CrHVCFi7KGA|37:56]] [▶](https://www.youtube.com/watch?v=CrHVCFi7KGA&t=2276s))
- **2020 basics.**
  - Use searchable country selection instead of a list of 249. ([[videos/vitaly-friedman/Jl_3t1O6CIw|30:08]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1808s))
  - Keep submit enabled. ([[videos/vitaly-friedman/Jl_3t1O6CIw|30:38]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1838s))
  - Don't block paste. ([[videos/vitaly-friedman/Jl_3t1O6CIw|31:40]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1900s))
  - Pair numeric inputs with sliders. ([[videos/vitaly-friedman/Jl_3t1O6CIw|32:10]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1930s))
  - Let users type a date of birth. ([[videos/vitaly-friedman/Jl_3t1O6CIw|32:41]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1961s))
  - Preserve data across refresh. ([[videos/vitaly-friedman/Jl_3t1O6CIw|33:11]] [▶](https://www.youtube.com/watch?v=Jl_3t1O6CIw&t=1991s))
- **2015–2018: cut and explain fields.**
  - Hide the second address line behind a reveal control. ([[videos/vitaly-friedman/4TPjXA_yWPs|20:01]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=1201s)) ([[videos/vitaly-friedman/_sBWeX3u-Vw|13:49]] [▶](https://www.youtube.com/watch?v=_sBWeX3u-Vw&t=829s))
  - Ask birth year first and request month or day only when the threshold year needs it. ([[videos/vitaly-friedman/ZLoXXhzbq6Q|1:05:40]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=3940s))
  - Offer a "don't disclose" gender option and explain why a phone number is needed. ([[videos/vitaly-friedman/ZLoXXhzbq6Q|1:08:03]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=4083s))
  - Start with the purchase and an email, and offer an account later. ([[videos/vitaly-friedman/ZLoXXhzbq6Q|49:36]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=2976s))
- **Recovery as a design moment (2018-01).**
  - Design error states early, especially for frustrated or stuck customers. ([[videos/vitaly-friedman/ZLoXXhzbq6Q|56:49]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=3409s))
  - Turn an invalid coupon into a small valid discount. ([[videos/vitaly-friedman/ZLoXXhzbq6Q|54:15]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=3255s))
  - Never hide opt-outs inside unrelated controls. ([[videos/vitaly-friedman/8erjBgXd2ko|55:46]] [▶](https://www.youtube.com/watch?v=8erjBgXd2ko&t=3346s)) ([[cases/vitaly-friedman/4TPjXA_yWPs-budget-airline-booking-1|case]], [[videos/vitaly-friedman/4TPjXA_yWPs|13:19]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=799s))
  - One question at a time with keyboard shortcuts suits some forms, but not very large or complex ones. ([[videos/vitaly-friedman/4TPjXA_yWPs|16:24]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=984s)) ([[videos/vitaly-friedman/_sBWeX3u-Vw|12:18]] [▶](https://www.youtube.com/watch?v=_sBWeX3u-Vw&t=738s))

### Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)
- **2023-07, controls and errors.**
  - Give form components one error interface that updates the message and the field styling together. ([[videos/refactoring-ui/CLkxRnRQtDE|1:06:31]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=3991s))
  - Brand native checkboxes and radios with a single inherited accent color. ([[videos/refactoring-ui/CLkxRnRQtDE|12:52]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=772s)) ([[videos/refactoring-ui/mSC6GwizOag|17:02]] [▶](https://www.youtube.com/watch?v=mSC6GwizOag&t=1022s))
- **Labels.**
  - Use real labels connected via `for`/`id`, because placeholders vanish once typed. ([[videos/refactoring-ui/nJzKi6oIvBA|0:34]] [▶](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=34s))
  - When a design hides the label, use `sr-only`, `aria-label` or a screen-reader-preserved label. ([[videos/refactoring-ui/oQhVNja7Trw|14:42]] [▶](https://www.youtube.com/watch?v=oQhVNja7Trw&t=882s)) ([[videos/refactoring-ui/qKRq-tFixWE|8:15]] [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=495s)) ([[videos/refactoring-ui/z9Tw-R3yMyU|7:38]] [▶](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=458s)) ([[videos/refactoring-ui/fx2lbOCAqrg|15:43]] [▶](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=943s))
  - Floating labels need extra vertical spacing (`mt-6` → `mt-10`). ([[videos/refactoring-ui/nJzKi6oIvBA|8:09]] [▶](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=489s))
- **Sizing (consistent since 2018).**
  - Width hints at the expected length. ([[videos/refactoring-ui/VfRE0ah3NxE|19:35]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1175s)) ([[videos/refactoring-ui/7Z9rrryIOC4|15:40]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=940s)) ([[videos/refactoring-ui/5gdYHlYAKDY|2:33]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=153s))
  - Cap form width (512px, 960px, `max-w-md`) rather than stretching. ([[videos/refactoring-ui/d-qirQ5QmrI|20:42]] [▶](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1242s)) ([[videos/refactoring-ui/BMHUKij1yUE|1:01]] [▶](https://www.youtube.com/watch?v=BMHUKij1yUE&t=61s)) ([[videos/refactoring-ui/r_bZUoJyRTo|11:42]] [▶](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=702s))
  - Total input height of about 40–48px. ([[videos/refactoring-ui/VfRE0ah3NxE|20:37]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1237s)) ([[videos/refactoring-ui/7Z9rrryIOC4|16:11]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=971s)) ([[videos/refactoring-ui/ZT4WRRhacWk|10:42]] [▶](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=642s))
  - 44px touch targets on mobile. ([[videos/refactoring-ui/ert-VyDRFtY|37:52]] [▶](https://www.youtube.com/watch?v=ert-VyDRFtY&t=2272s))
- **Mobile text.** Keep input text at 16px on mobile to avoid iOS focus-zoom; 14px is fine only on desktop. ([[videos/refactoring-ui/qKRq-tFixWE|24:53]] [▶](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1493s)) ([[videos/refactoring-ui/d-qirQ5QmrI|18:03]] [▶](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1083s)) ([[videos/refactoring-ui/ert-VyDRFtY|29:15]] [▶](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1755s))
- **Label and placeholder hierarchy.**
  - Labels are quieter than values (14px). ([[videos/refactoring-ui/VfRE0ah3NxE|23:10]] [▶](https://www.youtube.com/watch?v=VfRE0ah3NxE&t=1390s)) ([[videos/refactoring-ui/7Z9rrryIOC4|18:12]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=1092s))
  - Placeholders are lighter but still legible. ([[videos/refactoring-ui/7Z9rrryIOC4|42:53]] [▶](https://www.youtube.com/watch?v=7Z9rrryIOC4&t=2573s))
  - Strengthen borders and placeholders when the user asks for more contrast. ([[videos/refactoring-ui/nOQyWbPO2Ds|19:23]] [▶](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1163s))
  - Use mixed-case labels, not all-caps. ([[videos/refactoring-ui/ZT4WRRhacWk|10:42]] [▶](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=642s))
- **Focus.**
  - Never remove the browser outline without a visible replacement. ([[videos/refactoring-ui/0aTRN9CSCY0|43:24]] [▶](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2604s)) ([[videos/refactoring-ui/6xgMkGMIudE|43:23]] [▶](https://www.youtube.com/watch?v=6xgMkGMIudE&t=2603s))
  - On a dark header, keep the field tinted at rest and turn it white on focus. ([[videos/refactoring-ui/EjEYTRD-W-M|8:45]] [▶](https://www.youtube.com/watch?v=EjEYTRD-W-M&t=525s)) ([[videos/refactoring-ui/BMHUKij1yUE|14:17]] [▶](https://www.youtube.com/watch?v=BMHUKij1yUE&t=857s))
  - Tab through checked controls to confirm focus is visible. ([[videos/refactoring-ui/kOedGSQeH9A|1:51:09]] [▶](https://www.youtube.com/watch?v=kOedGSQeH9A&t=6669s))
- **Structure.**
  - Split checkout into numbered sections (plan, details, payment). ([[videos/refactoring-ui/5gdYHlYAKDY|1:02]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=62s)) ([[videos/refactoring-ui/5gdYHlYAKDY|7:45]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=465s))
  - Move plan details into a sidebar. ([[videos/refactoring-ui/5gdYHlYAKDY|5:10]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=310s))
  - Preserve the selected plan when billing frequency switches. ([[videos/refactoring-ui/Qm80M0HPxl8|22:06]] [▶](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1326s))
  - Let users create an item with just a name and fill in the rest in the editor. ([[videos/refactoring-ui/XUXpcbYQ_iQ|3:22]] [▶](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=202s))
- **Implementation guards.**
  - Default buttons to `type="button"` to avoid accidental submits. ([[videos/refactoring-ui/wilxJLjuBp4|50:41]] [▶](https://www.youtube.com/watch?v=wilxJLjuBp4&t=3041s))
  - Render error containers only when an error exists. ([[videos/refactoring-ui/xvHtnLaYxwM|28:07]] [▶](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1687s))
  - Keep checkboxes square, so they don't read as radios. ([[videos/refactoring-ui/pONeWAzDsQg|11:17]] [▶](https://www.youtube.com/watch?v=pONeWAzDsQg&t=677s))

### Talia Wolf (GetUplift)
- **2025-08: explain at every step.**
  - Form-step copy should state the benefit, what happens next and what won't happen (no spam, no hidden fees). ([[videos/talia-wolf/bNMvvN19-9g|7:15]] [▶](https://www.youtube.com/watch?v=bNMvvN19-9g&t=435s))
  - Fewer fields is not automatically better; judge by lead quality. ([[videos/talia-wolf/bNMvvN19-9g|7:46]] [▶](https://www.youtube.com/watch?v=bNMvvN19-9g&t=466s))
- **2021: commitment and trust.**
  - Evaluate field cuts by downstream sales; one B2B student gained leads but lost sales. ([[videos/talia-wolf/AAa-oIHYeTg|2:34]] [▶](https://www.youtube.com/watch?v=AAa-oIHYeTg&t=154s)) ([[cases/talia-wolf/AAa-oIHYeTg-b2b-business-collecting-leads-through-a-form-1|case]], [[videos/talia-wolf/AAa-oIHYeTg|2:03]] [▶](https://www.youtube.com/watch?v=AAa-oIHYeTg&t=123s))
  - Show simple forms inline; put larger commitments behind a button-led step. ([[videos/talia-wolf/_bOuqK2b5Ro|51:20]] [▶](https://www.youtube.com/watch?v=_bOuqK2b5Ro&t=3080s))
  - For sensitive services, build trust before asking for personal data. ([[videos/talia-wolf/6kbXW3f8IfA|30:44]] [▶](https://www.youtube.com/watch?v=6kbXW3f8IfA&t=1844s))
- **2019: recovery and analytics.**
  - Let users undo or go back. ([[videos/talia-wolf/2Z2srDifJp0|10:52]] [▶](https://www.youtube.com/watch?v=2Z2srDifJp0&t=652s))
  - Confirm before actions that discard work. ([[videos/talia-wolf/2Z2srDifJp0|11:54]] [▶](https://www.youtube.com/watch?v=2Z2srDifJp0&t=714s))
  - Explain the specific error and how to fix it. ([[videos/talia-wolf/2Z2srDifJp0|14:02]] [▶](https://www.youtube.com/watch?v=2Z2srDifJp0&t=842s))
  - Track submissions as events, not thank-you-page views. ([[videos/talia-wolf/mL2XtQJMGvM|11:40]] [▶](https://www.youtube.com/watch?v=mL2XtQJMGvM&t=700s))
  - Funnel multi-page forms step by step. ([[videos/talia-wolf/ew0E4FskNVE|10:00]] [▶](https://www.youtube.com/watch?v=ew0E4FskNVE&t=600s))
- **2019: small first steps.** A small first choice before the contact-details request makes the larger ask feel like a continuation. ([[videos/talia-wolf/JrIs67UfTps|9:44]] [▶](https://www.youtube.com/watch?v=JrIs67UfTps&t=584s)) ([[videos/talia-wolf/JrIs67UfTps|52:40]] [▶](https://www.youtube.com/watch?v=JrIs67UfTps&t=3160s))
- **2017: what to measure and explain.**
  - Fire an event when typing starts in each field, and compare unique vs repeated submits to expose validation friction. ([[videos/talia-wolf/PhNvxng7J_w|24:14]] [▶](https://www.youtube.com/watch?v=PhNvxng7J_w&t=1454s))
  - Say who will respond, with what qualifications, how and when. ([[videos/talia-wolf/WPyG-8KmBXc|10:42]] [▶](https://www.youtube.com/watch?v=WPyG-8KmBXc&t=642s))
  - Never require a hidden selection elsewhere on the page. ([[videos/talia-wolf/WPyG-8KmBXc|15:52]] [▶](https://www.youtube.com/watch?v=WPyG-8KmBXc&t=952s))
  - Use email enrichment to prefill fields. ([[videos/talia-wolf/lbTg0JkuPcQ|10:44]] [▶](https://www.youtube.com/watch?v=lbTg0JkuPcQ&t=644s))

### Jen Simmons (Layout Land)
- **Prefer built-in HTML controls** over custom replacements. They already handle OS conventions and assistive technology. ([[videos/jen-simmons/NACMm72oKCk|40:32]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2432s))
- **Switches.** Add the `switch` attribute to a checkbox instead of building a toggle. Unsupported browsers keep a working checkbox. ([[videos/jen-simmons/NACMm72oKCk|39:32]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2372s)) ([[videos/jen-simmons/IoC-4GpBaiA|47:21]] [▶](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2841s)) ([[videos/jen-simmons/nn3vYS_msc0|1:18:14]] [▶](https://www.youtube.com/watch?v=nn3vYS_msc0&t=4694s))
- **`appearance: base`.** As of 2025-06 it is a future opt-in, not a production reset. `base-select` is a separate, nearer-term track. ([[videos/jen-simmons/NACMm72oKCk|41:02]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2462s)) ([[videos/jen-simmons/NACMm72oKCk|42:04]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=2524s))
- **Picker popups.** Restyling calendar and color pickers is a separate, multiyear effort from styling in-page controls. ([[videos/jen-simmons/NACMm72oKCk|51:54]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=3114s))
- **Color inputs.** Use `colorspace="display-p3"` and `alpha` where supported. Give a modern-color initial value, or the input starts at black. ([[videos/jen-simmons/NACMm72oKCk|59:11]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=3551s)) ([[videos/jen-simmons/NACMm72oKCk|1:01:13]] [▶](https://www.youtube.com/watch?v=NACMm72oKCk&t=3673s))

## Where they disagree

- **How many fields to cut.**
  - Malewicz and Friedman push minimal upfront fields: two or fewer on mobile, email-first, defer the rest. ([[videos/michal-malewicz/q8yUIbRiNRc|7:43]] [▶](https://www.youtube.com/watch?v=q8yUIbRiNRc&t=463s)) ([[videos/michal-malewicz/Kqg3vN1ms2E|3:56:55]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=14215s)) ([[videos/vitaly-friedman/ZLoXXhzbq6Q|49:36]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=2976s))
  - Wolf warns that removing fields can raise lead volume while sales fall. Her moving-company win involved *adding* origin and destination fields to the page. ([[videos/talia-wolf/bNMvvN19-9g|7:46]] [▶](https://www.youtube.com/watch?v=bNMvvN19-9g&t=466s)) ([[videos/talia-wolf/AAa-oIHYeTg|2:34]] [▶](https://www.youtube.com/watch?v=AAa-oIHYeTg&t=154s)) ([[cases/talia-wolf/AAa-oIHYeTg-b2b-business-collecting-leads-through-a-form-1|case]], [[videos/talia-wolf/AAa-oIHYeTg|2:03]] [▶](https://www.youtube.com/watch?v=AAa-oIHYeTg&t=123s)) ([[cases/talia-wolf/bNMvvN19-9g-large-us-moving-company-1|case]], [[videos/talia-wolf/bNMvvN19-9g|3:08]] [▶](https://www.youtube.com/watch?v=bNMvvN19-9g&t=188s))
  - The difference is mostly context: consumer or mobile signup vs B2B leads that go to a sales team.
- **Shadows on controls.**
  - Malewicz prefers outlined fields over shadow-defined ones, and wants no outer shadows on toggles or checkboxes. ([[videos/michal-malewicz/FBDVzr0peO4|1:17:35]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=4655s)) ([[videos/michal-malewicz/FBDVzr0peO4|1:21:10]] [▶](https://www.youtube.com/watch?v=FBDVzr0peO4&t=4870s))
  - Schoger and Wathan apply one ring-plus-shadow edge treatment across inputs, checkboxes, toggles and selects. ([[videos/refactoring-ui/CLkxRnRQtDE|1:19:45]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=4785s)) ([[videos/refactoring-ui/CLkxRnRQtDE|1:21:18]] [▶](https://www.youtube.com/watch?v=CLkxRnRQtDE&t=4878s))
- **One question at a time vs grouped sections.**
  - Friedman likes Typeform-style single-question flows, but caveats them for large forms. ([[videos/vitaly-friedman/4TPjXA_yWPs|16:24]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=984s)) ([[cases/vitaly-friedman/4TPjXA_yWPs-conversational-form-platform-2|case]], [[videos/vitaly-friedman/4TPjXA_yWPs|15:52]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=952s))
  - Malewicz and Schoger/Wathan structure long forms as visible, spaced groups. ([[videos/michal-malewicz/Kqg3vN1ms2E|3:57:58]] [▶](https://www.youtube.com/watch?v=Kqg3vN1ms2E&t=14278s)) ([[videos/refactoring-ui/5gdYHlYAKDY|1:02]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=62s))

## Cases

- **Google Analytics marketing site:** about 2,900 submit events vs 569 unique showed users repeatedly failing hidden required-field rules. The fix was to make required fields clear. ([[cases/talia-wolf/PhNvxng7J_w-google-analytics-marketing-website-1|case]], [[videos/talia-wolf/PhNvxng7J_w|23:11]] [▶](https://www.youtube.com/watch?v=PhNvxng7J_w&t=1391s))
- **US moving company:** halved the landing page, put origin and destination fields on it, and added reassurance across about 6 form steps. Conversions rose 17%. ([[cases/talia-wolf/bNMvvN19-9g-large-us-moving-company-1|case]], [[videos/talia-wolf/bNMvvN19-9g|3:08]] [▶](https://www.youtube.com/watch?v=bNMvvN19-9g&t=188s)) ([[videos/talia-wolf/bNMvvN19-9g|7:15]] [▶](https://www.youtube.com/watch?v=bNMvvN19-9g&t=435s))
- **Segment signup:** email enrichment prefilled later fields and picked role-matched testimonials. About 30% conversion lift for the combined changes. ([[cases/talia-wolf/lbTg0JkuPcQ-b2b-customer-data-infrastructure-saas-1|case]], [[videos/talia-wolf/lbTg0JkuPcQ|10:13]] [▶](https://www.youtube.com/watch?v=lbTg0JkuPcQ&t=613s))
- **B2B lead form:** removing fields (following a blog's advice) increased leads but sales fell. ([[cases/talia-wolf/AAa-oIHYeTg-b2b-business-collecting-leads-through-a-form-1|case]], [[videos/talia-wolf/AAa-oIHYeTg|2:03]] [▶](https://www.youtube.com/watch?v=AAa-oIHYeTg&t=123s))
- **Seattle home-care nonprofit:** dropping the phone field didn't help. The fix was putting the promise and trust-building before the request for sensitive information. ([[cases/talia-wolf/6kbXW3f8IfA-a-nonprofit-matching-families-with-home-care-worke-4|case]], [[videos/talia-wolf/6kbXW3f8IfA|28:09]] [▶](https://www.youtube.com/watch?v=6kbXW3f8IfA&t=1689s))
- **Transistor.fm registration:** switching billing frequency reset the chosen plan. Model plan and frequency as separate state. ([[cases/refactoring-ui/Qm80M0HPxl8-transistor-fm-podcast-hosting-1|case]], [[videos/refactoring-ui/Qm80M0HPxl8|22:06]] [▶](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1326s))
- **WP Pusher checkout:** a cramped form became sections, with plan details and switching in a sidebar plus testimonials. ([[cases/refactoring-ui/5gdYHlYAKDY-wordpress-plugin-and-theme-deployment-tool-1|case]], [[videos/refactoring-ui/5gdYHlYAKDY|0:01]] [▶](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=1s))
- **Budget airline:** insurance was added by default, and the opt-out was hidden inside the country selector. This is a pattern to avoid. ([[cases/vitaly-friedman/4TPjXA_yWPs-budget-airline-booking-1|case]], [[videos/vitaly-friedman/4TPjXA_yWPs|13:19]] [▶](https://www.youtube.com/watch?v=4TPjXA_yWPs&t=799s))
- **Design publisher shop:** an invalid coupon triggered a playful suggestion of a small working discount, preserving the purchase. ([[videos/vitaly-friedman/ZLoXXhzbq6Q|54:15]] [▶](https://www.youtube.com/watch?v=ZLoXXhzbq6Q&t=3255s))
- **Coursera uploads:** buttons sat equidistant between assignments, so students submitted work to the wrong place. The fix was proximity. ([[cases/michal-malewicz/wPECbPCVHgA-online-course-assignment-platform-4|case]], [[videos/michal-malewicz/wPECbPCVHgA|1:20:08]] [▶](https://www.youtube.com/watch?v=wPECbPCVHgA&t=4808s))
