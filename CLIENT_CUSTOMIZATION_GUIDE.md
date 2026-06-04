# CIVIX Engineering — Client Customization Guide
**Designed & Developed by Rohan Vijaykumar Karande**

---

## 1. COMPANY NAME & BRANDING

**File:** `src/data/company.ts`

```typescript
export const COMPANY = {
  name:      'CIVIX Engineering',        // ← Change this
  shortName: 'CIVIX',                    // ← Change this
  legalName: 'CIVIX Engineering & Construction Pvt. Ltd.',  // ← Change this
  tagline:   'Engineering the Impossible',  // ← Change this
  founded:   1998,                       // ← Change this
  ...
}
```

**Also update in:**
- `src/app/layout.tsx` — metadata title, description, authors
- `src/components/ui/Navbar.tsx` — logo text (`CIV<span>I</span>X`)
- `src/components/layout/SiteFooter.tsx` — logo text
- `src/components/ui/LoadingScreen.tsx` — loader logo

---

## 2. BRAND COLORS

**File:** `src/styles/globals.css` → `:root` block

```css
:root {
  --gold:        #C8A96E;   /* ← Primary brand color */
  --gold-bright: #E8C97E;   /* ← Hover/highlight */
  --gold-dim:    #6B5A38;   /* ← Shadows */
}
```

**Also update in:** `tailwind.config.ts` → `theme.extend.colors.gold`

---

## 3. STATISTICS (Dashboard & Hero)

**File:** `src/data/stats.ts`

```typescript
export const STATS = [
  { label: 'Projects Completed', value: 523,  suffix: '+' },   // ← Change
  { label: 'Years Experience',   value: 26,   suffix: '+' },   // ← Change
  { label: 'Revenue Delivered',  value: 4200, suffix: 'Cr+', prefix: '₹' }, // ← Change
  { label: 'Client Satisfaction',value: 98,   suffix: '%' },   // ← Change
  { label: 'Engineering Staff',  value: 912,  suffix: '+' },   // ← Change
  { label: 'Cities Operational', value: 17,   suffix: '' },    // ← Change
]
```

**Dashboard counters — File:** `src/components/sections/ActDashboard.tsx` lines 171–174:

```typescript
const projectCount = useCountUp({ end: 523,  ... })   // ← Match STATS
const revenueCount = useCountUp({ end: 4200, ... })   // ← Match STATS
const yearsCount   = useCountUp({ end: 26,   ... })   // ← Match STATS
const teamCount    = useCountUp({ end: 912,  ... })   // ← Match STATS
```

---

## 4. PROJECTS GALLERY

**File:** `src/data/projects.ts`

Add, remove, or edit any project:

```typescript
{
  id:          'your-project-id',      // ← Unique slug (no spaces)
  name:        'Project Name',
  location:    'City — Region',
  year:        2024,
  category:    'commercial',           // commercial|residential|infrastructure|industrial|green
  value:       '₹250 Cr',
  size:        '45,000 sqm',
  floors:      20,                     // optional
  accent:      '#C8A96E',              // card accent color (hex)
  accentRgb:   '200,169,110',         // same color as "r,g,b"
  image:       '/projects/your-project-id.jpg',  // place in /public/projects/
  description: 'One-sentence project description.',
},
```

**Then add the image:**
- Place `your-project-id.jpg` in `/public/projects/`
- Set `ASSETS_AVAILABLE.projectImages = true` in `src/data/assets.ts`

---

## 5. CONTACT INFORMATION

**File:** `src/data/company.ts`

```typescript
contact: {
  phone:    '+91 22 6698 4400',          // ← Change
  mobile:   '+91 98205 61200',           // ← Change
  whatsapp: '+919820561200',             // ← Change (digits only)
  email:    'projects@civixengineering.in',  // ← Change
},
hq: {
  building: 'CIVIX House, 14th Floor',   // ← Change
  street:   'Plot No. 72, BKC',          // ← Change
  city:     'Mumbai',                    // ← Change
  pin:      '400051',                    // ← Change
},
```

**Also update in:**
- `src/components/sections/ActCTA.tsx` — ContactCard values (phone, email)

---

## 6. HERO SECTION TEXT

**File:** `src/components/sections/ActIntro.tsx`

```tsx
// Eyebrow line
'Est. 1998 · Mumbai, India'   // ← Change year and city

// Hero words (4 lines, each is separate)
{ word: 'WE'     }   // ← Change word 1
{ word: 'BUILD'  }   // ← Change word 2 (gold color)
{ word: 'THE'    }   // ← Change word 3
{ word: 'FUTURE' }   // ← Change word 4 (outline style)

// Tagline
'Civil Engineering · Construction · Infrastructure'  // ← Change
```

---

## 7. SEO METADATA

**File:** `src/app/layout.tsx`

```typescript
export const metadata = {
  title: {
    default: 'CIVIX Engineering — Civil Engineering & Construction Company India',
    template: '%s | CIVIX Engineering',  // ← Change company name
  },
  description: '...',    // ← Change (max 160 chars)
  keywords: [...],       // ← Change/add keywords
  openGraph: {
    title: '...',        // ← Change
    description: '...',  // ← Change
    url: 'https://civixengineering.in',  // ← Change to client domain
  },
}
```

**Environment variable:**
```env
# .env.local
NEXT_PUBLIC_SITE_URL=https://yourclientdomain.com
```

---

## 8. HERO VIDEO

**Files to place:**
```
/public/videos/hero-loop.mp4       ← Main video (< 12 MB, H.264, loop-seamless)
/public/videos/hero-poster.jpg     ← Poster frame (1920×1080)
/public/videos/hero-mobile.mp4     ← Portrait crop (< 5 MB)
```

**Then enable:**
```typescript
// src/data/assets.ts
export const ASSETS_AVAILABLE = {
  heroVideo:  true,   // ← flip to true
  heroPoster: true,   // ← flip to true
}
```

---

## 9. PROJECT IMAGES

**Place files:**
```
/public/projects/your-project-id.jpg   (1600×1067, JPG 85%, < 400 KB each)
```

**Then enable:**
```typescript
// src/data/assets.ts
export const ASSETS_AVAILABLE = {
  projectImages: true,   // ← flip to true
}
```

---

## 10. FAVICON & LOGO

**Replace** `/public/icon.svg` with your client's actual SVG logo mark.

**Generate favicon set from SVG:**
1. Go to https://favicon.io/favicon-converter/
2. Upload your SVG
3. Download and place:
   - `/public/favicon.ico`
   - `/public/apple-touch-icon.png` (180×180)
   - `/public/icon-192.png`
   - `/public/icon-512.png`

**Then enable:**
```typescript
// src/data/assets.ts
export const ASSETS_AVAILABLE = {
  favicon: true,   // ← flip to true
}
```

---

## 11. OG IMAGE (Social Share)

**Replace** `/public/og-image.svg` with `/public/og-image.jpg` (1200×630).

```typescript
// src/data/assets.ts
export const ASSETS_AVAILABLE = {
  ogImage: true,   // ← flip to true
}
```

---

## 12. TESTIMONIALS

**File:** `src/components/sections/ActCTA.tsx` — `TESTIMONIALS` array

```typescript
const TESTIMONIALS = [
  {
    quote:    'Client quote here...',
    name:     'Client Name',
    role:     'Title, Company Name',
    initials: 'CN',   // 2 letters for avatar
  },
  // Add more...
]
```

---

## 13. NAVIGATION LINKS & SCROLL TARGETS

**File:** `src/components/ui/Navbar.tsx`

```typescript
const NAV_LINKS = [
  { label: 'Work',    target: 0.76 },   // ← scroll fraction (0–1)
  { label: 'Studio',  target: 0.66 },
  { label: 'Process', target: 0.22 },
  { label: 'Contact', target: 0.94 },
]
```

---

## 14. FOOTER

**File:** `src/components/layout/SiteFooter.tsx`

```typescript
// Copyright line — update year
'© 2024 CIVIX Engineering & Construction Pvt. Ltd.'  // ← Change

// DO NOT CHANGE THIS LINE — it is the designer credit:
'Designed & Developed by Rohan Vijaykumar Karande'
```

---

## 15. ANIMATION SPEED / FEEL

| Setting | File | Variable |
|---|---|---|
| Scroll smoothness | `src/components/layout/LenisProvider.tsx` | `lerp: 0.065` (lower = smoother) |
| Camera lag | `src/components/three/CameraRig.tsx` | `lerpFactor(0.008, dt)` (lower = more lag) |
| Loader duration | `src/components/ui/LoadingScreen.tsx` | `DURATION = 2400` (ms) |
| Word reveal speed | `src/components/sections/ActIntro.tsx` | `duration: 1.1` in wordVariants |

---

## QUICK CHECKLIST FOR NEW CLIENT

```
[ ] Update company.ts — name, contact, offices
[ ] Update stats.ts — real numbers
[ ] Update projects.ts — real projects
[ ] Update layout.tsx — SEO metadata, domain URL
[ ] Update NEXT_PUBLIC_SITE_URL in .env.local
[ ] Replace icon.svg — client logo mark
[ ] Generate favicon set
[ ] Place 12 × project images in /public/projects/
[ ] Place hero video in /public/videos/
[ ] Create og-image.jpg (1200×630)
[ ] Set all ASSETS_AVAILABLE flags to true
[ ] npm run build — verify 0 errors
[ ] Deploy to Vercel
```
