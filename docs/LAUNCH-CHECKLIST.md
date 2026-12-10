# Hany Akl — Launch Readiness Checklist

This checklist is the source of truth for release readiness. An unchecked item is not complete.

## A. Repository and application
- [x] Dedicated development branch exists: `platform-foundation`.
- [x] Existing production branch is protected by project instruction: do not modify `main` without explicit approval.
- [x] Product direction and proposed architecture documented.
- [x] Next.js application scaffold committed and production build verified by GitHub Actions.
- [x] CI typecheck, editorial validation, and production build pass.\n- [ ] Add linting, automated tests, and end-to-end coverage.
- [ ] Preview deployment reviewed on Android and desktop.
- [ ] Production rollback procedure tested.

## B. Content and rights
- [x] Editorial policy and starter content references documented.
- [x] Structured starter content dataset created.
- [x] Content taxonomy and review workflow documented.
- [ ] Import exact licensed Tanzil dataset and preserve its complete notice.
- [ ] Verify each Quran reference against the imported canonical dataset.
- [ ] Recheck each hadith text, narrator, identifier, and grade before public publication.
- [ ] Obtain rights clearance for every recitation, recording, image, video, and font asset.
- [ ] Complete Arabic copy review and reviewed English localization.

## C. Backend and accounts
- [ ] Owner creates/authorizes Supabase project.
- [ ] Configure development and production environments separately.
- [ ] Apply database migrations and verify RLS with automated tests.
- [ ] Configure Auth providers, redirect URLs, email delivery, and account recovery.
- [ ] Configure storage buckets and access policies.
- [ ] Implement admin role assignment and audit logging.
- [ ] Test export/deletion and retention procedures.

## D. Services and integrations
- [ ] Owner authorizes Vercel project and GitHub deployment integration.
- [ ] Configure domain and DNS only after release approval.
- [ ] Add AI provider account, budget limits, and server-side secret.
- [ ] Approve and configure official audio/video sources.
- [ ] Verify contact channel and anti-spam protections.
- [ ] Do not enable donations until legal, beneficiary, and payment verification is complete.

## E. Security, accessibility, and operations
- [ ] Privacy policy and terms approved for operating jurisdiction.
- [ ] Secrets scan, dependency audit, and security review pass.
- [ ] Accessibility review: keyboard, focus, contrast, labels, RTL, screen readers.
- [ ] Performance and mobile network tests pass.
- [ ] SEO metadata, sitemap, robots, and social preview images verified in deployed preview.\n- [x] Initial metadata, sitemap, robots, and web app manifest implemented.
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

A green preview is not a production launch. Do not change the live branch, production domain, or public payment flow without explicit owner approval.
