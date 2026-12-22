---
topic: training-performance
gurus: [theo-browne, leila-hormozi, ed-lawrence, alex-hormozi, alex-beck, mike-king, caleb-ralston, thisura-chandrarathna, talia-wolf, lily-ray, michal-malewicz, ben-heath, vitaly-friedman, jen-simmons, refactoring-ui, ulrik-lehrskov-schmidt, josh-steinberg, harry-dry, jacco-van-der-kooij, neville-medhora]
built: 2026-12-22
---

# Training and performance management

Coaching, feedback, one-on-ones and holding people accountable · [[cards/theo-browne|Theo Browne]] · [[cards/leila-hormozi|Leila Hormozi]] · [[cards/ed-lawrence|Ed Lawrence (Film Booth)]] · [[cards/alex-hormozi|Alex Hormozi]] · [[cards/alex-beck|Alex Beck]] · [[cards/mike-king|Mike King]] · [[cards/caleb-ralston|Caleb Ralston]] · [[cards/thisura-chandrarathna|Thisura Chandrarathna]] · [[cards/talia-wolf|Talia Wolf (GetUplift)]] · [[cards/lily-ray|Lily Ray]] · [[cards/michal-malewicz|Michal Malewicz]] · [[cards/ben-heath|Ben Heath (Heath Media)]] · [[cards/vitaly-friedman|Vitaly Friedman (Smashing Magazine)]] · [[cards/jen-simmons|Jen Simmons (Layout Land)]] · [[cards/refactoring-ui|Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)]] · [[cards/ulrik-lehrskov-schmidt|Ulrik Lehrskov-Schmidt]] · [[cards/josh-steinberg|Josh Steinberg (WellnessLeads)]] · [[cards/harry-dry|Harry Dry (Marketing Examples)]] · [[cards/jacco-van-der-kooij|Jacco van der Kooij]] · [[cards/neville-medhora|Neville Medhora (Copywriting Course)]]

## December 2026 update

- **Theo Browne** · Re-run open-ended improvement hunts with a second model family once the first model starts tapping out. ([[videos/theo-browne/XR8DKGE-fMM|20:26]] [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=1226s))
- **Theo Browne (case)** · Open-source desktop coding harness (T3 Code, ~500k MAU): Finding and shipping dozens of real performance improvements across desktop and mobile without drowning maintainers in unreviewed PRs. -> Prompt GPT-6.3 Astra Ultra with Tobi Lütke's "cracked friend found a 10x speedup" hunt, spawn full-stop worker threads across Linux/mini-PC/laptop machines, triage batches with a 3-model pr-sweep skill (Astra + Fable 5.2 + Neon) auto-merging unanimous low-risk PRs, add a Neon xhigh second pass, and run a separate visualizer dash thread—landing 138 PRs in ~6 human prompts. ([[cases/theo-browne/XR8DKGE-fMM-open-source-desktop-coding-harness-t3-code-500k-ma-1|case]], [[videos/theo-browne/XR8DKGE-fMM|4:36]] [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=276s))
- **Theo Browne** · Use Gemini 4 Neon as a performance-optimization specialist and reviewer, not as a main builder taking long review lists. ([[videos/theo-browne/B8VvqTBBnYE|23:32]] [▶](https://www.youtube.com/watch?v=B8VvqTBBnYE&t=1412s))
- **Leila Hormozi** · Study psychology, behavior change, and philosophy rather than endless business tactics to grow as a leader. ([[videos/leila-hormozi/vJtHtWhB8uw|7:09]] [▶](https://www.youtube.com/watch?v=vJtHtWhB8uw&t=429s))
- **Alex Hormozi** · Choose between an experienced hire and a smart one by highest return: weigh the skill gap against rate of learning, work ethic, and how well your company trains that role. ([[videos/alex-hormozi/Lrew77330hc|7:38]] [▶](https://www.youtube.com/watch?v=Lrew77330hc&t=458s))

## In short

- **Define "good" as observable behavior, never as a trait.** Say "vary pace and pitch," not "be charismatic." Say "reply to Slack faster," not "stop being lazy." Then train and judge only against those behaviors ([[videos/alex-hormozi/tnDC4ZJ0oy8|2:17:56]] [▶](https://www.youtube.com/watch?v=tnDC4ZJ0oy8&t=8276s)) ([[videos/alex-hormozi/QgmRlzh0Y7M|30:07]] [▶](https://www.youtube.com/watch?v=QgmRlzh0Y7M&t=1807s)) ([[videos/alex-hormozi/s6tkRztZwYc|4:35]] [▶](https://www.youtube.com/watch?v=s6tkRztZwYc&t=275s)) ([[videos/alex-hormozi/9q5ojtkqsBs|10:40]] [▶](https://www.youtube.com/watch?v=9q5ojtkqsBs&t=640s)) ([[videos/alex-hormozi/aUnorufFIq8|4:02]] [▶](https://www.youtube.com/watch?v=aUnorufFIq8&t=242s)) ([[videos/leila-hormozi/jPLmQyWkbGY|32:19]] [▶](https://www.youtube.com/watch?v=jPLmQyWkbGY&t=1939s)).
- **Accountability means clear expectations plus measurement, multiplied by frequent feedback.** Write role/responsibilities/results job descriptions, give each person 2-3 KPIs they report themselves, and tell people often where they stand on a 1-10 scale ([[videos/leila-hormozi/Dn6bkqsxZBE|1:32]] [▶](https://www.youtube.com/watch?v=Dn6bkqsxZBE&t=92s)) ([[videos/leila-hormozi/5pDhvfdYQk0|21:17]] [▶](https://www.youtube.com/watch?v=5pDhvfdYQk0&t=1277s)) ([[videos/leila-hormozi/UdpBVextp3I|19:26]] [▶](https://www.youtube.com/watch?v=UdpBVextp3I&t=1166s)) ([[cases/leila-hormozi/20S9a1EyzD0-somatic-emotional-processing-coaching-business-wit-1|case]], [[videos/leila-hormozi/20S9a1EyzD0|0:30]] [▶](https://www.youtube.com/watch?v=20S9a1EyzD0&t=30s)) ([[videos/leila-hormozi/kl-fgK3S9wk|3:35]] [▶](https://www.youtube.com/watch?v=kl-fgK3S9wk&t=215s)) ([[videos/leila-hormozi/Dn6bkqsxZBE|7:37]] [▶](https://www.youtube.com/watch?v=Dn6bkqsxZBE&t=457s)).
- **Teach by showing, then watching.**
  - Write the checklist or script.
  - Do it in front of them.
  - Have them do it in front of you while you correct in real time, then make them repeat the fix 3-6 times ([[videos/alex-hormozi/sjt5G3YPjmY|11:14]] [▶](https://www.youtube.com/watch?v=sjt5G3YPjmY&t=674s)) ([[videos/alex-hormozi/aUnorufFIq8|7:36]] [▶](https://www.youtube.com/watch?v=aUnorufFIq8&t=456s)) ([[videos/leila-hormozi/HvrJmXOEd6o|27:30]] [▶](https://www.youtube.com/watch?v=HvrJmXOEd6o&t=1650s)) ([[videos/alex-hormozi/I82d3jxg_Aw|35:16]] [▶](https://www.youtube.com/watch?v=I82d3jxg_Aw&t=2116s)) ([[videos/alex-hormozi/StVqS0jD7Ls|22:34]] [▶](https://www.youtube.com/watch?v=StVqS0jD7Ls&t=1354s)) ([[videos/alex-hormozi/oVPXgRs0IdI|2:00:57]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=7257s)).
- **Coach one thing at a time, often.** Pick the single highest-impact fix per review or 1:1 and work on it for 1-2 weeks. Run reviews several times a week or daily, not quarterly ([[videos/alex-hormozi/StVqS0jD7Ls|25:07]] [▶](https://www.youtube.com/watch?v=StVqS0jD7Ls&t=1507s)) ([[videos/alex-hormozi/JE2_7elAcxM|4:38:28]] [▶](https://www.youtube.com/watch?v=JE2_7elAcxM&t=16708s)) ([[videos/leila-hormozi/hJIF2w4QHNs|12:15]] [▶](https://www.youtube.com/watch?v=hJIF2w4QHNs&t=735s)) ([[videos/leila-hormozi/QFmlmVjmMg0|11:47]] [▶](https://www.youtube.com/watch?v=QFmlmVjmMg0&t=707s)) ([[videos/alex-beck/bMDc1hmmpPk|9:12]] [▶](https://www.youtube.com/watch?v=bMDc1hmmpPk&t=552s)) ([[videos/alex-beck/EqVUgTsqY8Q|38:00]] [▶](https://www.youtube.com/watch?v=EqVUgTsqY8Q&t=2280s)) ([[videos/leila-hormozi/_suhCIu_4QI|14:47]] [▶](https://www.youtube.com/watch?v=_suhCIu_4QI&t=887s)).
- **Reinforce far more than you punish.** Praise the specific action that worked. Critique by naming the gap between expected and actual plus a next step, never with a label or insult. Silence reads as negative ([[videos/alex-hormozi/oVPXgRs0IdI|2:40:01]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=9601s)) ([[videos/alex-hormozi/WRW7eY6K4Jo|5:07]] [▶](https://www.youtube.com/watch?v=WRW7eY6K4Jo&t=307s)) ([[videos/leila-hormozi/B7Le7DEmezI|0:32]] [▶](https://www.youtube.com/watch?v=B7Le7DEmezI&t=32s)) ([[videos/leila-hormozi/hT4ilfJVZeQ|6:06]] [▶](https://www.youtube.com/watch?v=hT4ilfJVZeQ&t=366s)) ([[videos/alex-hormozi/cnbHgYYHzyE|2:01:15]] [▶](https://www.youtube.com/watch?v=cnbHgYYHzyE&t=7275s)) ([[videos/leila-hormozi/MpTjNR1XnmI|25:36]] [▶](https://www.youtube.com/watch?v=MpTjNR1XnmI&t=1536s)) ([[videos/leila-hormozi/X2y2AAhTK9I|4:37]] [▶](https://www.youtube.com/watch?v=X2y2AAhTK9I&t=277s)).
- **Leaders own the standard.** Tolerating the mediocre middle or doing part of someone's job yourself lowers everyone's bar. The founder can't hand accountability off to HR or a COO ([[videos/alex-hormozi/H8QfAfCbOXs|5:37]] [▶](https://www.youtube.com/watch?v=H8QfAfCbOXs&t=337s)) ([[videos/leila-hormozi/20S9a1EyzD0|27:34]] [▶](https://www.youtube.com/watch?v=20S9a1EyzD0&t=1654s)) ([[videos/leila-hormozi/ZC0RgDJ3J7Q|6:37]] [▶](https://www.youtube.com/watch?v=ZC0RgDJ3J7Q&t=397s)) ([[videos/leila-hormozi/e1yylbyDaOA|4:34]] [▶](https://www.youtube.com/watch?v=e1yylbyDaOA&t=274s)) ([[videos/leila-hormozi/5pDhvfdYQk0|2:32]] [▶](https://www.youtube.com/watch?v=5pDhvfdYQk0&t=152s)) ([[videos/leila-hormozi/Dn6bkqsxZBE|1:02]] [▶](https://www.youtube.com/watch?v=Dn6bkqsxZBE&t=62s)).

## By guru

### Alex Hormozi
- **Sales onboarding (2026-11-16):**
  - Run a separate 14-day bootcamp so beginners don't absorb conflicting advice from the existing team.
  - Reps read the script aloud 25+ times a day and role-play with the manager three times a day.
  - On day 7 they must pass a test on script, tone, recaps and five objections.
  - State the 60-day performance window up front, but allow extensions for unusually hardworking, coachable reps ([[videos/alex-hormozi/oVPXgRs0IdI|1:56:12]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=6972s)) ([[videos/alex-hormozi/oVPXgRs0IdI|1:59:55]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=7195s)) ([[videos/alex-hormozi/oVPXgRs0IdI|1:57:49]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=7069s)) ([[videos/alex-hormozi/oVPXgRs0IdI|2:10:24]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=7824s)).
- **Weekly 1:1s (2026-11-16):** Review calls the rep submits plus calls the manager picks, then choose one KPI and one behavior to improve. If a ramping rep misses for a week, use a two-week plan of observable corrections (pace, pitch, volume), not personality judgments ([[videos/alex-hormozi/oVPXgRs0IdI|2:42:11]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=9731s)) ([[videos/alex-hormozi/oVPXgRs0IdI|2:09:54]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=7794s)).
- **Raising the bar (2026-10-16):**
  - Target the slow, clock-in/clock-out middle, not just the obvious bad hires.
  - Give a few chances, not nine, and judge people by observed output rather than their explanations.
  - Removing your weakest person usually lifts the team more than adding another strong one ([[videos/alex-hormozi/H8QfAfCbOXs|5:37]] [▶](https://www.youtube.com/watch?v=H8QfAfCbOXs&t=337s)) ([[videos/alex-hormozi/H8QfAfCbOXs|6:38]] [▶](https://www.youtube.com/watch?v=H8QfAfCbOXs&t=398s)) ([[videos/alex-hormozi/H8QfAfCbOXs|7:10]] [▶](https://www.youtube.com/watch?v=H8QfAfCbOXs&t=430s)) ([[videos/alex-hormozi/H8QfAfCbOXs|7:40]] [▶](https://www.youtube.com/watch?v=H8QfAfCbOXs&t=460s)) ([[videos/alex-hormozi/H8QfAfCbOXs|11:44]] [▶](https://www.youtube.com/watch?v=H8QfAfCbOXs&t=704s)).
- **Speed (2025-2026):**
  - Shorten cycles: daily check-ins instead of weekly is roughly 7x the cycle speed.
  - End every meeting with who does what by when.
  - Ask how many hours the task really takes and why it can't be done sooner ([[videos/alex-hormozi/X39rITUMEPA|7:34]] [▶](https://www.youtube.com/watch?v=X39rITUMEPA&t=454s)) ([[videos/alex-hormozi/mRlSb0O5QNU|14:45]] [▶](https://www.youtube.com/watch?v=mRlSb0O5QNU&t=885s)) ([[videos/alex-hormozi/X39rITUMEPA|7:04]] [▶](https://www.youtube.com/watch?v=X39rITUMEPA&t=424s)).
- **Diagnosing a miss (2024-08-09, 2025-05-09):**
  - Walk through the causes in order: didn't know you wanted it, didn't know how, didn't know when, was blocked, or wasn't motivated.
  - Open by saying output is "below what I think you're capable of."
  - Ask about motivation last so the talk doesn't feel like a personal attack ([[videos/alex-hormozi/oRMG_HpOAN4|1:08:42]] [▶](https://www.youtube.com/watch?v=oRMG_HpOAN4&t=4122s)) ([[videos/alex-hormozi/aUnorufFIq8|25:56]] [▶](https://www.youtube.com/watch?v=aUnorufFIq8&t=1556s)) ([[videos/alex-hormozi/aUnorufFIq8|16:47]] [▶](https://www.youtube.com/watch?v=aUnorufFIq8&t=1007s)).
- **Feedback mechanics:**
  - Give feedback as stop/start/keep.
  - Use physical instructions like "speak louder" or "slow down," not "be confident."
  - Publicly reward the one thing a struggling employee does well.
  - Use rewards almost exclusively, then thin them out over time ([[videos/alex-hormozi/QwEb78e5a8Y|17:54]] [▶](https://www.youtube.com/watch?v=QwEb78e5a8Y&t=1074s)) ([[videos/alex-hormozi/-UzJOk85OZI|6:37]] [▶](https://www.youtube.com/watch?v=-UzJOk85OZI&t=397s)) ([[videos/alex-hormozi/sGakuNs9mT4|10:14]] [▶](https://www.youtube.com/watch?v=sGakuNs9mT4&t=614s)) ([[videos/alex-hormozi/YONIUpk-kAs|44:31]] [▶](https://www.youtube.com/watch?v=YONIUpk-kAs&t=2671s)) ([[videos/alex-hormozi/U_s0ekwPK5g|22:53]] [▶](https://www.youtube.com/watch?v=U_s0ekwPK5g&t=1373s)).
- **Handoffs:**
  - Go in stages: they watch you, you watch them, then you're available but not involved.
  - Graduation test: can someone 80% as skilled as you still get 100% of the result?
  - Accept 60-80% at first if they have a clear path to improving ([[videos/alex-hormozi/mr4Pw66_490|14:43]] [▶](https://www.youtube.com/watch?v=mr4Pw66_490&t=883s)) ([[videos/alex-hormozi/TLpLmhWqKEU|19:53]] [▶](https://www.youtube.com/watch?v=TLpLmhWqKEU&t=1193s)) ([[videos/alex-hormozi/TLpLmhWqKEU|16:16]] [▶](https://www.youtube.com/watch?v=TLpLmhWqKEU&t=976s)) ([[videos/alex-hormozi/mr4Pw66_490|11:40]] [▶](https://www.youtube.com/watch?v=mr4Pw66_490&t=700s)).
- **Changed his mind on who can be trained.**
  - **2022-03-30:** Training only reinforces naturally strong reps. A players are obvious within days. A rep who doesn't close in one sales cycle isn't a top performer ([[videos/alex-hormozi/_33XVdvO4Gc|6:10]] [▶](https://www.youtube.com/watch?v=_33XVdvO4Gc&t=370s)) ([[videos/alex-hormozi/Jv3GmZ9Odko|7:14]] [▶](https://www.youtube.com/watch?v=Jv3GmZ9Odko&t=434s)) ([[videos/alex-hormozi/_33XVdvO4Gc|8:11]] [▶](https://www.youtube.com/watch?v=_33XVdvO4Gc&t=491s)).
  - **From 2025:** Everything is trainable [R332, 2025-05-09]. Judge people by how fast they improve, not how well they start [R249, 2025-11-04].
  - **2026-11-16:** Pick candidates by the resources needed to reach your standard; a bigger skill gap can be cheaper to close in a fast learner ([[videos/alex-hormozi/oVPXgRs0IdI|1:20:30]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=4830s)).
- **Changed his mind on objection training.**
  - **2021-06-02:** Memorize objection responses word for word ([[videos/alex-hormozi/q32-l3Yoqg4|22:50]] [▶](https://www.youtube.com/watch?v=q32-l3Yoqg4&t=1370s)).
  - **2025-01-04:** Learn the theory behind each objection type and keep 2-3 closes for each; don't memorize scripts ([[videos/alex-hormozi/StVqS0jD7Ls|1:44:46]] [▶](https://www.youtube.com/watch?v=StVqS0jD7Ls&t=6286s)).
  - **2026-11-16:** Teach a small universal toolkit first: reframe, isolate, zoom out, 1-10 rating, best vs worst case ([[videos/alex-hormozi/oVPXgRs0IdI|47:22]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=2842s)).

### Leila Hormozi
- **Judge output, not explanations (2026-10-21):**
  - Judge results, not promises or excuses, and watch the mediocre performers most closely.
  - To separate role fit from low performance, check traits that show in any role: work ethic, honesty, timeliness, learning speed, urgency.
  - If you've moved someone through 3-4 roles, they're better at selling you than at doing the work ([[videos/leila-hormozi/20S9a1EyzD0|1:30]] [▶](https://www.youtube.com/watch?v=20S9a1EyzD0&t=90s)) ([[videos/leila-hormozi/20S9a1EyzD0|27:34]] [▶](https://www.youtube.com/watch?v=20S9a1EyzD0&t=1654s)) ([[videos/leila-hormozi/20S9a1EyzD0|33:11]] [▶](https://www.youtube.com/watch?v=20S9a1EyzD0&t=1991s)) ([[videos/leila-hormozi/20S9a1EyzD0|34:11]] [▶](https://www.youtube.com/watch?v=20S9a1EyzD0&t=2051s)).
- **Changed her mind on asking "why."**
  - **2021-07-21:** When a red flag appears, ask the person directly why it's happening ([[videos/leila-hormozi/EhpnWcVHwB4|8:05]] [▶](https://www.youtube.com/watch?v=EhpnWcVHwB4&t=485s)).
  - **2026-10-21:** Stop investigating why someone isn't doing the work; only track whether it gets done ([[videos/leila-hormozi/20S9a1EyzD0|4:35]] [▶](https://www.youtube.com/watch?v=20S9a1EyzD0&t=275s)).
- **Rule out the wrong seat first (2026-09-02):** Before adding coaching or hours for a good person who underperforms:
  - Rule out a role mismatch.
  - List their strengths and weaknesses on skills and compare them line by line to the job description.
  - If they're great at half the job, strip out the weak half ([[videos/leila-hormozi/I0WoAw2Wn4o|2:34]] [▶](https://www.youtube.com/watch?v=I0WoAw2Wn4o&t=154s)) ([[videos/leila-hormozi/I0WoAw2Wn4o|3:36]] [▶](https://www.youtube.com/watch?v=I0WoAw2Wn4o&t=216s)) ([[videos/leila-hormozi/I0WoAw2Wn4o|4:07]] [▶](https://www.youtube.com/watch?v=I0WoAw2Wn4o&t=247s)) ([[videos/leila-hormozi/I0WoAw2Wn4o|7:10]] [▶](https://www.youtube.com/watch?v=I0WoAw2Wn4o&t=430s)).
- **The operating system (2026-02-27):**
  - Every job description has a results section.
  - Track metrics on a dashboard or Google Sheet.
  - Hold weekly 1:1s that score people against a 10/10 standard, on a fixed weekly/monthly/quarterly cadence.
  - Never cancel 1:1s; the team reads that as "accountability is optional" ([[videos/leila-hormozi/9OkBN4uor5M|17:40]] [▶](https://www.youtube.com/watch?v=9OkBN4uor5M&t=1060s)) ([[videos/leila-hormozi/9OkBN4uor5M|16:50]] [▶](https://www.youtube.com/watch?v=9OkBN4uor5M&t=1010s)).
- **Accountability = (Expectations + Measurement) × Feedback (2022-09-22, 2024-04-11):**
  - Have people fill in their own numbers.
  - Respond with where they sit out of 10 and the tactical steps to reach 10.
  - Praise a move from 5 to 6 rather than criticizing it for not being a 10 ([[videos/leila-hormozi/Dn6bkqsxZBE|1:32]] [▶](https://www.youtube.com/watch?v=Dn6bkqsxZBE&t=92s)) ([[videos/leila-hormozi/hJIF2w4QHNs|25:59]] [▶](https://www.youtube.com/watch?v=hJIF2w4QHNs&t=1559s)) ([[videos/leila-hormozi/kl-fgK3S9wk|3:35]] [▶](https://www.youtube.com/watch?v=kl-fgK3S9wk&t=215s)) ([[videos/leila-hormozi/kl-fgK3S9wk|5:05]] [▶](https://www.youtube.com/watch?v=kl-fgK3S9wk&t=305s)) ([[videos/leila-hormozi/kl-fgK3S9wk|5:36]] [▶](https://www.youtube.com/watch?v=kl-fgK3S9wk&t=336s)).
- **How to give feedback:**
  - Critique the gap; don't insult the person.
  - Anchor feedback to the career goal they told you they have.
  - Give one point at a time.
  - Swap every "don't" for a concrete thing to do next time ([[videos/leila-hormozi/hT4ilfJVZeQ|6:06]] [▶](https://www.youtube.com/watch?v=hT4ilfJVZeQ&t=366s)) ([[videos/leila-hormozi/jPLmQyWkbGY|32:19]] [▶](https://www.youtube.com/watch?v=jPLmQyWkbGY&t=1939s)) ([[videos/leila-hormozi/QFmlmVjmMg0|6:07]] [▶](https://www.youtube.com/watch?v=QFmlmVjmMg0&t=367s)) ([[videos/leila-hormozi/jPLmQyWkbGY|32:50]] [▶](https://www.youtube.com/watch?v=jPLmQyWkbGY&t=1970s)) ([[videos/leila-hormozi/hJIF2w4QHNs|12:15]] [▶](https://www.youtube.com/watch?v=hJIF2w4QHNs&t=735s)) ([[videos/leila-hormozi/MpTjNR1XnmI|42:07]] [▶](https://www.youtube.com/watch?v=MpTjNR1XnmI&t=2527s)).
- **Reinforcement:**
  - Default to rewarding wanted behavior.
  - Praise every on-time report, even a poor one, so reporting isn't linked to pain.
  - Follow up and praise after every delegation.
  - State consequences calmly and let the person choose, but enforce them (remove a project, demote) ([[videos/leila-hormozi/B7Le7DEmezI|0:32]] [▶](https://www.youtube.com/watch?v=B7Le7DEmezI&t=32s)) ([[videos/leila-hormozi/hJIF2w4QHNs|19:53]] [▶](https://www.youtube.com/watch?v=hJIF2w4QHNs&t=1193s)) ([[videos/leila-hormozi/xCFaBCDot9Q|17:56]] [▶](https://www.youtube.com/watch?v=xCFaBCDot9Q&t=1076s)) ([[videos/leila-hormozi/B7Le7DEmezI|13:14]] [▶](https://www.youtube.com/watch?v=B7Le7DEmezI&t=794s)) ([[videos/leila-hormozi/JQX705pnjkw|12:18]] [▶](https://www.youtube.com/watch?v=JQX705pnjkw&t=738s)).
- **Changed her mind on PIPs.**
  - **2021-09-08:** Name the behavior and set an improvement plan; fire only if they don't improve ([[videos/leila-hormozi/1OYvwiMAye8|9:46]] [▶](https://www.youtube.com/watch?v=1OYvwiMAye8&t=586s)).
  - **2023-03-09:** Following outside advice to add PIPs at Gym Launch created a culture of fear, so she now treats discipline as teaching ([[videos/leila-hormozi/X2y2AAhTK9I|2:03]] [▶](https://www.youtube.com/watch?v=X2y2AAhTK9I&t=123s)).
  - **2024-09-26:** Fix misaligned work together live instead of scolding or putting someone on a PIP ([[videos/leila-hormozi/RX5nh9uJoSU|24:29]] [▶](https://www.youtube.com/watch?v=RX5nh9uJoSU&t=1469s)).
- **Training design:**
  - Batch-onboard repeatable roles monthly with a 7-day immersive program, built from the skills your best early hires arrived with and the ones you successfully taught them.
  - The manager holds two 30-minute calls a day for the first 2 weeks, then tapers.
  - Compress practice of a weak skill, e.g., 10 hard conversations in a week ([[videos/leila-hormozi/jPLmQyWkbGY|4:06]] [▶](https://www.youtube.com/watch?v=jPLmQyWkbGY&t=246s)) ([[videos/leila-hormozi/jPLmQyWkbGY|5:07]] [▶](https://www.youtube.com/watch?v=jPLmQyWkbGY&t=307s)) ([[videos/leila-hormozi/Z_-IwXFBOEY|5:32]] [▶](https://www.youtube.com/watch?v=Z_-IwXFBOEY&t=332s)) ([[videos/leila-hormozi/QFmlmVjmMg0|32:12]] [▶](https://www.youtube.com/watch?v=QFmlmVjmMg0&t=1932s)).

### Alex Beck
- **Shared game tape (2026-12-01):**
  - Make every rep's recorded calls visible to the whole team (e.g., Gong).
  - New reps copy the top rep's process from 3 closed-won recordings.
  - When the same objection keeps costing deals, prepare for it with teammates before the next call ([[videos/alex-beck/RABaiY1i47c|10:14]] [▶](https://www.youtube.com/watch?v=RABaiY1i47c&t=614s)) ([[videos/alex-beck/RABaiY1i47c|15:54]] [▶](https://www.youtube.com/watch?v=RABaiY1i47c&t=954s)) ([[videos/alex-beck/RABaiY1i47c|7:43]] [▶](https://www.youtube.com/watch?v=RABaiY1i47c&t=463s)).
- **Pace (2026-10-25):** Add only two new techniques at a time, then one more the following week ([[videos/alex-beck/FQQzE0GPo74|22:29]] [▶](https://www.youtube.com/watch?v=FQQzE0GPo74&t=1349s)).
- **Outside review, often:** Get calls reviewed 2-3 times a week by someone outside, human or AI. That took him from about $20K/month at a 30% close rate to $50-55K at 45-50%. Self-review misses blind spots ([[videos/alex-beck/bMDc1hmmpPk|9:12]] [▶](https://www.youtube.com/watch?v=bMDc1hmmpPk&t=552s)) ([[videos/alex-beck/bMDc1hmmpPk|9:44]] [▶](https://www.youtube.com/watch?v=bMDc1hmmpPk&t=584s)) ([[videos/alex-beck/oF7SJus2TR4|1:02]] [▶](https://www.youtube.com/watch?v=oF7SJus2TR4&t=62s)) ([[videos/alex-beck/_55Kshkxoc4|4:09]] [▶](https://www.youtube.com/watch?v=_55Kshkxoc4&t=249s)).
- **Practice on AI, not real leads:** Use an AI prospect at the highest difficulty and drill the same objection until the answer is automatic ([[videos/alex-beck/bMDc1hmmpPk|1:34]] [▶](https://www.youtube.com/watch?v=bMDc1hmmpPk&t=94s)) ([[videos/alex-beck/bMDc1hmmpPk|7:09]] [▶](https://www.youtube.com/watch?v=bMDc1hmmpPk&t=429s)).
- **Slumps:** When a rep slumps after doing well, check their personal life (gym, family, their original "why") before prescribing objection drills ([[videos/alex-beck/EqVUgTsqY8Q|1:47:38]] [▶](https://www.youtube.com/watch?v=EqVUgTsqY8Q&t=6458s)) ([[videos/alex-beck/wgP_4rh8ofs|3:34]] [▶](https://www.youtube.com/watch?v=wgP_4rh8ofs&t=214s)).
- **Hiring:** Hire for conviction, work ethic and coachability over years of experience. Young, low-experience reps arrive without bad habits ([[videos/alex-beck/yelzJpfmCaU|12:20]] [▶](https://www.youtube.com/watch?v=yelzJpfmCaU&t=740s)) ([[videos/alex-beck/AkdvG90j-1k|11:13]] [▶](https://www.youtube.com/watch?v=AkdvG90j-1k&t=673s)).
- **Scripts:** Use the company script for 2-4 weeks, then drop it and keep its questions as a mental baseline. Practice scriptless discovery with "Columbos" drills ([[videos/alex-beck/wOIZv2Eef3Q|1:12:46]] [▶](https://www.youtube.com/watch?v=wOIZv2Eef3Q&t=4366s)) ([[videos/alex-beck/wOIZv2Eef3Q|1:06:19]] [▶](https://www.youtube.com/watch?v=wOIZv2Eef3Q&t=3979s)).
- **Daily habits:**
  - Write a post-call "anatomy report": what drove engagement, where interest dropped, which objections came up, where you sounded scripted.
  - Give each day a single skill focus ([[videos/alex-beck/3bNJZQgz9Lk|13:44]] [▶](https://www.youtube.com/watch?v=3bNJZQgz9Lk&t=824s)) ([[videos/alex-beck/3bNJZQgz9Lk|14:46]] [▶](https://www.youtube.com/watch?v=3bNJZQgz9Lk&t=886s)).

### Caleb Ralston
- **Built hires (2026-11-06):** Define the ~80% of skills they must bring on day one and the ~20% you will train ([[videos/caleb-ralston/kYsbuf3QGIg|10:14]] [▶](https://www.youtube.com/watch?v=kYsbuf3QGIg&t=614s)).
- **How to write notes:**
  - Frame notes as questions and label each one must-fix or personal preference.
  - Give a reason with every note and say whether it applies to future work.
  - Go with the editor when they make a good argument ([[videos/caleb-ralston/8xmSofgR6AY|36:47]] [▶](https://www.youtube.com/watch?v=8xmSofgR6AY&t=2207s)) ([[videos/caleb-ralston/8xmSofgR6AY|2:06:59]] [▶](https://www.youtube.com/watch?v=8xmSofgR6AY&t=7619s)) ([[videos/caleb-ralston/uJ8Pg6t_iho|4:46:43]] [▶](https://www.youtube.com/watch?v=uJ8Pg6t_iho&t=17203s)).
- **What to give notes on:**
  - Early on, stop giving notes on typography, framing or how you look; restrict notes to structure, hook and brand positioning.
  - Label each correction "for now" or "for future reference." Start at 70% now / 30% future and adjust monthly, or make 80-90% "for now" at a slow cadence ([[videos/caleb-ralston/iE0Kzj1FjWY|11:48]] [▶](https://www.youtube.com/watch?v=iE0Kzj1FjWY&t=708s)) ([[videos/caleb-ralston/iE0Kzj1FjWY|14:53]] [▶](https://www.youtube.com/watch?v=iE0Kzj1FjWY&t=893s)) ([[videos/caleb-ralston/KThtvMu0bXA|41:18]] [▶](https://www.youtube.com/watch?v=KThtvMu0bXA&t=2478s)) ([[videos/caleb-ralston/KThtvMu0bXA|40:17]] [▶](https://www.youtube.com/watch?v=KThtvMu0bXA&t=2417s)).
- **Praise:** Leave more "keep doing this" comments than change requests. Praise people by name on team calls and criticize only in private. At an editing agency this raised output and client retention ([[videos/caleb-ralston/KThtvMu0bXA|36:11]] [▶](https://www.youtube.com/watch?v=KThtvMu0bXA&t=2171s)) ([[videos/caleb-ralston/KThtvMu0bXA|28:02]] [▶](https://www.youtube.com/watch?v=KThtvMu0bXA&t=1682s)) ([[cases/caleb-ralston/Ch4Sl0POBhU-video-editing-agency-7|case]], [[videos/caleb-ralston/Ch4Sl0POBhU|2:26:44]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=8804s)).
- **Onboarding (30-60-90):**
  - Month one: shadow a senior editor and make unpublished rough cuts.
  - Days 31-60: own core tasks alone, with reviews.
  - Formal 90-day review: praise specific behaviors and state what must stop ([[videos/caleb-ralston/Ch4Sl0POBhU|4:43:10]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=16990s)) ([[videos/caleb-ralston/Ch4Sl0POBhU|4:43:41]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=17021s)) ([[videos/caleb-ralston/Ch4Sl0POBhU|4:46:43]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=17203s)).
- **Team training:**
  - Rotate team members as weekly or monthly trainers on their own specialty.
  - Replace slide trainings with workshops where everyone edits the same footage.
  - Answer questions with a question, e.g., "what would you do if I weren't here?" ([[videos/caleb-ralston/Ch4Sl0POBhU|5:01:37]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=18097s)) ([[videos/caleb-ralston/KThtvMu0bXA|1:03:29]] [▶](https://www.youtube.com/watch?v=KThtvMu0bXA&t=3809s)) ([[videos/caleb-ralston/KThtvMu0bXA|1:00:25]] [▶](https://www.youtube.com/watch?v=KThtvMu0bXA&t=3625s)) ([[videos/caleb-ralston/KThtvMu0bXA|1:01:57]] [▶](https://www.youtube.com/watch?v=KThtvMu0bXA&t=3717s)).
- **1:1s:** Hold them even when nothing is wrong. Cover workload and blockers, then career goals, and assign work that builds toward those goals ([[videos/caleb-ralston/Ch4Sl0POBhU|5:17:56]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=19076s)) ([[videos/caleb-ralston/Ch4Sl0POBhU|5:07:45]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=18465s)) ([[videos/caleb-ralston/Ch4Sl0POBhU|5:18:27]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=19107s)).

### Ed Lawrence (Film Booth)
- **Changed his mind on how to deliver programs to clients.**
  - **2024-05-23:** Avoid self-paced courses (about 5% completion) ([[videos/ed-lawrence/BfWmXNl7u-M|2:04]] [▶](https://www.youtube.com/watch?v=BfWmXNl7u-M&t=124s)).
  - **2025-02-17:** Replaced fixed cohorts with join-anytime, self-paced access because clients hated waiting ([[videos/ed-lawrence/Inh7AfZ_9cA|10:10]] [▶](https://www.youtube.com/watch?v=Inh7AfZ_9cA&t=610s)).
  - **2026-11-04:** Fix low completion with cohorts plus paired accountability partners meeting at a fixed weekly time: 93-97% completion vs about 10% self-paced ([[videos/ed-lawrence/pih9SLiJnPs|31:38]] [▶](https://www.youtube.com/watch?v=pih9SLiJnPs&t=1898s)).
- **AI first pass:** Require clients to run work through an AI feedback coach before human review. His daily feedback time fell from about 1 hour to about 10 minutes ([[videos/ed-lawrence/U2pCif_fVeE|8:39]] [▶](https://www.youtube.com/watch?v=U2pCif_fVeE&t=519s)).
- **Learn it before you delegate it:** Become the strategist first, then train cheaper people. Learn editing basics before hiring so you can give useful feedback ([[videos/ed-lawrence/4wdTZ9bEQtc|5:09]] [▶](https://www.youtube.com/watch?v=4wdTZ9bEQtc&t=309s)) ([[videos/ed-lawrence/eh1xxX5QjV0|9:44]] [▶](https://www.youtube.com/watch?v=eh1xxX5QjV0&t=584s)).
- **Front-load the system:** Fix the format, style and rules up front. His editor returned a 10-hour, 24-video course and Ed left only four comments ([[videos/ed-lawrence/L8Ye9kFwFZk|4:03]] [▶](https://www.youtube.com/watch?v=L8Ye9kFwFZk&t=243s)).
- **Peers and rehearsal:**
  - Meet a peer weekly or biweekly for accountability.
  - Read scripts aloud to another person; he catches about 80% of issues this way.
  - Rehearse about 20 sales calls with an AI role-play tool before going live ([[videos/ed-lawrence/L95oDKoWr44|4:18:14]] [▶](https://www.youtube.com/watch?v=L95oDKoWr44&t=15494s)) ([[videos/ed-lawrence/L95oDKoWr44|2:37:24]] [▶](https://www.youtube.com/watch?v=L95oDKoWr44&t=9444s)) ([[videos/ed-lawrence/nGVZS_wUDGM|8:40]] [▶](https://www.youtube.com/watch?v=nGVZS_wUDGM&t=520s)).
- **Asking for feedback:** Ask specific questions, never "do you like it?" ([[videos/ed-lawrence/pQ7o5lj6fN0|2:33]] [▶](https://www.youtube.com/watch?v=pQ7o5lj6fN0&t=153s)) ([[videos/ed-lawrence/TfeJGaCj3ng|21:31]] [▶](https://www.youtube.com/watch?v=TfeJGaCj3ng&t=1291s)).

### Thisura Chandrarathna
- **Document before delegating:** Validate the process yourself, then document it with written steps and screen recordings ([[videos/thisura-chandrarathna/Zl6qw3jZk9I|1:42:02]] [▶](https://www.youtube.com/watch?v=Zl6qw3jZk9I&t=6122s)) ([[videos/thisura-chandrarathna/Ydq8H5cEcxo|1:44:24]] [▶](https://www.youtube.com/watch?v=Ydq8H5cEcxo&t=6264s)).
- **Trial period:**
  - Allow 24-72 hours for onboarding.
  - Then run a 7-day trial with output targets based on your own baseline.
  - Accept 70-80% of founder quality, but replace hires who are extremely slow or communicate poorly ([[videos/thisura-chandrarathna/Zl6qw3jZk9I|1:43:34]] [▶](https://www.youtube.com/watch?v=Zl6qw3jZk9I&t=6214s)) ([[videos/thisura-chandrarathna/Ydq8H5cEcxo|1:45:57]] [▶](https://www.youtube.com/watch?v=Ydq8H5cEcxo&t=6357s)).
- **Sales calls:** Review your best, average and worst calls weekly. Expect your first 20-30 calls to be imperfect practice ([[videos/thisura-chandrarathna/7C3nZup-v6g|3:41:59]] [▶](https://www.youtube.com/watch?v=7C3nZup-v6g&t=13319s)) ([[videos/thisura-chandrarathna/7C3nZup-v6g|2:55:20]] [▶](https://www.youtube.com/watch?v=7C3nZup-v6g&t=10520s)).
- **Skill growth:** Get regular feedback from stronger practitioners on real client work ([[videos/thisura-chandrarathna/75gCMt31hZc|6:05]] [▶](https://www.youtube.com/watch?v=75gCMt31hZc&t=365s)) ([[videos/thisura-chandrarathna/75gCMt31hZc|0:30]] [▶](https://www.youtube.com/watch?v=75gCMt31hZc&t=30s)).

## Where they disagree

- **Diagnose the cause, or ignore it?**
  - **Diagnose:** Alex Hormozi's five-cause walk-through ([[videos/alex-hormozi/oRMG_HpOAN4|1:08:42]] [▶](https://www.youtube.com/watch?v=oRMG_HpOAN4&t=4122s)) ([[videos/alex-hormozi/aUnorufFIq8|25:56]] [▶](https://www.youtube.com/watch?v=aUnorufFIq8&t=1556s)) and Leila's seat/season/boss check ([[videos/leila-hormozi/I0WoAw2Wn4o|2:34]] [▶](https://www.youtube.com/watch?v=I0WoAw2Wn4o&t=154s)) ([[videos/leila-hormozi/I0WoAw2Wn4o|20:00]] [▶](https://www.youtube.com/watch?v=I0WoAw2Wn4o&t=1200s)).
  - **Ignore:** Leila's 2026 "stop investigating why" ([[videos/leila-hormozi/20S9a1EyzD0|4:35]] [▶](https://www.youtube.com/watch?v=20S9a1EyzD0&t=275s)) and Alex's "don't accept explanations" ([[videos/alex-hormozi/H8QfAfCbOXs|7:40]] [▶](https://www.youtube.com/watch?v=H8QfAfCbOXs&t=460s)) ([[videos/alex-hormozi/s6tkRztZwYc|15:20]] [▶](https://www.youtube.com/watch?v=s6tkRztZwYc&t=920s)).
  - **Practical reconciliation:** check the causes you control (expectations, training, role fit) once, then judge on output.
- **How fast to cut underperformers.**
  - **Fast:** Alex wants new reps closing within one sales cycle, 14 days or 2 weeks, and lead-gen hires performing within 3 weeks ([[videos/alex-hormozi/_33XVdvO4Gc|8:11]] [▶](https://www.youtube.com/watch?v=_33XVdvO4Gc&t=491s)) ([[videos/alex-hormozi/JE2_7elAcxM|4:09:50]] [▶](https://www.youtube.com/watch?v=JE2_7elAcxM&t=14990s)). He has since added a 60-day window with extensions ([[videos/alex-hormozi/oVPXgRs0IdI|2:10:24]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=7824s)).
  - **Slower:** Leila repeats up-or-out conversations ([[videos/leila-hormozi/1OYvwiMAye8|10:48]] [▶](https://www.youtube.com/watch?v=1OYvwiMAye8&t=648s)), estimates how long a behavior fix will take before deciding ([[videos/leila-hormozi/7HhwoEqO5O0|36:21]] [▶](https://www.youtube.com/watch?v=7HhwoEqO5O0&t=2181s)), and calls a 6-12 month ramp normal for customer-facing staff ([[cases/leila-hormozi/_2J1QXvJ6-c-service-team-lead-in-the-czech-republic-coaching-c-8|case]], [[videos/leila-hormozi/_2J1QXvJ6-c|27:37]] [▶](https://www.youtube.com/watch?v=_2J1QXvJ6-c&t=1657s)).
- **How rigid the script should be.**
  - **Hormozi:** The first two-thirds of the call word for word, read 25+ times a day ([[videos/alex-hormozi/StVqS0jD7Ls|53:13]] [▶](https://www.youtube.com/watch?v=StVqS0jD7Ls&t=3193s)) ([[videos/alex-hormozi/oVPXgRs0IdI|1:59:55]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=7195s)).
  - **Beck:** Drop the script after 2-4 weeks and keep only its questions ([[videos/alex-beck/wOIZv2Eef3Q|1:12:46]] [▶](https://www.youtube.com/watch?v=wOIZv2Eef3Q&t=4366s)).
- **Experience vs. trainable newcomers.**
  - **Hire experience:** Leila says 99% of founders lack the know-how or time to train high-potential hires ([[videos/leila-hormozi/LeuDS5yIvrY|12:40]] [▶](https://www.youtube.com/watch?v=LeuDS5yIvrY&t=760s)). Alex buys experience for senior strategic roles ([[videos/alex-hormozi/kloJJeiysxg|31:12]] [▶](https://www.youtube.com/watch?v=kloJJeiysxg&t=1872s)).
  - **Train newcomers:** Beck prefers hungry reps with no experience ([[videos/alex-beck/AkdvG90j-1k|11:13]] [▶](https://www.youtube.com/watch?v=AkdvG90j-1k&t=673s)) ([[videos/alex-beck/yelzJpfmCaU|12:20]] [▶](https://www.youtube.com/watch?v=yelzJpfmCaU&t=740s)). Alex prefers fast learners for tactical roles ([[videos/alex-hormozi/mr4Pw66_490|15:13]] [▶](https://www.youtube.com/watch?v=mr4Pw66_490&t=913s)).
  - **What decides it:** whether you can actually teach the role.
- **Who reviews first.**
  - **Outside reviewer:** Beck says self-review misses blind spots ([[videos/alex-beck/bMDc1hmmpPk|9:44]] [▶](https://www.youtube.com/watch?v=bMDc1hmmpPk&t=584s)) ([[videos/alex-beck/_55Kshkxoc4|4:09]] [▶](https://www.youtube.com/watch?v=_55Kshkxoc4&t=249s)).
  - **Self-assessment first:** Leila and Alex have people rate or critique themselves before the manager weighs in ([[videos/leila-hormozi/_2J1QXvJ6-c|31:10]] [▶](https://www.youtube.com/watch?v=_2J1QXvJ6-c&t=1870s)) ([[videos/leila-hormozi/hJIF2w4QHNs|11:43]] [▶](https://www.youtube.com/watch?v=hJIF2w4QHNs&t=703s)).
  - These combine well: self-assess, then get an outside review.

## Cases

- **Leila's companies (2018):** She made accountability her main focus (end-of-week reports, utilization tracking). Headcount fell from 120 to 75 with revenue unchanged at about $4.5-5M/month ([[cases/leila-hormozi/hJIF2w4QHNs-the-guru-s-own-gym-marketing-and-supplement-compan-1|case]], [[videos/leila-hormozi/hJIF2w4QHNs|6:37]] [▶](https://www.youtube.com/watch?v=hJIF2w4QHNs&t=397s)) ([[cases/leila-hormozi/MAfaoJPBJjc-her-own-gym-marketing-company-with-120-full-time-s-1|case]], [[videos/leila-hormozi/MAfaoJPBJjc|5:11]] [▶](https://www.youtube.com/watch?v=MAfaoJPBJjc&t=311s)).
- **Leila's manager with a lagging report:** The manager had never stated expectations clearly. Once they did, the report matched the team within 2 weeks ([[cases/leila-hormozi/kl-fgK3S9wk-her-own-company-a-manager-doubting-an-underperform-1|case]], [[videos/leila-hormozi/kl-fgK3S9wk|2:03]] [▶](https://www.youtube.com/watch?v=kl-fgK3S9wk&t=123s)).
- **Portfolio company with co-founders who wanted to fire staff:** Applying expectations, measurement and feedback first raised revenue almost 30% ([[cases/leila-hormozi/Dn6bkqsxZBE-revenue-successful-portfolio-company-run-by-two-co-1|case]], [[videos/leila-hormozi/Dn6bkqsxZBE|1:02]] [▶](https://www.youtube.com/watch?v=Dn6bkqsxZBE&t=62s)).
- **Gym Launch finance team:** A CFO who trained the same six people cut reporting from 30 days to 3 days after close within 8 months ([[cases/leila-hormozi/owu6UGAP3Xs-gym-launch-finance-department-six-people-3|case]], [[videos/leila-hormozi/owu6UGAP3Xs|12:15]] [▶](https://www.youtube.com/watch?v=owu6UGAP3Xs&t=735s)).
- **Leila's teammate who avoided hard conversations:** She gave them 3 of her own hard calls, then assigned 2 per week. They went from 5.5/10 to 8/10 in about two weeks ([[cases/leila-hormozi/QFmlmVjmMg0-her-company-a-teammate-avoiding-hard-conversations-8|case]], [[videos/leila-hormozi/QFmlmVjmMg0|31:11]] [▶](https://www.youtube.com/watch?v=QFmlmVjmMg0&t=1871s)).
- **Hormozi's abrasive high performer:** Four "be nicer" talks failed. A concrete stop-doing list turned him around within a month ([[cases/alex-hormozi/s6tkRztZwYc-guru-s-own-company-a-high-performing-employee-2|case]], [[videos/alex-hormozi/s6tkRztZwYc|5:05]] [▶](https://www.youtube.com/watch?v=s6tkRztZwYc&t=305s)).
- **St. Louis AV company:**
  - Daily morning and end-of-day sales check-ins plus weekly role-play 1:1s.
  - Reps reassigned to only book calls for the owner.
  - Pipeline rose 200% ([[cases/alex-hormozi/mRlSb0O5QNU-st-louis-event-planning-and-av-company-2|case]], [[videos/alex-hormozi/mRlSb0O5QNU|14:13]] [▶](https://www.youtube.com/watch?v=mRlSb0O5QNU&t=853s)).
- **Gym Launch sales team:** Cutting from 14 reps to 5 increased sales ([[cases/alex-hormozi/oVPXgRs0IdI-gym-business-growth-company-s-sales-team-5|case]], [[videos/alex-hormozi/oVPXgRs0IdI|2:21:32]] [▶](https://www.youtube.com/watch?v=oVPXgRs0IdI&t=8492s)).
- **Caleb's video-editing agency:** Leaving at least as many "liked this" comments as change requests raised output and client retention ([[cases/caleb-ralston/Ch4Sl0POBhU-video-editing-agency-7|case]], [[videos/caleb-ralston/Ch4Sl0POBhU|2:26:44]] [▶](https://www.youtube.com/watch?v=Ch4Sl0POBhU&t=8804s)).
- **Beck's SaaS rep:** Trained from zero for a $20k-ticket trading tool, he made $37k in commission in December ([[cases/alex-beck/yelzJpfmCaU-rep-selling-a-saas-trade-analysis-tool-for-day-tra-1|case]], [[videos/alex-beck/yelzJpfmCaU|2:03]] [▶](https://www.youtube.com/watch?v=yelzJpfmCaU&t=123s)).
