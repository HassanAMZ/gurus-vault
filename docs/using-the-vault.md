# Using the vault

Every skill in this repo works from the same notes. This page says where they are and how to use them well.

## Where things are

The vault is the folder two levels above any `SKILL.md`: `${CLAUDE_SKILL_DIR}/../..`. If that variable isn't filled in, use the folder this page sits in, one level up. `VAULT` below means that folder.

| Path | What it holds |
| --- | --- |
| `VAULT/vault/cards/<expert>.md` | One expert: how they decide, what they believe, their frameworks, how they talk, what they'd never say |
| `VAULT/vault/topics/<folder>/<topic>.md` | One subject: "In short", then each expert's view, where they disagree, real cases |
| `VAULT/vault/videos/<expert>/<id>.md` | One video: lessons with the reason behind each, at the second they were said |
| `VAULT/vault/cases/<expert>/` | A real business with a problem, and what the expert told them |

```sh
node "VAULT/gurus.mjs" search "raise prices"                    # best lines, each with a video link
node "VAULT/gurus.mjs" search "subject line" --expert josh-braun
node "VAULT/gurus.mjs" search "gym" --type case                 # businesses like the user's
node "VAULT/gurus.mjs" seats "raise prices or add a cheap plan" # who knows this subject
node "VAULT/gurus.mjs" check answer.md                          # are the cited moments real?
```

Search matches words, not meaning. If a search comes back thin, try the words an expert would say out loud. Topic pages run long: read "In short" and "Where they disagree" first.

## What makes an answer good

- **It is about this user.** Read their website, page, offer or numbers before giving advice. Ask only for what you can't find and what would change the answer.
- **It takes a side.** Say what to do first and why. A list of ten options is not advice.
- **It shows where the advice comes from.** Link the video moment next to the point it supports, copied from the vault: `[Alex Hormozi, 6:04](https://www.youtube.com/watch?v=oUmxbNB6BH0&t=364s)`. Your own reasoning is welcome too. Say which is yours.
- **It is honest about fit.** Most of these experts talk about their own market and size. Say when their number may not carry over. If two of them disagree, show the split and pick a side for this user.
- **It minds the date.** Advice on ads, search and AI ages in months.

The notes are AI-written summaries. Say "Hormozi says to…", and keep quotation marks for lines under a note's "Quotes" heading.

## Before you finish

Look back over the answer. Did you read their real page or numbers, or guess? Is every number yours, theirs or linked? If you wrote a file with video links in it, run `check` on it and fix what it can't find.
