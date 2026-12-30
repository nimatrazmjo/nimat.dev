# PROJECT STATE — MASTER FILE

> Read this first, every session. Rewrite it for a cold reader before you stop. The next step lives
> in `CURRENT_TASK.md`: point there, don't copy.

## Where we are
- **Phase**: Phase 02 — Safety net
- **Active feature**: F006 — Test suite and CI (IN REVIEW); F008 waits for it
- **Overall progress**: 5 / 8 features COMPLETE (63%), all of them adopted, not built under the loop

## Last verified
- **Date**: 2026-12-30
- **Checks**: Typecheck ok, Check boundaries ok, `npm test` and `npm run test:e2e` ok; Lint skipped (B001)
- **Git**: branch `feat/F006`

## Open blockers
B001 lint debt, B002 no tests. The rest is smaller: `BLOCKERS.md`.

## Notes for the next agent
- With no tests, the pre-commit gate checks almost nothing. Run `verify.sh` yourself.
- Every edit pass also needs an entry and snapshots in `.history/` (`.history/README.md`).
- F008 was built before F006, on Nimat's decision, so it has no automated tests. It is live; mark it
  `COMPLETE` together with F006.
