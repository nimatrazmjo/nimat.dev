# 2026-12-25 — feat: learning resources page

Share the resources that helped Nimat learn at one public URL, without
pushing the consulting pitch down the home page.

Snapshots: `snapshots/2026-12-25-resources-page/`.

- `src/lib/resources.ts`, `src/types/resource.type.ts` — new. Read and check
  `resources.json` from the public `learning-resources` repo, hourly.
- `src/app/resources/page.tsx` — new page, grouped by topic. Throws if data is
  unavailable so ISR keeps the last good page.
- `src/components/resource-card.tsx`, `resources-teaser.tsx` — new. The teaser
  hides itself if data is unavailable or nothing is featured.
- `src/app/page.tsx` — teaser between Articles and Newsletter.
- `newsletter.tsx`, `contact.tsx` — number and tone come from `page.tsx`, so
  sections stay in sequence whether or not the teaser shows.
- `navbar.tsx`, `footer.tsx` — Resources link; section links are `/#id` so they
  work from any route; active item follows the route off the home page.
- `src/app/globals.css` — no smooth scroll under reduced motion.
- `src/app/sitemap.ts` — lists `/resources`.
- `CLAUDE.md`, `AGENTS.md` — where the data lives.
