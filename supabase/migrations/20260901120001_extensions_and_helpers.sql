-- Phase 0: extensions + generic helpers shared by every future migration.

create extension if not exists "pgcrypto";

-- Generic updated_at maintenance trigger, reused by every table going forward.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

comment on function public.set_updated_at() is
  'Generic BEFORE UPDATE trigger: stamps updated_at = now(). Attach to every mutable table.';
