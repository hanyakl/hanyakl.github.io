# Database schema — رسالة خير

> Status: design and migration files only. This schema has **not** been applied to a Supabase project. No credentials or database connection were available when this file was prepared.

## Goals

- Keep the public site read-only for anonymous visitors.
- Store editorial content with an explicit draft/review/published lifecycle.
- Keep user data private and scoped to its owner.
- Give administrators access through Supabase Auth plus a server-managed profile role.
- Never expose the Supabase service-role key in browser code.

## Data model

| Table | Purpose | Public access |
|---|---|---|
| `profiles` | User profile and role (`member` / `admin`) | Own row only |
| `categories` | Bilingual editorial categories | Active rows |
| `articles` | Bilingual articles and editorial workflow | Published rows only |
| `favorites` | User-saved articles | Owner only |
| `radio_stations` | Curated radio station metadata and stream URLs | Active rows |
| `content_sources` | References and provenance for published religious/editorial material | Published-linked sources only |

## Editorial workflow

1. New article starts as `draft`.
2. Editor may move it to `review`.
3. An administrator publishes it by setting `status = 'published'` and `published_at`.
4. Public queries must filter to `status = 'published'`; RLS enforces the same boundary.
5. Unpublishing returns it to `draft` or `archived`.

## Security notes

- RLS is enabled on every application table.
- Admin status is read from `profiles.role`; clients cannot promote themselves because profile writes are owner-limited and the role column is not client-updatable through the policies.
- Initial admin promotion must be performed by a trusted operator in the Supabase SQL editor after the first authenticated account exists.
- Service-role credentials belong only in server-side deployment secrets.
- Radio stream URLs are editorial data, not proof that a stream is online or licensed.
- Quran, hadith, tafsir and adhkar content must include verified source/provenance before publication. This schema does not supply or certify religious texts.

## Apply plan

1. Create a Supabase project owned by the platform owner.
2. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the deployment environment.
3. Apply the migration in `supabase/migrations/0001_initial_schema.sql` using Supabase CLI or SQL editor.
4. Enable and configure Auth providers and redirect URLs.
5. Create the first account, then promote it to admin using the SQL editor:
   ```sql
   update public.profiles
   set role = 'admin'
   where id = '<AUTH_USER_UUID>';
   ```
6. Add server-side session validation before enabling any admin UI or write endpoints.
7. Run RLS tests for anonymous, member, and admin roles before connecting the CMS.

## Not included yet

This is the initial content/data foundation, not a completed CMS. It does not create a Supabase project, apply migrations, configure authentication, seed production data, or enable article editing in the website.
