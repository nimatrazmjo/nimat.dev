# Phase 02 — Safety net

## F006 — Test suite and CI
**Status**: COMPLETE
**Depends on**: none

### Acceptance criteria
- [x] One command runs the full suite; it is in the Test (full suite) row, and B002 is closed.
- [x] Tests cover `getResources`: valid data, empty list, wrong shape, failed fetch.
- [x] Tests cover `fetchAllBlogs`: merge order, paging, one failing source.
- [x] An e2e flow opens `/` and `/resources` on fixed data (`RESOURCES_DATA_URL`).
- [x] CI runs `sh .harness/scripts/verify.sh` on every pull request.

## F007 — Clear the lint debt and turn Lint on
**Status**: NOT STARTED
**Depends on**: F006

### Acceptance criteria
- [ ] `npm run lint` has 0 errors, without disabled rules.
- [ ] The Lint row runs `npm run lint`, and B001 is closed.
- [ ] Articles behave as before: the F006 tests pass.

## F008 — Guide pages
**Status**: COMPLETE
**Depends on**: F005; learning-resources F005 merged first, or the build fails on the missing index

### Acceptance criteria
- [x] `/resources/guides/<slug>` renders the Markdown of each guide in the index; an unknown slug is a 404.
- [x] Relative images, links between guides and other relative links resolve. Raw HTML isn't rendered.
- [x] `/resources` lists the guides, also with no resources, and keeps its last good version when the index is down.
- [x] Canonical URL and metadata per guide; the sitemap lists each one.
- [x] A new guide shows up without a deploy.

## F009 — Redesign of all pages
**Status**: IN PROGRESS
**Depends on**: F006

### Acceptance criteria
- [ ] Home, `/resources`, guide pages, navbar, footer and the 404 share one design system, built on the tokens in `globals.css`.
- [ ] Every claim was already on the site; routes, metadata, forms, paging and revalidation behave as before.
- [ ] WCAG 2.2 AA: measured contrast, visible focus, keyboard, reduced motion. No sideways scroll at 320px.
- [ ] No new runtime dependency, and the F006 tests pass unmodified.
- [ ] Nimat approved the design from screenshots or a preview.

## Phase completion criteria
Every feature above is `COMPLETE` with evidence, and `sh .harness/scripts/verify.sh` is green.
