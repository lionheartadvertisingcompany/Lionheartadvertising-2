import type { MetadataRoute } from 'next'
import { servicesData } from '@/lib/services-data'
import { diyData } from '@/lib/diy-data'
import { allLocations } from '@/lib/locations-data'
import { allIndustries } from '@/lib/industries-data'
import { allBlogPosts } from '@/lib/blog-data'

const baseUrl = 'https://lionheartadvertising.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/industries`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/locations`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/services/ai-voice-receptionist`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/services/aeo-geo-ai-search`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/agency`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/showcase`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/qa`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/diy`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const industryRoutes: MetadataRoute.Sitemap = allIndustries.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  const locationRoutes: MetadataRoute.Sitemap = allLocations.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority:
      loc.slug === 'atlantic-highlands-nj' || loc.slug === 'delray-beach-fl' ? 0.95 : 0.88,
  }))

  const serviceRoutes: MetadataRoute.Sitemap = Object.keys(servicesData).map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.88,
  }))

  const blogRoutes: MetadataRoute.Sitemap = allBlogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.datePublished),
    changeFrequency: 'monthly',
    priority: 0.84,
  }))

  const diyRoutes: MetadataRoute.Sitemap = Object.keys(diyData).map((slug) => ({
    url: `${baseUrl}/diy/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.78,
  }))

  return [
    ...staticRoutes,
    ...industryRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...blogRoutes,
    ...diyRoutes,
  ]
}
