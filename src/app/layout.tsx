import type { Metadata, Viewport } from 'next'
import { Analytics }     from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import '@/styles/globals.css'
import { LenisProvider } from '@/components/layout/LenisProvider'
import { GSAPProvider }  from '@/components/layout/GSAPProvider'

// ── Metadata — CIVIX Engineering ─────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://civixengineering.in'
  ),

  title: {
    default:  'CIVIX Engineering — Civil Engineering & Construction Company India',
    template: '%s | CIVIX Engineering',
  },

  description:
    'CIVIX Engineering & Construction Pvt. Ltd. — India\'s trusted civil engineering firm since 1998. 523+ projects delivered across residential, commercial, infrastructure and industrial sectors in 17 cities. ISO 9001:2015 certified. LEED AP firm.',

  keywords: [
    'civil engineering company India',
    'construction company Mumbai',
    'infrastructure contractor India',
    'LEED certified construction',
    'residential construction Pune',
    'commercial tower construction',
    'industrial construction contractor',
    'green building contractor India',
    'project management consultancy PMC',
    'structural engineering firm Mumbai',
    'BIM construction India',
    'ISO 9001 construction company',
    'CIVIX Engineering',
    'civil contractor Maharashtra',
  ],

  authors:  [
    { name: 'CIVIX Engineering & Construction Pvt. Ltd.' },
    { name: 'Rohan Vijaykumar Karande' },
  ],
  creator:   'Rohan Vijaykumar Karande',
  publisher: 'CIVIX Engineering & Construction Pvt. Ltd.',

  // ── Open Graph ─────────────────────────────────────────
  openGraph: {
    type:        'website',
    locale:      'en_IN',
    url:         'https://civixengineering.in',
    siteName:    'CIVIX Engineering',
    title:       'CIVIX Engineering — Building India\'s Future Since 1998',
    description: '523+ projects. ₹4,200 Cr+ delivered. 17 cities. ISO 9001:2015. LEED AP. India\'s trusted civil engineering and construction firm.',
    images: [
      {
        url:    '/og-image.svg',
        width:  1200,
        height: 630,
        alt:    'CIVIX Engineering — Meridian One Corporate Tower, Mumbai',
      },
    ],
  },

  // ── Twitter / X ────────────────────────────────────────
  twitter: {
    card:        'summary_large_image',
    site:        '@CIVIXEngineering',
    creator:     '@CIVIXEngineering',
    title:       'CIVIX Engineering — Civil Engineering & Construction India',
    description: '523+ projects. ₹4,200 Cr+. 17 cities. ISO 9001:2015 certified. LEED AP firm.',
    images:      ['/og-image.svg'],
  },

  // ── Robots ─────────────────────────────────────────────
  robots: {
    index:     true,
    follow:    true,
    googleBot: {
      index:                  true,
      follow:                 true,
      'max-video-preview':    -1,
      'max-image-preview':    'large',
      'max-snippet':          -1,
    },
  },

  // ── Verification ───────────────────────────────────────
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
  },

  // ── Alternate ──────────────────────────────────────────
  alternates: {
    canonical: 'https://civixengineering.in',
  },

  // ── App / PWA ──────────────────────────────────────────
  applicationName: 'CIVIX Engineering',
  category:        'construction',
}

// ── Viewport ──────────────────────────────────────────────
export const viewport: Viewport = {
  width:         'device-width',
  initialScale:  1,
  maximumScale:  5,
  themeColor:    '#000000',
}

// ── Structured Data — JSON-LD ─────────────────────────────
const structuredData = {
  '@context':    'https://schema.org',
  '@type':       'ConstructionContractor',
  name:          'CIVIX Engineering & Construction Pvt. Ltd.',
  alternateName: 'CIVIX Engineering',
  url:           'https://civixengineering.in',
  logo:          'https://civixengineering.in/icon.svg',
  foundingDate:  '1998',
  description:   'India\'s trusted civil engineering and construction firm since 1998. 523+ projects across residential, commercial, infrastructure and industrial sectors.',
  areaServed: [
    'Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad',
    'Pune', 'Chennai', 'Ahmedabad', 'Kochi', 'Nagpur',
    'Navi Mumbai', 'Gurugram', 'Noida', 'Kolkata',
    'Surat', 'Jaipur', 'Chandigarh', 'Bhopal',
  ],
  address: {
    '@type':          'PostalAddress',
    streetAddress:    'CIVIX House, 14th Floor, Plot No. 72, Bandra Kurla Complex',
    addressLocality:  'Mumbai',
    addressRegion:    'Maharashtra',
    postalCode:       '400051',
    addressCountry:   'IN',
  },
  contactPoint: [
    {
      '@type':       'ContactPoint',
      telephone:     '+91-9730774102',
      contactType:   'customer service',
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
    {
      '@type':       'ContactPoint',
      email:         'rohandekarande@gmail.com',
      contactType:   'sales',
    },
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'ISO 9001:2015' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'ISO 14001:2015' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'ISO 45001:2018' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'LEED AP Firm' },
  ],
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 912 },
}

// ── Root Layout ───────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Favicon */}
        <link rel="icon"             href="/icon.svg"    type="image/svg+xml" />
        <link rel="manifest"         href="/site.webmanifest" />
      </head>
      <body>
        <GSAPProvider>
          <LenisProvider>
            {children}
          </LenisProvider>
        </GSAPProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
