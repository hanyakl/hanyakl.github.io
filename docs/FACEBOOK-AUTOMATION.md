# Facebook Daily Publishing

The Facebook cron publishes one article at 10:00 AM in the `Asia/Amman` timezone.
It reads the morning editorial for the current Jordan date and prevents duplicate
publishing with `facebook_publication_log`.

## Meta setup

1. Create or use a Meta app with the Pages API enabled.
2. Generate a long-lived Page access token that has permission to publish photos
   and manage the target Page.
3. Find the numeric Page ID.
4. Apply `supabase/migrations/20261213_facebook_publication_log.sql`.
5. Set these server-side environment variables in Vercel:
   - `META_PAGE_ID`
   - `META_PAGE_ACCESS_TOKEN`
   - `CRON_SECRET`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `PUBLIC_SITE_URL`
6. Configure `GEMINI_API_KEY` for daily editorial generation if it is not already set.

The cron endpoint is `/api/cron/facebook-daily`. It requires
`Authorization: Bearer <CRON_SECRET>`.

The publishing token must remain server-side and must never be added to browser
code or committed to the repository.
