create extension if not exists citext;

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email citext unique not null,
  skill_level text null,
  source text not null default 'landing_page',
  created_at timestamptz not null default now()
);

alter table public.waitlist_signups enable row level security;

create index if not exists waitlist_signups_created_at_idx
  on public.waitlist_signups (created_at desc);
