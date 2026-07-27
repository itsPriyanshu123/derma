# Dermstrata CMS — Setup Guide

This site has a real, database-backed CMS powered by **Supabase**. Once configured,
the `/admin` dashboard lets you manage Services, Testimonials, Blog posts, Appointment
requests, and clinic Settings — and the public site reads that content live.

If Supabase is **not** configured, the site still works using built-in fallback content,
but the admin panel shows a "not configured" screen.

---

## 1. Create a Supabase project

1. Go to <https://supabase.com> and sign in (free tier is fine).
2. Click **New project**. Give it a name (e.g. `dermstrata`) and a database password.
3. Wait ~2 minutes for it to provision.

## 2. Create the database tables

1. In your project, open **SQL Editor → New query**.
2. Open the file [`supabase/schema.sql`](supabase/schema.sql) from this repo, copy its
   entire contents, paste into the editor, and click **Run**.
3. This creates all tables, security policies, and seeds them with the current site
   content. (It's safe to run more than once.)

## 3. Get your API keys

1. Go to **Project Settings → API**.
2. Copy the **Project URL** and the **`anon` `public` key**.

## 4. Add environment variables

**Local development** — create a file named `.env.local` in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

**On Vercel** — go to your project → **Settings → Environment Variables**, add the same
two variables, then **redeploy** (Deployments → ⋯ → Redeploy). Environment variables
prefixed with `NEXT_PUBLIC_` are baked in at build time, so a redeploy is required.

## 5. Create the admin login

1. In Supabase, go to **Authentication → Users → Add user**.
2. Enter the admin **email** and **password**.
3. ✅ Tick **Auto Confirm User** (so the account can log in immediately).

## 6. Log in

Visit `/admin` on your site, sign in with the email/password from step 5, and you're in.

---

## What you can manage

| Tab | What it does |
|-----|--------------|
| **Overview** | Live counts + quick links |
| **Services** | Add/edit/delete services shown on the homepage & Services page |
| **Testimonials** | Add/edit/delete patient reviews shown on the homepage |
| **Blog** | Write/edit/delete/unpublish articles shown on the Blog page |
| **Appointments** | View & triage contact-form submissions (status: new → contacted → scheduled → done) |
| **Settings** | Clinic name, phone, email, address, hours |

Changes appear on the public site immediately (pages are rendered per-request).

## Images

Service and blog images use **URLs** (e.g. from Unsplash or your own hosting). Paste any
image URL into the "Image URL" field. To upload your own photos, you can use Supabase
**Storage** and paste the public URL, or any image host.

> Note: The image host must be allowed in [`next.config.js`](next.config.js). `images.unsplash.com`
> is already allowed. Add other hostnames under `images.remotePatterns` if needed.

## Security notes

- The `anon` key is **safe to expose** — it's designed for browsers. Access is controlled
  by Row Level Security (RLS): the public can only *read* content and *submit* appointments;
  only authenticated admins can create/edit/delete.
- Appointment requests are **not** publicly readable — only logged-in admins can see them.
- Never commit `.env.local`. It's already covered by `.gitignore`.
