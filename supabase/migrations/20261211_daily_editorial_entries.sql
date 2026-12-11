create extension if not exists pgcrypto;
create table if not exists public.daily_editorial_entries (
 id uuid primary key default gen_random_uuid(), jordan_date date not null,
 edition text not null check (edition in ('morning','evening')),
 position smallint not null check (position between 1 and 8),
 category text not null, title text not null, body text not null, image_url text not null,
 created_at timestamptz not null default now(), unique (jordan_date,edition,position)
);
alter table public.daily_editorial_entries enable row level security;
drop policy if exists "Published daily editorial is readable" on public.daily_editorial_entries;
create policy "Published daily editorial is readable" on public.daily_editorial_entries for select to anon,authenticated using (true);
revoke insert,update,delete on public.daily_editorial_entries from anon,authenticated;
grant select on public.daily_editorial_entries to anon,authenticated;
