# ROADMAP

All features across all phases, with permanent ids and status. This is the source of truth
for **scope**. Statuses: `NOT STARTED` · `IN PROGRESS` · `BLOCKED` · `IN REVIEW` ·
`COMPLETE` · `DEPRECATED`.

**Progress**: 8 / 10 COMPLETE (80%)

**`deps:`** lists the features that must be `COMPLETE` **and merged to `main`** first, not merely passed on a
branch. A later phase starts only when the completion criteria of the current one pass.

## Phase 01 — Adopted (shipped before the harness)
- [x] **F001** — Portfolio home page — `deps: none` — `COMPLETE`
- [x] **F002** — Articles from Substack, Hashnode and Medium — `deps: none` — `COMPLETE`
- [x] **F003** — Contact form by email — `deps: none` — `COMPLETE`
- [x] **F004** — SEO metadata, sitemap and robots — `deps: F001` — `COMPLETE`
- [x] **F005** — Learning resources page and home teaser — `deps: F001` — `COMPLETE`

## Phase 02 — Safety net
- [x] **F008** — Guides at `/resources/guides/<slug>` — `deps: F005`, learning-resources F005 — `COMPLETE`
- [x] **F006** — Test suite and CI — `deps: none` — `COMPLETE`
- [ ] **F010** — Tools section, resource topics and a shorter article list — `deps: F009`, learning-resources F006 — `IN REVIEW`
- [ ] **F007** — Clear the lint debt and turn Lint on — `deps: F006` — `NOT STARTED`
- [x] **F009** — Redesign of all pages — `deps: F006` — `COMPLETE`

## Build order
F010 → F007
