# Deployment Guide

## Prerequisites

- Node.js 16+ installed
- npm or yarn
- Git account (for version control)
- Domain name (optional, for custom domain)

## Development Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Run locally:**
```bash
npm run dev
```

Open http://localhost:3000

## Production Build

1. **Build for production:**
```bash
npm run build
```

2. **Test the build:**
```bash
npm start
```

## Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Advantages:**
- Free tier available
- Automatic deployments
- Serverless functions
- Custom domains
- SSL certificates included
- Built specifically for Next.js

**Steps:**

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-repo
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Set environment variables (if needed)
6. Click Deploy

**Custom Domain:**
- Go to project settings > Domains
- Add your domain
- Update DNS records (instructions provided)

### Option 2: Netlify

**Steps:**

1. Push to GitHub (same as Vercel)
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect GitHub
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Deploy

### Option 3: AWS (EC2)

**Steps:**

1. Launch EC2 instance (Ubuntu 20.04)
2. Install Node.js:
```bash
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. Clone your repository:
```bash
git clone your-repo-url
cd dermstrata-website
npm install
npm run build
```

4. Install PM2 (process manager):
```bash
sudo npm install -g pm2
pm2 start "npm start" --name "dermstrata"
pm2 startup
pm2 save
```

5. Install and configure Nginx:
```bash
sudo apt-get install nginx
```

6. Configure Nginx to proxy to Node:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

7. Setup SSL with Let's Encrypt:
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certbot -nginx -d your-domain.com
```

### Option 4: DigitalOcean App Platform

**Steps:**

1. Push to GitHub
2. Connect DigitalOcean account
3. Create new app
4. Select GitHub repo
5. Set build and run commands
6. Deploy

## Environment Variables

### Production (.env.production or Vercel secrets):

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Optional:

```
# Email service (if using contact form)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Database (if using CMS)
DATABASE_URL=your-database-url

# Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Test mobile responsiveness
- [ ] Test contact form
- [ ] Test WhatsApp links
- [ ] Verify SEO meta tags
- [ ] Check Core Web Vitals
- [ ] Setup analytics (Google Analytics)
- [ ] Setup error tracking (Sentry)
- [ ] Backup database connections
- [ ] Setup monitoring/alerts
- [ ] Create staging environment

## Monitoring & Maintenance

### Setup Monitoring:

1. **Google Analytics:**
   - Create account at analytics.google.com
   - Get tracking ID
   - Add to environment variables

2. **Sentry (Error Tracking):**
   - Create account at sentry.io
   - Set up error tracking
   - Monitor crashes

3. **Uptime Monitoring:**
   - Use Uptime Robot or similar
   - Get alerts if site goes down

### Regular Maintenance:

- [ ] Update dependencies monthly: `npm update`
- [ ] Security audit: `npm audit`
- [ ] Check for vulnerabilities
- [ ] Backup database
- [ ] Monitor performance metrics
- [ ] Update content regularly

## Scaling Tips

If traffic increases:

1. **Database optimization:**
   - Add caching (Redis)
   - Optimize queries
   - Add database indexes

2. **CDN:**
   - Use Cloudflare
   - Cache static assets
   - Reduce latency

3. **Load balancing:**
   - Scale horizontally
   - Use load balancer
   - Multiple instances

## Troubleshooting Deployment

### Build fails:
```bash
npm install
npm run build  # Test locally first
```

### Port issues:
- Use environment variable: `PORT=8000`

### Memory issues:
- Increase memory limit
- Optimize bundle size
- Remove unused dependencies

### Database connection fails:
- Check credentials
- Verify firewall rules
- Check connection string format

## Domain Setup

### For Vercel:
1. Go to Vercel project settings
2. Add domain
3. Update DNS at registrar
4. Wait for propagation (24-48 hours)

### DNS Records Needed:

```
A Record:
Name: @
Value: Vercel IP (provided)

CNAME Record:
Name: www
Value: cname.vercel-dns.com
```

## SSL Certificate

- Vercel: Automatic
- Netlify: Automatic
- AWS/DigitalOcean: Use Let's Encrypt (free)

## Rollback Plan

If deployment breaks:

```bash
# Git rollback:
git revert <commit-hash>
git push

# Vercel: Automatic rollback option in dashboard
# Netlify: Can rollback to previous deployment
```

## Cost Estimation

| Platform | Cost | Notes |
|----------|------|-------|
| Vercel | Free-$20/mo | Free tier sufficient for this site |
| Netlify | Free-$20/mo | Similar to Vercel |
| AWS | $5-20/mo | Requires more setup |
| DigitalOcean | $5-12/mo | Good middle ground |
| Custom Server | $5-50/mo | Depends on specs |

## Support

For deployment issues:
- Check platform documentation
- Review error logs
- Contact platform support
- Check community forums

---

**Recommended**: Deploy to Vercel for fastest, easiest setup.

**Need help?** Contact your hosting provider's support team.
