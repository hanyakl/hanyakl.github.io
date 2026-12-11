# Hany Akl — Technical Setup Notes

Status: implementation guide. No credentials or external projects are configured by this file.

## Application baseline

- Next.js App Router + TypeScript.
- Mobile-first, accessible UI.
- Arabic default with RTL; English locale support.
- CSS custom properties for charcoal, restrained gold, cream, borders, spacing, and type scale.
- Public content pages should be server-rendered where useful.
- Database and privileged integrations must run through server-side code.

## Deployment decision

The existing GitHub Pages site is static. It can host static output, but it cannot provide the full server capabilities needed for secure accounts, privileged database access, AI API calls, or admin operations.

The selected proposed production direction is a Node.js-capable Next.js deployment on Vercel with Supabase for PostgreSQL/Auth/Storage. Keep GitHub Pages `main` live until the replacement is tested and approved.

Next.js documents that Node.js deployment supports all framework features, while static export has limited support and excludes server-required features:
- https://nextjs.org/docs/app/getting-started/deploying
- https://nextjs.org/docs/pages/guides/static-exports

## Environment variables

Create local `.env.local` from the private deployment settings; never commit it.

Expected names (values intentionally omitted):
- `NEXT_PUBLIC_SUPABASE_URL` — public project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — public/anon key subject to RLS.
- `SUPABASE_SERVICE_ROLE_KEY` — server-only; never prefix with NEXT_PUBLIC.
- `AI_PROVIDER_API_KEY` — server-only.
- `CONTACT_RATE_LIMIT_SECRET` — server-only if a signed rate-limit mechanism is used.

Only add variables when the corresponding integration is actually implemented. Do not create fake values.

## Local workflow

1. Install the current Node.js LTS release and package manager selected by the project.
2. Install dependencies from the committed lockfile.
3. Copy the documented variable names into a local ignored environment file.
4. Run the development server.
5. Run typecheck, lint, unit tests, and production build.
6. Verify the application without secrets, then test integrations using development credentials only.

## Deployment workflow

1. Connect the repository to an owner-authorized preview deployment.
2. Configure preview-only secrets and database.
3. Run migrations and RLS tests.
4. Review preview on real mobile devices and desktop.
5. Run security, accessibility, content-rights, and performance checks.
6. Obtain explicit owner approval before production domain or main-branch changes.

## Source references

- Next.js installation: https://nextjs.org/docs/app/getting-started/installation
- Next.js deployment: https://nextjs.org/docs/app/getting-started/deploying
- Next.js environment variables: https://nextjs.org/docs/pages/guides/environment-variables
