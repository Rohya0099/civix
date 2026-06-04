# CIVIX — Installation & Setup Guide

## Prerequisites
- Node.js 18.17+ (LTS recommended)
- npm 9+ or pnpm 8+

---

## PHASE 1 — Project Installation

### Step 1: Create the project directory and enter it
```bash
mkdir civix && cd civix
```

### Step 2: Copy all generated files into the directory

### Step 3: Install dependencies
```bash
npm install
```

Or with pnpm (faster):
```bash
pnpm install
```

### Step 4: Run development server
```bash
npm run dev
```

Open http://localhost:3000

---

## Project Structure
```
civix/
├── src/
│   ├── app/
│   │   ├── layout.tsx          ← Root layout, fonts, providers
│   │   ├── page.tsx            ← Main page (Phase 2)
│   │   └── globals.css         ← (moved to styles/)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── LenisProvider.tsx   ← Smooth scroll
│   │   │   └── GSAPProvider.tsx    ← GSAP + ScrollTrigger setup
│   │   ├── ui/
│   │   │   ├── Cursor.tsx          ← Custom cursor (Phase 2)
│   │   │   ├── LoadingScreen.tsx   ← Loader (Phase 2)
│   │   │   ├── SceneIndicator.tsx  ← Dot nav (Phase 2)
│   │   │   └── ScrollProgressBar.tsx (Phase 2)
│   │   ├── three/
│   │   │   ├── CivixScene.tsx      ← R3F canvas (Phase 3)
│   │   │   ├── Building.tsx        ← Procedural building (Phase 3)
│   │   │   ├── CameraRig.tsx       ← Scroll camera (Phase 3)
│   │   │   ├── Lighting.tsx        ← Dynamic lights (Phase 3)
│   │   │   ├── ParticleSystem.tsx  ← Gold dust (Phase 3)
│   │   │   └── Atmosphere.tsx      ← Stars, fog (Phase 3)
│   │   ├── sections/
│   │   │   ├── ActIntro.tsx        ← Act 1 (Phase 4)
│   │   │   ├── ActBlueprint.tsx    ← Act 2 (Phase 4)
│   │   │   ├── ActConstruct.tsx    ← Act 3 (Phase 4)
│   │   │   ├── ActSteel.tsx        ← Act 4 (Phase 4)
│   │   │   ├── ActReveal.tsx       ← Act 5 (Phase 4)
│   │   │   ├── ActDashboard.tsx    ← Act 6 (Phase 4)
│   │   │   ├── ActGallery.tsx      ← Act 7 (Phase 4)
│   │   │   ├── ActSkyline.tsx      ← Act 8 (Phase 4)
│   │   │   └── ActCTA.tsx          ← Act 9 (Phase 4)
│   │   └── animations/
│   │       └── BackgroundEngine.tsx ← 2D canvas BG (Phase 3)
│   ├── hooks/
│   │   ├── useGSAP.ts
│   │   ├── useScrollProgress.ts
│   │   ├── useMousePosition.ts
│   │   ├── useInView.ts
│   │   └── useCountUp.ts
│   ├── lib/
│   │   ├── sceneState.ts       ← Scene→param mapping
│   │   └── utils.ts
│   ├── data/
│   │   ├── projects.ts
│   │   └── stats.ts
│   ├── types/
│   │   └── index.ts
│   └── styles/
│       └── globals.css
├── public/
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
└── tsconfig.json
```

---

## Environment Variables (optional)
Create `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## Production Build
```bash
npm run build
npm run start
```

## Vercel Deployment
```bash
npx vercel --prod
```

---

## Credit
Designed & Developed by **Rohan Vijaykumar Karande**
