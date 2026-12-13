create table if not exists public.facebook_publication_log (
 id uuid primary key default gen_random_uuid(),
 post_key text not null unique,
 article_id uuid not null references public.daily_editorial_entries(id) on delete cascade,
 meta_post_id text,
 published_at timestamptz not null default now()
);

alter table public.facebook_publication_log enable row level security;
revoke all on public.facebook_publication_log from anon,authenticated;
grant select on public.facebook_publication_log to authenticated;
