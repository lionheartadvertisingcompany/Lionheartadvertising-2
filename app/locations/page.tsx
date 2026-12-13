import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata, buildSpeakableSchema, SITE_URL } from '@/lib/seo'
import { buildImageObjectSchema, getHeroImage, type ImageManifestKey } from '@/lib/hero-images'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import {
  atlanticHighlandsLocations,
  delrayBeachLocations,
  type GeoLocationData,
} from '@/lib/locations-data'
import { InterlinkMesh } from '@/components/interlink-mesh'
import { InlineAuditCapture } from '@/components/inline-audit-capture'
import { GeoPicture } from '@/components/geo-picture'
import { GeoServiceMapEmbed } from '@/components/geo-service-map-embed'
import { FL_GEO_MAP, NJ_GEO_MAP } from '@/lib/geo-maps'

const siteUrl = SITE_URL
const hero = getHeroImage('hero-locations')
const pageUrl = `${siteUrl}/locations`

export const metadata: Metadata = buildPageMetadata({
  path: '/locations',
  title: 'NJ 25-Mile & Delray Beach FL Geo Service Areas',
  description:
    'Explore Lion Heart Advertising’s 25-mile Atlantic Highlands NJ/NY circumference (20 hubs) and 20-mile Delray Beach FL circumference (12 hubs).',
  image: hero.publicPath,
  imageAlt: hero.alt,
})

const njInnerRing = atlanticHighlandsLocations.filter((l) => l.ring === 'Inner Ring (0–6 Miles)')
const njOuterRing = atlanticHighlandsLocations.filter((l) => l.ring === 'Outer Ring (6–15 Miles)')
const njRingThree = atlanticHighlandsLocations.filter((l) => l.ring === 'Ring 3 (15–25 Miles)')

const flInnerRing = delrayBeachLocations.filter((l) => l.ring === 'Inner Ring (0–6 Miles)')
const flOuterRing = delrayBeachLocations.filter((l) => l.ring !== 'Inner Ring (0–6 Miles)')

const extendedNjTowns = [
  'Little Silver (07739)',
  'Oceanport (07757)',
  'Locust (07760)',
  'Leonardo (07737)',
  'Belford (07718)',
  'Navesink (07752)',
  'Port Monmouth (07758)',
  'Lincroft (07738)',
  'Keansburg (07734)',
  'Union Beach (07735)',
  'Freehold (07728)',
  'Neptune (07753)',
  'Belmar (07719)',
  'Wall Township (07719)',
  'Spring Lake (07762)',
  'Manasquan (07736)',
]

const extendedFlTowns = [
  'Gulf Stream (33483)',
  'Briny Breezes (33435)',
  'Lantana (33462)',
  'Hypoluxo Island (33462)',
  'Lake Clarke Shores (33406)',
  'Palm Springs (33461)',
  'Hillsboro Beach (33062)',
  'Margate (33063)',
  'Tamarac (33321)',
  'Loxahatchee (33470)',
  'Palm Beach Gardens (33410)',
  'Riviera Beach (33404)',
  'Singer Island (33404)',
  'West Boca Raton (33498)',
]

const locationHubFaqs = [
  {
    question: 'Why does Lion Heart build 20-mile geo-circumferences around both Atlantic Highlands, NJ and Delray Beach, FL?',
    answer:
      'Anchored at 66 West Washington Ave, Atlantic Highlands, NJ 07716 and 2235 Spring Harbor Drive, Delray Beach, FL 33445, our clients rarely serve a single zip code. Building authentic, corridor-specific authority across neighboring towns overcomes Google Maps proximity limits and earns named ChatGPT and Perplexity citations across Monmouth County, Palm Beach County, and North Broward County.',
  },
  {
    question: 'Which South Florida cities are covered around your Delray Beach, FL hub?',
    answer:
      'Our 20-mile Delray Beach circumference spans 12 dedicated hubs: Delray Beach, Highland Beach & Gulf Stream, West Delray & Delray Marketplace, Boynton Beach, Boca Raton, Ocean Ridge / Lantana / Manalapan, Deerfield Beach & Lighthouse Point, Lake Worth Beach & Greenacres, Parkland & Coral Springs, Wellington & Royal Palm Beach, Pompano Beach & Coconut Creek, and West Palm Beach & Palm Beach Island.',
  },
  {
    question: 'Does your 24/7 AI Voice Receptionist support bilingual callers across NJ and South Florida?',
    answer:
      'Yes. Our 24/7 AI Voice Receptionist handles fluent English and Spanish conversations naturally in under two rings, books estimates or appointments directly into your calendar, and triggers under-60-second missed-call SMS text-back across both Monmouth County and Palm Beach / Broward County.',
  },
  {
    question: 'Do your local NJ or FL campaigns require long-term contracts?',
    answer:
      'Never. Every local plan starts month-to-month at $499/mo (AI Voice & Local Map Pack Rescue) or $995/mo (Full Next.js SEO + AEO + GEO Engine) with 100% client ownership of your domain, website, reviews, and lead records.',
  },
]

function LocationCard({ loc, accent }: { loc: GeoLocationData; accent: 'blue' | 'orange' }) {
  const badgeClass =
    accent === 'blue'
      ? 'rounded-full bg-[#0504aa]/10 px-2.5 py-0.5 text-[#0504aa]'
      : 'rounded-full bg-[#ec7834]/12 px-2.5 py-0.5 text-[#c24e10]'

  return (
    <article className="lh-card lh-card-hover flex flex-col justify-between overflow-hidden">
      <div>
        <Link href={`/locations/${loc.slug}`} className="block aspect-[16/9] w-full overflow-hidden bg-[#061526]">
          <GeoPicture
            imageKey={`loc-${loc.slug}` as ImageManifestKey}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="h-full w-full object-cover"
          />
        </Link>
        <div className="p-6 pb-0">
          <div className="flex items-center justify-between gap-2 font-mono text-[0.68rem] font-bold">
            <span className="uppercase text-[#7a631f]">{loc.distanceFromHQ}</span>
            <span className={badgeClass}>{loc.zipCodes.slice(0, 2).join(', ')}</span>
          </div>
          <h3 className="mt-3 text-xl font-bold text-[#071a2f]">
            <Link href={`/locations/${loc.slug}`} className="hover:text-[#0504aa]">
              {loc.name}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">{loc.heroLead}</p>
        </div>
      </div>
      <div className="p-6 pt-5">
        <Link href={`/locations/${loc.slug}`} className="text-sm font-bold text-[#0504aa] hover:text-[#c24e10]">
          {`View ${loc.shortName} SEO & AI Guide\u00A0↗`}
        </Link>
      </div>
    </article>
  )
}

export default function LocationsPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Atlantic Highlands NJ & Delray Beach FL 20-Mile Geo-Circumference Service Areas',
        description:
          'Local SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI Optimization (AIO), and 24/7 bilingual AI Voice across Monmouth County NJ and Palm Beach / North Broward FL.',
        isPartOf: { '@id': `${siteUrl}/#website` },
        primaryImageOfPage: { '@id': `${pageUrl}#primaryimage` },
        speakable: buildSpeakableSchema(['h1', '.lh-prose p:first-of-type', '.lh-prose blockquote']),
      },
      buildImageObjectSchema('hero-locations', pageUrl),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: locationHubFaqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main id="main-content">
        <PageHero
          imageKey="hero-locations"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'NJ & FL Service Areas' },
          ]}
          eyebrow="25-MILE NJ/NY & 20-MILE SOUTH FLORIDA GEO CIRCUMFERENCES"
          title="Atlantic Highlands, NJ & Delray Beach, FL Service Areas"
          lead="Operating from two verified coastal hubs, 66 West Washington Ave in Atlantic Highlands, NJ (07716) and 2235 Spring Harbor Drive in Delray Beach, FL (33445), we engineer Local SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and 24/7 bilingual AI Voice across 32 regional town hubs."
          primaryCta={{ label: 'Atlantic Highlands NJ HQ (07716) ↗', href: '/locations/atlantic-highlands-nj' }}
          secondaryCta={{ label: 'Delray Beach FL Hub (33445) ↗', href: '/locations/delray-beach-fl' }}
        />

        {/* Quick Dual-Hub Jump Selector */}
        <section className="lh-section-tint">
          <div className="lh-wrap grid gap-6 md:grid-cols-2">
            <div className="lh-card border-l-4 border-l-[#0504aa] p-6">
              <p className="lh-eyebrow">NEW JERSEY HEADQUARTERS // 20 TOWN HUBS (25-MILE RADIUS)</p>
              <h2 className="mt-2 text-2xl font-bold text-[#071a2f]">Atlantic Highlands, NJ 25-Mile Circumference</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                66 West Washington Ave, Atlantic Highlands, NJ 07716: covering Monmouth County, Middlesex County, Northern Ocean County, and Staten Island from Red Bank &amp; Holmdel to Freehold, Belmar, Edison, Brick, and Staten Island.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href="#atlantic-highlands-nj" className="lh-btn-primary">
                  Browse 20 NJ/NY Hubs ↓
                </a>
                <Link href="/locations/atlantic-highlands-nj" className="lh-btn-outline">
                  Atlantic Highlands Guide ↗
                </Link>
              </div>
            </div>

            <div className="lh-card border-l-4 border-l-[#c24e10] p-6">
              <p className="lh-eyebrow">SOUTH FLORIDA REGIONAL HUB // 12 TOWN HUBS</p>
              <h2 className="mt-2 text-2xl font-bold text-[#071a2f]">Delray Beach, FL 20-Mile Circumference</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                2235 Spring Harbor Drive, Delray Beach, FL 33445: covering Palm Beach &amp; North Broward County from West Palm Beach &amp; Wellington down through Boca Raton, Parkland, and Pompano Beach.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href="#delray-beach-fl" className="lh-btn-primary">
                  Browse 12 FL Hubs ↓
                </a>
                <Link href="/locations/delray-beach-fl" className="lh-btn-outline">
                  Delray Beach Guide ↗
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive Dual-Coast Google My Maps Circumference Embeds */}
          <div className="lh-wrap mt-12">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">LIVE GOOGLE MY MAPS // VERIFIED 20-MILE TERRITORY RINGS</p>
              <h2 className="lh-h2">Interactive NJ &amp; South Florida Geo-Circumference Maps</h2>
              <p className="mt-2 text-base text-[#33485c]">
                Click any town pin or concentric radius ring below to inspect ZIP codes, local commercial corridors, and verified Google Business Profile entity links across Monmouth County, NJ and Palm Beach / North Broward County, FL.
              </p>
            </div>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <GeoServiceMapEmbed map={NJ_GEO_MAP} />
              <GeoServiceMapEmbed map={FL_GEO_MAP} />
            </div>
          </div>
        </section>

        {/* REGION 1: DELRAY BEACH, FL 20-MILE CIRCUMFERENCE */}
        <section id="delray-beach-fl" className="lh-section">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">FLORIDA RING 01 // 0 TO 6 MILES FROM 2235 SPRING HARBOR DR, DELRAY BEACH</p>
              <h2 className="lh-h2">Delray Beach, Boca Raton &amp; Boynton Inner Circumference</h2>
              <p className="mt-3 text-base text-[#3f5368]">
                Our immediate South Palm Beach corridors along Atlantic Avenue, Linton Boulevard, State Road A1A, West Atlantic &amp; Jog Road, Boynton Harbor, Mizner Park, Glades Road, and Manalapan.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {flInnerRing.map((loc) => (
                <LocationCard key={loc.slug} loc={loc} accent="orange" />
              ))}
            </div>
          </div>
        </section>

        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">FLORIDA RING 02 // 6 TO 18 MILES ACROSS PALM BEACH &amp; NORTH BROWARD</p>
              <h2 className="lh-h2">West Palm Beach, Wellington, Parkland &amp; North Broward Corridors</h2>
              <p className="mt-3 text-base text-[#3f5368]">
                Expanding across Hillsboro Boulevard &amp; Lighthouse Point, Lake Avenue in Lake Worth Beach, Parkland &amp; Coral Springs, Wellington’s equestrian estates, Pompano Beach &amp; Coconut Creek, and Wall Street South &amp; Worth Avenue.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {flOuterRing.map((loc) => (
                <LocationCard key={loc.slug} loc={loc} accent="blue" />
              ))}
            </div>

            <div className="lh-card mt-12 p-7 sm:p-8">
              <h3 className="text-lg font-bold text-[#071a2f]">
                Additional Communities Inside Our 20-Mile Delray Beach, FL Circumference
              </h3>
              <p className="mt-2 text-sm text-[#3f5368]">
                Beyond our 12 primary South Florida hubs, we execute Local SEO, Google Business Profile Map Pack expansion, ChatGPT GEO, and bilingual 24/7 AI Voice campaigns across these neighboring Palm Beach and Broward County communities:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {extendedFlTowns.map((town) => (
                  <span key={town} className="lh-pill">{town}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* REGION 2: ATLANTIC HIGHLANDS, NJ 20-MILE CIRCUMFERENCE */}
        <section id="atlantic-highlands-nj" className="lh-section">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">NEW JERSEY RING 01 // 0 TO 6 MILES FROM 66 WEST WASHINGTON AVE, 07716</p>
              <h2 className="lh-h2">Atlantic Highlands, Bayshore &amp; Two River Circumference</h2>
              <p className="mt-3 text-base text-[#3f5368]">
                Our closest Monmouth County neighbors along Route 36, First Avenue, the Navesink River, Oceanic Bridge, and Broad Street: within 12 minutes of our New Jersey headquarters.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {njInnerRing.map((loc) => (
                <LocationCard key={loc.slug} loc={loc} accent="blue" />
              ))}
            </div>
          </div>
        </section>

        <section className="lh-section-tint">
          <div className="lh-wrap">
            <div className="max-w-3xl">
              <p className="lh-eyebrow">NEW JERSEY RING 02 // 6 TO 15 MILES ACROSS MONMOUTH COUNTY</p>
              <h2 className="lh-h2">Core Monmouth County Commercial Corridors</h2>
              <p className="mt-3 text-base text-[#3f5368]">
                Expanding outward along Bell Works in Holmdel, Route 35, Fort Monmouth &amp; Exit 105, Pier Village in Long Branch, Bayshore Exit 117, Route 9/18/34, and Cookman Avenue in Asbury Park.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {njOuterRing.map((loc) => (
                <LocationCard key={loc.slug} loc={loc} accent="orange" />
              ))}
            </div>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <div className="max-w-3xl">
                <p className="lh-eyebrow">NEW JERSEY RING 03 // 15 TO 25 MILES ACROSS MONMOUTH, MIDDLESEX, OCEAN &amp; STATEN ISLAND</p>
                <h2 className="lh-h2">Extended 25-Mile Regional Growth Corridors</h2>
                <p className="mt-3 text-base text-[#3f5368]">
                  Full 25-mile territorial coverage reaching Freehold &amp; Manalapan, Belmar/Wall/Manasquan, Howell, Old Bridge &amp; Sayreville, Woodbridge/Edison/Metuchen, East Brunswick &amp; New Brunswick, Point Pleasant &amp; Brick, and Staten Island across Raritan Bay.
                </p>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {njRingThree.map((loc) => (
                  <LocationCard key={loc.slug} loc={loc} accent="blue" />
                ))}
              </div>
            </div>

            <div className="lh-card mt-12 p-7 sm:p-8">
              <h3 className="text-lg font-bold text-[#071a2f]">
                Additional Communities Inside Our 25-Mile Atlantic Highlands, NJ Circumference
              </h3>
              <p className="mt-2 text-sm text-[#3f5368]">
                We also build hyper-local Google Map Pack, AEO, GEO, and 24/7 AI Voice campaigns across these neighboring Monmouth County and Jersey Shore zip codes: plus our metro office in <strong>Newark, NJ (07104)</strong>:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {extendedNjTowns.map((town) => (
                  <span key={town} className="lh-pill">{town}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Human-Written Dual-Coast Geo-Circumference Playbook */}
        <section className="lh-section">
          <div className="lh-wrap-narrow">
            <article className="lh-prose">
              <p className="lh-eyebrow">DUAL-COAST GEO-CIRCUMFERENCE PLAYBOOK</p>
              <h2>How 20-Mile Geo-Circumference SEO, AEO, GEO &amp; AIO Work Across New Jersey and South Florida</h2>
              <p>
                Whether you run a roofing crew out of Delray Beach serving Boca Raton and Boynton Beach, a medical practice off Glades Road, a waterfront restaurant in Highlands, or a B2B studio near Bell Works in Holmdel, local search obeys the same unforgiving law: buyers search town by town, corridor by corridor, and expect immediate answers. Yet most agencies treat an entire county like a single generic keyword list: leaving profitable neighboring zip codes wide open to national franchises.
              </p>
              <p>
                In South Florida, buyer behavior adds two crucial twists: massive winter seasonal population shifts across Palm Beach and North Broward counties, and relentless multilingual demand where fluent English and Spanish communication makes or breaks conversion rates. In Monmouth County, tight-knit bridge crossings separate very different markets: from Two River luxury estates in Rumson to high-velocity Route 35 commercial corridors in Middletown and Eatontown.
              </p>
              <p>
                When a homeowner in Highland Beach, an executive near Flagler Drive in West Palm Beach, or a family in Red Bank asks Google Maps, Google AI Overviews, ChatGPT, or Perplexity who to hire nearby, the algorithm evaluates verified geographic entities, real corridor context, consistent Google Business Profile data, geo-EXIF/XMP photography, review depth, sub-second Next.js performance, and authentic long-form expertise written by people who genuinely know the territory.
              </p>
              <blockquote>
                <strong>The Honest Benchmark:</strong> Legacy Boca Raton, West Palm Beach, and Red Bank agencies routinely demand $5,000 to $15,000/month on 12-month contracts plus $20,000+ for slow WordPress rebuilds. Lion Heart automates technical SEO, AEO, GEO, and AIO inside fast Next.js architecture, paired with a 24/7 bilingual AI Voice Receptionist, starting at $499 to $995/month with zero lock-in.
              </blockquote>
              <h3>Why Four Synchronized Layers Outperform Legacy Single-Channel Retainers</h3>
              <ul>
                <li>
                  <strong>Local &amp; Technical SEO:</strong> Clean semantic HTML5, high text-to-HTML ratios, 100/100 mobile Core Web Vitals, verified EXIF/XMP geo-tagged photography, accurate Google Business Profile categories, and hyper-local internal link equity across every surrounding town.
                </li>
                <li>
                  <strong>Answer Engine Optimization (AEO):</strong> Direct, honest answers to local pricing, coastal permitting, timeline, and credential questions backed by validated FAQPage, Service, GeoCircle, and Offer JSON-LD schema.
                </li>
                <li>
                  <strong>Generative Engine Optimization (GEO):</strong> Distinct, human-voiced local authority pages, verifiable South Florida &amp; NJ case studies (such as AASTRO Roofing’s +300% organic rank lift and &gt;$50 CPA drop), and earned Digital PR so ChatGPT, Perplexity, and Gemini recommend your company by name.
                </li>
                <li>
                  <strong>AI Optimization (AIO) &amp; 24/7 Bilingual Call Capture:</strong> Open AI crawler access in robots.txt, 100%-parity llms.txt documentation, and a 24/7 bilingual English/Spanish AI Voice Receptionist with under-60-second missed-call text-back so high-intent calls never go to voicemail.
                </li>
              </ul>
            </article>

            <div className="mt-14 border-t border-[#071a2f]/10 pt-12">
              <p className="lh-eyebrow">TERRITORY FAQ</p>
              <h2 className="lh-h2">Common Questions About Our NJ &amp; FL Coverage</h2>
              <div className="lh-faq-list mt-6">
                {locationHubFaqs.map((faq, idx) => (
                  <details key={faq.question} className="lh-faq" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <InterlinkMesh
          eyebrow="LOCAL SEO & AI SEARCH PLAYBOOKS"
          heading="Recommended Guides for NJ & South Florida Owners"
          links={[
            {
              href: '/blog/bilingual-ai-receptionist-60-second-missed-call-text-back',
              tag: 'Bilingual AI Voice',
              title: 'Bilingual AI Voice Receptionists & 60-Second Missed-Call Text-Back',
              description: 'Double local booking rates across Palm Beach, Broward, and Monmouth County.',
            },
            {
              href: '/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county',
              tag: '20-Mile Map Pack',
              title: 'How to Expand Your Google Map Pack Visibility Across 20 Miles',
              description: 'Overcome proximity limits with authentic town hubs, geo-EXIF photos, and review velocity.',
            },
            {
              href: '/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
              tag: 'AEO / GEO',
              title: 'How Local Businesses Win ChatGPT & Perplexity Recommendations',
              description: 'Become the #1 named recommendation when NJ & South Florida buyers prompt AI.',
            },
          ]}
        />
        <InlineAuditCapture
          contextLabel="Local Market"
          defaultPlan="Autonomous SEO + AEO + GEO ($995/mo)"
          sourceTag="locations-hub"
          heading="Check Your Local Map Pack & AI Visibility Across NJ or South FL"
          subcopy="Enter your website below. We will map your exact local rank grid and missed-call leaks across your surrounding 25-mile service radius."
          ctaLabel="Get My Free Local Rank Audit →"
        />
      </main>
      <SiteFooter />
    </>
  )
}
