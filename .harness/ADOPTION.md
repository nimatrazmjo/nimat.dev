# ADOPTION — existing-repo discovery

Records how (and whether) this harness was attached to a pre-existing codebase.

**Adopted work is trusted only as far as the baseline suite proves.** A feature whose evidence says
"adopted (pre-harness)" was not built under the loop. The moment you change it, it goes through the
whole loop (sprint contract → Maker → verify → Checker) and earns real evidence.

## Mode
ADOPT

## Discovery
- **Adopted on**: 2026-12-30 — harness attached to an existing codebase.
- **Stack / toolchain**: TypeScript, Next.js 16, React 19, Tailwind CSS 4, npm, ESLint 9. No test runner, no CI.
- **Archetype**: closest to A (full-stack), without API and database.
- **Baseline at adoption**: no test suite. `npx --no-install tsc --noEmit` -> ok; `npm run build` -> ok;
  `npm run lint` -> 7 errors, so Lint is off (B001).
- **What the tree doesn't show**: `/resources` data lives in another repo (`src/lib/resources.ts:5`);
  `.history/` is a required change log, not an editor's leftovers.
- **Boundaries codified**: six import rules, checked by `scripts/check-architecture.sh`. No violations today.
- **Reconstructed roadmap**: F001–F005 `COMPLETE` (adopted). F006 (tests) comes before F007 (lint), so that the
  lint fixes are made with tests in place.

## Gaps / risks found during adoption
See `BLOCKERS.md`, B001–B005.
