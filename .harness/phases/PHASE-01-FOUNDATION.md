# Phase 01 — Adopted

Shipped before the harness. Trusted only as far as `ADOPTION.md` says; changing one puts it through
the whole loop.

## F001 — Portfolio home page
**Status**: COMPLETE
**Depends on**: none
**Code**: `src/app/page.tsx`

## F002 — Articles from Substack, Hashnode and Medium
**Status**: COMPLETE
**Depends on**: none
**Code**: `src/actions/articles/articles.ts`

## F003 — Contact form by email
**Status**: COMPLETE
**Depends on**: none
**Code**: `src/actions/contact.ts`

## F004 — SEO metadata, sitemap and robots
**Status**: COMPLETE
**Depends on**: F001
**Code**: `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`

## F005 — Learning resources page and home teaser
**Status**: COMPLETE
**Depends on**: F001
**Code**: `src/lib/resources.ts`, `src/app/resources/page.tsx`
