# DECISIONS — decision log

Indexes the architecture ADRs (`architecture/decisions/`) and records lighter decisions that
don't need a full ADR. Don't relitigate a decision here without a new one that supersedes it.

## Format
```
DEC-00N (<YYYY-MM-DD>): <decision, stated plainly>. — <why> [ADR-XXXX if applicable]
```

<!-- decisions go below -->
DEC-001 (2026-12-30): Guides render with `react-markdown`, `remark-gfm` and `rehype-slug`, without `rehype-raw`. — Raw HTML stays text, so no sanitiser is needed. Nimat approved the packages.
DEC-002 (2026-12-30): F008 goes before F006. — Nimat's decision.
DEC-003 (2026-12-30): Vitest 4 as the test runner, also for e2e, over real HTTP and without a browser. — Nimat chose Vitest;
  5 doesn't support Node 25, which Nimat's machine runs. The pages under test need no client code.
DEC-004 (2026-12-30): F009, the redesign, goes before F007. — Nimat's decision; it rewrites components that F007 would lint.
DEC-005 (2026-12-30): F010 goes before F007. The tools get a section of their own after the projects, none on `/resources`. — Nimat's decision, on the advice of two reviewers.
DEC-006 (2026-12-30): Home gets all articles and shows 5 until "Show all"; no paging. — There are 15. The search now covers them all, and the scroll loading that caused two focus bugs is gone.
