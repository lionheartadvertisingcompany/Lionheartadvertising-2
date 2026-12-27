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
  ...(process.env.VERCEL ? {} : { experimental: { cpus: 4 } }),
  async redirects() {
    return [
      // Top high-impression legacy WordPress blog posts (16,000+ GSC & Bing impressions)
      {
        source: '/what-is-lead-generation-a-comprehensive-guide',
        destination: '/blog/what-is-lead-generation-comprehensive-guide',
        statusCode: 301,
      },
      {
        source: '/measuring-the-effectiveness-of-lead-generation-strategies-a-comprehensive-guide',
        destination: '/blog/measuring-lead-generation-effectiveness-metrics-guide',
        statusCode: 301,
      },
      {
        source: '/using-lead-generation-metrics-to-improve-customer-experience',
        destination: '/blog/lead-generation-metrics-customer-experience',
        statusCode: 301,
      },
      {
        source: '/the-benefits-of-bing-ads-for-businesses-a-comprehensive-guide',
        destination: '/blog/benefits-of-bing-ads-microsoft-advertising-guide',
        statusCode: 301,
      },
      {
        source: '/the-top-products-and-services-sold-on-paid-advertising',
        destination: '/services/digital-marketing',
        statusCode: 301,
      },
      {
        source: '/how-long-does-local-seo-usually-take',
        destination: '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county',
        statusCode: 301,
      },
      // Legacy WordPress SEO / SEM / Service paths with GSC impressions & external backlinks
      {
        source: '/services/search-engine-optimization/link-building',
        destination: '/blog/earned-backlinks-digital-pr-vs-spammy-link-building',
        statusCode: 301,
      },
      {
        source: '/services/search-engine-optimization/local-seo',
        destination: '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county',
        statusCode: 301,
      },
      {
        source: '/services/search-engine-optimization',
        destination: '/services/aeo-geo-ai-search',
        statusCode: 301,
      },
      {
        source: '/services/search-engine-optimization/:path*',
        destination: '/services/aeo-geo-ai-search',
        statusCode: 301,
      },
      {
        source: '/services/search-engine-marketing/bing-ads-management',
        destination: '/blog/benefits-of-bing-ads-microsoft-advertising-guide',
        statusCode: 301,
      },
      {
        source: '/services/search-engine-marketing',
        destination: '/services/digital-marketing',
        statusCode: 301,
      },
      {
        source: '/services/search-engine-marketing/:path*',
        destination: '/services/digital-marketing',
        statusCode: 301,
      },
      {
        source: '/services/lead-generation',
        destination: '/services/digital-marketing',
        statusCode: 301,
      },
      {
        source: '/services/lead-generation/:path*',
        destination: '/services/digital-marketing',
        statusCode: 301,
      },
      {
        source: '/services/website-design',
        destination: '/services/web-development',
        statusCode: 301,
      },
      {
        source: '/services/website-design/:path*',
        destination: '/services/web-development',
        statusCode: 301,
      },
      // Legacy WordPress structural routes
      {
        source: '/location',
        destination: '/locations',
        statusCode: 301,
      },
      {
        source: '/location/:path*',
        destination: '/locations',
        statusCode: 301,
      },
      {
        source: '/agency/press-room',
        destination: '/services/public-relations',
        statusCode: 301,
      },
      {
        source: '/agency/press-room/:path*',
        destination: '/services/public-relations',
        statusCode: 301,
      },
      {
        source: '/blog/local-seo',
        destination: '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county',
        statusCode: 301,
      },
      {
        source: '/tutorials/what-are-local-business-citations',
        destination: '/diy/local-seo',
        statusCode: 301,
      },
      {
        source: '/tutorials',
        destination: '/diy',
        statusCode: 301,
      },
      {
        source: '/tutorials/:path*',
        destination: '/diy',
        statusCode: 301,
      },
      {
        source: '/category/tutorials/local-seo',
        destination: '/diy/local-seo',
        statusCode: 301,
      },
      {
        source: '/category/tutorials',
        destination: '/diy',
        statusCode: 301,
      },
      {
        source: '/category/tutorials/:path*',
        destination: '/diy',
        statusCode: 301,
      },
      {
        source: '/category/lead-generation',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/category',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/category/:path*',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/tag/local-seo',
        destination: '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county',
        statusCode: 301,
      },
      {
        source: '/tag',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/tag/:path*',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/uncategorized',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/uncategorized/:path*',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/author',
        destination: '/founder',
        statusCode: 301,
      },
      {
        source: '/author/:path*',
        destination: '/founder',
        statusCode: 301,
      },
      // Legacy WordPress date archives (/2018/05/27, etc.)
      {
        source: '/:year(20\\d{2})/:month(\\d{2})/:day(\\d{2})/:path*',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/:year(20\\d{2})/:month(\\d{2})/:day(\\d{2})',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/:year(20\\d{2})/:month(\\d{2})',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/:year(20\\d{2})',
        destination: '/blog',
        statusCode: 301,
      },
      // Legacy WordPress portfolio, pricing, WooCommerce & legal routes (Bing crawl issues)
      {
        source: '/optimization-pricing',
        destination: '/compare',
        statusCode: 301,
      },
      {
        source: '/our-works/weather-mobile-app',
        destination: '/services/custom-app-development',
        statusCode: 301,
      },
      {
        source: '/our-works',
        destination: '/showcase',
        statusCode: 301,
      },
      {
        source: '/our-works/:path*',
        destination: '/showcase',
        statusCode: 301,
      },
      {
        source: '/project-category/3-corporate-identity',
        destination: '/services/branding-design',
        statusCode: 301,
      },
      {
        source: '/project-category',
        destination: '/showcase',
        statusCode: 301,
      },
      {
        source: '/project-category/:path*',
        destination: '/showcase',
        statusCode: 301,
      },
      {
        source: '/product/high-traffic-business-program',
        destination: '/services/digital-marketing',
        statusCode: 301,
      },
      {
        source: '/product/optimize-web-appearance-starter',
        destination: '/services/aeo-geo-ai-search',
        statusCode: 301,
      },
      {
        source: '/product/web-optimization-starter',
        destination: '/services/aeo-geo-ai-search',
        statusCode: 301,
      },
      {
        source: '/product',
        destination: '/services',
        statusCode: 301,
      },
      {
        source: '/product/:path*',
        destination: '/services',
        statusCode: 301,
      },
      {
        source: '/product-category',
        destination: '/services',
        statusCode: 301,
      },
      {
        source: '/product-category/:path*',
        destination: '/services',
        statusCode: 301,
      },
      {
        source: '/website-terms-and-conditions',
        destination: '/terms',
        statusCode: 301,
      },
      {
        source: '/q-a',
        destination: '/qa',
        statusCode: 301,
      },
      {
        source: '/places/lion-heart-advertising',
        destination: '/about',
        statusCode: 301,
      },
      {
        source: '/places',
        destination: '/locations',
        statusCode: 301,
      },
      {
        source: '/places/:path*',
        destination: '/locations',
        statusCode: 301,
      },
      // Additional legacy WordPress routes captured in GSC crawl history
      {
        source: '/marketing-agency/blog',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/marketing-agency',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/marketing-agency/:path*',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/the-power-of-landing-pages-unlocking-conversions-and-boosting-your-online-presence',
        destination: '/blog/high-converting-local-service-landing-page-ux-checklist',
        statusCode: 301,
      },
      {
        source: '/the-ultimate-guide-to-start-up-companies-navigating-the-journey-to-success',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/establishing-a-strong-online-presence-a-step-by-step-guide-2',
        destination: '/blog/high-converting-local-service-landing-page-ux-checklist',
        statusCode: 301,
      },
      {
        source: '/establishing-a-strong-online-presence-a-step-by-step-guide',
        destination: '/blog/high-converting-local-service-landing-page-ux-checklist',
        statusCode: 301,
      },
      {
        source: '/add-listing',
        destination: '/locations',
        statusCode: 301,
      },
      {
        source: '/add-listing/:path*',
        destination: '/locations',
        statusCode: 301,
      },
      // Legacy agency & founder path redirects -> canonical /about & /founder
      {
        source: '/agency',
        destination: '/about',
        statusCode: 301,
      },
      {
        source: '/peter-dimaira',
        destination: '/founder',
        statusCode: 301,
      },
      {
        source: '/contact-us',
        destination: '/contact',
        statusCode: 301,
      },
      // Dead WordPress / RankMath / WooCommerce sitemaps -> clean Next.js sitemap.xml
      {
        source: '/sitemap',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/sitemap.txt',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/sitemap_index.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/page-sitemap.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/post-sitemap.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/category-sitemap.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/dt_portfolio-sitemap.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/product_cat-sitemap.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/sitemap-product.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/sitemap-archives.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
      },
      {
        source: '/sitemap-custom-posts.xml',
        destination: '/sitemap.xml',
        statusCode: 301,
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
