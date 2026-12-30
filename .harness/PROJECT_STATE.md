# PROJECT STATE — MASTER FILE

> Read this first, every session. Rewrite it for a cold reader before you stop. The next step lives
> in `CURRENT_TASK.md`: point there, don't copy.

## Where we are
- **Phase**: Phase 02 — Safety net
- **Active feature**: F007 — Clear the lint debt and turn Lint on (NOT STARTED)
- **Overall progress**: 9 / 10 features COMPLETE (90%), five of them adopted, not built under the loop

## Last verified
- **Date**: 2026-12-30
- **Checks**: Typecheck, Test (full suite), Check boundaries and E2E ok; Lint skipped (B001)
- **Git**: branch `main`, commit `b07483a`

## Open blockers
B001 lint debt. The rest is smaller: `BLOCKERS.md`.

## Notes for the next agent
- The pre-commit gate runs the unit tests only. Run `verify.sh` for the e2e.
- `next build` type-checks the tests too, so a type error in one fails the deploy.
- Every edit pass also needs an entry and snapshots in `.history/` (`.history/README.md`).
