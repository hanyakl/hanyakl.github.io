# Hany Akl Platform — Foundation Plan

## Product direction

Build Hany Akl as a bilingual Arabic/English digital platform with a premium, restrained black-and-gold visual identity and a golden-feather brand motif. The primary initiative inside the platform is رسالة خير | A Message of Goodness. Hany AI is a later service area within the same platform.

## Experience principles

- Arabic is the default language; English is fully supported.
- Responsive, mobile-first layouts.
- Clear navigation and accessible controls.
- Calm, cinematic, minimal visual language; avoid clutter and decorative excess.
- Every visible feature must work; do not ship placeholder controls as finished functionality.
- No autoplay audio or video.
- Verify religious quotations, hadith, tafsir, and media sources before publication.
- Respect licensing and attribution for recitations, videos, images, and other media.

## Platform areas

1. Home
2. About Hany Akl
3. رسالة خير: articles, reflections, duas, adhkar, Quranic verses, verified hadith, and initiatives
4. Quran radio and recitation library
5. Video library
6. Verse of the day
7. Optional remembrance reminders
8. User library: saved items and favorites
9. Create-a-post tools
10. باب الخير: verified charitable and community initiatives
11. Articles and reflections
12. Hany AI
13. Services
14. Contact

## Administrative capabilities

A protected admin area should support:
- Content creation, editing, scheduling, publishing, archiving, and bilingual fields.
- Categorization and tagging.
- Media metadata, source, license, and attribution records.
- Managing radio stream and recitation sources.
- Moderating submitted content and contact messages.
- User roles and permissions.
- Basic usage and content analytics.
- Audit history and backups.

## Proposed technical architecture

The current GitHub Pages site is a static landing page. It can remain the public entry point during development, but it cannot by itself provide secure accounts, persistent favorites, a database, server-side AI calls, or an admin system.

A full platform will require:
- A modern frontend application with Arabic/English routing and responsive design.
- A backend/API layer for privileged operations.
- A relational database for users, content, categories, favorites, initiatives, and audit records.
- Secure media storage and delivery.
- Authentication and role-based authorization.
- Server-side secret management for third-party services and AI APIs.
- Monitoring, backups, and error reporting.

Technology selection remains a decision gate: evaluate hosting, database/auth provider, media storage, expected costs, data ownership, and maintainability before committing production credentials or migrating the live site.

## Delivery sequence

### Foundation
- Confirm repository and deployment workflow.
- Establish application structure, design tokens, navigation, language handling, and preview deployment.
- Keep production main unchanged until review and explicit release approval.

### Core content
- Build home, about, Message of Goodness, articles, duas/adhkar, verse of the day, and verified content references.

### Audio and video
- Add a non-autoplay audio player, reader/recitation selection, and a curated video library with rights metadata.

### Accounts and administration
- Add authentication, favorites/library, admin roles, content management, and audit trail.

### Services and intelligence
- Add post creation tools, verified initiatives, and Hany AI using server-side API calls only.

### Launch readiness
- Accessibility, mobile performance, security review, SEO, privacy/terms, backup/restore test, and end-to-end QA.

## Release safeguards

- Work on feature branches and review changes before merging.
- Never commit API keys, passwords, access tokens, or private user data.
- Do not replace or modify the live main branch without explicit release approval.
- Test every section on mobile and desktop before launch.
- Keep a rollback path for every production release.

## Current baseline

- Repository: hanyakl/hanyakl.github.io
- Existing live branch: main
- Existing entry file: index.html
- Development branch: platform-foundation
- Existing homepage is a small Arabic landing page for Hany Akl / رسالة خير; it is preserved on main.
