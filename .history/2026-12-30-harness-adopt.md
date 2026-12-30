# 2026-12-30 — chore: adopt the build harness

Give every agent session the same contract, checks and tracking files. No app
code changed.

Snapshots: `snapshots/2026-12-30-harness-adopt/`.

- `.harness/` — new. Contract, commands, roadmap, debt; filled from the code.
- `.claude/`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/`,
  `.windsurf/` — new. Pointers to the contract, and Claude Code hooks.
- `AGENTS.md`, `CLAUDE.md` — pointer to the contract added at the end.
- `scripts/check-architecture.sh` — new. Checks the import rules.
- `.gitignore` — local Claude Code files.
