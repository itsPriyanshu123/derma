# Dermstrata Website - Development Guide

## Project Overview

Modern, responsive website for **Dr. Anu's Dermstrata Aesthetics and Laser Clinic** in Navi Mumbai. Built with Next.js, React, TypeScript, and Tailwind CSS with a green medical theme.

## Key Information

- **Clinic Name**: Dr. Anu's Dermstrata Aesthetics and Laser Clinic
- **Founder**: Dr. Anushri Pangam (BHMS)
- **Location**: Kharghar, Navi Mumbai (2 branches)
- **Phone**: +91 7045 120 092
- **Email**: anupangam7@gmail.com
- **Hours**: 9 AM - 11 PM Daily
- **Rating**: 4.9 stars

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Database**: CMS ready (Supabase/MongoDB optional)

## Project Structure

```
app/
├── page.tsx              # Homepage
├── services/page.tsx     # Services
├── about/page.tsx        # Doctor profile
├── gallery/page.tsx      # Before/after
├── blog/page.tsx         # Blog articles
├── locations/page.tsx    # Clinic locations
├── contact/page.tsx      # Contact form
├── admin/page.tsx        # CMS admin
└── layout.tsx            # Root layout

components/
├── Navbar.tsx
├── Footer.tsx
└── sections/
    ├── Hero.tsx
    ├── Services.tsx
    ├── Testimonials.tsx
    └── CTA.tsx

lib/
└── data.ts              # CMS data

styles/
└── globals.css          # Global styles
```

## Features Implemented

✅ Responsive design (mobile, tablet, desktop)
✅ Green medical theme with Tailwind
✅ 7 main pages + admin dashboard
✅ WhatsApp integration for bookings
✅ Contact form
✅ Gallery with before/after
✅ Blog section with categories
✅ Multiple locations support
✅ Testimonials section
✅ CMS admin panel (basic)
✅ Google Maps ready
✅ SEO optimized meta tags
✅ Hero section with stats
✅ Services showcase
✅ Newsletter signup

## Color Scheme

- **Primary Green**: #22c55e (medical/trust)
- **Variants**: Used for gradients and hover states
- **White**: Clean, professional background
- **Gray**: Text and secondary content

## How to Extend

### Add a New Service
Edit `lib/data.ts` and update `servicesData` array, then restart dev server.

### Add a Blog Post
Add to `blogPostsData` in `lib/data.ts` with:
- Title, excerpt, content
- Author, date, category
- Emoji icon

### Customize Colors
Edit `tailwind.config.ts` primary color palette.

### Connect to Real CMS
1. Set up Supabase or MongoDB
2. Create API routes in `app/api/`
3. Update components to fetch from backend

### Add Email Functionality
1. Choose provider (SendGrid, AWS SES)
2. Create API route for contact form
3. Update `app/contact/page.tsx` to post data

## Admin Dashboard (Supabase CMS)

- URL: `/admin`
- Auth: **Supabase Auth** (email/password). Create the admin user in
  Supabase → Authentication → Users (tick "Auto Confirm User").
- Features: Services, testimonials, blog, appointments, settings — full CRUD.
- Setup: see [`CMS_SETUP.md`](CMS_SETUP.md). SQL schema is in [`supabase/schema.sql`](supabase/schema.sql).

**How content flows**
- Public pages read from Supabase via `lib/content.ts` (with static fallback in the
  same file, so the site still renders if Supabase env vars are missing).
- Admin mutations go through the Supabase browser client, secured by Row Level
  Security (public read + appointment insert; authenticated full access).
- Data pages use `export const dynamic = 'force-dynamic'` so edits appear immediately.

Required env vars (see `.env.example`): `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Deployment

### Vercel (Recommended)
```bash
npm run build  # Test build locally
git push      # Push to GitHub
# Vercel auto-deploys
```

### Environment Variables
Copy `.env.example` to `.env.local` and configure:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Important Links

- **Google Maps**: https://maps.app.goo.gl/nWXcCfytcMvT41Ui9
- **Instagram**: [To be added]
- **Original WP Site**: https://dermstrata.wordpress.com/

## Common Tasks

### Run development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
npm start
```

### Update clinic info
- `components/Footer.tsx` - Phone, email
- `components/Navbar.tsx` - Logo, booking link
- `app/locations/page.tsx` - Addresses
- `lib/data.ts` - Testimonials, services

### Change theme colors
Edit `tailwind.config.ts` primary colors and update `globals.css` gradients

### Deploy to Vercel
Push to GitHub, connect repo to Vercel dashboard

## Next Steps (If Continuing Development)

1. **CMS Integration**: Connect to Supabase or MongoDB for dynamic content
2. **Booking System**: Add calendar-based appointment booking
3. **Email**: Integrate SendGrid for contact form emails
4. **Analytics**: Add Google Analytics and Hotjar
5. **Reviews**: Add Google Reviews integration
6. **Payment**: Add payment gateway for packages/memberships
7. **Mobile App**: Expand to React Native or Flutter
8. **AI**: Add chatbot for customer support

## Code Style

- Use TypeScript (prefer types over any)
- Use functional components with hooks
- Use Tailwind for styling (avoid CSS files)
- Keep components small and reusable
- Add comments for complex logic only
- Name files with lowercase + dashes (e.g., `hero-section.tsx`)

## Performance Tips

- Images: Use Next.js Image component
- API calls: Use React Query or SWR
- State: Keep local when possible
- Code splitting: Next.js handles automatically
- Caching: Configure .next cache correctly

## Troubleshooting

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**Build fails?**
```bash
rm -rf .next
npm install
npm run build
```

**Changes not showing?**
- Clear browser cache
- Restart dev server
- Check if file saved

---

## Quick Reference

| Task | Command |
|------|---------|
| Start dev | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Format | `npm run lint -- --fix` |

---

**Last Updated**: July 7, 2026
**By**: Claude Code
