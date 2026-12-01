-- Read-only copy of the main database's public.finances table.
-- Rows are written only by the sync script, never by the app.
create table public.finances (
  finance_id integer primary key,
  source_user_id bigint,
  type text not null check (type in ('income', 'expense', 'dues')),
  amount numeric(10,2) not null check (amount > 0),
  synced_at timestamptz not null default now()
);

-- Approved executives: the only logins allowed to read finances.
create table public.executive_memberships (
  user_id uuid primary key references auth.users(id) on delete cascade,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.finances enable row level security;
alter table public.executive_memberships enable row level security;

-- Helper: is the caller an active executive?
create function public.is_executive()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.executive_memberships m
    where m.user_id = (select auth.uid()) and m.is_active
  )
$$;
revoke all on function public.is_executive() from public, anon;
grant execute on function public.is_executive() to authenticated;

-- Remove privileges nobody should have
revoke all on public.finances, public.executive_memberships from anon;
revoke insert, update, delete on public.finances from authenticated;
revoke insert, update, delete on public.executive_memberships from authenticated;

-- Executives can read finances
create policy finances_select_executive on public.finances
  for select to authenticated
  using ((select public.is_executive()));

-- Everyone sees only their own membership row
create policy exec_select_own on public.executive_memberships
  for select to authenticated
  using (user_id = (select auth.uid()));