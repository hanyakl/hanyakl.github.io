# Daily editorial generation

The `Generate daily editorial` GitHub Actions workflow invokes the existing, idempotent endpoint twice per Jordan day: at 00:00 and 12:00 Asia/Amman (UTC+3). It only runs from `main`; a workflow dispatch on a review branch is intentionally skipped. Merging the workflow is therefore required before the schedule becomes active.

## Required configuration

- Add the GitHub Actions repository secret `CRON_SECRET`. Set the same value as the `CRON_SECRET` secret on the production Cloudflare Worker.
- Ensure the Worker has `GEMINI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, and the server-only `SUPABASE_SERVICE_ROLE_KEY` configured. Never expose the service-role key to the browser or commit it.
- Apply `supabase/migrations/20261211_daily_editorial_entries.sql` to the Supabase project used by the Worker.
- Optionally set the GitHub Actions repository variable `DAILY_EDITORIAL_SITE_URL`; the default is `https://hany-akl-platform.workers.dev`.

The workflow is in review only until its PR is explicitly approved and merged. Generation writes entries to the configured Supabase table; it does not publish to Facebook. The archive page reads both daily editions from the public daily-articles API.
