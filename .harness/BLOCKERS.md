# BLOCKERS — what's stuck

Open blockers first. Close a blocker by moving it to Resolved with the fix + date. A parked
out-of-scope temptation (scope-guard) also lands here until it becomes a real ROADMAP feature.

## Open
```
(id | opened | feature | description | what would unblock it)
B001 | 2026-12-30 | F007 | Lint is off: `npm run lint` has 7 errors (6 no-explicit-any, 1 prefer-const) in src/actions/articles/{articles,medium,substack}.ts. Nimat: don't fix now | F007
B004 | 2026-12-30 | F003 | src/actions/contact.ts puts name, email and message into the HTML mail unescaped | escape them, with a test
B006 | 2026-12-30 | F010 | Clicks and focus in the article list ("Show all", "Clear search") have no automated test; checked by hand in Chrome | a DOM test library, which is a new dev dependency: ask Nimat
```

## Resolved
```
(id | resolved | how)
B005 | 2026-12-30 | AGENTS.md and CLAUDE.md describe the redesigned site (F009)
B002 | 2026-12-30 | Vitest for unit tests and e2e, and CI on every pull request (F006)
B003 | 2026-12-30 | Hashnode's API needs a paid plan now; `hash-node.ts` reads the blog's RSS feed instead
```
