# Sprint Contract — F010: Tools section, resource topics and a shorter article list

Feature: F010
Phase: 02 — Safety net
Depends on: F009; learning-resources F006
Date: 2026-12-30

## 1. Scope & Acceptance Criteria
- [ ] Tools section — e2e: guide and GitHub link of each tool on `/`; screenshots at 390 and 1440px
- [ ] `/resources` — e2e: scope line, easiest first, repo link, no empty topic
- [ ] Five articles, "Show all", search over all — headless Chrome: counts, focus, scroll position, `?q=`
- [ ] Line weights — `grep` for `border-*-2` on a rule; screenshots
- [ ] Data without `scope` — `src/lib/resources.test.ts`

## 2. Edge cases & failure paths (from `verification/edge-cases.md`)
- Empty: no picks -> e2e; no articles -> the unavailable message; five or fewer articles -> no button
- Malformed: a scope that isn't text -> unit test
- N/A: concurrency, permissions; the site is read-only here

## 3. E2E scenario(s)
As in F006, with a second, harder resource listed first in the fixture.

## 4. Plan (thinnest vertical slice)
Topics in learning-resources -> tools section -> `/resources` -> articles -> line weights.

## 5. Out of scope (parked, not built)
The picks themselves (learning-resources F004), lint debt (F007), an articles page.

## 6. Budget & fit
- New component: `src/components/tools.tsx`. No dependency.
- Paging is removed from `fetchAllBlogs`, with its test: nothing uses it any more.

## 7. Risks
- Old `resources.json` without `scope`: optional on the site.
