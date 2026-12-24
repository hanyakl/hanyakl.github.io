create extension if not exists pgcrypto;

-- Keep the editorial article stream separate from Facebook's daily post queue.
create table if not exists public.daily_articles (
  id uuid primary key default gen_random_uuid(),
  jordan_date date not null,
  edition text not null check (edition in ('morning', 'evening')),
  position smallint not null check (position between 1 and 4),
  category text not null,
  title text not null,
  body text not null,
  image_url text not null,
  created_at timestamptz not null default now(),
  unique (jordan_date, edition, position)
);

alter table public.daily_articles enable row level security;
drop policy if exists "Daily articles are readable" on public.daily_articles;
create policy "Daily articles are readable" on public.daily_articles for select to anon, authenticated using (true);
revoke insert, update, delete on public.daily_articles from anon, authenticated;
grant select on public.daily_articles to anon, authenticated;

-- Allow the server-side service role used by the daily editorial API to read and write articles.
grant select, insert, update, delete on table public.daily_articles to service_role;
