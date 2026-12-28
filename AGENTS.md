# gurus-vault

**Public** open-source Gurus Vault, Claude Code plugin marketplace, and static site (`site/` → `https://gurus-vault.crisper.io` on Vercel). Zero root dependencies (Node >=18; CI runs Node 22).

- **Worktrees:** edit in a separate git worktree, never directly in the shared `main` checkout.
- **Checks (CI `vault.yml`):** `node --test --test-concurrency=2 && node gurus.mjs doctor`. When changing `site/`, also run `(cd site && node build.mjs)`.
- **Weekly updates:** run `node gurus.mjs update --dry-run` → `node gurus.mjs update` → `node gurus.mjs doctor` and review generated notes and timestamps before publishing.
- **What can't be undone:** public repository and website — never commit private records, secrets, or customer data; verify `/search/*` and asset cache freshness (`site/vercel.json` marks them `immutable`) after `site/` deploys.
