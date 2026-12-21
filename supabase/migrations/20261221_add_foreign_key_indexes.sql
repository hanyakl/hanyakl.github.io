-- Add indexes for foreign-key columns identified by the Supabase performance advisor.
-- Reviewed against pg_indexes on 2026-12-21; no covering indexes existed for these columns.
-- This migration is staged in Git only. Apply to production only after backup/review.
create index if not exists admin_audit_log_actor_id_idx
  on public.admin_audit_log (actor_id);

create index if not exists content_entries_author_id_idx
  on public.content_entries (author_id);

create index if not exists content_entries_reviewer_id_idx
  on public.content_entries (reviewer_id);

create index if not exists facebook_publication_log_article_id_idx
  on public.facebook_publication_log (article_id);

create index if not exists media_assets_content_id_idx
  on public.media_assets (content_id);

create index if not exists media_assets_reviewed_by_idx
  on public.media_assets (reviewed_by);

create index if not exists user_favorites_content_id_idx
  on public.user_favorites (content_id);

create index if not exists user_roles_granted_by_idx
  on public.user_roles (granted_by);
