# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start dev server (localhost:3000)
- `npm run build` — production build
- `npm run start` — run production build
- `npm run lint` — ESLint (flat config, next/core-web-vitals + next/typescript)

- `npm test` — unit tests (Vitest), next to the code
- `npm run test:e2e` — builds and starts the site on fixed data; it replaces the build in `.next`

## Architecture

Next.js 16 App Router portfolio site. The home page (`src/app/page.tsx`) is composed of section
components: Navbar, Hero, Projects, Tools, articles, ResourcesTeaser (only with featured resources),
Newsletter, Contact, Footer. `/resources` and its guides are separate pages.

**Articles aggregation** (`src/actions/articles/`): `articles.ts` is the entry point
(`fetchAllBlogs`) — it fetches from three sources in parallel (Substack, Hashnode, Medium via
their respective files in this dir), normalizes each into the shared `ArticleType`
(`src/types/article.type.ts`), merges and sorts by date descending; the home page shows the first few until "Show all". Each source fetch
is individually caught so one failing source doesn't break the others. Fetches revalidate hourly.

**Learning resources** (`src/lib/resources.ts`): `/resources` and the home teaser read
`resources.json` from the public `nimatrazmjo/learning-resources` repo, revalidated hourly. Edit
resources there, not here. Set `RESOURCES_DATA_URL` to use other data locally.

**Guides** (`src/lib/guides.ts`): `/resources/guides/<slug>` renders Markdown from `guides/` in the
same repo. Edit guides there. Set `GUIDES_BASE_URL` to read them from another branch or server.

**Contact form** (`src/actions/contact.ts`): sends email via `nodemailer` using Gmail SMTP.
Requires `GMAIL_USER` and `GMAIL_APP_PASSWORD` env vars (`.env`).

**Config** (`src/config/index.ts`): small shared constants (e.g. `ARTICLES_SHOWN`) — check here before
hardcoding values used across the articles pipeline.

**UI components** (`src/components/ui/`): the site's own small primitives. Project diagrams are data
in `src/components/projects.tsx`, drawn by `flow-diagram.tsx`; a drawing is a claim, so show only
what the project's description says.

**Path alias**: `@/*` → `src/*`.

**Styling**: Tailwind CSS 4, light only. Colours and the type scale are tokens in
`src/app/globals.css`; use them, not raw values. Lines are 2px around objects and controls, 1px between rows. `cn()` in `src/lib/utils.ts` merges class names.

**URL state**: `nuqs` (`NuqsAdapter` wraps the app in `src/app/layout.tsx`) for search-param-backed
UI state (the article search).

# AGENTS.md

This repo's operating contract is [`.harness/AGENTS.md`](.harness/AGENTS.md). Read it before you do
anything: it applies to every task and overrides your defaults.

Pointer only. Change the contract there, never here.
