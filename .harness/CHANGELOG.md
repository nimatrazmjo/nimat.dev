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

## 2026-12-30 — F007 Clear the lint debt and turn Lint on — in review
Branch: `feat/F007`, then `chore/harness-lint`
Evidence:
  - `npm run lint` -> no errors, no warnings, no disabled rule
  - `npm test` -> 53 passed; `articles.test.ts` unchanged
  - `fetchAllBlogs` from `main` and from the branch give the same articles on the live feeds

## 2026-12-30 — F010 Tools section, resource topics and a shorter article list — COMPLETE
PR: #11, merged as `b07483a`   CI: green
Evidence, from the running site in headless Chrome:
  - `sh .harness/scripts/verify.sh` -> Typecheck, Test (full suite), Check boundaries and E2E ok; Lint n/a (B001)
  - `/`, `/resources` and a guide at 320, 390, 768, 1024, 1440 and 1920px: no sideways scroll, no console errors
  - articles: 5 of 15 shown; "Show all" moves the focus to article 6, which stays in view, without a jump; a search finds the oldest
    article; clearing it goes back to 5
  - separators against their background: enamel 1.77:1, panel 1.91:1, footer 2.73:1 (designer); controls keep 2px
  - layout shift 0 at 390 and 1440px on `/`, `/#articles`, `/?q=kubernetes#articles` and `/?q=zzzz#articles`; "Clear search" moves
    the focus to the search field
  - `src/components/articles-content.test.tsx`: five shown, "Show all", search by title and tag beyond the first five, no match, feeds down
Evaluator round 1 (`22565bb`): acceptance=1 correctness=3 boundaries=5 modularity=5 evidence=3 simplicity=5 => avg 3.7, REVISE; its
  findings are fixed. "subagents" stays: the kit's README lists them, so the criterion now names the README too
Evaluator round 2 (`13b2673`): acceptance=5 correctness=4 boundaries=5 modularity=5 evidence=5 simplicity=5 => avg 4.8, PASS
  - Nimat approved the mockups and the wording on 2026-12-30
Proof: F010 PASS
Notes: clicks and focus in the article list have no automated test (B006).

## 2026-12-30 — F009 Redesign of all pages — COMPLETE
PR: #9, merged as `d2c39bd`   CI: green
Evidence, from the running site in headless Chrome:
  - `sh .harness/scripts/verify.sh` -> Typecheck, Test (full suite), Check boundaries and E2E ok; Lint n/a (B001). No test file changed
  - `/`, `/resources`, a guide and the 404 at 320, 390, 768, 1024, 1440 and 1920px: no sideways scroll, also with WCAG 1.4.12 text
    spacing and with a 140-character word in a resource
  - contrast: text at least 4.89:1, diagram lines at least 3.62:1 (Checker)
  - search, paging, newsletter, calendar link, contact form states, canonicals, JSON-LD, sitemap and revalidate as on `main` (Checker)
  - home page JavaScript 164 KB, was 209 KB (Checker)
  - article feeds down: a message with a link, also with `?q=`; focus in the newsletter field stays in view while articles load,
    and nothing jumps when the focus is further down and out of view
  - Nimat approved the design on 2026-12-30
Evaluator round 1: acceptance=2 correctness=2 boundaries=5 modularity=5 evidence=3 simplicity=4 => avg 3.5, REVISE
Evaluator round 2 (`ad3a8b2`): acceptance=4 correctness=2 boundaries=5 modularity=5 evidence=5 simplicity=4 => avg 4.2, REVISE: the
  focus fix made the page jump when the focus was out of view; fixed
Evaluator round 3 (`67dda71`): acceptance=5 correctness=4 boundaries=5 modularity=5 evidence=5 simplicity=4 => avg 4.7, PASS
Proof: F009 PASS
Notes: no automated test covers scroll and focus while articles load. In forced colours the hero line and the legend swatches vanish.

## 2026-12-30 — F006 Test suite and CI — COMPLETE
PR: #6 and #7, merged as `96d7e04` and `ff1bc7b`   CI: green, unit and e2e rows ran
Evidence:
  - `npm test` -> 45 passed: `getResources`, `getFeaturedResources`, `getGuides`, `getGuide`, `resolveGuideUrl`, `fetchAllBlogs`
  - `npm run test:e2e` -> 7 passed, on a real build with fixed data: `/`, `/resources`, a guide, an unknown guide, the
    sitemap, new content after an hour without a build, and the last good pages while the guides are down
  - 12 bugs put into the code on purpose, one at a time: each turns `npm test` red; 6 more in the guide pages turn the e2e red
  - edge cases: empty, malformed and non-JSON data, unsafe links, an error status, one and all article sources down
Evaluator: acceptance=5 correctness=4 boundaries=5 modularity=5 evidence=4 simplicity=4 => avg 4.5, PASS
Evaluator round 2: acceptance=5 correctness=3 boundaries=5 modularity=5 evidence=5 simplicity=5 => avg 4.7, PASS
Proof: F006 PASS

## 2026-12-30 — F008 Guide pages — COMPLETE
PR: #2, merged as `45f6c4e`   CI: Vercel build green
Evidence, with `GUIDES_BASE_URL` on a local copy of the guides:
  - `sh .harness/scripts/verify.sh` -> Typecheck ok, Check boundaries ok; other rows n/a. `npm run build` ok
  - both guides 200, unknown slug 404; images, sibling and other relative links resolve
  - raw HTML shows as text; `javascript:` links get an empty href
  - a guide added after the build shows up without a rebuild
  - guides server stopped, 3 s revalidate: `/resources`, sitemap and guide pages keep their last good version
  - live on nimat.dev: both guides, all 8 images, `/resources` and sitemap 200; unknown slug 404
  - no e2e: the repo has no runner yet (F006)
Evaluator round 1: acceptance=5 correctness=3 boundaries=5 modularity=5 evidence=3 simplicity=4 => avg 4.2, PASS
Evaluator round 2: acceptance=5 correctness=3 boundaries=5 modularity=5 evidence=4 simplicity=5 => avg 4.5, PASS
Tests: `src/lib/guides.test.ts` and `e2e/site.test.ts`. The outage test waits for the end of the refresh: 6 of 6 runs red
  with the guides error swallowed on `/resources`, 6 of 6 green without.
Proof: F008 PASS
Notes: the outage criterion first asked for a page without guides; it now asks for the last good version.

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
