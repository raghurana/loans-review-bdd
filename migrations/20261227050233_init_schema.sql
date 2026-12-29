create table public.loan_applications (
  owner_id text not null default auth.uid(),
  reference text not null,
  status text not null,
  applicant text not null,
  amount numeric not null,
  primary key (owner_id, reference)
);

alter table public.loan_applications enable row level security;

create policy loan_applications_select_own on public.loan_applications
  for select to authenticated
  using ((select auth.uid()) = owner_id);

create policy loan_applications_insert_own on public.loan_applications
  for insert to authenticated
  with check ((select auth.uid()) = owner_id);

create policy loan_applications_update_own on public.loan_applications
  for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy loan_applications_delete_own on public.loan_applications
  for delete to authenticated
  using ((select auth.uid()) = owner_id);

revoke all on public.loan_applications from public, anon, authenticated;
grant select, insert, update, delete on public.loan_applications to authenticated;
