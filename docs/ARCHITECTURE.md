# Hany Akl — Architecture Decision Record

Status: Proposed baseline for implementation on the development branch. Production migration is not authorized by this document.

## Selected baseline

- Frontend: Next.js with TypeScript, App Router, and server-rendered public pages where useful.
- UI: accessible, mobile-first components with RTL Arabic as the default and English locale support.
- Styling: CSS variables/design tokens for charcoal black, restrained gold, warm off-white, spacing, typography, and responsive breakpoints.
- Backend and database: Supabase (PostgreSQL, Auth, Row Level Security, and Storage) for the first production iteration.
- Hosting: Vercel for the Next.js application; keep the current GitHub Pages site live until the replacement passes QA and the owner approves the switch.
- Source control: GitHub feature branches; `main` remains the production baseline. Preview deployments should be used for review.
- AI: server-side API routes only. Provider keys must be stored as deployment secrets and never exposed to browser code or committed to Git.

## Why this baseline

This combination supports a content-led bilingual website now and can grow into accounts, saved libraries, admin workflows, media storage, and AI-assisted services without forcing those features into a static GitHub Pages site. It is widely documented and has a manageable operational footprint for a small owner-operated platform.

## Initial data domains

- profiles and roles
- localized pages and content entries
- categories and tags
- Quran references, hadith references, and tafsir/source records
- recitation sources and audio metadata
- video metadata, source URLs, license, and attribution
- favorites and saved items
- charitable initiatives and verification records
- contact submissions
- admin audit events

## Security baseline

- Enable Row Level Security on every user-facing table.
- Public visitors can read only published public content.
- Only authenticated users can manage their own favorites and profile.
- Admin operations require explicit server-verified role checks; never rely on hidden UI controls.
- Validate and rate-limit contact forms and AI endpoints.
- Store secrets only in hosting environment variables.
- Keep private service-role keys server-side only.
- Avoid collecting sensitive personal data unless necessary.
- Define privacy, retention, export, and deletion processes before public registration.

## Content integrity and rights

- Every Quran verse, hadith, tafsir extract, and religious quotation must carry a verifiable source reference before publication.
- Audio/video records must include source, rights/license status, and attribution.
- Do not scrape or rehost media without permission. Prefer official streams, licensed providers, or links/embed options allowed by the provider.
- Do not launch donation collection until the organization, legal basis, payment provider, and beneficiary verification are established.

## Build order

1. Create the Next.js application shell and design system on the development branch.
2. Implement global navigation, Arabic/English language switching, responsive layout, metadata, and accessible foundations.
3. Implement public content pages using structured content models.
4. Configure Supabase project, schema migrations, RLS policies, Auth, and Storage only after the owner creates/authorizes the project.
5. Implement admin workflows and user library.
6. Integrate approved audio/video providers and Hany AI.
7. Add automated tests, accessibility checks, performance checks, security review, backup/restore test, and deployment preview review.
8. Obtain explicit owner approval before connecting a production domain or changing the live site.

## External setup that cannot be inferred or fabricated

The following require owner-controlled accounts or decisions and must not be invented: Supabase project credentials, Vercel team/project access, domain/DNS access, AI provider credentials and billing, licensed media agreements, payment/donation provider, and legal/privacy text for the operating jurisdiction.
