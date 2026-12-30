# API SURFACE

> Optional by archetype (`ARCHETYPES.md`): applies when the project exposes an API/CLI
> contract. An Airflow or infra repo with no served API may mark this "N/A."

No served API. Routes: `/`, `/resources`, `/sitemap.xml`, `/robots.txt`. Server actions: `fetchAllBlogs`,
`sendEmail`.

Reads: `resources.json` from `learning-resources`, Hashnode GraphQL, and rss2json for Medium and Substack.
Environment: `GMAIL_USER`, `GMAIL_APP_PASSWORD`; optional `RESOURCES_DATA_URL`.
