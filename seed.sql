-- Sample loan applications from libs/data/applications.sample.json for the local stack.
-- Seeds run without a signed-in user, so auth.uid() is null and owner_id is set
-- explicitly. Rows are added for every user that already exists: create or sign in
-- as a user first, then run `aws amplifygen3 local backend seed`.
-- Re-running is safe: rows that already exist for a user, including any recorded
-- decision, are left untouched.

insert into public.loan_applications (owner_id, reference, status, applicant, amount)
select u.id, v.reference, v.status, v.applicant, v.amount
from auth."user" u
cross join (values
  ('M-104', 'Pending', 'Jo Patel', 400),
  ('Z-103', 'Pending', 'Sam Lee', 18000),
  ('C-218', 'Pending', 'Sam Lee', 7500),
  ('B-102', 'Approved', 'Lee Chen', 3000),
  ('A-105', 'Pending', 'Alex Chen', 500)
) as v (reference, status, applicant, amount)
on conflict (owner_id, reference) do nothing;

-- 100 additional pending applications so pagination spans many pages.
insert into public.loan_applications (owner_id, reference, status, applicant, amount)
select
  u.id,
  'G-' || lpad(g.n::text, 3, '0'),
  'Pending',
  (array['Jo Patel', 'Sam Lee', 'Alex Chen', 'Lee Chen', 'Ada Bell'])[1 + (g.n % 5)],
  g.n * 250
from auth."user" u
cross join generate_series(1, 100) as g (n)
on conflict (owner_id, reference) do nothing;
