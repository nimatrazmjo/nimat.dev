# SESSION-CHECKLIST — start, commands, stop

The steps behind `AGENTS.md` → Every session, and the one table of project commands.

## On session start
You have read the three files `AGENTS.md` names, and nothing else yet.
1. Get a green baseline: `init` (`scripts/SCRIPTS.md`), or `sh .harness/scripts/verify.sh` until
   `init` exists. Skip it if the tree is clean and no code changed since the commit in
   `PROJECT_STATE.md` → Last verified.
2. Read the code the task touches. Correct any tracking file that disagrees with it, and note that
   in `CHANGELOG.md`.
3. Dirty tree, red baseline or more than one active feature: follow `loops/failure-modes.md`
   before any feature work.

## Commands
`verify.sh`, the git hooks and the loops read this table, so a
command lives here and nowhere else. A command that starts with `n/a` or a <placeholder> skips the
row, whatever follows; otherwise the first backticked text runs. Write a pipe as `\|`. Keep Lint and
Typecheck to seconds: they run while you work.

| Action | Command |
|---|---|
| Install | `npm ci` |
| Dev server | `npm run dev` |
| Build | `npm run build` (needs network: it fetches articles and resources) |
| Typecheck | `npx --no-install tsc --noEmit` |
| Lint | n/a (off since adoption: `npm run lint` has 7 old errors, B001 in BLOCKERS.md) |
| Fix lint | n/a |
| Test (one file) | `npm test -- <path>` |
| Test (full suite) | `npm test` |
| Check boundaries | `sh scripts/check-architecture.sh` |
| E2E | `npm run test:e2e` (replaces the build in `.next`; needs network for the fonts and articles) |
| Verify baseline | `npm run build && sh .harness/scripts/verify.sh` |
| Run in parallel | n/a (put yes in backticks to run the rows at once: only if they share no database, port or file and none needs another's output; Ctrl-C doesn't stop them) |
| Progress % | see `scripts/SCRIPTS.md` → progress-counter |

## Session-completion protocol (before you stop)
For a small change (`graph/workflow-graph.md` → Small changes) only step 1 applies.

1. `sh .harness/scripts/verify.sh` is green, or `PROJECT_STATE.md` names the red row.
   Don't run it just before the commit that writes `COMPLETE`: where the git gates are on, that commit does.
2. Phase file and `ROADMAP.md`: status, checkbox, counts.
3. `CHANGELOG.md`: an entry with evidence for anything that reached `COMPLETE`.
4. `CURRENT_TASK.md`: the exact next step (file, function, the check that proves it).
5. `PROJECT_STATE.md`: rewritten for a cold reader, with branch and commit, or
   `Working tree: DIRTY`.
6. `BLOCKERS.md` and `DECISIONS.md`, if anything changed.
7. The Checker passed the feature: `loops/pr-review-loop.md`. Take the next feature only
   after the merge.
8. `state/clean-state-checklist.md`.
