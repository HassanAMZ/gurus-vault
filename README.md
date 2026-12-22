# gurus-vault

Searchable notes on public videos and talks by 37 marketing, sales, design, search and AI experts: what they advise, on which video, at which second.

- `cards/`: one page per expert (how they think, their frameworks).
- `topics/`: 235 pages that compare experts on one subject, such as pricing or cold email.
- `videos/`: 2,165 notes, one per video or talk.
- `cases/`: 3,400 short "problem → advice" examples taken from those videos.
- `index.md` and `frameworks.md`: the lists to browse from.

The `[[double-bracket]]` links work when you open the folder in [Obsidian](https://obsidian.md). Timestamp links work anywhere.

## Search

You need Node 18 or newer. There is nothing to install.

```sh
node gurus.mjs search "raise prices"
node gurus.mjs search "subject line" --expert josh-braun
node gurus.mjs search "onboarding" --type topic --limit 20
node gurus.mjs list                 # experts
node gurus.mjs list topics
node gurus.mjs list theo-browne     # one expert's videos
```

## Add your own expert

```sh
node gurus.mjs add expert jane-doe --name "Jane Doe" --role "What she teaches" --channel @janedoe
node gurus.mjs add video jane-doe "https://www.youtube.com/watch?v=VIDEO_ID" --title "Video title" --date 2026-01-31
```

This creates a card and an empty note. Fill them in yourself, or with the AI tool you like, following [CONTRIBUTING.md](CONTRIBUTING.md). The tool does not download anything.

## What these notes are

- Each note is a **summary**, with credit to the speaker and a link to the original. It does not replace the video. Notes on videos of an hour or more hold selected points only.
- The notes were written by AI models from captions or transcripts. They paraphrase, apart from a few short quotes (at most three per video note). They can be wrong, and captions can mishear words. **Check the original before you rely on or repeat anything.**
- Numbers and results are the speakers' own claims. Nobody here has audited them.
- Advice ages. Look at the date.
- The people named here have not reviewed or endorsed this project. Their names, titles, videos and ideas belong to them.

## Removing a creator's material

If these notes are about your work and you want them corrected or removed, open a GitHub issue titled `Removal: <your name>` (or `Correction: <your name>`) and say which pages. You do not have to give a reason.

## Licence

- **Code** (`gurus.mjs`): [MIT](LICENSE).
- **Text written for this vault** (summaries, lessons, cards, topic pages, indexes): [CC BY 4.0](LICENSE-CONTENT.md).
- **The experts' words** (quotes), and their names, titles, ideas and videos: **no rights granted**. They belong to them. Ask the owner before reusing them.
