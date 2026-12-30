# PROJECT STATE — MASTER FILE

> Read this first, every session. Rewrite it for a cold reader before you stop. The next step lives
> in `CURRENT_TASK.md`: point there, don't copy.

## Where we are
- **Phase**: Phase 02 — Safety net
- **Active feature**: F010 — Tools section, resource topics and a shorter article list (IN REVIEW)
- **Overall progress**: 8 / 10 features COMPLETE (80%), five of them adopted, not built under the loop

## Last verified
- **Date**: 2026-12-30
- **Checks**: Typecheck, Test (full suite), Check boundaries and E2E ok; Lint skipped (B001)
- **Git**: branch `main`, commit `d2c39bd`

## Open blockers
B001 lint debt. The rest is smaller: `BLOCKERS.md`.

## Notes for the next agent
- The pre-commit gate runs the unit tests only. Run `verify.sh` for the e2e.
- `next build` type-checks the tests too, so a type error in one fails the deploy.
- Every edit pass also needs an entry and snapshots in `.history/` (`.history/README.md`).
