-- Basirah: run this ONCE in Supabase (SQL Editor -> New query -> paste -> Run).
create table if not exists public.kv (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
create index if not exists kv_key_pattern on public.kv (key text_pattern_ops);
-- nobody can reach the table from the internet; only the back office (service key) can
alter table public.kv enable row level security;

-- private box for receipts, voice answers, pictures and report PDFs
insert into storage.buckets (id, name, public) values ('basirah', 'basirah', false) on conflict (id) do nothing;

-- send log: every WhatsApp or email sent to a client (added December 2026; safe to run again)
create table if not exists public.send_log (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  submission_id text not null,            -- the order code, e.g. BSR-AB12C
  client_name text,
  channel text not null,                  -- whatsapp | email | copy | share
  kind text,                              -- which message: report, received, review, custom ...
  recipient text,                         -- the number or email address
  status text not null,                   -- opened | confirmed | sent | failed
  detail text                             -- why it failed, or how many emails are left today
);
create index if not exists send_log_by_order on public.send_log (submission_id, created_at desc);
-- like kv: nobody can reach it from the internet; only the back office (service key) can
alter table public.send_log enable row level security;
