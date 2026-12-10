# Admin account setup

The editorial dashboard is available at `/admin` on the Preview deployment. It intentionally has no public sign-up flow.

## Create the owner account

1. In the Supabase project, open **Authentication → Users**.
2. Choose **Add user → Create new user**.
3. Enter the owner's email and a strong password. Confirm the user if the dashboard offers that option.
4. Copy the new user's UUID from the Users table.

## Grant the first admin role

In **SQL Editor**, run the following after replacing the UUID with the new user's UUID:

```sql
insert into public.user_roles (user_id, role)
values ('REPLACE-WITH-AUTH-USER-UUID', 'admin')
on conflict (user_id) do update set role = 'admin';
```

This is an owner-run action. Never expose this SQL through a public API or browser client. The `user_roles` table has RLS enabled and intentionally has no self-service write policy.

## Sign in

Open the Preview site's `/admin` route and sign in with that email and password. The dashboard checks the authenticated user's role before displaying editorial tools. Supabase RLS remains the enforcement layer for every content read and write.

## Publishing

The dashboard supports Arabic article title, slug, summary, body, and editorial status. Only entries whose status is `published` are returned to public article pages. Verify sources and rights before publishing religious quotations, media, or attributed material.

## Safety boundaries

- Do not add a Supabase service-role key to any `NEXT_PUBLIC_*` variable.
- Do not commit passwords, access tokens, or service secrets.
- The Preview project is separate from the live production site.
- Do not merge `platform-foundation` into `main` without explicit owner approval.
