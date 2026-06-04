import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const BASE = 'https://civix-silk.vercel.app'
  return {
    rules: [
      {
        userAgent: '*',
        allow:     '/',
        disallow:  ['/api/', '/_next/'],
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
  }
}
