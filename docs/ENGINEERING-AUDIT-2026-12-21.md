# Resalet Khair — Engineering Audit
Date: 2026-12-21
Repository: hanyakl/hanyakl.github.io
Audited baseline: main @ ea6a86354ff238641f0afc93e05ae9c80408627b
Scope: static application review, deployment configuration review, Supabase schema/RLS/advisor review. No production files, DNS, secrets, or database rows were changed.

## Executive summary

The platform is a Next.js App Router application backed by Supabase. The repository is not yet a consistently modular, release-tested service: dependency declarations use floating `latest` tags, the README and runtime have drifted, there is no visible automated test suite in package scripts, and provider-specific deployment configuration is not yet represented as one documented release contract.

## Confirmed findings

### P0 — release and environment clarity
- The Vercel project reports a latest deployment in READY state, but its target is null and project metadata reports `live: false`; this is not proof of a production release.
- The user-facing working endpoint is a Cloudflare Worker preview, while the repository is also connected to Vercel. These are separate deployment paths and should not share an implicit release assumption.
- `README.md` describes Supabase/Vercel as planned, while runtime code already uses Supabase and scheduled Vercel routes. Update the operational documentation before treating it as a runbook.
- Do not remove Vercel cron routes or daily article code until Cloudflare scheduling and the replacement read/write path are proven end-to-end.

### P1 — deterministic builds
- `package.json` declares Next.js, React, React DOM, TypeScript and type packages as `latest`. This makes future installs non-reproducible even though a lockfile exists.
- The branch now defines a `check` script and a GitHub Actions quality-gate workflow for type checking, content validation, and production build. These checks passed on the engineering branch.
- The Cloudflare Pages build log showed that ordinary `next build` completed successfully, but Pages then failed because its configured output directory was `. next`. A normal Next.js build directory is not a valid deployment strategy for this app's dynamic routes and API handlers.
- A separate Cloudflare Workers validation workflow now runs `vinext check`, initializes the Cloudflare Workers adapter, and builds the Worker. The compatibility scan reported 95% compatibility (9 supported checks, 1 partial Strict Mode note, 0 blocking issues), and the Worker build completed successfully.
- The Cloudflare Workers build reported five moderate dependency advisories from the newly installed adapter toolchain. Review the detailed `npm audit` output before production rollout.
- No live Worker deployment or browser end-to-end test has yet been performed. A successful build is not proof that the live app's integrations work.

### P1 — Studio behavior mismatch
- `app/studio/studio-client.tsx` exposes only AI text generation. It does not expose the existing image-generation mode.
- `app/api/studio/generate/route.ts` contains two consecutive `payload.mode === "image"` branches. The first returns HTTP 503 unconditionally, making the later Gemini image implementation unreachable.
- The current preview canvas is a locally drawn text card; it is not an AI-generated photograph and should be labeled separately.
- Image generation was previously paused due to exhausted credits. Do not re-enable paid image calls until the account has available credit and the owner explicitly confirms the cost is acceptable.
- The Studio UI offers download, copy and OS share only. It does not publish directly to Facebook.

### P1 — Facebook automation configuration
- `app/api/cron/facebook-daily/route.ts` requires `CRON_SECRET`, `META_PAGE_ID`, `META_PAGE_ACCESS_TOKEN`, Supabase URL and service-role key.
- The Vercel environment inventory inspected without decrypting values did not show the two Meta page variables. They may exist in another host or secret store; that was not verified.
- The automation has a duplicate-publication guard based on `facebook_publication_log.post_key`. Preserve it during refactoring.
- The default caption URL falls back to a Vercel hostname; configure a single verified canonical public URL before enabling automated posts.

### P1 — Supabase security posture
- RLS is enabled on the inspected public tables.
- Supabase security advisor reported: (1) `facebook_publication_log` has RLS enabled and no policies; keep this table private to server-side service-role workflows, do not add public read access; (2) leaked-password protection is disabled and should be enabled in Auth settings.
- Existing role checks use the `user_roles` table and the admin UI also checks the role client-side. Authorization must continue to be enforced by database RLS; client checks are not a security boundary.
- No service-role key was observed in browser source. Continue to keep it server-only.

### P2 — Supabase performance
- Supabase performance advisor reported 8 foreign keys without covering indexes.
- It also reported 18 RLS policies with per-row auth-function re-evaluation. Use the advisor's suggested `(select auth.uid())` pattern after reviewing each policy's semantics.
- These should be addressed through reviewed, versioned migrations and verified with advisors after application; do not run ad-hoc production DDL from this report.

### P2 — daily editorial integrity
- `daily_editorial_entries` contains 45 rows and is RLS-readable to anon/authenticated.
- The generator route creates up to four rows per edition; Vercel schedules two editions per day. Confirm expected daily article count and ordering against the editorial product requirement before changing it.
- Validate the requested date format and allowed date range in the public daily-articles API; do not let arbitrary query values silently produce confusing empty results.
- Keep existing editorial rows intact. Do not truncate or regenerate stored content during architecture work.

## Target architecture

1. **Presentation:** localized route groups and reusable feature modules; shared design tokens and accessible navigation; no business/data access logic embedded in page components.
2. **Application services:** typed server-only modules for editorial generation, publishing, media generation, and admin workflows; centralized input validation, provider adapters, timeouts, and normalized errors.
3. **Data:** Supabase migrations as the source of truth; explicit RLS by role and ownership; server-only service-role client; indexed query paths; audit logs for privileged actions.
4. **Integrations:** adapters for Gemini and Meta with explicit capability/configuration checks; never report a publish or generation success before provider confirmation.
5. **Operations:** one documented canonical host per environment, isolated preview/prod secrets, deterministic dependency lock, CI gates (typecheck, content validation, tests, build), and release smoke tests.

## Safe execution sequence

1. Establish the canonical live host and identify which host owns production traffic.
2. Freeze a verified baseline and preserve the current Supabase content.
3. Keep the CI checks and pinned dependencies; review the five moderate adapter dependency advisories before release.
4. Extract typed server-only provider/data modules without changing behavior.
5. Fix and test Studio text/image modes separately; image mode remains gated on confirmed provider credit.
6. Verify Meta credentials in the chosen host's secret store without exposing values; run a dry-run before any real page post.
7. Add Supabase indexes and optimize RLS policies in reviewed migrations; apply only after migration review and backup confirmation.
8. Run route, accessibility, mobile, audio, editorial, auth/RLS and provider smoke tests on preview.
9. Compare preview against the live baseline, then request explicit approval before merging or changing production routing.

## Verification limits

This audit now includes successful GitHub Actions checks for typecheck, content validation, the Next.js production build, vinext compatibility scanning, and the Cloudflare Workers production build. It is still not a complete runtime certification: no live Worker deployment or authenticated browser session was used for end-to-end interaction testing. No production deployment, database mutation, content deletion, Meta post, or paid AI generation was performed.
