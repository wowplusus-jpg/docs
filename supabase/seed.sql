-- Local development seed data. Never run against production.
-- Profiles are intentionally NOT seeded here: they require a matching
-- auth.users row, which must be created via the Supabase Auth admin API
-- (see docs/SECURITY.md "Local development") so passwords are hashed
-- correctly.

insert into public.organizations (id, name, slug, status)
values ('00000000-0000-0000-0000-000000000001', 'WOW Janitorial (Dev)', 'wow-janitorial-dev', 'active')
on conflict (id) do nothing;
