create extension if not exists pgcrypto;

create table if not exists public.families (
  id uuid primary key default gen_random_uuid(),
  nickname text not null unique,
  pin_hash text not null,
  child_nickname text not null default '',
  policy_version text not null,
  voice_consent boolean not null default false,
  consent_accepted_at timestamptz not null default now(),
  auth_user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.family_sessions (
  token_hash text primary key,
  family_id uuid not null references public.families(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists public.practice_results (
  id bigint generated always as identity primary key,
  family_id uuid not null references public.families(id) on delete cascade,
  session_id text not null,
  module text not null,
  question_id text not null,
  answer text not null,
  correct boolean not null,
  created_at timestamptz not null default now()
);

create index if not exists practice_results_family_created_idx
  on public.practice_results (family_id, created_at desc);

create table if not exists public.family_rewards (
  family_id uuid primary key references public.families(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists family_sessions_family_idx
  on public.family_sessions (family_id);

alter table public.families enable row level security;
alter table public.family_sessions enable row level security;
alter table public.practice_results enable row level security;
alter table public.family_rewards enable row level security;

revoke all on public.families from anon, authenticated;
revoke all on public.family_sessions from anon, authenticated;
revoke all on public.practice_results from anon, authenticated;
revoke all on public.family_rewards from anon, authenticated;
