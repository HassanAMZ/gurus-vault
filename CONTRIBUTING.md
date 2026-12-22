# Contributing

Fixes, new video notes and new experts are welcome.

## Rules

1. **Summarise in your own words.** Do not paste transcripts, captions, slides or articles.
2. **Quotes are rare and short:** at most 3 per video note, each under 25 words, with a timestamp. Keep only the ones that carry the point.
3. **Public and free sources only.** No paid courses, paid books, members-only videos or private calls.
4. **Credit and link.** Every note names the speaker and links to the original.
5. **Every claim gets a timestamp**, so a reader can check it.
6. **Only the speaker's own advice.** A host's question or a guest's claim is not the expert's view.
7. **No private information:** no contact details, no names of callers or clients who are not public figures, nothing about your own business.

## A note points to the video, it does not replace it

- **Short videos:** a note must be much shorter than what is said. A sentence or two and a few takeaways is enough; if there is nothing to take away, skip the video.
- **Videos of an hour or more:** at most 25 lessons, spread across the video, no case list, and at most 5 case files. Add the line "This is a H:MM:SS video. These are selected points only; watch it for the full teaching."

## Add a video note

Run `node gurus.mjs add video <slug> <url> --title "..." --date YYYY-MM-DD`, then fill in:

- a two or three sentence summary;
- lessons, one line each: `- [12:34](url&t=754s) The advice. Why: the reason they give. #tag`
- cases (optional): a real business they advised, described without personal names, as a file in `vault/cases/<slug>/`. Copy the layout of any existing case.

Then add what matters to the expert's card and to the topic pages it belongs to, each line ending with a link like the ones already there:

```
([12:34](../../videos/<slug>/<id>.md) [▶](https://www.youtube.com/watch?v=<id>&t=754s))
```

## Add a topic

Create `vault/topics/<folder>/<topic>.md`. Follow an existing page: a title, one line on what it covers, "In short", then "By guru".

## Check before a pull request

```sh
node gurus.mjs search "a phrase from your note"
git diff --stat
```

Open each timestamp link you added and confirm the video says it.

## Licence of contributions

By contributing you agree that your code is under the [MIT licence](LICENSE) and your text under [CC BY 4.0](LICENSE-CONTENT.md).

## Removal and correction requests

Handle these before other work. To remove an expert:

1. Delete `vault/cards/<slug>*.md`, `vault/videos/<slug>/` and `vault/cases/<slug>/`.
2. Remove their entry from `vault/experts.json` and their row from `vault/README.md`.
3. Find the lines that still mention them: `grep -rnE "<slug>|<Full Name>" vault/topics vault/frameworks.md vault/README.md`. Delete those lines, or rewrite them so only other experts remain.

Files stay in git history after deletion. If a creator needs them gone from history too, rewrite the history.
