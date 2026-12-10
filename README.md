# Hany Akl Platform

Bilingual Arabic/English platform for **Hany Akl | هاني عقل** and **رسالة خير**.

## Current branch and release safety

- Development branch: `platform-foundation`
- Production branch: `main`
- Do not merge or publish to `main` without explicit owner approval.
- The existing GitHub Pages site remains the live baseline during development.

## Stack

- Next.js App Router + TypeScript
- Supabase PostgreSQL/Auth/Storage (planned; requires owner-authorized project)
- Vercel Node.js deployment (planned; requires owner-authorized project)
- Arabic RTL by default, with English localization planned.

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Before proposing a release:

```bash
npm run typecheck
npm run build
```

## Repository map

- `app/`: Next.js application shell and responsive home page.
- `content/`: reviewed starter content and reference data.
- `docs/`: product, architecture, editorial, security, and release documentation.
- `supabase/migrations/`: initial database schema and RLS policies.

## Important limitations

The current homepage is a working front-end foundation, not a complete production service. Accounts, persistent favorites, admin publishing, audio streaming, contact processing, and Hany AI require backend implementation and owner-authorized provider accounts. Cards marked as in preparation are intentionally not presented as live services.

See [Launch Readiness](docs/LAUNCH-CHECKLIST.md) before any deployment.
