// ── CIVIX Engineering — Asset Registry ───────────────────────────────────────
// Single source of truth for all static assets.
// All paths are relative to /public.
// Dimensions are the INTRINSIC size of the source file.
// blurDataURL values are 8×5 base64 LQIP placeholders (dark-themed).
// Replace placeholder blurDataURL strings with actual generated values using:
//   npx plaiceholder <image-path>
// or: https://blurred.dev

// ── Generic dark blur placeholder ─────────────────────────
// Used for all images until real LQIPs are generated.
const DARK_BLUR =
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAFAAgDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgUH/8QAIRAAAQQBBAMAAAAAAAAAAAAAAQIDBBEhMQUSUWH/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8Aj3TpGha1DHNR1HF3Bx+1nG1YT1k+KQAB/9k='

const DARK_BLUR_WIDE =
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAADAAoDASIAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AJQAB/9k='

// ── Video ─────────────────────────────────────────────────
export const VIDEO_ASSETS = {
  heroDesktop: {
    src:    '/videos/hero-loop.mp4',
    poster: '/videos/hero-poster.jpg',
    type:   'video/mp4',
  },
  heroMobile: {
    src:    '/videos/hero-loop.mp4',
    poster: '/videos/hero-poster.jpg',
    type:   'video/mp4',
  },
} as const

// ── OG / Social ───────────────────────────────────────────
export const OG_IMAGE = {
  src:    '/og-image.svg',
  width:  1200,
  height: 630,
  alt:    'CIVIX Engineering — Meridian One Corporate Tower, Mumbai',
} as const

// ── Project images ─────────────────────────────────────────
// width/height = intrinsic source dimensions (1600×1067, 3:2)
export const PROJECT_IMAGES: Record<
  string,
  { src: string; width: number; height: number; alt: string; blurDataURL: string }
> = {
  'meridian-one': {
    src:          '/projects/meridian-one.svg',
    width:        1600,
    height:       1067,
    alt:          'Meridian One Corporate Tower — 52-floor Grade A+ tower at BKC, Mumbai',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'palladium-mall': {
    src:          '/projects/palladium-mall.svg',
    width:        1600,
    height:       1067,
    alt:          'Palladium Lifestyle Centre — Luxury retail atrium, Whitefield Bengaluru',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'azure-towers': {
    src:          '/projects/azure-towers.svg',
    width:        1600,
    height:       1067,
    alt:          'Azure Twin Towers — 38-floor residential towers, Hinjewadi Pune',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'ramachandran-estate': {
    src:          '/projects/ramachandran-estate.svg',
    width:        1600,
    height:       1067,
    alt:          'Ramachandran Estate — Luxury villa complex, ECR Chennai',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'greenfield-galaxy': {
    src:          '/projects/greenfield-galaxy.svg',
    width:        1600,
    height:       1067,
    alt:          'Greenfield Galaxy Township — 1,200-unit aerial view, Nagpur',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'nh48-flyover': {
    src:          '/projects/nh48-flyover.svg',
    width:        1600,
    height:       1067,
    alt:          'NH-48 Elevated Corridor — 2.6 km flyover over live traffic, Gurugram',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'kochi-metro': {
    src:          '/projects/kochi-metro.svg',
    width:        1600,
    height:       1067,
    alt:          'Kochi Metro Phase 2 Package KM-04 — Metro viaduct over backwaters, Kochi',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'mjp-wtp': {
    src:          '/projects/mjp-wtp.svg',
    width:        1600,
    height:       1067,
    alt:          'Navi Mumbai Water Treatment Plant — 320 MLD expansion, Navi Mumbai',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'bharat-precision': {
    src:          '/projects/bharat-precision.svg',
    width:        1600,
    height:       1067,
    alt:          'Bharat Precision Manufacturing Campus — High-bay factory interior, Chakan Pune',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'coldchain-hub': {
    src:          '/projects/coldchain-hub.svg',
    width:        1600,
    height:       1067,
    alt:          'Snowlink Cold Chain Logistics Hub — PEB warehouse exterior, Bhiwandi Mumbai',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'ecoforte-platinum': {
    src:          '/projects/ecoforte-platinum.svg',
    width:        1600,
    height:       1067,
    alt:          'EcoForte Platinum Business Park — LEED Platinum net-zero building, HITEC City Hyderabad',
    blurDataURL:  DARK_BLUR_WIDE,
  },
  'solara-township': {
    src:          '/projects/solara-township.svg',
    width:        1600,
    height:       1067,
    alt:          'Solara Green Township — Aerial view of sustainable residential township, SG Highway Ahmedabad',
    blurDataURL:  DARK_BLUR_WIDE,
  },
}

// ── Team headshots ────────────────────────────────────────
export const TEAM_IMAGES = {
  ceo: {
    src:         '/team/ceo.svg',
    width:       400,
    height:      500,
    alt:         'Suresh Iyer — Chairman & CEO, CIVIX Engineering',
    blurDataURL: DARK_BLUR,
  },
  coo: {
    src:         '/team/coo.svg',
    width:       400,
    height:      500,
    alt:         'Meera Krishnan — COO, CIVIX Engineering',
    blurDataURL: DARK_BLUR,
  },
  cse: {
    src:         '/team/cse.svg',
    width:       400,
    height:      500,
    alt:         'Rajiv Nair — Chief Structural Engineer, CIVIX Engineering',
    blurDataURL: DARK_BLUR,
  },
  hop: {
    src:         '/team/hop.svg',
    width:       400,
    height:      500,
    alt:         'Anjali Deshmukh — Head of Projects, CIVIX Engineering',
    blurDataURL: DARK_BLUR,
  },
} as const

// ── About images ──────────────────────────────────────────
export const ABOUT_IMAGES = {
  siteTeam: {
    src:         '/team/site-team.svg',
    width:       1600,
    height:      900,
    alt:         'CIVIX Engineering team of engineers on active construction site',
    blurDataURL: DARK_BLUR_WIDE,
  },
  blueprintReview: {
    src:         '/about/blueprint-review.svg',
    width:       1600,
    height:      900,
    alt:         'CIVIX engineers reviewing structural drawings and BIM models',
    blurDataURL: DARK_BLUR_WIDE,
  },
  aerialProgress: {
    src:         '/about/aerial-progress.svg',
    width:       1600,
    height:      900,
    alt:         'Aerial drone view of CIVIX active construction site progress',
    blurDataURL: DARK_BLUR_WIDE,
  },
  hqExterior: {
    src:         '/about/hq-exterior.svg',
    width:       1600,
    height:      900,
    alt:         'CIVIX Engineering headquarters, CIVIX House, Bandra Kurla Complex Mumbai',
    blurDataURL: DARK_BLUR_WIDE,
  },
  safetyBriefing: {
    src:         '/about/safety-briefing.svg',
    width:       1600,
    height:      900,
    alt:         'CIVIX safety officer conducting toolbox talk at construction site',
    blurDataURL: DARK_BLUR_WIDE,
  },
} as const

// ── Responsive image sizes ────────────────────────────────
// Pass directly to next/image `sizes` prop
export const IMAGE_SIZES = {
  // Full-width hero (100vw at all breakpoints)
  hero:     '100vw',
  // Project gallery card
  //   mobile: 1 column = 100vw
  //   tablet: 2/3 of viewport
  //   desktop: 1/3 of max-width (1200px)
  gallery:  '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px',
  // Team headshot — fixed small size
  headshot: '(max-width: 640px) 80px, 96px',
  // About section — 16:9 wide
  about:    '(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 900px',
} as const

// ── Asset availability flags ──────────────────────────────
// The gallery/video components check these to decide whether
// to render <Image> or fall back to the SVG/gradient placeholder.
export const ASSETS_AVAILABLE = {
  heroVideo:       true,  // /public/videos/hero-loop.mp4
  heroPoster:      true,  // /public/videos/hero-poster.jpg
  projectImages:   true,  // /public/projects/*.svg
  teamImages:      true,  // /public/team/*.svg
  aboutImages:     true,  // /public/about/*.svg
  ogImage:         true,  // /public/og-image.svg
  favicon:         true,  // /public/icon.svg
} as const
