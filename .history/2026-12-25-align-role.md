# 2026-12-25 — align role with the GitHub profile

The site said "Senior Software Engineer"; the profile says "Senior DevOps
Engineer | Full Stack, Cloud & AI Tooling". User asked to align the site. This
replaces the headline choice made on 2026-09-19.

Snapshots: `snapshots/2026-12-25-align-role/`.

- `src/config/index.ts` — `ROLE`, plus capability chips covering cloud,
  Kubernetes and AI tooling. Feeds title, metadata, JSON-LD, hero, newsletter.
- `src/app/layout.tsx`, `src/components/hero.tsx` — "AWS infrastructure" is now
  "the cloud infrastructure under them", since current work includes Azure.
- Past job titles in `projects.tsx` unchanged.
