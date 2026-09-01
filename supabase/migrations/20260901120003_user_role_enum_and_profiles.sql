-- Phase 0: application roles + profiles.
-- A "profile" is the application account. A contractor *business entity*
-- (packages/types ContractorId) is a separate table added in Phase 1 —
-- a contractor may exist with no login, and a manager may have a login
-- without being a contractor (MASTER_PROJECT_INSTRUCTIONS "CONTRACTORS").

create type public.user_role as enum ('owner', 'manager', 'contractor', 'client_portal');

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  organization_id uuid not null references public.organizations (id) on delete restrict,
  role public.user_role not null default 'contractor',
  display_name text not null,
  email text not null,
  phone text,
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is
  'Application user account. Distinct from the contractors table (Phase 1): a contractor business record may have no login, and a profile may exist without being a contractor.';

create index if not exists profiles_organization_id_idx on public.profiles (organization_id);
create index if not exists profiles_role_idx on public.profiles (role);

alter table public.profiles enable row level security;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();
