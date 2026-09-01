-- Phase 0: auto-provision a profile row when an auth.users row is created.
--
-- There is no public self-signup for this product: new accounts are created
-- server-side (service role) via supabase.auth.admin.inviteUserByEmail /
-- createUser, with organization_id, role and display_name passed in
-- raw_user_meta_data. This trigger fails loudly if that metadata is missing
-- rather than silently defaulting a user into the wrong organization.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_organization_id uuid;
  v_role public.user_role;
  v_display_name text;
begin
  v_organization_id := (new.raw_user_meta_data ->> 'organization_id')::uuid;
  v_role := coalesce((new.raw_user_meta_data ->> 'role')::public.user_role, 'contractor');
  v_display_name := coalesce(new.raw_user_meta_data ->> 'display_name', new.email);

  if v_organization_id is null then
    raise exception 'organization_id is required in raw_user_meta_data to provision a WOW profile for user %', new.id;
  end if;

  insert into public.profiles (id, organization_id, role, display_name, email)
  values (new.id, v_organization_id, v_role, v_display_name, new.email);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
