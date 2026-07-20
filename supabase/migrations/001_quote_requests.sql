-- Migration 001: Quote request storage
-- Run this in the Supabase SQL Editor (Project > SQL Editor > New query > Run).
-- Wait for "Success" before considering this applied.

create table if not exists quote_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  service text not null,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now(),
  request_ip text
);

create index if not exists idx_quote_requests_created on quote_requests (created_at desc);

-- This app only ever talks to Supabase from server-side code using the
-- service_role key, never the anon key from the browser. RLS is enabled
-- as defense-in-depth: no policies are created for anon/authenticated,
-- so PostgREST refuses all direct access by default.
alter table quote_requests enable row level security;
