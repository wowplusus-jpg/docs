-- Phase 0: org-isolation helper functions used by every RLS policy from here
-- forward (Phase 1+ tables all filter on organization_id = public.current_organization_id()).
--
-- SECURITY DEFINER + fixed search_path so these can read public.profiles even
-- though profiles itself is RLS-protected (otherwise every policy that calls
-- these functions would recurse into itself). Marked STABLE for planner
-- caching within a single statement.

create or replace function public.current_organization_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select organization_id
  from public.profiles
  where id = auth.uid();
$$;

create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.profiles
  where id = auth.uid();
$$;

create or replace function public.is_owner_or_manager()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() in ('owner', 'manager'), false);
$$;

create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() = 'owner', false);
$$;

comment on function public.current_organization_id() is
  'The calling user''s organization_id, per BUSINESS_RULES: no cross-organization data access. Used as the tenant filter in every table''s RLS policies.';
