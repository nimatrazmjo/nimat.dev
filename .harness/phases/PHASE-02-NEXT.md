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

## Phase completion criteria
Every feature above is `COMPLETE` with evidence, and `sh .harness/scripts/verify.sh` is green.
