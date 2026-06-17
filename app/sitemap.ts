import { MetadataRoute } from 'next'
import { categories } from '@/data/categories'
import { guides } from '@/data/guides'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://muscleresetlab.com'
  const now = new Date()

  const staticPages = [
    { url: base, lastModified: now, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.4 },
    { url: `${base}/disclosure`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${base}/guides`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
  ]

  const reviewPages = categories.map(c => ({
    url: `${base}/best/${c.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const guidePages = guides.map(g => ({
    url: `${base}/guides/${g.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...staticPages, ...reviewPages, ...guidePages]
}
