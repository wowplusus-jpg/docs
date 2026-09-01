-- Phase 0: organizations RLS policies.

create policy organizations_select_own
  on public.organizations
  for select
  to authenticated
  using (id = public.current_organization_id());

create policy organizations_update_owner
  on public.organizations
  for update
  to authenticated
  using (id = public.current_organization_id() and public.is_owner())
  with check (id = public.current_organization_id() and public.is_owner());

-- No client-side insert/delete policy: organizations are provisioned via the
-- service role during account setup, never by an authenticated end user.
