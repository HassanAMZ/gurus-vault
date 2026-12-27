# Gurus Vault

**Ask Alex Hormozi, Josh Braun, Joanna Wiebe and 35 other experts about your business, inside Claude Code. Every answer links to the exact second of the video it came from.**

Notes on 2,226 public videos, 235 subjects and 3,433 real business cases, plus 13 skills that put them to work on *your* page, price, offer or ad. Free and open source.

[gurus-vault.crisper.io](https://gurus-vault.crisper.io)

[![Watch the 48-second film: five simulated experts vote on raising a price](docs/images/film.jpg)](https://gurus-vault.crisper.io/#film)

## Start

Paste this into Claude Code, Codex or any coding agent:

```
Set up https://github.com/HassanAMZ/gurus-vault for me, then show me what it can do for my business.
```

Your agent does the rest. Prefer to do it yourself? In Claude Code:

```
/plugin install gurus --marketplace HassanAMZ/gurus-vault
```

Then ask:

```
/gurus:ask Should I raise my prices? I close 6 of every 10 calls.
/gurus:panel Hire a salesperson now, or keep selling myself for six more months?
/gurus:landing-page https://yoursite.com
```

You can also just talk: "what would Hormozi say about this offer?" finds the right skill by itself.

## What you can do

| Skill | Use it to |
| --- | --- |
| `ask` | Get one clear answer to a business question, with the video moments behind it |
| `panel` | Watch five experts argue over your decision, change their minds and vote |
| `checkup` | Find the one thing holding the business back |
| `offer` | Build an offer, or fix one that isn't selling |
| `pricing` | Set a price, raise prices, design plans |
| `landing-page` | Review or write a page |
| `cold-email` | Write outreach that gets replies |
| `ads` | Plan and write Facebook and Instagram ads |
| `sales-call` | Prepare for a call, or find where one went wrong |
| `youtube` | Ideas, titles, thumbnails, hooks and scripts |
| `ui-review` | Make an app or site clearer and better looking |
| `ai-search` | Get found in Google, ChatGPT and AI answers |
| `add-expert` | Add someone you follow |

## Why not just ask the AI?

A model already knows what famous people roughly say. It can't tell you where they said it, and it blends everyone into the same safe advice. Here each point is tied to a person, a video and a second, so you can check it, and see where two experts flatly disagree.

## Who is in it

**Business and sales:** Alex Hormozi, Leila Hormozi, Alex Beck, Ulrik Lehrskov-Schmidt, Elena Verna, Georgiana Laudi, Jacco van der Kooij, Ben Murray
**Copy and email:** Joanna Wiebe, Josh Braun, Harry Dry, Peep Laja, Neville Medhora, Kyley Cheever
**Ads:** Thisura Chandrarathna, Barry Hott, Jon Loomer, Ben Heath, Josh Steinberg, Graydon Ursel
**Content:** Caleb Ralston, Ed Lawrence, Steven Baterina, Ava
**Design:** Refactoring UI, Vitaly Friedman, Michal Malewicz, Talia Wolf, Jen Simmons
**Search:** Kevin Indig, Lily Ray, Mike King, Aleyda Solis, Glenn Gabe, Neil Patel and Eric Siu
**AI engineering:** Theo Browne, Lauren Tan, AI Engineer talks

[Browse all experts and subjects](vault/README.md)

## How it stays fresh

New videos are read and added every week. Claude Code picks them up when the plugin updates: turn on auto-update in `/plugin` → Marketplaces, or run `claude plugin marketplace update gurus-vault`.

To add your own expert, ask your agent: "add @channel to my gurus". It reads the public captions and writes the notes on your own Claude plan.

For a weekly refresh of your own clone, install `yt-dlp` and sign in to the `claude` CLI. Run these from the repo root.

```sh
node gurus.mjs update --dry-run
node gurus.mjs update
node gurus.mjs doctor
```

Use `--expert <slug> --limit 3` to try a smaller batch. If YouTube blocks you after a few videos, add `--pause 60` to read one at a time with a minute in between. A run looks back four weeks at most and reads up to 15 videos per expert. If your clone is older than that, add `--since 2026-11-01` and a higher `--limit`. A new channel starts with its 15 newest eligible videos. For guest appearances on shared channels, add individual YouTube IDs to the expert’s `videos` list in [experts.json](vault/experts.json). The updater uses English captions and one Claude call per video. Set `GURUS_MODEL` to change the default model, `claude-opus-5-6`. Review the notes and timestamps before sharing. The command leaves scheduling and publication to you.

## Use it without an agent

You need Node 18 or newer. There is nothing to install.

```sh
git clone https://github.com/HassanAMZ/gurus-vault && cd gurus-vault
node gurus.mjs search "raise prices"
node gurus.mjs search "subject line" --expert josh-braun
node gurus.mjs search -q "raise prices" -q "cheaper plan" --limit 5
node gurus.mjs seats "hire a salesperson or keep selling myself"
node gurus.mjs list topics
```

Repeat `-q` or `--query` to print several searches in order. Filters and limits apply to each search.

The first lookup builds a local index in your system's temporary folder. It refreshes when notes are added or removed and when cards, topics, frameworks, or metadata change. If you edit an existing video or case in place, use `--no-index` to read the files directly. Set `GURUS_NO_INDEX=1` to skip the cache for every lookup.

The notes are plain Markdown. Read them here on GitHub, or open the `vault` folder in [Obsidian](https://obsidian.md).

```
vault/cards/      one page per expert: how they decide, what they believe, their frameworks
vault/topics/     one page per subject, in 9 folders: every expert's view and where they disagree
vault/videos/     one note per video: each lesson, the reason, and the second it was said
vault/cases/      a real business, its problem, and what it was told
skills/           the 13 skills
gurus.mjs         search and tools
```

## For AI agents

If someone gave you this link, set it up for them:

1. **Claude Code:** run `claude plugin marketplace add HassanAMZ/gurus-vault && claude plugin install gurus@gurus-vault`. Tell them to run `/reload-plugins` or open a new session.
2. **Codex:** run `codex plugin marketplace add HassanAMZ/gurus-vault && codex plugin add gurus@gurus-vault`. Tell them to start a new session.
3. **Anything else:** clone the repo and read [docs/using-the-vault.md](docs/using-the-vault.md) and the skill you need. Every skill is a plain Markdown file in `skills/`.

You can use it at once without waiting for a restart. Clone or open the installed folder, read `docs/using-the-vault.md`, and follow `skills/ask/SKILL.md`. If you can see what their business is, answer one real question about it, so they see it work.

## What these notes are

- Each note is a **summary**, with credit to the speaker and a link to the original. It does not replace the video. Notes on videos of an hour or more hold selected points only. A subject page can link to a moment that the shorter video note leaves out.
- AI models wrote the notes from captions or transcripts. They paraphrase, apart from a few short quotes (at most three per video). They can be wrong, and captions can mishear words. **Check the original before you rely on or repeat anything.**
- Numbers and results are the speakers' own claims. Nobody here has audited them. Advice ages, so look at the date.
- **The people named here have not reviewed or endorsed this project, and have no link to it.** Panel seats are simulations built from public videos. Names, titles, videos and ideas belong to their owners.

## Is this about you?

If you want your notes corrected or removed, open an issue titled `Removal: <your name>` or `Correction: <your name>`. You don't have to give a reason.

## Thanks

These projects showed what works: [hormozi-skills](https://github.com/alexsmedile/hormozi-skills), [ask-hormozi](https://github.com/poseljacob/ask-hormozi), [Roast Room](https://github.com/nateherkai/roast-room), [founder-skill](https://github.com/Jakeschincariol/founder-skill) and [nuwa-skill](https://github.com/alchaincyf/nuwa-skill). The skills and code here are our own.

## Licence

- **Code and skills:** [MIT](LICENSE).
- **Text in `vault/`** (summaries, lessons, cards, subject pages): [CC BY 4.0](LICENSE-CONTENT.md).
- **The experts' words** (quotes), and their names, titles, ideas and videos: **no rights granted**. Ask the owner before reusing them.

Made by [Crisper](https://crisper.io).
