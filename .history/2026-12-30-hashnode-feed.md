# 2026-12-30 — fix: Hashnode articles missing

Hashnode closed its free API in May 2026, so those articles silently vanished
from the site.

Snapshots: `snapshots/2026-12-30-hashnode-feed/`.

- `src/actions/articles/hash-node.ts` — read the blog's public RSS feed. It has
  the latest articles (10 today), without views and reactions, which the site
  doesn't show.
- `.harness/BLOCKERS.md` — B003 resolved.
