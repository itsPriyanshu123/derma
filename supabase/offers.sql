-- ============================================================
--  Offers / Promotions (managed from the admin, shown in the app)
--  Run in Supabase → SQL Editor. Safe to re-run.
-- ============================================================

create table if not exists offers (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text not null default '',
  discount    text not null default '',     -- e.g. "20% OFF", "Free consultation"
  image       text not null default '',
  valid_until date,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create index if not exists offers_created_idx on offers (created_at desc);

alter table offers enable row level security;

-- Public (app) can read offers.
drop policy if exists "public read offers" on offers;
create policy "public read offers" on offers for select using (true);

-- Admin (authenticated) manages offers.
drop policy if exists "auth manage offers" on offers;
create policy "auth manage offers" on offers for all to authenticated using (true) with check (true);
