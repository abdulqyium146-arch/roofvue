import type { MetadataRoute } from 'next'
import { BUSINESS } from '@/lib/business'
import { SERVICES } from '@/lib/services'
import { LOCATIONS } from '@/lib/locations'
import { BLOG_POSTS } from '@/lib/blog'

const url = (path: string) => `${BUSINESS.url}${path}`
const now = new Date().toISOString()

export default function sitemap(): MetadataRoute.Sitemap {
  const core: MetadataRoute.Sitemap = [
    { url: url('/'),        lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: url('/services'),lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/about'),   lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/contact'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/faq'),     lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/blog'),    lastModified: now, changeFrequency: 'weekly',  priority: 0.7 },
  ]

  const services: MetadataRoute.Sitemap = SERVICES.map(s => ({
    url: url(`/services/${s.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }))

  const locations: MetadataRoute.Sitemap = LOCATIONS.map(l => ({
    url: url(`/locations/${l.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const blog: MetadataRoute.Sitemap = BLOG_POSTS.map(p => ({
    url: url(`/blog/${p.slug}`),
    lastModified: p.date,
    changeFrequency: 'yearly',
    priority: 0.6,
  }))

  return [...core, ...services, ...locations, ...blog]
}
