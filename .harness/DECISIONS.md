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
