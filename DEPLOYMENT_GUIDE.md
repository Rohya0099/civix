# CIVIX Engineering — Deployment Guide
**Designed & Developed by Rohan Vijaykumar Karande**

---

## OPTION 1 — VERCEL (Recommended, Free Tier Available)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login
```bash
vercel login
```

### Step 3: Deploy from project root
```bash
cd civix
vercel
```

Follow prompts:
- **Set up and deploy?** → `Y`
- **Which scope?** → Select your account
- **Link to existing project?** → `N`
- **Project name?** → `civix` (or client domain slug)
- **Directory?** → `./`
- **Override settings?** → `N`

### Step 4: Set environment variables in Vercel dashboard
```
Settings → Environment Variables → Add:

NEXT_PUBLIC_SITE_URL = https://yourclientdomain.com
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION = (get from Google Search Console)
```

### Step 5: Production deploy
```bash
vercel --prod
```

**Live URL:** `https://civix.vercel.app` (or custom domain below)

---

## OPTION 2 — VERCEL WITH CUSTOM DOMAIN

After first deploy:

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select project → **Settings** → **Domains**
3. Add: `civixengineering.in` (or client's domain)
4. At client's domain registrar (GoDaddy / Namecheap / etc.):
   - Add `A` record → `76.76.21.21`
   - Add `CNAME` record → `cname.vercel-dns.com`
5. SSL auto-provisioned by Vercel (Let's Encrypt)

---

## OPTION 3 — SELF-HOSTED VPS (Ubuntu)

### Prerequisites
```bash
# Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# PM2 process manager
npm install -g pm2

# Nginx
sudo apt-get install -y nginx
```

### Deploy
```bash
# Upload project to server (replace with your server IP)
scp -r ./civix user@your-server-ip:/var/www/civix

# SSH into server
ssh user@your-server-ip

cd /var/www/civix
npm install --legacy-peer-deps
npm run build
pm2 start npm --name "civix" -- start
pm2 save
pm2 startup
```

### Nginx config
```nginx
# /etc/nginx/sites-available/civix
server {
    listen 80;
    server_name civixengineering.in www.civixengineering.in;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Cache static assets
    location /_next/static/ {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/civix /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# SSL with Certbot
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d civixengineering.in -d www.civixengineering.in
```

---

## OPTION 4 — DOCKER

```dockerfile
# Dockerfile (place in civix/ root)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build -t civix .
docker run -p 3000:3000 civix
```

---

## PRE-DEPLOYMENT CHECKLIST

```
ENVIRONMENT
[ ] .env.local created with NEXT_PUBLIC_SITE_URL
[ ] NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION filled in (optional)

BUILD
[ ] npm run type-check → 0 errors
[ ] npm run lint → 0 warnings
[ ] npm run build → passes cleanly

CONTENT
[ ] Company name updated in company.ts
[ ] Real statistics in stats.ts
[ ] Real projects in projects.ts
[ ] SEO metadata updated in layout.tsx
[ ] Contact details updated in ActCTA.tsx

ASSETS
[ ] /public/favicon.ico → placed
[ ] /public/icon.svg → client logo
[ ] /public/apple-touch-icon.png → placed
[ ] /public/icon-192.png → placed
[ ] /public/icon-512.png → placed
[ ] /public/og-image.jpg → placed (1200×630)
[ ] /public/videos/hero-loop.mp4 → placed (< 12 MB)
[ ] /public/videos/hero-poster.jpg → placed
[ ] /public/projects/*.jpg → all 12 placed
[ ] src/data/assets.ts → all ASSETS_AVAILABLE flags set to true

SEO
[ ] Google Search Console: site verified
[ ] sitemap.xml submitted to Google
[ ] robots.txt verified: allows all, correct sitemap URL

POST-DEPLOY
[ ] Check https://civixengineering.in → loads correctly
[ ] Check https://civixengineering.in/sitemap.xml → valid XML
[ ] Check https://civixengineering.in/robots.txt → correct
[ ] Test OG image: https://opengraph.xyz → enter URL
[ ] Test JSON-LD: https://search.google.com/test/rich-results
[ ] Lighthouse score: target 90+ desktop, 75+ mobile
[ ] Test on real mobile device (iPhone + Android)
[ ] Test prefers-reduced-motion (browser devtools)
```

---

## UPDATING AFTER DEPLOY

```bash
# Pull changes / update content
cd civix

# After changing any file:
npm run build   # verify build passes
vercel --prod   # redeploy to production
```

---

## VERCEL AUTO-DEPLOY (CI/CD)

Connect GitHub → Vercel for automatic deployments:

1. Push project to GitHub repo
2. Vercel dashboard → **Add New Project** → Import from GitHub
3. Every `git push main` auto-deploys to production
4. Pull requests get preview URLs automatically

```bash
git init
git remote add origin https://github.com/youruser/civix.git
git add .
git commit -m "Initial CIVIX deploy"
git push origin main
```

---

## PERFORMANCE TARGETS

| Metric | Target | Tool |
|---|---|---|
| Lighthouse Desktop | 90+ | Chrome DevTools |
| Lighthouse Mobile | 75+ | Chrome DevTools |
| First Load JS | < 250 kB | `npm run build` output |
| LCP | < 2.5s | PageSpeed Insights |
| CLS | < 0.1 | PageSpeed Insights |
| Check URL | — | https://pagespeed.web.dev |

---

## SUPPORT & MAINTENANCE

**Developer contact:**
Rohan Vijaykumar Karande
`Designed & Developed by Rohan Vijaykumar Karande`

**Framework docs:**
- Next.js: https://nextjs.org/docs
- Vercel: https://vercel.com/docs
- Framer Motion: https://www.framer.com/motion
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber
