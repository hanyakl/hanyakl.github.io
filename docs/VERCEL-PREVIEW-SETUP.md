# Vercel Preview Deployment — Owner Runbook

Status: prepared; the Vercel project has not yet been created or verified.

## Safety objective

Create a preview of `platform-foundation` without changing the live GitHub Pages site or merging anything into `main`.

- GitHub Pages remains the current live site: https://hanyakl.github.io
- Development branch: `platform-foundation`
- Intended production branch in Vercel: `main`
- Do not assign the existing production domain to this new project during preview setup.
- Do not merge PR #1 or push changes to `main`.

## Before the first deployment

1. In Vercel, import `hanyakl/hanyakl.github.io`.
2. Confirm the framework is **Next.js** and Root Directory is `./`.
3. In the import flow, select `platform-foundation` as the branch to deploy if the branch selector is available.
4. If the import flow only offers the repository default branch, stop before clicking **Deploy**. Do not treat changing the GitHub app's current branch as changing Vercel's selected branch.
5. Before creating a deployment, verify the project's **Production Branch** is `main`. A deployment from `platform-foundation` should then be a Preview deployment, not Production.
6. If Vercel requires creating the project before the Production Branch can be changed, do not proceed unless the selected initial deployment branch is confirmed as `platform-foundation`. If that cannot be confirmed, stop and request owner review rather than risking an unintended production deployment.

## Project settings

- Framework Preset: Next.js
- Root Directory: `./`
- Production Branch: `main`
- Preview branch to test: `platform-foundation`
- No custom production domain during preview.
- Do not add placeholder environment variables. Supabase and AI integrations are not configured yet.
- Do not enable production services or claim backend features are live.

## After deployment

1. Record the exact Vercel preview URL and deployment commit SHA.
2. Confirm the deployment source branch is `platform-foundation`.
3. Test Arabic and English routes, radio resource links, mobile layout, navigation, metadata, and browser console.
4. Confirm that no Supabase/Auth/Hany AI capability is represented as operational.
5. Keep the deployment as Preview. Production release requires explicit owner approval.

## Current verified status

As of 2026-12-10, no Vercel project or deployment has been confirmed. This document is a runbook, not evidence that deployment has happened.
