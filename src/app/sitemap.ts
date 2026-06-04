import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://civixengineering.in'
  const now  = new Date()

  return [
    {
      url:              BASE,
      lastModified:     now,
      changeFrequency:  'weekly',
      priority:         1,
    },
    {
      url:              `${BASE}/#services`,
      lastModified:     now,
      changeFrequency:  'monthly',
      priority:         0.9,
    },
    {
      url:              `${BASE}/#projects`,
      lastModified:     now,
      changeFrequency:  'weekly',
      priority:         0.9,
    },
    {
      url:              `${BASE}/#contact`,
      lastModified:     now,
      changeFrequency:  'monthly',
      priority:         0.8,
    },
  ]
}
