-- ============================================================
-- 001_setup.sql — initial schema for Aux Portes d'Avèze
-- ============================================================

-- pgcrypto for bcrypt
create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- admin_users
-- ------------------------------------------------------------
create table if not exists admin_users (
  id            serial primary key,
  username      text not null unique,
  password_hash text not null,
  created_at    timestamptz not null default now()
);

alter table admin_users enable row level security;
-- No anon select — credentials are only accessed via the RPC below

-- Seed florence
insert into admin_users (username, password_hash)
values (
  'florence&xavier',
  crypt('Roxie@1970!', gen_salt('bf', 10))
)
on conflict (username) do nothing;

-- RPC: verify_admin_credentials
-- Returns true if username matches and password hashes correctly.
-- SECURITY DEFINER so anon role can call it without reading the table directly.
create or replace function verify_admin_credentials(
  p_username text,
  p_password text
) returns boolean
  language sql
  security definer
  stable
as $$
  select exists (
    select 1 from admin_users
    where username      = p_username
      and password_hash = crypt(p_password, password_hash)
  );
$$;

-- Allow the anon role to call the function
grant execute on function verify_admin_credentials(text, text) to anon;

-- ------------------------------------------------------------
-- settings  (key/value store: seasons, rules, …)
-- ------------------------------------------------------------
create table if not exists settings (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);

alter table settings enable row level security;

-- Anon can read and upsert settings (admin writes seasons/rules)
create policy "anon_read_settings"  on settings for select using (true);
create policy "anon_write_settings" on settings for insert with check (true);
create policy "anon_update_settings" on settings for update using (true);

-- ------------------------------------------------------------
-- reservations
-- (table already exists in Supabase — shown here for reference)
-- ------------------------------------------------------------
-- create table if not exists reservations (
--   id             uuid primary key default gen_random_uuid(),
--   created_at     timestamptz not null default now(),
--   first_name     text,
--   last_name      text,
--   email          text,
--   phone          text,
--   checkin        date,
--   nights         int,
--   guests         int,
--   rooms          text[],
--   message        text,
--   status         text not null default 'pending',
--   total_estimate numeric
-- );

-- ------------------------------------------------------------
-- pricing
-- (table already exists — reference only)
-- ------------------------------------------------------------
-- create table if not exists pricing (
--   room_id  text primary key,
--   weekday  numeric not null,
--   weekend  numeric not null
-- );

-- ------------------------------------------------------------
-- blocked_dates
-- (table already exists — reference only)
-- ------------------------------------------------------------
-- create table if not exists blocked_dates (
--   id       serial primary key,
--   date     date not null,
--   room_id  text not null,
--   note     text,
--   unique (date, room_id)
-- );
