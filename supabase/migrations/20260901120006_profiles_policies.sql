-- Phase 0: profiles RLS policies.
-- Contractors must not see other contractors' financial/PII beyond what the
-- app chooses to expose; this policy governs row visibility only, the app
-- layer additionally narrows columns per MASTER_PROJECT_INSTRUCTIONS "USER ROLES".

create policy profiles_select_self
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid());

create policy profiles_select_org_managers
  on public.profiles
  for select
  to authenticated
  using (organization_id = public.current_organization_id() and public.is_owner_or_manager());

create policy profiles_update_self_limited
  on public.profiles
  for update
  to authenticated
  using (id = auth.uid())
  with check (
    id = auth.uid()
    -- role/organization_id changes are excluded from self-service updates;
    -- enforced at the application layer (server action / edge function using
    -- the service role) rather than duplicated here as column-level RLS,
    -- which Postgres RLS cannot express directly.
  );

create policy profiles_update_org_managers
  on public.profiles
  for update
  to authenticated
  using (organization_id = public.current_organization_id() and public.is_owner_or_manager())
  with check (organization_id = public.current_organization_id() and public.is_owner_or_manager());

-- No client-side insert/delete policy: profile rows are created exclusively
-- by the handle_new_user trigger (service-role context) and never deleted
-- (status is set to 'suspended' instead — historical integrity).
