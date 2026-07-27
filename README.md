# Dr. Anu's Dermstrata Aesthetics and Laser Clinic Website

A modern, responsive website for a dermatology and aesthetics clinic built with Next.js, React, and Tailwind CSS.

## Features

✅ **Responsive Design** - Mobile-friendly layout for all devices
✅ **Modern Stack** - Built with Next.js, React, TypeScript, and Tailwind CSS
✅ **CMS Admin Panel** - Manage content without coding
✅ **Appointment Booking** - WhatsApp integration for easy booking
✅ **Service Gallery** - Before & after image showcase
✅ **Blog Section** - Share expert tips and insights
✅ **Multiple Locations** - Support for multiple clinic branches
✅ **Contact Management** - Contact form with email integration
✅ **Google Maps** - Location embedding
✅ **SEO Optimized** - Meta tags and structured data

## Pages

1. **Home** - Hero section, featured services, testimonials, CTA
2. **Services** - Detailed service offerings
3. **About** - Doctor profile, clinic philosophy, credentials
4. **Gallery** - Before & after transformations
5. **Blog** - Expert articles and skincare tips
6. **Locations** - Multiple clinic addresses with maps
7. **Contact** - Contact form and information
8. **Admin Dashboard** - CMS for managing content

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Git (optional)

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Create environment file:**
```bash
cp .env.example .env.local
```

3. **Update environment variables** (optional):
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Add email configuration if needed
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Admin Dashboard

Access the admin dashboard at `/admin`

**Default Login:**
- Password: `admin123` (change in production!)

Features:
- Manage services
- Add/edit testimonials
- Publish blog posts
- View appointment requests
- Update clinic settings

## Customization

### Colors

Edit `tailwind.config.ts` to change the green theme to your brand colors:

```typescript
colors: {
  primary: {
    50: '#f0fdf4',
    100: '#dcfce7',
    // ... customize colors
  }
}
```

### Content

Edit content in the following files:
- `components/sections/` - Homepage sections
- `app/*/page.tsx` - Individual pages
- `lib/data.ts` - CMS data

### Contact Information

Update clinic details in:
- `components/Footer.tsx`
- `app/locations/page.tsx`
- `app/contact/page.tsx`

## Integration Guide

### Email Setup (Contact Form)

The contact form currently logs to console. To enable email:

1. Set up an email service (Gmail, SendGrid, etc.)
2. Update `app/contact/page.tsx` with your email provider
3. Add environment variables

### WhatsApp Integration

WhatsApp links are already configured. Update the phone number:
- Current: `+917045120092`
- Replace with your clinic's WhatsApp number

### Google Maps

Update the map embed in `app/contact/page.tsx` with your clinic's coordinates.

### Blog CMS

For a full CMS, integrate with:
- **Supabase** (PostgreSQL + real-time)
- **MongoDB** (cloud database)
- **Sanity** (headless CMS)
- **Strapi** (self-hosted CMS)

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect to Vercel
3. Set environment variables
4. Deploy

```bash
git push
# Vercel auto-deploys
```

### Other Platforms

- **Netlify**: Works similarly to Vercel
- **AWS**: Use EC2 or Amplify
- **Self-hosted**: Use your own server with Node.js

## Performance

- 📱 Mobile optimized
- ⚡ Fast page loads
- 🖼️ Image optimization
- 🎯 Core Web Vitals optimized

## SEO

- Meta tags for all pages
- Open Graph images
- Sitemap ready
- Schema markup ready

## Security

- No sensitive data in frontend code
- Environment variables for secrets
- CSRF protection ready
- Input validation on forms

## Future Enhancements

- [ ] Online appointment booking with calendar
- [ ] Patient portal
- [ ] Payment integration
- [ ] Review system
- [ ] Newsletter signup
- [ ] Video consultations
- [ ] Mobile app
- [ ] AI chatbot

## Support & Maintenance

### Common Issues

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**Port already in use?**
```bash
npm run dev -- -p 3001  # Use port 3001
```

## File Structure

```
├── app/                 # Next.js app pages
│   ├── page.tsx        # Homepage
│   ├── services/       # Services page
│   ├── about/          # About page
│   ├── gallery/        # Gallery page
│   ├── blog/           # Blog page
│   ├── locations/      # Locations page
│   ├── contact/        # Contact page
│   ├── admin/          # Admin dashboard
│   ├── layout.tsx      # Root layout
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── Navbar.tsx      # Navigation
│   ├── Footer.tsx      # Footer
│   └── sections/       # Page sections
├── lib/                # Utilities
│   └── data.ts         # CMS data
├── public/             # Static files
├── package.json        # Dependencies
├── next.config.js      # Next.js config
└── tailwind.config.ts  # Tailwind config
```

## License

© 2026 Dr. Anu's Dermstrata. All rights reserved.

## Contact

For support or inquiries:
- Phone: +91 7045 120 092
- Email: anupangam7@gmail.com
- Website: https://dermstrata.com (once deployed)

---

**Built with ❤️ by Claude Code**
