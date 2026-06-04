import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const BASE = 'https://civix-silk.vercel.app'
  const now  = new Date()

  return [
    {
      url:              BASE,
      lastModified:     now,
      changeFrequency:  'weekly',
      priority:         1,
    },
  ]
}
