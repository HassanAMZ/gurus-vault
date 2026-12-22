---
name: add-expert
description: Add someone the user follows to the vault, or bring the notes up to date with new videos. Use when the user asks to add a creator, coach, YouTube channel or video to the gurus vault, make their own guru, or update the vault.
argument-hint: "<YouTube channel or video link>"
---

# Add an expert

Turn someone's public videos into notes the other skills can use.

Read [using the vault](../../docs/using-the-vault.md) first, then the rules in [CONTRIBUTING.md](../../CONTRIBUTING.md): public and free videos only, your own words, short and rare quotes, a timestamp on every claim.

**Where to work.** A plugin install is replaced when it updates. For notes the user wants to keep, clone the repo (`git clone https://github.com/HassanAMZ/gurus-vault`), work there, and install the plugin from that folder with `claude plugin marketplace add ./gurus-vault`.

1. Look at the channel first and agree what to take in. Ten to twenty of the best teaching videos say more about how someone thinks than two hundred ordinary ones, and cost far less to read.
2. `node gurus.mjs add expert <slug> --name "Full Name" --role "What they teach" --channel @handle`
3. `node gurus.mjs update --expert <slug> --limit 15` reads the captions and writes the notes. It needs `yt-dlp` and the `claude` command, and uses the user's own Claude plan. Say roughly how many videos it will read before starting. For one video, `add video` makes an empty note to fill in by hand.
4. Fill in `vault/cards/<slug>.md` from the notes: how they decide, what they believe, their frameworks, how they talk. Look at another card for the shape.
5. Open three timestamps and confirm the video really says it. Then try `/gurus:ask` with a question they'd be good at.

If the expert would help others too, offer to open a pull request.
