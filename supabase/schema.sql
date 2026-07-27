-- ============================================================
--  Dermstrata CMS — Supabase schema
--  Run this in the Supabase dashboard → SQL Editor → New query.
--  Safe to re-run (uses IF NOT EXISTS / idempotent policies).
-- ============================================================

-- ---------- Tables ----------

create table if not exists services (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text not null default '',
  icon        text not null default 'sparkles',
  image       text not null default '',
  treatments  text[] not null default '{}',
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists testimonials (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  role       text not null default 'Patient',
  text       text not null,
  rating     int  not null default 5,
  created_at timestamptz not null default now()
);

create table if not exists blog_posts (
  id             uuid primary key default gen_random_uuid(),
  title          text not null,
  excerpt        text not null default '',
  content        text not null default '',
  author         text not null default 'Dr. Anushri Pangam',
  category       text not null default 'Skin Care',
  image          text not null default '',
  published      boolean not null default true,
  published_date date not null default current_date,
  created_at     timestamptz not null default now()
);

create table if not exists appointments (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null default '',
  phone      text not null default '',
  subject    text not null default '',
  message    text not null default '',
  status     text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists settings (
  id          int primary key default 1,
  clinic_name text not null default '',
  phone       text not null default '',
  email       text not null default '',
  address     text not null default '',
  hours       text not null default '',
  constraint settings_singleton check (id = 1)
);

-- ---------- Row Level Security ----------

alter table services     enable row level security;
alter table testimonials enable row level security;
alter table blog_posts   enable row level security;
alter table appointments enable row level security;
alter table settings     enable row level security;

-- Public (anon) READ for site content
drop policy if exists "public read services" on services;
create policy "public read services" on services for select using (true);

drop policy if exists "public read testimonials" on testimonials;
create policy "public read testimonials" on testimonials for select using (true);

drop policy if exists "public read blog" on blog_posts;
create policy "public read blog" on blog_posts for select using (true);

drop policy if exists "public read settings" on settings;
create policy "public read settings" on settings for select using (true);

-- Public can SUBMIT appointments (contact form) but NOT read them
drop policy if exists "public insert appointments" on appointments;
create policy "public insert appointments" on appointments for insert with check (true);

-- Authenticated admin: full management
drop policy if exists "auth manage services" on services;
create policy "auth manage services" on services for all to authenticated using (true) with check (true);

drop policy if exists "auth manage testimonials" on testimonials;
create policy "auth manage testimonials" on testimonials for all to authenticated using (true) with check (true);

drop policy if exists "auth manage blog" on blog_posts;
create policy "auth manage blog" on blog_posts for all to authenticated using (true) with check (true);

drop policy if exists "auth manage appointments" on appointments;
create policy "auth manage appointments" on appointments for all to authenticated using (true) with check (true);

drop policy if exists "auth manage settings" on settings;
create policy "auth manage settings" on settings for all to authenticated using (true) with check (true);

-- ---------- Seed data (only if empty) ----------

insert into services (title, description, icon, image, treatments, sort_order)
select * from (values
  ('Skin Care',
   'Comprehensive dermatological care for all skin types and concerns, from stubborn acne to long-term skin health.',
   'heart',
   'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
   array['Acne treatment','Psoriasis management','Eczema treatment','Skin rejuvenation','Anti-aging treatments'],
   1),
  ('Aesthetics & Anti-Aging',
   'Advanced aesthetic procedures for natural-looking facial rejuvenation and a radiant, youthful glow.',
   'sparkles',
   'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
   array['Anti-wrinkle injections','Dermal fillers','PRP therapy','Skin threading','Chemical peels'],
   2),
  ('Laser Treatments',
   'State-of-the-art laser technology delivering precise, comfortable results for a range of skin conditions.',
   'zap',
   'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80',
   array['Laser hair removal','Tattoo removal','Acne scars treatment','Skin resurfacing','Pigmentation treatment'],
   3),
  ('Trichology & Hair',
   'Advanced hair care and restoration solutions to combat hair loss and restore your confidence.',
   'scissors',
   'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80',
   array['Hair transplant','Hair loss treatment','Scalp treatment','Hair rejuvenation','PRP for hair'],
   4)
) as v(title, description, icon, image, treatments, sort_order)
where not exists (select 1 from services);

insert into testimonials (name, role, text, rating)
select * from (values
  ('Priya Sharma','Skin Care Patient','Dr. Anu is amazing! My skin has never looked better. Highly professional and genuinely caring throughout my treatment.',5),
  ('Rajesh Patel','Laser Treatment','Outstanding results from the laser treatment. The staff is friendly and the clinic is spotlessly clean and modern.',5),
  ('Anjali Verma','Aesthetics Patient','Best aesthetic clinic in Navi Mumbai. Dr. Anu explains everything clearly before treatment — I felt safe the whole time.',5),
  ('Vikram Singh','Hair Restoration','Got my hair transplant done here and the results exceeded my expectations. Truly life-changing. Highly recommend!',5)
) as v(name, role, text, rating)
where not exists (select 1 from testimonials);

insert into blog_posts (title, excerpt, content, category, image, published_date)
select * from (values
  ('Ultimate Guide to Acne Treatment','Learn about the latest acne treatment options and how to choose the right one for your skin type.','Full content coming soon...','Skin Care','https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80','2026-07-05'::date),
  ('Anti-Aging Treatments Explained','Discover the most effective anti-aging procedures and why they work to keep your skin youthful.','Full content coming soon...','Aesthetics','https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80','2026-07-01'::date),
  ('Laser Hair Removal: Everything You Need to Know','Get answers to common questions about laser hair removal and what to expect during the process.','Full content coming soon...','Laser','https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80','2026-06-28'::date),
  ('Hair Loss Solutions: From Treatment to Transplant','Explore different approaches to treating hair loss and regaining your confidence.','Full content coming soon...','Hair','https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80','2026-06-24'::date),
  ('PRP Therapy: The Natural Way to Rejuvenate','Learn how platelet-rich plasma therapy harnesses your body''s healing power for skin and hair.','Full content coming soon...','Aesthetics','https://images.unsplash.com/photo-1608501078713-8e445a709b39?auto=format&fit=crop&w=800&q=80','2026-06-20'::date),
  ('Skincare Routine for Different Seasons','Adjust your skincare routine based on the season to maintain healthy, glowing skin year-round.','Full content coming soon...','Skin Care','https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80','2026-06-16'::date)
) as v(title, excerpt, content, category, image, published_date)
where not exists (select 1 from blog_posts);

insert into settings (id, clinic_name, phone, email, address, hours)
select 1,
       'Dr. Anu''s Dermstrata Aesthetics and Laser Clinic',
       '+91 7045 120 092',
       'anupangam7@gmail.com',
       'Shop 13, Gokul Dham Society, Sector 35-I, Kharghar, Navi Mumbai 410210',
       'Monday - Sunday, 9:00 AM - 11:00 PM'
where not exists (select 1 from settings);
