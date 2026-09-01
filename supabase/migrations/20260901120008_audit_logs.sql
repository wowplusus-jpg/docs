-- Phase 0: audit_logs — append-only. BUSINESS_RULES §10 "Historical integrity
-- is mandatory": clock data, service records, assignments, billing,
-- compensation and audit-relevant changes must never be silently overwritten.
-- This table itself must never be overwritten either, so UPDATE/DELETE are
-- blocked unconditionally (no policy grants them, and a trigger raises even
-- for the service role, which owns the table and would otherwise bypass RLS).

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete restrict,
  actor_user_id uuid references auth.users (id) on delete set null,
  action text not null,
  entity_table text not null,
  entity_id uuid,
  previous_value jsonb,
  new_value jsonb,
  reason text,
  created_at timestamptz not null default now()
);

comment on table public.audit_logs is
  'Append-only audit trail: clock adjustments, service/task corrections, compensation and billing changes, credential views, schedule/assignment changes. See MASTER_PROJECT_INSTRUCTIONS "AUDIT LOG".';

create index if not exists audit_logs_organization_id_idx on public.audit_logs (organization_id);
create index if not exists audit_logs_entity_idx on public.audit_logs (entity_table, entity_id);
create index if not exists audit_logs_created_at_idx on public.audit_logs (created_at);

alter table public.audit_logs enable row level security;

create policy audit_logs_select_org_managers
  on public.audit_logs
  for select
  to authenticated
  using (organization_id = public.current_organization_id() and public.is_owner_or_manager());

create policy audit_logs_insert_own_org
  on public.audit_logs
  for insert
  to authenticated
  with check (
    organization_id = public.current_organization_id()
    and actor_user_id = auth.uid()
  );

-- Deliberately no UPDATE or DELETE policy: RLS default-denies both for every
-- role, including service_role callers that go through PostgREST. Belt and
-- suspenders against direct SQL/service-role misuse too:
create or replace function public.reject_audit_log_mutation()
returns trigger
language plpgsql
as $$
begin
  raise exception 'audit_logs is append-only: % is not permitted', tg_op;
end;
$$;

create trigger audit_logs_block_update
  before update on public.audit_logs
  for each row
  execute function public.reject_audit_log_mutation();

create trigger audit_logs_block_delete
  before delete on public.audit_logs
  for each row
  execute function public.reject_audit_log_mutation();
