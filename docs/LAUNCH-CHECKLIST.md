# Hany Akl — Launch Readiness Checklist

This checklist is the source of truth for release readiness. An unchecked item is not complete.

## A. Repository and application
- [x] Dedicated development branch exists: `platform-foundation`.
- [x] Keep `main` unchanged unless the owner explicitly approves release.
- [x] Product direction and proposed architecture documented.
- [x] Next.js application scaffold and CI production build.
- [x] CI validates editorial content, TypeScript, and production build.
- [x] Latest development head `0ad00033fcfba5d5928f61269c37a07844a51280` passed GitHub Actions push run #98 (2026-12-10); editorial validation, TypeScript, and production build succeeded. The immediately preceding app commit also passed push run #93 and PR run #94.
- [x] Arabic and English public home, about, library, and radio pages.
- [x] English privacy and terms information pages added as preliminary drafts.
- [x] Language switching added to the main content pages.
- [x] English homepage section list aligned with the Arabic platform structure.
- [x] Sitemap includes the English privacy and terms routes.
- [ ] Add linting, unit tests, and end-to-end coverage.
- [x] Safe Vercel preview deployment runbook documented (`docs/VERCEL-PREVIEW-SETUP.md`).
- [x] Latest preview deployment built successfully for `platform-foundation`: `dpl_QGJKZEcDRwqWD5Xnwqc9Pt8f1FL4` (2026-12-10), URL `https://hanyakl-preview-exik070bj-hanyakl.vercel.app`.\n- [ ] Owner review of the latest preview on Android and desktop (preview is SSO-protected).
- [ ] Production rollback procedure tested.\n- [ ] Reconcile the four commits currently on `main` but not in `platform-foundation` before any merge; review their English privacy/terms removals. Development is substantially ahead of `main` and 4 commits behind; refresh the comparison immediately before any merge.

## B. Content and rights
- [x] Editorial policy and starter content references documented.
- [x] Structured starter content dataset created.
- [x] Content taxonomy and review workflow documented.
- [ ] Import the exact licensed Tanzil dataset and preserve its complete notice.
- [ ] Verify every Quran reference against the imported canonical dataset.
- [ ] Recheck each hadith text, narrator, identifier, and grade before public publication.
- [ ] Obtain rights clearance for every recitation, recording, image, video, and font asset.
- [ ] Complete final Arabic copy review and reviewed English localization.
- [ ] Approve each radio stream and media embed for its exact URL and usage terms.

## C. Backend and accounts
- [ ] Owner creates and authorizes a Supabase project.
- [ ] Configure separate development and production environments.
- [ ] Apply database migrations and verify RLS with automated tests.
- [ ] Configure Auth providers, redirect URLs, email delivery, and account recovery.
- [ ] Configure storage buckets and access policies.
- [ ] Implement server-side admin role assignment and audit logging.
- [ ] Test export, deletion, and retention procedures.

## D. Services and integrations
- [ ] Owner authorizes a Vercel project and GitHub deployment integration.
- [ ] Configure domain and DNS only after release approval.
- [ ] Add an AI provider account, budget limits, and server-side secret.
- [ ] Implement and test Hany AI server-side; do not expose provider keys.
- [ ] Verify the contact channel and anti-spam protections.
- [ ] Do not enable donations until legal, beneficiary, and payment verification is complete.

## E. Security, accessibility, and operations
- [ ] Privacy policy and terms approved for the operating jurisdiction.
- [ ] Secrets scan, dependency audit, and security review pass.
- [ ] Accessibility review: keyboard, focus, contrast, labels, RTL, and screen readers.
- [ ] Performance and mobile network tests pass.
- [ ] SEO metadata, sitemap, robots, and social preview images verified in a deployed preview.
- [x] Initial metadata, sitemap, robots, and web app manifest implemented.
- [ ] Backups, restore test, monitoring, and incident contact in place.
- [ ] Final owner acceptance recorded.

## Owner-controlled items

These cannot be safely fabricated or completed without the account holder:
1. Supabase project and credentials.
2. Vercel account/project authorization and billing choice.
3. Domain/DNS access.
4. AI provider account, API key, and spending cap.
5. Licensed media agreements or provider approvals.
6. Legal operator details and approved privacy/terms wording.
7. Any payment/donation account and beneficiary verification.
8. Final permission to replace the live site or merge to `main`.

## Release rule

A green CI run or preview is not a production launch. Do not change the live branch, production domain, or public payment flow without explicit owner approval.
