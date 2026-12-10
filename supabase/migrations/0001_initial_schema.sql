-- Hany Akl initial database schema.
-- Apply only to an owner-authorized Supabase project after review.
-- No service-role key or credentials belong in this file.

create extension if not exists pgcrypto;

create type public.content_status as enum ('draft', 'in_review', 'approved', 'scheduled', 'published', 'archived');
create type public.content_kind as enum ('page', 'article', 'quran_reference', 'hadith', 'dua', 'audio', 'video', 'initiative');
create type public.rights_status as enum ('pending', 'cleared', 'link_only', 'restricted', 'expired');
create type public.dua_kind as enum ('quranic', 'prophetic', 'original_general');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_locale text not null default 'ar' check (preferred_locale in ('ar','en')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Role assignment is intentionally separated from the user-editable profile.
create table public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','editor','member')),
  granted_at timestamptz not null default now(),
  granted_by uuid references auth.users(id)
);

-- SECURITY DEFINER helper avoids recursive RLS checks on user_roles.
create or replace function public.has_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $
  select exists (
    select 1
    from public.user_roles r
    where r.user_id = (select auth.uid())
      and r.role = any(allowed_roles)
  );
$;

create table public.content_entries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  kind public.content_kind not null,
  status public.content_status not null default 'draft',
  title_ar text not null,
  title_en text,
  body_ar text,
  body_en text,
  summary_ar text,
  summary_en text,
  author_id uuid references auth.users(id),
  reviewer_id uuid references auth.users(id),
  reviewed_at timestamptz,
  scheduled_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.content_sources (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.content_entries(id) on delete cascade,
  source_type text not null check (source_type in ('quran','hadith','tafsir','audio','video','image','font','other')),
  source_name text not null,
  source_url text not null,
  source_identifier text,
  edition_or_version text,
  narrator text,
  collection_name text,
  grading text,
  grader text,
  rights public.rights_status not null default 'pending',
  attribution text,
  variant_note text,
  last_verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.quran_references (
  content_id uuid primary key references public.content_entries(id) on delete cascade,
  surah_number smallint not null check (surah_number between 1 and 114),
  ayah_start smallint not null check (ayah_start > 0),
  ayah_end smallint not null check (ayah_end >= ayah_start),
  text_source text not null,
  text_version text not null,
  text_is_immutable boolean not null default true
);

create table public.hadith_records (
  content_id uuid primary key references public.content_entries(id) on delete cascade,
  arabic_matn text not null,
  narrator text not null,
  collection_name text not null,
  exact_reference text not null,
  source_url text not null,
  grading text,
  grader text,
  wording_variant_note text,
  repeat_count smallint check (repeat_count is null or repeat_count > 0)
);

create table public.dua_records (
  content_id uuid primary key references public.content_entries(id) on delete cascade,
  dua_type public.dua_kind not null,
  arabic_text text not null,
  attribution_label text not null,
  source_url text
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  content_id uuid references public.content_entries(id) on delete set null,
  media_kind text not null check (media_kind in ('image','audio','video','document','font')),
  title text not null,
  source_url text not null,
  provider text,
  rights public.rights_status not null default 'pending',
  attribution text,
  embed_allowed boolean not null default false,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.user_favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  content_id uuid not null references public.content_entries(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, content_id)
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null check (char_length(sender_name) between 1 and 120),
  sender_email text not null check (char_length(sender_email) between 3 and 254),
  message text not null check (char_length(message) between 1 and 5000),
  status text not null default 'new' check (status in ('new','reviewing','closed','spam')),
  created_at timestamptz not null default now()
);

create table public.admin_audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id),
  action text not null,
  table_name text not null,
  record_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index content_entries_public_idx on public.content_entries (kind, published_at desc) where status = 'published';
create index content_sources_content_idx on public.content_sources (content_id);
create index media_assets_public_idx on public.media_assets (media_kind, rights) where rights in ('cleared','link_only');

-- RLS is enabled on every exposed table.
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.content_entries enable row level security;
alter table public.content_sources enable row level security;
alter table public.quran_references enable row level security;
alter table public.hadith_records enable row level security;
alter table public.dua_records enable row level security;
alter table public.media_assets enable row level security;
alter table public.user_favorites enable row level security;
alter table public.contact_messages enable row level security;
alter table public.admin_audit_log enable row level security;

-- A user can inspect their own role row; role grants are not self-service.
create policy "users read own profile" on public.profiles for select to authenticated using (id = auth.uid());
create policy "users update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "users read own role" on public.user_roles for select to authenticated using (user_id = auth.uid());

-- Public visitors see only published content. Editors/admins manage editorial records.
create policy "public read published content" on public.content_entries for select to anon, authenticated using (
  status = 'published' or public.has_role(array['admin','editor'])
);
create policy "editors manage content" on public.content_entries for all to authenticated using (
  public.has_role(array['admin','editor'])
) with check (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);

create policy "public read sources for published content" on public.content_sources for select to anon, authenticated using (
  exists (select 1 from public.content_entries c where c.id = content_id and c.status = 'published')
  or exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);
create policy "editors manage sources" on public.content_sources for all to authenticated using (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
) with check (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);

create policy "public read Quran references" on public.quran_references for select to anon, authenticated using (
  exists (select 1 from public.content_entries c where c.id = content_id and c.status = 'published')
  or exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);
create policy "editors manage Quran references" on public.quran_references for all to authenticated using (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
) with check (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);

create policy "public read hadith records" on public.hadith_records for select to anon, authenticated using (
  exists (select 1 from public.content_entries c where c.id = content_id and c.status = 'published')
  or exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);
create policy "editors manage hadith records" on public.hadith_records for all to authenticated using (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
) with check (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);

create policy "public read dua records" on public.dua_records for select to anon, authenticated using (
  exists (select 1 from public.content_entries c where c.id = content_id and c.status = 'published')
  or exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);
create policy "editors manage dua records" on public.dua_records for all to authenticated using (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
) with check (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);

create policy "public read cleared or linked media" on public.media_assets for select to anon, authenticated using (
  rights in ('cleared','link_only') and embed_allowed = true
  or exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);
create policy "editors manage media" on public.media_assets for all to authenticated using (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
) with check (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin','editor'))
);

create policy "users manage own favorites" on public.user_favorites for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Contact submissions must pass through a server endpoint with validation and rate limiting.
-- No anonymous direct INSERT policy is granted on this table.
create policy "admins manage contact messages" on public.contact_messages for all to authenticated using (
  public.has_role(array['admin'])
) with check (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role = 'admin')
);
create policy "admins read audit log" on public.admin_audit_log for select to authenticated using (
  exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role = 'admin')
);

-- Deliberately no client write policy for user_roles or admin_audit_log.
-- Create the first admin through a trusted, owner-controlled server-side procedure.
