-- Phase 0: organizations — top of the business hierarchy
-- (Organization -> Client -> Community -> Location -> Scheduled Service -> Service Visit).
-- RLS is enabled here but policies are added in 20260901120005_organizations_policies.sql,
-- once the helper functions that depend on profiles exist. Until that migration runs,
-- this table is enabled-but-policy-less; both migrations are always applied together.

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  status text not null default 'active' check (status in ('active', 'suspended', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.organizations is
  'Top-level tenant. Every other business table is scoped to exactly one organization_id for tenant isolation.';

alter table public.organizations enable row level security;

create trigger organizations_set_updated_at
  before update on public.organizations
  for each row
  execute function public.set_updated_at();
