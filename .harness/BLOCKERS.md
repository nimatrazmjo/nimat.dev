# BLOCKERS — what's stuck

Open blockers first. Close a blocker by moving it to Resolved with the fix + date. A parked
out-of-scope temptation (scope-guard) also lands here until it becomes a real ROADMAP feature.

## Open
```
(id | opened | feature | description | what would unblock it)
B001 | 2026-12-30 | F007 | Lint is off: `npm run lint` has 7 errors (6 no-explicit-any, 1 prefer-const) in src/actions/articles/{articles,medium,substack}.ts. Nimat: don't fix now | F007
B002 | 2026-12-30 | F006 | No tests, no e2e and no CI, so the pre-commit gate has nothing to run | F006
B003 | 2026-12-30 | F002 | Hashnode returned HTML instead of JSON during `npm run build`; the error is caught, so its articles are silently missing | check whether https://gql.hashnode.com still works
B004 | 2026-12-30 | F003 | src/actions/contact.ts puts name, email and message into the HTML mail unescaped | escape them, with a test
B005 | 2026-12-30 | - | AGENTS.md and CLAUDE.md are stale: they name next-themes/ThemeProvider and unstable_noStore, which the code doesn't use | correct both files
```

## Resolved
```
(id | resolved | how)
--- none ---
```
