# Scope Guard

What is **off-limits right now**. Scope creep is the most common agent failure; this file is
the leash. The active phase is whatever `PROJECT_STATE.md` says. Building ahead of it is a
defect, not initiative. Phases are gated (ROADMAP.md order); a phase's features may not start
until the previous phase's completion criteria pass.

## Current phase: Phase 02 — Safety net

### In scope (current phase only)
- F008 — Guide pages (cross-repo: the content is learning-resources F005)
- F006 — Test suite and CI
- F010 — Tools section, resource topics and a shorter article list (cross-repo: learning-resources F006)
- F007 — Clear the lint debt and turn Lint on

### Off-limits until their phase (do NOT build now)
- New pages, sections or article sources: not planned yet, ask Nimat.
- Changes to the shape of `resources.json`: that starts in `learning-resources`.

## Rules of the guard
1. If a task tempts you outside the current phase, stop. Note it in `BLOCKERS.md` (or as a
   future feature in `ROADMAP.md`) and keep going on the active feature.
2. No dependency unless the active feature needs it — record new deps in the sprint contract
   with a justification.
3. Keep ids stable. Don't build seams for later phases — they earn their own (`AGENTS.md`
   rule 6). Build only the current phase.
4. If scope is wrong, propose an edit to this file + `ROADMAP.md` — don't silently expand.
   Record the decision in `DECISIONS.md`.
5. Don't skip a phase's completion criteria. A phase is done only when every feature is
   `COMPLETE` with evidence and the phase smoke test is green.
6. The next feature is the first one in `ROADMAP.md` whose `deps:` are all merged to `main`.

## Why so strict
A solid, tested foundation beats half of every phase started. Early substrate multiplies its
shakiness across everything built on top of it.
