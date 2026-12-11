/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Top high-impression legacy WordPress blog posts (16,000+ GSC & Bing impressions)
      {
        source: '/what-is-lead-generation-a-comprehensive-guide',
        destination: '/blog/what-is-lead-generation-comprehensive-guide',
        permanent: true,
      },
      {
        source: '/measuring-the-effectiveness-of-lead-generation-strategies-a-comprehensive-guide',
        destination: '/blog/measuring-lead-generation-effectiveness-metrics-guide',
        permanent: true,
      },
      {
        source: '/using-lead-generation-metrics-to-improve-customer-experience',
        destination: '/blog/lead-generation-metrics-customer-experience',
        permanent: true,
      },
      {
        source: '/the-benefits-of-bing-ads-for-businesses-a-comprehensive-guide',
        destination: '/blog/benefits-of-bing-ads-microsoft-advertising-guide',
        permanent: true,
      },
      // Legacy WordPress SEO / SEM / Service paths with GSC impressions & external backlinks
      {
        source: '/services/search-engine-optimization/link-building',
        destination: '/blog/earned-backlinks-digital-pr-vs-spammy-link-building',
        permanent: true,
      },
      {
        source: '/services/search-engine-optimization/local-seo',
        destination: '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county',
        permanent: true,
      },
      {
        source: '/services/search-engine-optimization',
        destination: '/services/aeo-geo-ai-search',
        permanent: true,
      },
      {
        source: '/services/search-engine-optimization/:path*',
        destination: '/services/aeo-geo-ai-search',
        permanent: true,
      },
      {
        source: '/services/search-engine-marketing/bing-ads-management',
        destination: '/blog/benefits-of-bing-ads-microsoft-advertising-guide',
        permanent: true,
      },
      {
        source: '/services/search-engine-marketing',
        destination: '/services/digital-marketing',
        permanent: true,
      },
      {
        source: '/services/search-engine-marketing/:path*',
        destination: '/services/digital-marketing',
        permanent: true,
      },
      {
        source: '/services/lead-generation',
        destination: '/services/digital-marketing',
        permanent: true,
      },
      {
        source: '/services/lead-generation/:path*',
        destination: '/services/digital-marketing',
        permanent: true,
      },
      {
        source: '/services/website-design',
        destination: '/services/web-development',
        permanent: true,
      },
      {
        source: '/services/website-design/:path*',
        destination: '/services/web-development',
        permanent: true,
      },
      // Legacy WordPress structural routes
      {
        source: '/location',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/location/:path*',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/agency/press-room',
        destination: '/services/public-relations',
        permanent: true,
      },
      {
        source: '/agency/press-room/:path*',
        destination: '/services/public-relations',
        permanent: true,
      },
      {
        source: '/category/lead-generation',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/category/:path*',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/q-a',
        destination: '/qa',
        permanent: true,
      },
      {
        source: '/places/:path*',
        destination: '/locations',
        permanent: true,
      },
      // Additional legacy WordPress routes captured in GSC crawl history
      {
        source: '/marketing-agency/blog',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/marketing-agency/:path*',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/the-power-of-landing-pages-unlocking-conversions-and-boosting-your-online-presence',
        destination: '/blog/high-converting-local-service-landing-page-ux-checklist',
        permanent: true,
      },
      {
        source: '/the-ultimate-guide-to-start-up-companies-navigating-the-journey-to-success',
        destination: '/blog',
        permanent: true,
      },
      // Legacy agency & founder path redirects -> canonical /about & /founder
      {
        source: '/agency',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/peter-dimaira',
        destination: '/founder',
        permanent: true,
      },
      {
        source: '/contact-us',
        destination: '/contact',
        permanent: true,
      },
      // Dead WordPress / RankMath sitemaps -> clean Next.js sitemap.xml
      {
        source: '/sitemap',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/sitemap_index.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/page-sitemap.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/post-sitemap.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/category-sitemap.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/dt_portfolio-sitemap.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/assets/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/engine-visual.webp',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
      {
        source: '/llms-full.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
    ]
  },
}

export default nextConfig
