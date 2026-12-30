# ARCHITECTURE

> Define this AFTER you have the requirement. Start from the closest shape in `ARCHETYPES.md` and
> adapt. Not every project needs `DATA_MODEL.md` or `API_SURFACE.md` — delete or mark them N/A for
> infra/tooling repos.

Closest to archetype A, without API and database. `app` (routes) -> `components` -> `actions` and `lib`
(all external data) -> `config` and `types`, which depend on nothing.

- Pages are static and revalidate hourly, so a push to `learning-resources` shows up here without a deploy.
- The two readers of external data fail in opposite ways, on purpose: `getResources` throws, so ISR keeps the
  last good `/resources`; `getFeaturedResources` returns nothing, so the home page still renders
  (`src/lib/resources.ts`).
- One failing article source doesn't break the others (`src/actions/articles/articles.ts:26`).
- The home teaser is optional, so `src/app/page.tsx` passes section numbers and tones down.
