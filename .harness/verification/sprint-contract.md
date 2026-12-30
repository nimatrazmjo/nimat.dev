# Sprint Contract — F007: Clear the lint debt and turn Lint on

Feature: F007
Phase: 02 — Safety net
Depends on: F006
Date: 2026-12-30

## 1. Scope & Acceptance Criteria
- [ ] `npm run lint` has 0 errors, without a disabled rule
- [ ] The Lint row runs it and B001 is closed — on `chore/harness-lint`, because the Commands table is harness machinery
- [ ] Articles behave as before — `articles.test.ts` unmodified; old and new code compared on the live feeds

## 2. Edge cases & failure paths (from `verification/edge-cases.md`)
- Malformed or missing fields, one source down, all sources down -> the existing tests
- N/A: concurrency, permissions

## 3. E2E scenario(s)
The existing ones.

## 4. Plan (thinnest vertical slice)
One type for what a source returns, one for the rss2json answer; the three copies of the conversion become one.

## 5. Out of scope (parked, not built)
Runtime validation of the feeds. A bad feed is caught per source, as before.

## 6. Budget & fit
Five source files, no dependency.

## 7. Risks
None beyond the article list.
