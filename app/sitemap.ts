import type { MetadataRoute } from 'next'
import { servicesData } from '@/lib/services-data'
import { diyData } from '@/lib/diy-data'
import { allLocations } from '@/lib/locations-data'
import { allIndustries } from '@/lib/industries-data'
import { allBlogPosts } from '@/lib/blog-data'
import { allCaseStudies } from '@/lib/case-studies-data'
import { getHeroImage, type ImageManifestKey } from '@/lib/hero-images'
import { getIndustryEnhancement } from '@/lib/industry-seo-enhancements'
import {
  getBlogEnhancement,
  getDiyEnhancement,
  getLocationInterlinks,
  getServiceInterlinks,
} from '@/lib/cross-silo-links'

const baseUrl = 'https://lionheartadvertising.com'
// Stable content release timestamp so Google Search Console & Bing Webmaster trust <lastmod>
const SITE_LAST_MOD = new Date('2026-12-21T11:45:00Z')

function imgUrls(...keys: (ImageManifestKey | undefined)[]): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const key of keys) {
    if (!key) continue
    const path = getHeroImage(key)?.publicPath
    if (path) {
      const full = `${baseUrl}${path}`
      if (!seen.has(full)) {
        seen.add(full)
        out.push(full)
      }
    }
  }
  return out
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastMod = SITE_LAST_MOD

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: lastMod, changeFrequency: 'weekly', priority: 1.0, images: imgUrls('hero-home', 'visual-map-pack-25-mile-nj', 'visual-ai-voice-dispatch-24-7') },
    { url: `${baseUrl}/industries`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95, images: imgUrls('hero-industries', 'visual-home-trades-field-crews') },
    { url: `${baseUrl}/locations`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95, images: imgUrls('hero-locations', 'visual-map-pack-25-mile-nj') },
    { url: `${baseUrl}/services`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95, images: imgUrls('hero-services', 'visual-nextjs-speed-architecture') },
    { url: `${baseUrl}/services/ai-voice-receptionist`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95, images: imgUrls('hero-ai-voice', 'visual-ai-voice-dispatch-24-7') },
    { url: `${baseUrl}/services/aeo-geo-ai-search`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95, images: imgUrls('hero-aeo-geo', 'visual-aeo-geo-chatgpt-citations') },
    { url: `${baseUrl}/demos/ai-voice`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.92, images: imgUrls('hero-ai-voice-demos', 'visual-ai-voice-dispatch-24-7') },
    { url: `${baseUrl}/tools/seo-vs-ppc-roi-calculator`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.9, images: imgUrls('hero-seo-vs-ppc-calculator', 'visual-nextjs-speed-architecture') },
    { url: `${baseUrl}/tools/llms-txt-schema-checker`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.92, images: imgUrls('hero-aeo-geo', 'visual-aeo-geo-chatgpt-citations') },
    { url: `${baseUrl}/reports/2027-nj-fl-local-ai-seo-benchmark`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.92, images: imgUrls('hero-aeo-geo', 'visual-aeo-geo-chatgpt-citations') },
    { url: `${baseUrl}/editorial-standards`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.86, images: imgUrls('hero-trust') },
    { url: `${baseUrl}/compare`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.92, images: imgUrls('hero-compare', 'visual-aeo-geo-chatgpt-citations') },
    { url: `${baseUrl}/blog`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.9, images: imgUrls('hero-blog') },
    { url: `${baseUrl}/about`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.88, images: imgUrls('hero-agency') },
    { url: `${baseUrl}/founder`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.88, images: imgUrls('hero-agency') },
    { url: `${baseUrl}/showcase`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.85, images: imgUrls('hero-showcase', 'case-safebound-realty', 'case-movers-to-trust', 'case-diversified') },
    { url: `${baseUrl}/qa`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.85, images: imgUrls('hero-qa') },
    { url: `${baseUrl}/diy`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.8, images: imgUrls('hero-diy') },
    { url: `${baseUrl}/contact`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.8, images: imgUrls('hero-contact') },
    { url: `${baseUrl}/privacy-policy`, lastModified: lastMod, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: lastMod, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const industryRoutes: MetadataRoute.Sitemap = allIndustries.map((ind) => {
    const enh = getIndustryEnhancement(ind.slug)
    return {
      url: `${baseUrl}/industries/${ind.slug}`,
      lastModified: lastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: imgUrls(ind.heroImageKey, enh.midVisualKey, enh.secondaryVisualKey),
    }
  })

  const locationRoutes: MetadataRoute.Sitemap = allLocations.map((loc) => {
    const locLinks = getLocationInterlinks(loc.slug, loc.state === 'FL')
    return {
      url: `${baseUrl}/locations/${loc.slug}`,
      lastModified: lastMod,
      changeFrequency: 'weekly',
      priority:
        loc.slug === 'atlantic-highlands-nj' || loc.slug === 'delray-beach-fl' ? 0.95 : 0.88,
      images: imgUrls(`loc-${loc.slug}` as ImageManifestKey, locLinks.midVisualKey),
    }
  })

  const serviceRoutes: MetadataRoute.Sitemap = Object.entries(servicesData).map(([slug, svc]) => {
    const svcLinks = getServiceInterlinks(slug)
    return {
      url: `${baseUrl}/services/${slug}`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.88,
      images: imgUrls(svc.heroImageKey, svcLinks.midVisualKey),
    }
  })

  const blogRoutes: MetadataRoute.Sitemap = allBlogPosts.map((post) => {
    const blogEnh = getBlogEnhancement(post.slug, post.serviceSlug)
    const pinImages = post.pinterestPinPath ? [`${baseUrl}${post.pinterestPinPath}`] : []
    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.dateModified || post.datePublished),
      changeFrequency: 'monthly',
      priority: 0.84,
      images: [...imgUrls(post.imageKey, blogEnh.midVisualKey), ...pinImages],
    }
  })

  const diyRoutes: MetadataRoute.Sitemap = Object.entries(diyData).map(([slug, guide]) => {
    const diyEnh = getDiyEnhancement(slug)
    return {
      url: `${baseUrl}/diy/${slug}`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.78,
      images: imgUrls(guide.heroImageKey, diyEnh.midVisualKey),
    }
  })

  const caseStudyRoutes: MetadataRoute.Sitemap = allCaseStudies.map((c) => {
    const extra: string[] = []
    if (c.livePreview?.src) extra.push(`${baseUrl}${c.livePreview.src}`)
    return {
      url: `${baseUrl}/showcase/${c.slug}`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.86,
      images: [...imgUrls(c.imageKey), ...extra],
    }
  })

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
