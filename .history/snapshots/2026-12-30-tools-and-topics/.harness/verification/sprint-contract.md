# Sprint Contract — F006: Test suite and CI

Feature: F006 — Test suite and CI
Phase: 02 — Safety net
Depends on: none
Date: 2026-12-30

## 1. Scope & Acceptance Criteria
- [ ] One command runs the full suite — `npm test`; in the Test row and B002 closed on `chore/harness-tests`, because
      the Commands table is harness machinery.
- [ ] `getResources` — `src/lib/resources.test.ts`
- [ ] `fetchAllBlogs` — `src/actions/articles/articles.test.ts`, through the real parser of each source
- [ ] e2e on fixed data — `e2e/site.test.ts`
- [ ] CI on every pull request — `.github/workflows/ci.yml`
- [ ] For F008: `getGuides`, `getGuide` and `resolveGuideUrl` — `src/lib/guides.test.ts`

## 2. Edge cases & failure paths (from `verification/edge-cases.md`)
- Empty: no resources, no guides, no articles -> unit tests
- Malformed: wrong shapes, non-JSON, a wrong date, unsafe links and slugs -> unit tests
- Not found: unknown guide -> unit and e2e; a listed guide without a file -> unit
- Downstream failure: an error status, one source down, all sources down -> unit tests
- N/A: concurrency, stale writes and permissions; the site is read-only here. The contact form isn't in scope.

## 3. E2E scenario(s)
Build and start the real site on `e2e/fixtures`, then request `/`, `/resources`, a guide, an unknown guide and the sitemap.
Then restart it with the clock moved forward: new content shows up without a build, and an outage keeps the last good pages.

## 4. Plan (thinnest vertical slice)
Vitest -> unit tests -> e2e -> CI -> the Commands rows, in a second pull request.

## 5. Out of scope (parked, not built)
Lint debt (F007), the contact form (B004), tests in a browser.

## 6. Budget & fit
- Expected diff: about 12 files, 500 lines without the lockfile; no production code.
- Neighbors matched: none, these are the first tests; layout as in `rules/conventions.md`.
- New dependency: `vitest` (dev only), approved by Nimat.

## 7. Risks
- The build still asks the real article feeds. A failing feed is caught, and no e2e check depends on one.
- The e2e replaces the build in `.next`.
