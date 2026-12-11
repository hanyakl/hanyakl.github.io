# Hany Akl — Content Model and Editorial Workflow

Status: implementation specification for `platform-foundation`.
Last reviewed: 2026-12-10.

## Content types

| Type | Purpose | Required provenance |
|---|---|---|
| Page | About, services, contact, initiative landing pages | Author, locale, publication state |
| Article | Reflections and educational writing | Author, reviewer, publication date |
| Quran reference | Verse or passage index | Surah/ayah range, canonical text source/version |
| Hadith | Individually selected narration | Arabic text, narrator, collection, exact reference, source URL, grading and grader when applicable |
| Dua | Quranic, Prophetic, or original general supplication | Classification; source for Quran/Prophetic text; explicit editorial label for original text |
| Audio | Recitation/radio metadata | Provider, exact asset/source URL, rights status, attribution |
| Video | Curated video metadata | Creator/provider, source URL, embed permission, rights status, attribution |
| Initiative | Community/charitable initiative | Organizer identity, beneficiary, verification evidence, status, legal/payment approval |
| Media asset | Image, illustration, document | Creator, source, license, permitted uses, attribution, expiry/review date |

## Publication states

`draft → in_review → approved → scheduled → published → archived`

- A record must not be publicly readable until `published`.
- A correction to Quran or hadith text requires a new review entry; do not silently overwrite the approved text.
- Rights status must be one of `pending`, `cleared`, `link_only`, `restricted`, or `expired`.
- Audio/video with `pending`, `restricted`, or `expired` rights cannot be embedded or redistributed.
- A charitable initiative cannot accept money through this platform until organizer, beneficiary, legal basis, payment provider, and verification are approved.

## Localization

- Store one content record with localized fields or linked locale variants; never machine-translate sacred text.
- Arabic is the default locale (`ar`); English is `en`.
- Missing English copy should fall back to a clearly marked Arabic original, not fabricated translation.
- Keep Arabic source text immutable after editorial approval; presentation may change direction, font, or line wrapping only.

## Required metadata

All publishable content should include:
- Stable ID/slug and content type.
- Arabic title; English title when reviewed.
- Locale and publication state.
- Author/editor and reviewer identity.
- Created, updated, reviewed, and published timestamps.
- Source URL and source edition/version where relevant.
- Rights status and attribution text for third-party material.
- Change/review history.

Religious content additionally requires:
- Quran: surah number/name, ayah start/end, canonical text source and version.
- Hadith: exact Arabic matn, narrator, collection, exact source identifier and URL, grade only when documented, named grader/source, wording-variant note if applicable.
- Dua: `quranic`, `prophetic`, or `original_general`; original general duas must be labeled as not hadith.

## Editorial review checklist

1. Confirm the primary source opens and matches the exact reference.
2. Compare Arabic wording, diacritics, and variants against the selected source.
3. Confirm narrator, collection, identifier, and grade attribution.
4. Verify the license for the exact edition/recording/asset—not merely the provider.
5. Check Arabic/English meaning and ensure English is independently licensed or newly written.
6. Add visible attribution and source link.
7. Record reviewer and review date.
8. Publish only after all required checks pass.

## Content boundaries

- Do not scrape or mirror complete hadith collections.
- Do not modify Tanzil Quran text.
- Do not present editorial summaries as quotations from scholars.
- Do not embed media if provider terms do not permit embedding.
- Do not publish unverified fundraising claims or donation links.
