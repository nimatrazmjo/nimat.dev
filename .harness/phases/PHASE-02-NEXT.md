# Phase 02 — Safety net

## F006 — Test suite and CI
**Status**: NOT STARTED
**Depends on**: none

### Acceptance criteria
- [ ] One command runs the full suite; it is in the Test (full suite) row, and B002 is closed.
- [ ] Tests cover `getResources`: valid data, empty list, wrong shape, failed fetch.
- [ ] Tests cover `fetchAllBlogs`: merge order, paging, one failing source.
- [ ] An e2e flow opens `/` and `/resources` on fixed data (`RESOURCES_DATA_URL`).
- [ ] CI runs `sh .harness/scripts/verify.sh` on every pull request.

## F007 — Clear the lint debt and turn Lint on
**Status**: NOT STARTED
**Depends on**: F006

### Acceptance criteria
- [ ] `npm run lint` has 0 errors, without disabled rules.
- [ ] The Lint row runs `npm run lint`, and B001 is closed.
- [ ] Articles behave as before: the F006 tests pass.

## F008 — Guide pages
**Status**: IN REVIEW
**Depends on**: F005; learning-resources F005 merged first, or the build fails on the missing index

### Acceptance criteria
- [ ] `/resources/guides/<slug>` renders the Markdown of each guide in the index; an unknown slug is a 404.
- [ ] Relative images, links between guides and other relative links resolve. Raw HTML isn't rendered.
- [ ] `/resources` lists the guides, also with no resources, and keeps its last good version when the index is down.
- [ ] Canonical URL and metadata per guide; the sitemap lists each one.
- [ ] A new guide shows up without a deploy.

## Phase completion criteria
Every feature above is `COMPLETE` with evidence, and `sh .harness/scripts/verify.sh` is green.
