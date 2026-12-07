create extension if not exists "pgcrypto";

create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists ideas (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  title text not null,
  readme text not null default '',
  created_at timestamptz not null default now()
);

-- Tables are only accessed from the server with the service role key.
-- Enabling RLS with no policies blocks all access from the public anon key.
alter table accounts enable row level security;
alter table ideas enable row level security;
