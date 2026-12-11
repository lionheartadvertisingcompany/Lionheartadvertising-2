import type { MetadataRoute } from 'next'
import { servicesData } from '@/lib/services-data'
import { diyData } from '@/lib/diy-data'
import { allLocations } from '@/lib/locations-data'
import { allIndustries } from '@/lib/industries-data'
import { allBlogPosts } from '@/lib/blog-data'
import { allCaseStudies } from '@/lib/case-studies-data'

const baseUrl = 'https://lionheartadvertising.com'
// Stable content release timestamp so Google Search Console trusts <lastmod>
const SITE_LAST_MOD = new Date('2026-12-09T23:00:00Z')

export default function sitemap(): MetadataRoute.Sitemap {
  const lastMod = SITE_LAST_MOD

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: lastMod, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/industries`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/locations`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/services`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/services/ai-voice-receptionist`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/services/aeo-geo-ai-search`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/demos/ai-voice`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/tools/seo-vs-ppc-roi-calculator`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/compare`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/blog`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/founder`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/showcase`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/qa`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/diy`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, lastModified: lastMod, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: lastMod, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const industryRoutes: MetadataRoute.Sitemap = allIndustries.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    lastModified: lastMod,
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  const locationRoutes: MetadataRoute.Sitemap = allLocations.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: lastMod,
    changeFrequency: 'weekly',
    priority:
      loc.slug === 'atlantic-highlands-nj' || loc.slug === 'delray-beach-fl' ? 0.95 : 0.88,
  }))

  const serviceRoutes: MetadataRoute.Sitemap = Object.keys(servicesData).map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: lastMod,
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
    lastModified: lastMod,
    changeFrequency: 'monthly',
    priority: 0.78,
  }))

  const caseStudyRoutes: MetadataRoute.Sitemap = allCaseStudies.map((c) => ({
    url: `${baseUrl}/showcase/${c.slug}`,
    lastModified: lastMod,
    changeFrequency: 'monthly',
    priority: 0.86,
  }))

  return [
    ...staticRoutes,
    ...caseStudyRoutes,
    ...industryRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...blogRoutes,
    ...diyRoutes,
  ]
}
