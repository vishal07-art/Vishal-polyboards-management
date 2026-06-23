-- ============================================================================
--  Vishal Polyboards — Supabase schema
--  Run ONCE: Supabase Dashboard → SQL Editor → New query → paste all → Run.
--  Safe to re-run (uses IF NOT EXISTS / DROP POLICY IF EXISTS).
-- ============================================================================

-- 1) TABLES ------------------------------------------------------------------
-- Mixed-case columns (empId, materialId, ...) are quoted so they exactly match
-- the keys the app sends. Numbers use double precision so they come back to JS
-- as numbers (not strings). Dates are stored as text (YYYY-MM-DD).

create table if not exists public.employees (
  id text primary key,
  name text,
  phone text,
  role text,
  rate double precision,
  address text,
  created_at timestamptz default now()
);

create table if not exists public.attendance (
  id text primary key,
  "empId" text,
  date text,
  hours double precision,
  status text,
  note text,
  created_at timestamptz default now()
);

create table if not exists public.production (
  id text primary key,
  date text,
  product text,
  qty double precision,
  unit text,
  shift text,
  note text,
  created_at timestamptz default now()
);

create table if not exists public.materials (
  id text primary key,
  name text,
  unit text,
  stock double precision,
  reorder double precision,
  costpu double precision,
  created_at timestamptz default now()
);

create table if not exists public.purchases (
  id text primary key,
  date text,
  supplier text,
  billno text,
  "materialId" text,
  qty double precision,
  rate double precision,
  amount double precision,
  paid text,
  note text,
  created_at timestamptz default now()
);

create table if not exists public.customers (
  id text primary key,
  name text,
  phone text,
  gst text,
  address text,
  credit double precision,
  created_at timestamptz default now()
);

create table if not exists public.invoices (
  id text primary key,
  date text,
  invno text,
  "customerId" text,
  product text,
  qty double precision,
  unit text,
  rate double precision,
  extra double precision,
  amount double precision,
  note text,
  created_at timestamptz default now()
);

create table if not exists public.payments (
  id text primary key,
  date text,
  "customerId" text,
  "invoiceId" text,
  amount double precision,
  mode text,
  ref text,
  note text,
  created_at timestamptz default now()
);

-- 2) ROW LEVEL SECURITY ------------------------------------------------------
-- Only signed-in (authenticated) users can read/write. Anonymous visitors get
-- nothing, even though they hold the publishable key.

alter table public.employees  enable row level security;
alter table public.attendance enable row level security;
alter table public.production enable row level security;
alter table public.materials  enable row level security;
alter table public.purchases  enable row level security;
alter table public.customers  enable row level security;
alter table public.invoices   enable row level security;
alter table public.payments   enable row level security;

drop policy if exists "authenticated full access" on public.employees;
drop policy if exists "authenticated full access" on public.attendance;
drop policy if exists "authenticated full access" on public.production;
drop policy if exists "authenticated full access" on public.materials;
drop policy if exists "authenticated full access" on public.purchases;
drop policy if exists "authenticated full access" on public.customers;
drop policy if exists "authenticated full access" on public.invoices;
drop policy if exists "authenticated full access" on public.payments;

create policy "authenticated full access" on public.employees  for all to authenticated using (true) with check (true);
create policy "authenticated full access" on public.attendance for all to authenticated using (true) with check (true);
create policy "authenticated full access" on public.production for all to authenticated using (true) with check (true);
create policy "authenticated full access" on public.materials  for all to authenticated using (true) with check (true);
create policy "authenticated full access" on public.purchases  for all to authenticated using (true) with check (true);
create policy "authenticated full access" on public.customers  for all to authenticated using (true) with check (true);
create policy "authenticated full access" on public.invoices   for all to authenticated using (true) with check (true);
create policy "authenticated full access" on public.payments   for all to authenticated using (true) with check (true);

-- 3) Tell PostgREST to pick up the new tables immediately.
notify pgrst, 'reload schema';
