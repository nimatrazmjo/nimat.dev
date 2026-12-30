# CHANGELOG — completed implementation, with evidence

Newest first. One entry per feature that reached `COMPLETE`. An entry is not valid without
reproducible evidence (see `verification/acceptance-evidence.md`). The `Proof:` line goes in with the commit
that writes `COMPLETE` to `ROADMAP.md`, after the merge.

## Template
```
## <YYYY-MM-DD> — <FID> <feature name> — COMPLETE
Branch/commit: <branch> @ <sha>   PR: <url>   CI: <green + link>
Evidence:
  - <exact command> -> <result / test id / artifact path>
  - full suite: <command> -> <N passed, 0 failed> (no regressions)
  - e2e: <command> -> <scenarios passed / N-A not user-facing> (trace: .harness/evidence/<FID>/)
  - edge cases: <the applicable edge-cases.md categories covered, by test>
Evaluator: acceptance=_ correctness=_ boundaries=_ modularity=_ evidence=_ simplicity=_ => avg _._
Proof: <FID> PASS
Notes: <anything the next agent should know>
```

<!-- entries go below, newest first -->

## 2026-12-30 — F005 Learning resources page and home teaser — COMPLETE
Evidence: adopted (pre-harness); no suite existed; typecheck and `npm run build` green. Code: `src/lib/resources.ts`, `src/app/resources/page.tsx`
Proof: F005 ADOPTED

## 2026-12-30 — F004 SEO metadata, sitemap and robots — COMPLETE
Evidence: adopted (pre-harness); no suite existed; typecheck and `npm run build` green. Code: `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`
Proof: F004 ADOPTED

## 2026-12-30 — F003 Contact form by email — COMPLETE
Evidence: adopted (pre-harness); no suite existed; typecheck and `npm run build` green. Code: `src/actions/contact.ts`
Proof: F003 ADOPTED

## 2026-12-30 — F002 Articles from Substack, Hashnode and Medium — COMPLETE
Evidence: adopted (pre-harness); no suite existed; typecheck and `npm run build` green. Code: `src/actions/articles/articles.ts`
Proof: F002 ADOPTED

## 2026-12-30 — F001 Portfolio home page — COMPLETE
Evidence: adopted (pre-harness); no suite existed; typecheck and `npm run build` green. Code: `src/app/page.tsx`
Proof: F001 ADOPTED
