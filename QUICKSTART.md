# Quick Start Guide

Get the Dermstrata website running in 5 minutes!

## 1. Install Dependencies
```bash
npm install
```

## 2. Run Development Server
```bash
npm run dev
```

## 3. Open in Browser
Visit: **http://localhost:3000**

## 4. Explore

| URL | What to See |
|-----|-----------|
| http://localhost:3000 | Homepage with hero, services, testimonials |
| http://localhost:3000/services | Detailed service listings |
| http://localhost:3000/about | Doctor profile & credentials |
| http://localhost:3000/gallery | Before & after gallery |
| http://localhost:3000/blog | Blog articles & tips |
| http://localhost:3000/locations | Clinic addresses & maps |
| http://localhost:3000/contact | Contact form & info |
| http://localhost:3000/admin | CMS Dashboard (password: admin123) |

## 5. Make Changes

Edit any file and see changes instantly:
- Pages: `app/*/page.tsx`
- Components: `components/*.tsx`
- Styles: `tailwind.config.ts` or `app/globals.css`
- Content: `lib/data.ts`

## 6. Build for Production
```bash
npm run build
npm start
```

## Common Tasks

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    600: '#your-color'  // Change green to your color
  }
}
```

### Update Clinic Info
- Edit `lib/data.ts` for services/testimonials
- Edit `components/Footer.tsx` for contact info
- Edit `app/locations/page.tsx` for addresses

### Deploy to Vercel
```bash
git push  # Push to GitHub
# Vercel auto-deploys
```

## Need Help?

- **Development**: See `CLAUDE.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Full Setup**: See `README.md`
- **Customization**: Edit files directly or ask Claude

---

**That's it!** Your modern clinic website is ready to customize. 🚀
