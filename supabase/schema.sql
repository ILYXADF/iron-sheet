-- Iron Sheet Supabase Schema
-- Run this in your Supabase SQL Editor to enable cross-device 1RM, session, and block progress sync.

create table if not exists public.user_one_rms (
  user_id uuid not null references auth.users (id) on delete cascade,
  lift_key text not null,
  value_kg numeric not null check (value_kg >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, lift_key)
);

alter table public.user_one_rms enable row level security;

drop policy if exists "Users can manage their own 1RMs" on public.user_one_rms;
create policy "Users can manage their own 1RMs"
  on public.user_one_rms
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.completed_rows (
  user_id uuid not null references auth.users (id) on delete cascade,
  program_slug text not null,
  row_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, program_slug, row_id)
);

alter table public.completed_rows enable row level security;

drop policy if exists "Users can manage their own completed rows" on public.completed_rows;
create policy "Users can manage their own completed rows"
  on public.completed_rows
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.program_runs (
  id text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  program_slug text not null,
  program_name text not null,
  discipline text not null,
  unit text not null,
  duration_weeks integer not null,
  include_peak boolean not null default false,
  completion_rate numeric not null default 0,
  start_one_rms jsonb not null default '{}'::jsonb,
  end_one_rms jsonb not null default '{}'::jsonb,
  percent_gain_per_block numeric not null default 0,
  total_added_load numeric not null default 0,
  notes text,
  completed_at timestamptz not null default now(),
  primary key (user_id, id)
);

alter table public.program_runs enable row level security;

drop policy if exists "Users can manage their own program runs" on public.program_runs;
create policy "Users can manage their own program runs"
  on public.program_runs
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
