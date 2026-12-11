# رسالة خير | Master Product & Delivery Plan

## 1. Product identity
- Primary platform name: رسالة خير
- Brand signature: Hany Akl | هاني عقل
- English descriptor: A Message of Goodness
- Visual identity: approved golden feather artwork, deep black surfaces, restrained gold accents, readable warm-white text, cinematic photography.
- The feather is both the recognizable brand mark and a large, softly shaded visual element in the homepage opening hero.
- Arabic RTL is the default; English LTR must be a complete parallel experience, not a placeholder.

## 2. Product promise
A trustworthy Arabic/English Islamic and human-benefit platform combining verified faith resources, daily authored articles, listening, practical daily worship tools, and community-goodness information. Never imply a feature is live until it is implemented, tested, and connected to reliable data.

## 3. Site map
### Public experience
1. Home — Message of Goodness hero, golden feather, daily highlights, article feature, radio feature, section discovery, clear navigation.
2. Quran — searchable Quran reading experience with surah/ayah navigation and clear source attribution.
3. Tafsir — tafsir text with named source, edition/rights notes, and verse context.
4. Hadith — searchable curated narrations with collection, numbering, grading/source metadata.
5. Adhkar & Duas — categorized morning/evening/prayer/general remembrance; distinguish transmitted wording from general supplication.
6. Prophets & Seerah — organized educational reading sections with references.
7. Daily articles by Hany Akl — article index, categories, date, reading page, search, archive, share controls, author signature.
8. Quran radio — persistent player, station selection, play/pause, volume, current station, source and stream health; never autoplay.
9. Prayer times — location permission or manually selected city, calculation method clearly stated, timezone and date shown.
10. About, editorial policy, privacy, terms, contact.
11. Full English counterparts for all public sections.

### Signed-in experience (after backend approval)
- Secure sign-up/sign-in and account recovery.
- Favorites/bookmarks and reading/listening history.
- User preferences and accessibility options.
- No unnecessary personal data collection.

### Admin experience
- Protected admin roles.
- Create/edit/preview/schedule/publish/unpublish articles.
- Manage categories, featured content, references, media and radio station metadata.
- Audit trail and safe content review workflow.
- Role-based permissions; no public write access.

## 4. Editorial system
- Daily articles are authored in Hany Akl's voice and published under “بقلمي · هاني عقل”.
- Suggested categories: الإيمان والحياة، تأملات إنسانية، الأسرة والعلاقات، وعي ومجتمع، الصحة ونمط الحياة، خواطر يومية، قيم وأخلاق، قضايا معاصرة.
- Each article needs title, excerpt, full body, category, author, publish date, cover image/alt text, reading time, language, status, and optional sources.
- Initial sample articles are drafts only until Hany approves their wording.
- Religious claims, Quran quotations and hadith must be source-checked; reflections must not be presented as scripture or hadith.
- Respect image, audio, text and translation rights.

## 5. Functional quality requirements
- Responsive mobile-first layouts, keyboard navigation, visible focus, semantic headings, readable contrast, reduced-motion support.
- Search and filters must work on actual content.
- Every visible button/link must perform its named action.
- Loading, empty, offline, error and success states.
- SEO metadata, sitemap, robots, canonical URLs, Open Graph and structured data where appropriate.
- Performance: optimized local assets, responsive images, lazy loading, avoid layout shifts.
- Analytics only after privacy review and consent requirements are understood.

## 6. Architecture and external dependencies
- Current frontend: Next.js App Router + TypeScript.
- Backend planned: Supabase PostgreSQL, Auth and Storage; no authorized production Supabase project/credentials currently available.
- Hosting preview: Vercel preview project; production must remain untouched until explicit approval.
- AI assistant: not live; requires selected provider, server-side secret, budget/rate limits, safety policy and verified knowledge sources.
- Audio: use provider-approved stable streams and confirm embedding/rebroadcast permissions. External links are not equivalent to an integrated player.
- Prayer times: choose a documented calculation method and reliable source; never hardcode changing times.

## 7. Delivery phases and acceptance gates
### Phase A — Brand and UX foundation
- Lock brand mark, feather hero treatment, navigation, shared headers/footers, responsive design tokens.
- Review Arabic and English page hierarchy and all route destinations.
- Acceptance: consistent identity and usable navigation on mobile and desktop.

### Phase B — Content experience
- Complete Quran/library, tafsir, hadith, adhkar, seerah and prophets pages.
- Build full article archive and article detail pages.
- Acceptance: real content, references, search/filter, clear empty/error states, no placeholder links.

### Phase C — Audio and daily utilities
- Integrated radio player and station management.
- Prayer times with transparent method/location controls.
- Acceptance: verified sources, playback tested on mobile, no autoplay, correct local time handling.

### Phase D — Backend and administration
- Approve/create Supabase project, configure environment secrets securely, database migrations, RLS, auth and storage.
- Build protected editorial/admin panel and persistence.
- Acceptance: authorization tests, RLS tests, backup/recovery plan, no secrets in client bundles.

### Phase E — English, accessibility, SEO and hardening
- Complete English equivalents, translation review, accessibility, performance, security, SEO and cross-device tests.
- Acceptance: route-by-route QA and production readiness checklist passed.

### Phase F — Release
- Preview review by Hany, bug fixes, backup and rollback plan.
- Production release only after explicit written approval. Never merge to main or promote production without that approval.

## 8. Current known gaps
- The current homepage is a front-end foundation, not the finished platform.
- Articles currently include three sample pieces and are not yet managed through a CMS/admin panel.
- Radio page currently lists external sources; the unified in-site player is not implemented.
- No authorized Supabase project or production credentials are available yet.
- Hany AI is not connected to a provider or knowledge base.
- Some English sections are placeholders and need full parity.
- A successful Vercel preview build confirms deployment build status only; it does not prove all user journeys have been browser-tested.

## 9. Release rule
All work stays on platform-foundation and preview deployments. The main branch, live domain, production database and public release remain unchanged until Hany explicitly approves.
