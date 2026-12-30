# 2026-12-30 — fix: dependency advisories

`npm audit` listed 18 vulnerable packages, `next` and `cross-spawn` as critical.
It now lists none.

Snapshots: `snapshots/2026-12-30-dependency-advisories/`.

- `package.json` — `next` and `eslint-config-next` 16.1.6 to 16.5.3;
  `nodemailer` 7 to 11; `@types/nodemailer` removed, v11 has its own types.
- `package-lock.json` — compatible fixes for the indirect packages.

nodemailer 11 drops a malformed Reply-To instead of repairing it. The contact
mail still arrives, and its body has the address as it was typed.
