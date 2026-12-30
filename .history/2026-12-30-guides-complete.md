# 2026-12-30 — test: prove the guides outage, close F006 and F008

The outage test could pass before the page had finished its refresh, so it missed
a page that loses its guides.

Snapshots: `snapshots/2026-12-30-guides-complete/`.

- `e2e/site.test.ts` — wait until Next no longer answers STALE.
- `.harness/` — F006 and F008 complete; F009, the redesign, added.
