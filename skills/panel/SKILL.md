---
name: panel
description: Put a decision in front of a panel of experts who argue it out and give a scored verdict. Use when the user asks for a panel, board, council, debate, second opinion, "roast my idea", "what would they all say", or is stuck between options such as raising prices, niching down, hiring, quitting a channel or launching.
argument-hint: "<the decision> [with <expert>, <expert>…]"
---

# The panel

Five experts take the user's decision apart, answer each other, and vote. You are the chair. The value is in the disagreement: a panel that agrees in round one picked the wrong people or asked too easy a question.

Read [using the vault](../../docs/using-the-vault.md) first.

## 1. Set the question

Write the decision as one sentence with two to four real options, plus the facts a stranger would need: what they sell, to whom, price, numbers, limits. Take those from the conversation, their site and their files. Ask at most three questions, and only for facts that could flip the verdict. "Do nothing" is often a fair option.

## 2. Pick the seats

Use the experts the user named. Otherwise run `seats "<question>"` and choose five from the top of the list: people who know the subject, who would not all say the same thing, and one from an outside field who sees a different risk. Tell the user who is sitting and why in one line each, and go.

## 3. Let them argue

Give each seat its own subagent, all started together, so they can't copy each other. Without subagents, write each seat separately and finish one before starting the next. Give every seat the question, the facts, its card and the search command, and ask for:

- the option they pick and how sure they are (1 to 10);
- the argument in three to five sentences, the way that expert reasons, from their card and notes;
- one or two video moments that support it;
- what would make them change their mind.

Then a second round. Show each seat the strongest argument against its own and have it answer by name: hold, bend or switch, and why. Someone switching is a good sign.

## 4. Give the verdict

Each seat scores every option from 1 to 10. Your verdict can overrule the average if one seat found something that would sink the business. Write `panel.md`:

- **Verdict:** the option, how sure, and the reason in two sentences
- **Scores:** one table, seats against options
- **The argument:** who clashed over what, and who moved
- **The best case against:** the strongest losing argument, stated fairly
- **Do this first:** up to three steps, and the number or date that would prove the verdict wrong

Save the same meeting as `panel.json` in the shape of [the example](../../examples/raise-prices.json), then run `node "VAULT/gurus.mjs" room panel.json` to make `panel.html`, a page that replays the meeting. Offer to open it.

## Keep it fair to real people

Seats are simulations built from public videos. Say so once in the file. A seat reasons like the expert and never claims to be them. Paraphrase; the only quotations are lines under a note's "Quotes" heading, with their link.

Before you finish, run `check` on `panel.md`, and look back: did every seat argue about this user's facts, or could the same page have been written for anyone?
