-- ============================================================
--  Skin Diagnosis Assessments (from the Android app)
--  Run in Supabase → SQL Editor. Safe to re-run.
-- ============================================================

create table if not exists skin_assessments (
  id              uuid primary key default gen_random_uuid(),
  user_id         text,                 -- persistent per-device/session id from the app
  name            text not null,
  phone           text not null default '',
  email           text not null default '',
  age             text,
  gender          text,
  primary_concern text,
  skin_type       text,
  duration        text,
  severity_self   text,                 -- how severe the user feels it is
  occasion        text,                 -- e.g. Wedding / Marriage, Special event
  current_care    text,
  answers         jsonb not null default '{}'::jsonb,
  -- Filled in by the doctor via the admin panel:
  severity        text,                 -- Mild | Moderate | Severe | Critical
  recommendation  text,                 -- course of action (HydraFacial, OxyGeneo, Laser, ...)
  status          text not null default 'new',  -- new | reviewed | contacted | scheduled
  created_at      timestamptz not null default now()
);

create index if not exists skin_assessments_created_idx on skin_assessments (created_at desc);
create index if not exists skin_assessments_user_idx on skin_assessments (user_id);

alter table skin_assessments enable row level security;

-- App users (anon) can submit assessments, but cannot read others' data.
drop policy if exists "public insert assessments" on skin_assessments;
create policy "public insert assessments" on skin_assessments for insert with check (true);

-- The doctor (authenticated admin) can view / grade / manage everything.
drop policy if exists "auth manage assessments" on skin_assessments;
create policy "auth manage assessments" on skin_assessments for all to authenticated using (true) with check (true);
