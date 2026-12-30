# 2026-12-30 — feat: tools section, resource topics and five articles

Resources now focus on AI, DevOps and how to learn, and the home page shows the two tools for coding agents.

Snapshots: `snapshots/2026-12-30-tools-and-topics/`.

- `src/components/tools.tsx` — new section on the home page, after the projects.
- `src/app/resources/page.tsx`, `src/lib/resources.ts` — new title, scope line per topic, easiest first, repo link per guide.
- `src/components/articles-*.tsx`, `src/actions/articles/articles.ts` — five articles until "Show all"; paging is gone.
- `src/app/globals.css` and the lists — 1px lines between rows, in darker colours; objects and controls stay at 2px.
