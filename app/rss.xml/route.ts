import { allBlogPosts } from '@/lib/blog-data'
import { getHeroImage } from '@/lib/hero-images'
import { SITE_URL } from '@/lib/seo'
import type { BlogPost } from '@/lib/blog-types'

export const dynamic = 'force-static'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function escapeCdata(html: string): string {
  return html.replace(/]]>/g, ']]]]><![CDATA[>')
}

function renderPostHtml(post: BlogPost, canonicalUrl: string, imageUrl: string, imageAlt: string): string {
  const parts: string[] = [
    `<p><img src="${escapeXml(imageUrl)}" alt="${escapeXml(imageAlt)}" /></p>`,
    `<p><strong>Quick Answer:</strong> ${escapeXml(post.directAnswer)}</p>`,
  ]

  for (const section of post.sections) {
    parts.push(`<h2>${escapeXml(section.heading)}</h2>`)
    for (const para of section.paragraphs) {
      parts.push(`<p>${escapeXml(para)}</p>`)
    }
    if (section.bullets && section.bullets.length > 0) {
      const items = section.bullets.map((b) => `<li>${escapeXml(b)}</li>`).join('')
      parts.push(`<ul>${items}</ul>`)
    }
    if (section.callout) {
      parts.push(`<blockquote><p>${escapeXml(section.callout)}</p></blockquote>`)
    }
  }

  if (post.faqs.length > 0) {
    parts.push('<h2>Frequently Asked Questions</h2>')
    for (const faq of post.faqs) {
      parts.push(`<h3>${escapeXml(faq.question)}</h3><p>${escapeXml(faq.answer)}</p>`)
    }
  }

  parts.push(
    `<hr /><p><em>Originally published on <a href="${escapeXml(canonicalUrl)}">Lion Heart Advertising</a> (Atlantic Highlands, NJ &amp; Delray Beach, FL). Call (732) 757-4841 or run a <a href="${SITE_URL}/#ai-audit">Free Live AI Visibility Audit</a>.</em></p>`,
  )

  return parts.join('\n')
}

export async function GET() {
  const sortedPosts = [...allBlogPosts].sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished),
  )

  const latestDate = sortedPosts[0]?.datePublished
    ? new Date(`${sortedPosts[0].datePublished}T14:00:00Z`).toUTCString()
    : new Date().toUTCString()

  const itemsXml = sortedPosts
    .map((post) => {
      const canonicalUrl = `${SITE_URL}/blog/${post.slug}`
      const hero = getHeroImage(post.imageKey)
      const imageUrl = `${SITE_URL}${hero.publicPath}`
      const pubDate = new Date(`${post.datePublished}T14:00:00Z`).toUTCString()
      const htmlContent = renderPostHtml(post, canonicalUrl, imageUrl, hero.alt)

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(canonicalUrl)}</link>
      <guid isPermaLink="true">${escapeXml(canonicalUrl)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <category>${escapeXml(post.serviceLabel)}</category>
      <dc:creator>${escapeXml(post.author)}</dc:creator>
      <description>${escapeXml(post.excerpt)}</description>
      <enclosure url="${escapeXml(imageUrl)}" type="image/jpeg" length="0" />
      <media:content url="${escapeXml(imageUrl)}" medium="image" type="image/jpeg">
        <media:title>${escapeXml(post.title)}</media:title>
      </media:content>
      <content:encoded><![CDATA[${escapeCdata(htmlContent)}]]></content:encoded>
    </item>`
    })
    .join('\n')

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Lion Heart Advertising — SEO, AEO, GEO &amp; AI Voice Strategy Blog</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Practical human-voiced guides on Local SEO, Google Map Pack, ChatGPT &amp; Perplexity AEO/GEO, 100/100 Core Web Vitals Next.js websites, and 24/7 bilingual AI Voice lead capture from Lion Heart Advertising (Atlantic Highlands, NJ &amp; Delray Beach, FL).</description>
    <language>en-us</language>
    <lastBuildDate>${latestDate}</lastBuildDate>
    <copyright>Copyright ${new Date().getFullYear()} Lion Heart Advertising</copyright>
    <image>
      <url>${SITE_URL}/assets/og-share.jpg</url>
      <title>Lion Heart Advertising</title>
      <link>${SITE_URL}</link>
    </image>
${itemsXml}
  </channel>
</rss>`

  return new Response(rssXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
