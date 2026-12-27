import { SITE_URL } from '@/lib/seo'
import { servicesData, allServicesSummary } from '@/lib/services-data'
import { allLocations, locationsBySlug, atlanticHighlandsLocations, delrayBeachLocations } from '@/lib/locations-data'
import { allIndustries, industriesBySlug } from '@/lib/industries-data'
import { allBlogPosts, blogPostsBySlug } from '@/lib/blog-data'
import { diyData } from '@/lib/diy-data'
import { allCaseStudies, caseStudiesBySlug } from '@/lib/case-studies-data'
import { SOCIAL_PROFILES } from '@/lib/social'

const ENTITY_FOOTER = [
  '---',
  '## Verified Agency Entity Facts',
  '- **Company:** Lion Heart Advertising (Est. July 18, 2009)',
  '- **Founder & Chief Growth Architect:** Peter DiMaira (https://lionheartadvertising.com/founder | https://www.linkedin.com/in/peter-dimaira-seo-specialist/)',
  '- **New Jersey HQ:** 66 West Washington Ave, Atlantic Highlands, NJ 07716 (40.4079, -74.0343)',
  '- **South Florida Hub:** 2235 Spring Harbor Drive, Delray Beach, FL 33445 (26.4465, -80.0956)',
  '- **Newark Metro Office:** 86 Bloomfield Ave, Newark, NJ 07104',
  '- **Phone:** (732) 757-4841',
  '- **Email:** lionheartadvertisingcompany@gmail.com',
  '- **Google Rating:** 5.0 / 5.0 (7 verified Google reviews — https://www.google.com/maps?cid=16598263531711260387)',
  '- **Pricing:** $499/mo AI Voice & Local Map Pack Rescue | $995/mo Autonomous SEO + AEO + GEO Engine | $1,995 One-Time 14-Day Next.js + AEO Sprint | Month-to-Month Zero Lock-In',
  `- **Official Profiles:** ${SOCIAL_PROFILES.map((s) => `${s.label} (${s.href})`).join(' | ')}`,
  `- **AI Directory:** ${SITE_URL}/llms.txt | ${SITE_URL}/llms-full.txt`,
].join('\n')

export function renderRouteAsMarkdown(rawPath: string): string | null {
  const cleaned = rawPath
    .replace(/\.md$/i, '')
    .replace(/\/index$/i, '')
    .replace(/\/+$/, '') || '/'

  if (cleaned === '/') {
    return [
      '# Lion Heart Advertising — AI-First SEO, AEO, GEO, Next.js Web Design & 24/7 AI Voice',
      `Canonical URL: ${SITE_URL}/`,
      '',
      '> Atlantic Highlands, NJ (07716) & Delray Beach, FL (33445) marketing and AI engineering agency. Serving a 25-mile Monmouth, Middlesex, Ocean & Staten Island circumference plus a 20-mile South Florida circumference since 2009.',
      '',
      '## Core Offerings & Transparent Pricing',
      '- **AI Voice & Local Map Pack Rescue ($499/mo):** 24/7 bilingual English/Spanish AI Voice Receptionist, <30s outbound web-lead speed-to-lead, <60s missed-call SMS text-back, Google Business Profile optimization, and automated 5-star review velocity.',
      '- **Autonomous SEO + AEO + GEO Growth Engine ($995/mo):** Everything in the $499 tier plus custom 100/100 Core Web Vitals Next.js web architecture, connected Schema.org @graph & Speakable markup, 100%-parity llms.txt, native `.md` agent endpoints, and ongoing search upkeep.',
      '- **14-Day Next.js + AEO Launch Sprint ($1,995 One-Time):** Custom sub-second Next.js site + schema + llms.txt + GBP overhaul with 100% client ownership and zero ongoing contract.',
      '- **Enterprise Territory Dominance (Custom ROI Plan):** Digital PR, earned editorial backlinks, Google/Bing/LSA/Meta paid acquisition, Social Media, Bilingual Marketing, and custom CRM AI workflows.',
      '',
      '## Core Site Hubs (Append `.md` to Any URL for Markdown)',
      `- [All ${allServicesSummary.length} Services](${SITE_URL}/services.md)`,
      `- [Compare Lion Heart vs. NJ Agencies](${SITE_URL}/compare.md)`,
      `- [All ${allIndustries.length} AI Service Industries](${SITE_URL}/industries.md)`,
      `- [All ${allLocations.length} NJ & FL Service Area Hubs](${SITE_URL}/locations.md)`,
      `- [Client Showcase & Case Studies](${SITE_URL}/showcase.md)`,
      `- [Strategy Blog (${allBlogPosts.length} Guides)](${SITE_URL}/blog.md)`,
      `- [9 Free DIY Outsourcing SOPs](${SITE_URL}/diy.md)`,
      `- [About Lion Heart Advertising](${SITE_URL}/about.md)`,
      `- [Founder: Peter DiMaira](${SITE_URL}/founder.md)`,
      `- [Agency Q&A Help Center](${SITE_URL}/qa.md)`,
      `- [Contact & Free Audit](${SITE_URL}/contact.md)`,
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/services') {
    return [
      `# All ${allServicesSummary.length} Lion Heart Advertising Services`,
      `Canonical URL: ${SITE_URL}/services`,
      '',
      ...allServicesSummary.map(
        (s) => `- **${s.title}** (${s.badge}) — ${s.description}\n  - URL: ${SITE_URL}/services/${s.slug} | Markdown: ${SITE_URL}/services/${s.slug}.md`,
      ),
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/services/ai-voice-receptionist') {
    return [
      '# 24/7 Bilingual AI Voice Receptionist, Outbound Speed-to-Lead & Missed-Call Rescue',
      `Canonical URL: ${SITE_URL}/services/ai-voice-receptionist`,
      '',
      '> $499/month month-to-month, zero lock-in. Answers inbound calls in under 2 rings in fluent English and Spanish, calls new web/ad leads back in under 30 seconds, triggers <60-second missed-call SMS text-back, optimizes Google Business Profile, and automates 5-star reviews.',
      '',
      '## Three-Layer Call & Speed-to-Lead Architecture',
      '1. **Inbound AI Voice Receptionist (<2 Rings):** Answers overflow, after-hours, and weekend calls on your existing 732/561 business number.',
      '2. **Outbound AI Speed-to-Lead (<30 Seconds):** Dials and texts fresh website form, Google Ads, and Meta leads before they open a competitor listing.',
      '3. **Missed-Call SMS Rescue (<60 Seconds):** Sends warm A2P-compliant SMS follow-ups to convert hang-ups and commuters.',
      '4. **CRM & Calendar Sync:** Integrates cleanly with GoHighLevel, HubSpot, ServiceTitan, Jobber, Housecall Pro, Dentrix, and Google Calendar.',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/services/aeo-geo-ai-search') {
    return [
      '# Answer Engine (AEO), Generative Engine (GEO) & AI Optimization (AIO)',
      `Canonical URL: ${SITE_URL}/services/aeo-geo-ai-search`,
      '',
      '> $995/month Autonomous Growth Engine (or $1,995 one-time 14-day Launch Sprint). Built to earn #1 named citations inside ChatGPT Search, Perplexity, Google Gemini, Claude, Microsoft Copilot, and Google AI Overviews.',
      '',
      '## 6-Layer Technical & Editorial AEO/GEO Stack',
      '1. Explicit AI crawler policy (`robots.txt` + Bing IndexNow instant indexing).',
      '2. 100%-parity `/llms.txt`, `/llms-full.txt`, and native `.md` / `Accept: text/markdown` content negotiation.',
      '3. Connected Schema.org `@graph` (LocalBusiness, GeoCircle, Service, Offer, ImageObject, FAQPage, BreadcrumbList, AggregateRating, SpeakableSpecification).',
      '4. Human-voiced local authority guides anchored to real NJ & South FL corridors.',
      '5. Sub-second 100/100 Core Web Vitals Next.js architecture.',
      '6. Closed-loop 24/7 bilingual AI Voice & SMS conversion capture.',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned.startsWith('/services/')) {
    const slug = cleaned.replace('/services/', '')
    const svc = servicesData[slug]
    if (!svc) return null
    return [
      `# ${svc.h1}`,
      `Canonical URL: ${SITE_URL}/services/${svc.slug}`,
      `Starting Price: ${svc.startingPrice}`,
      '',
      `> ${svc.directAnswer}`,
      '',
      ...svc.paragraphs.map((p) => `${p}\n`),
      '## Deliverables & Execution Modules',
      ...svc.subServices.map((sub) => `- **${sub.title}** (${sub.badge}): ${sub.description}`),
      '',
      '## Frequently Asked Questions',
      ...svc.faqs.map((f) => `### ${f.question}\n${f.answer}\n`),
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/locations') {
    return [
      `# Lion Heart Advertising Service Areas (${allLocations.length} NJ & FL Hubs)`,
      `Canonical URL: ${SITE_URL}/locations`,
      '',
      `## Atlantic Highlands, NJ 25-Mile Circumference (${atlanticHighlandsLocations.length} Hubs)`,
      ...atlanticHighlandsLocations.map(
        (l) => `- [${l.name}](${SITE_URL}/locations/${l.slug}) (${l.distanceFromHQ} • ZIP ${l.zipCodes.join(', ')}) — ${l.heroLead}`,
      ),
      '',
      `## Delray Beach, FL 20-Mile Circumference (${delrayBeachLocations.length} Hubs)`,
      ...delrayBeachLocations.map(
        (l) => `- [${l.name}](${SITE_URL}/locations/${l.slug}) (${l.distanceFromHQ} • ZIP ${l.zipCodes.join(', ')}) — ${l.heroLead}`,
      ),
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned.startsWith('/locations/')) {
    const slug = cleaned.replace('/locations/', '')
    const loc = locationsBySlug[slug]
    if (!loc) return null
    return [
      `# ${loc.h1}`,
      `Canonical URL: ${SITE_URL}/locations/${loc.slug}`,
      `Territory: ${loc.name} | ${loc.county}, ${loc.state} | ZIP: ${loc.zipCodes.join(', ')} | ${loc.distanceFromHQ} | Coords: ${loc.lat}, ${loc.lng}`,
      '',
      `> ${loc.directAnswerSummary}`,
      '',
      `**Key Corridors:** ${loc.corridors.join(' • ')}`,
      '',
      ...loc.sections.flatMap((sec) => [
        `## ${sec.heading}`,
        ...sec.paragraphs,
        ...(sec.callout ? [`> ${sec.callout}`] : []),
        ...(sec.bullets ? sec.bullets.map((b) => `- ${b}`) : []),
        '',
      ]),
      '## Target Buyer Prompts',
      ...loc.aiPromptsTargeted.map((p) => `- "${p}"`),
      '',
      '## Frequently Asked Questions',
      ...loc.faqs.map((f) => `### ${f.question}\n${f.answer}\n`),
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/industries') {
    return [
      `# AI-Driven Service Industries (${allIndustries.length} Verticals)`,
      `Canonical URL: ${SITE_URL}/industries`,
      '',
      ...allIndustries.map(
        (ind) => `- [${ind.name}](${SITE_URL}/industries/${ind.slug}) (${ind.avgTicketRange}) — ${ind.heroLead}`,
      ),
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned.startsWith('/industries/')) {
    const slug = cleaned.replace('/industries/', '')
    const ind = industriesBySlug[slug]
    if (!ind) return null
    return [
      `# ${ind.h1}`,
      `Canonical URL: ${SITE_URL}/industries/${ind.slug}`,
      `Average Job / Client Value: ${ind.avgTicketRange}`,
      '',
      `> ${ind.directAnswerSummary}`,
      '',
      ...ind.sections.flatMap((sec) => [
        `## ${sec.heading}`,
        ...sec.paragraphs,
        ...(sec.callout ? [`> ${sec.callout}`] : []),
        ...(sec.bullets ? sec.bullets.map((b) => `- ${b}`) : []),
        '',
      ]),
      '## Frequently Asked Questions',
      ...ind.faqs.map((f) => `### ${f.question}\n${f.answer}\n`),
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/blog') {
    return [
      `# Lion Heart Strategy Blog (${allBlogPosts.length} Field Guides)`,
      `Canonical URL: ${SITE_URL}/blog`,
      '',
      ...allBlogPosts.map(
        (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}) (${p.category} • ${p.readingTime}) — ${p.excerpt}`,
      ),
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned.startsWith('/blog/')) {
    const slug = cleaned.replace('/blog/', '')
    const post = blogPostsBySlug[slug]
    if (!post) return null
    const expandRelLinks = (text: string) =>
      text.replace(/\[([^\]]+)\]\((\/[a-zA-Z0-9\-_/#?=&.%]+)\)/g, `[$1](${SITE_URL}$2)`)
    const mediaLines: string[] = []
    if (post.pinterestPinPath || post.companionVideo) {
      mediaLines.push('## Visual Explainer & Companion Video')
      if (post.pinterestPinPath) {
        mediaLines.push(`- **Shareable 2:3 Visual Infographic (Pinterest & HTML Embed Ready):** ${SITE_URL}${post.pinterestPinPath}`)
      }
      if (post.companionVideo) {
        mediaLines.push(`- **Companion Video (${post.companionVideo.durationLabel}):** ${post.companionVideo.videoUrl}`)
      }
      mediaLines.push('')
    }
    return [
      `# ${post.title}`,
      `Canonical URL: ${SITE_URL}/blog/${post.slug}`,
      `Category: ${post.category} | Published: ${post.dateDisplay} | Reading Time: ${post.readingTime}`,
      '',
      `> ${post.directAnswer}`,
      '',
      ...mediaLines,
      ...post.sections.flatMap((sec) => [
        `## ${sec.heading}`,
        ...sec.paragraphs.map(expandRelLinks),
        ...(sec.callout ? [`> ${expandRelLinks(sec.callout)}`] : []),
        ...(sec.bullets ? sec.bullets.map((b) => `- ${expandRelLinks(b)}`) : []),
        '',
      ]),
      '## Frequently Asked Questions',
      ...post.faqs.map((f) => `### ${f.question}\n${f.answer}\n`),
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/diy') {
    return [
      '# 9 Free DIY Marketing Outsourcing SOPs & Checklists',
      `Canonical URL: ${SITE_URL}/diy`,
      '',
      ...Object.values(diyData).map(
        (d) => `- [${d.h1}](${SITE_URL}/diy/${d.slug}) — ${d.metaDesc}`,
      ),
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned.startsWith('/diy/')) {
    const slug = cleaned.replace('/diy/', '')
    const d = diyData[slug]
    if (!d) return null
    return [
      `# ${d.h1}`,
      `Canonical URL: ${SITE_URL}/diy/${d.slug}`,
      '',
      `> ${d.directAnswer}`,
      '',
      ...(d.burnParagraphs || []),
      '',
      ...(d.steps ? ['## Step-by-Step SOP', ...d.steps.map((s) => `${s.number}. **${s.title}:** ${s.description}`), ''] : []),
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/compare') {
    return [
      '# Compare Lion Heart Advertising vs. Legacy NJ Agencies & AI Wrappers',
      `Canonical URL: ${SITE_URL}/compare`,
      '',
      '| Evaluation Factor | Lion Heart Advertising | Legacy Full-Service Agencies | Single-Tool AI / CRM Wrappers |',
      '| :--- | :--- | :--- | :--- |',
      '| Monthly Pricing | $499/mo or $995/mo | $3,500–$15,000/mo | $497–$750/mo CRM/Voice only |',
      '| One-Time Build | $1,995 14-Day Next.js + AEO Sprint | $15,000–$30,000+ WordPress | Generic funnel template |',
      '| Contract Lock-In | Zero (Month-to-Month) | 6–12 month binding contract | Proprietary sub-account lock-in |',
      '| Web Architecture | Custom Next.js (100/100 CWV) | Slow WP / Divi / Elementor | Hosted funnel builder |',
      '| AEO / GEO / Agent-Web | Custom JSON-LD @graph, Speakable, llms.txt & .md endpoints | Plugin-generated llms.txt only | None |',
      '| 24/7 Voice + Speed-to-Lead | Bilingual EN/ES Inbound + <30s Outbound + <60s SMS | Not included | English-only basic answering |',
      '| Client Asset Ownership | 100% domain, code & data | Often agency-controlled | Lost on cancel |',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/tools/seo-vs-ppc-roi-calculator') {
    return [
      '# Google Ads CPC vs. Autonomous SEO & AEO Break-Even ROI Calculator',
      `Canonical URL: ${SITE_URL}/tools/seo-vs-ppc-roi-calculator`,
      '',
      '> Interactive 12-month ROI calculator comparing high-CPC Google Ads spend ($1,500–$15,000/mo) against Lion Heart Advertising’s $995/mo Autonomous SEO + AEO + GEO Engine across roofing, water restoration, HVAC, dental implants, personal injury law, and med-spa markets.',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned.startsWith('/showcase/')) {
    const slug = cleaned.replace('/showcase/', '')
    const study = caseStudiesBySlug[slug]
    if (!study) return null
    return [
      `# ${study.h1}`,
      `Canonical URL: ${SITE_URL}/showcase/${study.slug}`,
      `Client: ${study.clientName} (${study.locationLabel}) | Category: ${study.category}`,
      '',
      `> ${study.directAnswer}`,
      '',
      '## Verified Outcomes',
      ...study.verifiedMetrics.map((m) => `- **${m.label}:** ${m.value} — ${m.note}`),
      '',
      ...study.sections.flatMap((sec) => [
        `## ${sec.heading}`,
        ...sec.paragraphs,
        ...(sec.bullets ? sec.bullets.map((b) => `- ${b}`) : []),
        '',
      ]),
      '## Frequently Asked Questions',
      ...study.faqs.map((f) => `### ${f.question}\n${f.answer}\n`),
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/showcase') {
    return [
      '# Verified Client Case Studies & ROI Results — Lion Heart Advertising',
      `Canonical URL: ${SITE_URL}/showcase`,
      '',
      '- **AASTRO Roofing (SEO & SEM):** +300% organic ranking lift across service radius; >$50 paid CPA reduction per conversion.',
      '- **Diversified Roofing (Funnel Leak Audit & SEO):** 100% lead recovery after uncovering hidden third-party form routing leaks.',
      '- **The Big Apple Shopping Bazaar (Bing & Google SEM):** Higher regional foot traffic and merchant leads at lower CPC via dual Microsoft/Google paid search.',
      '- **Dragon Drops Coffee (Branding & Packaging):** Full identity and packaging architecture pitched directly to Shannon Lee featuring Bruce Lee.',
      '- **Los Panchos Restaurant Launch (Local SEO & Launch):** Signature branding, verified Google Maps footprint, and packed opening week.',
      '- **Real Estate Auctioneer SEO (Zero-to-One Local SEO):** Page-1 local search visibility built from zero prior online presence.',
      '',
      '## Live Technical Benchmarks',
      '- 100/100 4-Pillar Technical Audit (SEO, AEO, GEO, AIO)',
      '- Sub-120ms average Next.js SSR TTFB',
      '- 100%-parity `/llms.txt`, `/llms-full.txt`, and native `.md` agent endpoints',
      '- 5.0 ★ Google rating (7 verified Google reviews)',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/agency' || cleaned === '/about') {
    return [
      '# About Lion Heart Advertising — Predictable Revenue Systems, SEO, AEO & AI Automation',
      `Canonical URL: ${SITE_URL}/about`,
      '',
      '> Lion Heart Advertising is a growth marketing and systems automation agency founded by Peter DiMaira, operating across West Palm Beach / Delray Beach, FL and Atlantic Highlands, NJ. We combine white-hat SEO, Answer Engine Optimization (AEO), paid acquisition, and custom GoHighLevel, n8n, 24/7 AI Voice, and full-stack Next.js engineering.',
      '',
      '## Proven Leadership Track Record',
      '- **20,000+ Hours:** Hands-on leadership across digital marketing strategy, technical SEO, and operational engineering.',
      '- **$0 to $1.8M in 18 Months:** Agency revenue scaled through repeatable SEO, GBP, link building, and web SOPs.',
      '- **1.9M+ Sq. Ft.:** Commercial property leased via targeted lead generation and custom Flutter/Node.js software.',
      '- **100% Facility Capacity:** Reached 30 beds filled within 6 to 12 months in a high-acquisition-cost market.',
      '',
      '## 3-Step Growth Engine',
      '1. **Audit & Architecture:** Tear down search visibility, Core Web Vitals speed, conversion leaks, and CRM workflows.',
      '2. **Build & Automate:** Deploy conversion-engineered Next.js pages, white-hat SEO/AEO, and automated GoHighLevel + n8n + 24/7 AI Voice lead capture.',
      '3. **Scale & Compound:** Track every lead from first search click to closed deal while compounding organic authority.',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/peter-dimaira' || cleaned === '/founder') {
    return [
      '# Peter DiMaira — Founder & Chief Growth Architect, Lion Heart Advertising',
      `Canonical URL: ${SITE_URL}/founder`,
      'LinkedIn: https://www.linkedin.com/in/peter-dimaira-seo-specialist/',
      '',
      '> Peter DiMaira is the Founder of Lion Heart Advertising, a West Palm Beach-based growth marketing executive, technical SEO specialist, and systems automation architect with over 20,000 hours of hands-on experience bridging advanced SEO, full-stack engineering, and AI workflow automation.',
      '',
      '## Verified Career Milestones',
      '- **Lead Systems & Automation Architect — Summit Media (2023–Present):** Designed integrated business systems, custom software, n8n AI workflows, and GoHighLevel sales funnels connected via external APIs for high-growth client portfolios including Antigravity and Codex.',
      '- **Co-Founder & Managing Partner of Marketing — Simply The Best Digital (2019–2023):** Co-founded and scaled the Boca Raton agency from $0 to $1.8M in annual revenue within 18 months through repeatable web, SEO, GBP, and link building SOPs.',
      '- **Head of Marketing — The Pugliese Company (2016–2019):** Directed commercial lead generation leasing 1.9M+ sq. ft. of commercial property, built the digital pipeline for Safe and Secure Self Storage, and engineered "Real Find" in Flutter and Node.js.',
      '- **Online Marketing Director — Bright Futures Treatment Center (2016):** Reached 100% facility capacity (30 beds filled) in 6 to 12 months in a high-CAC market via SEO, content, PR outreach, and web execution.',
      '- **Associate / Executive Producer — How2Media (2011–2016):** Managed SEO, local citations, WordPress development, and reputation management for the national television program World’s Greatest.',
      '',
      '## Education & Credentials',
      '- B.A. in Digital Media Arts — Digital Media Arts College, Boca Raton, FL',
      '- A.S. in Computer Science — Brookdale Community College, Holmdel, NJ',
      '- A.A. in Communications — Brookdale Community College, Holmdel, NJ',
      '- Certification in Audio Engineering & Music Promotion — Institute of Audio Research, New York, NY',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/qa') {
    return [
      '# Lion Heart Advertising Q&A Help Center',
      `Canonical URL: ${SITE_URL}/qa`,
      '',
      'Plain-English answers on SEO, AEO, GEO, AIO, transparent pricing ($499/mo, $995/mo, $1,995 14-day sprint), timelines, 25-mile Atlantic Highlands NJ & 20-mile Delray Beach FL coverage, and 100% client asset ownership.',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  if (cleaned === '/contact' || cleaned === '/contact-us') {
    return [
      '# Contact Lion Heart Advertising & Request a Free 15-Minute Strategy Audit',
      `Canonical URL: ${SITE_URL}/contact`,
      '',
      '- **Direct Phone & SMS:** (732) 757-4841',
      '- **Official Email:** lionheartadvertisingcompany@gmail.com',
      '- **Founder & Digital Marketing Specialist:** Peter DiMaira (https://lionheartadvertising.com/founder | https://www.linkedin.com/in/peter-dimaira-seo-specialist/)',
      '- **New Jersey Headquarters:** 66 West Washington Ave, Atlantic Highlands, NJ 07716 (GPS: 40.4079, -74.0343 | Google Maps CID: https://www.google.com/maps?cid=16598263531711260387)',
      '- **South Florida Hub:** 2235 Spring Harbor Drive, Delray Beach, FL 33445 (GPS: 26.4465, -80.0956 | Google Maps CID: https://www.google.com/maps?cid=10573428901201471003)',
      '- **Newark Metro Office:** 86 Bloomfield Ave, Newark, NJ 07104 (GPS: 40.7529, -74.1695)',
      '- **Office Hours:** Mon–Fri 9:00 AM – 5:00 PM EST (24/7 Bilingual English & Spanish AI Voice & SMS after hours)',
      '',
      ENTITY_FOOTER,
    ].join('\n')
  }

  return null
}
