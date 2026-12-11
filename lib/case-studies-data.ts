import type { ImageManifestKey } from './hero-images'

export interface CaseStudyFaq {
  question: string
  answer: string
}

export interface CaseStudySection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface CaseStudyData {
  slug: string
  clientName: string
  locationLabel: string
  category: string
  imageKey: ImageManifestKey
  headlineMetric: string
  secondaryMetric: string
  metaTitle: string
  metaDesc: string
  h1: string
  eyebrow: string
  lead: string
  directAnswer: string
  verifiedMetrics: { label: string; value: string; note: string }[]
  sections: CaseStudySection[]
  faqs: CaseStudyFaq[]
  relatedServiceSlugs: string[]
  relatedIndustrySlugs: string[]
  relatedLocationSlugs: string[]
}

export const allCaseStudies: CaseStudyData[] = [
  {
    slug: 'aastro-roofing',
    clientName: 'AASTRO Roofing',
    locationLabel: 'Delray Beach & Boca Raton, FL',
    category: 'Local SEO & Paid Search (SEM)',
    imageKey: 'case-aastro',
    headlineMetric: '+300% Organic Ranking Increase',
    secondaryMetric: '> $50 Lower Paid CPA Per Conversion',
    metaTitle: 'AASTRO Roofing Case Study: +300% SEO Lift | Lion Heart',
    metaDesc:
      'How Lion Heart Advertising expanded AASTRO Roofing organic keyword rankings by 300% across South Florida while cutting paid Cost Per Acquisition by over $50.',
    h1: 'AASTRO Roofing: +300% Organic Ranking Lift and Over $50 Lower Paid CPA',
    eyebrow: 'VERIFIED CASE STUDY · SOUTH FLORIDA ROOFING SEO & SEM',
    lead: 'How technical Local SEO, 20-mile territory architecture, and tight paid-search restructuring scaled residential roofing calls while cutting cost per conversion by more than $50.',
    directAnswer:
      'Lion Heart Advertising partnered with AASTRO Roofing in the Delray Beach and Boca Raton, FL corridor to rebuild local search visibility and stop wasted Google Ads spend. By tightening geographic keyword intent, optimizing on-page architecture, and restructuring paid search targeting, organic keyword rankings rose 300% across the target service radius while paid Cost Per Acquisition dropped by more than $50 per conversion.',
    verifiedMetrics: [
      {
        label: 'Organic Ranking Expansion',
        value: '+300%',
        note: 'Verified ranking increase across the target South Florida roofing service radius',
      },
      {
        label: 'Paid Search Efficiency',
        value: '> $50 Drop',
        note: 'Verified reduction in paid advertising Cost Per Acquisition per conversion',
      },
      {
        label: 'Primary Coverage Zone',
        value: '20-Mile Radius',
        note: 'Delray Beach, Boca Raton, Boynton Beach, and Palm Beach County homeowners',
      },
      {
        label: 'Channels Unified',
        value: 'SEO + Paid SEM',
        note: 'Organic Map Pack and local search paired with high-intent paid campaigns',
      },
    ],
    sections: [
      {
        heading: 'The Commercial Problem: Sky-High Roofing Clicks and Thin Local Reach',
        paragraphs: [
          'South Florida residential roofing is one of the most expensive local advertising battles in the United States. Homeowners searching for roof replacement, storm leak repairs, and hurricane-rated tile or metal roofs regularly trigger Google Ads clicks ranging from $65 to $130+ per click during storm season.',
          'Before working with Lion Heart Advertising, AASTRO Roofing faced the exact squeeze trapping most established Palm Beach County contractors: paid search acquisition costs were climbing fast while organic search visibility failed to cover neighboring cities across their full 20-mile service footprint.',
        ],
      },
      {
        heading: 'What Our Technical SEO and SEM Audit Uncovered',
        paragraphs: [
          'Instead of asking the client to raise ad budgets, we audited search term waste, landing page relevance, geographic signal strength, and mobile conversion paths from first impression to phone call.',
        ],
        bullets: [
          'Broad match paid queries were draining ad spend on low-intent DIY queries, out-of-territory searches, and non-commercial competitor research.',
          'Core roofing service pages lacked clean local corridor relevance across surrounding Palm Beach County cities outside the immediate office block.',
          'Paid landing pages and organic service pages were competing without unified intent alignment, pushing Quality Scores down and Cost Per Acquisition up.',
          'Local citations and Google Business Profile categories needed tighter alignment with core high-margin roof replacement and repair services.',
        ],
      },
      {
        heading: 'How Lion Heart Engineered the Turnaround',
        paragraphs: [
          'We rebuilt the search acquisition system around commercial intent first. On the organic side, we structured clean on-page headings, localized service-area content, consistent NAP citation hygiene, and Google Business Profile optimization across the 20-mile South Florida service circumference.',
          'In parallel, we restructured paid search campaigns into tightly segmented geographic and service-intent ad groups with aggressive negative keyword sculpting, call-first mobile extensions, and direct conversion tracking tied to real homeowner inquiries rather than raw clicks.',
        ],
        bullets: [
          'Expanded organic service and local market footprint to capture ready-to-book roof repair and replacement searches across the 20-mile radius.',
          'Eliminated wasted non-buying paid clicks through disciplined negative keyword lists and tighter geographic bid boundaries.',
          'Aligned landing page copy, trust signals, and tap-to-call conversion cues directly with each searcher query to lift conversion rates.',
        ],
      },
      {
        heading: 'Verified Outcome and Lessons for Local Contractors',
        paragraphs: [
          'Organic keyword visibility climbed 300% across the target service territory while paid Cost Per Acquisition fell by more than $50 per conversion. That dual lift is why roofing and home-service owners should never treat SEO and paid search as two separate vendor silos.',
          'When fast local pages, verified Google Business Profile signals, and disciplined paid search work inside one closed loop, every dollar spent works harder and organic rankings compound into long-term equity you keep month after month.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How did Lion Heart reduce AASTRO Roofing paid CPA by over $50?',
        answer:
          'We cut wasted clicks from broad non-buying search terms, tightened geographic radius targeting to profitable service zip codes, and aligned landing page conversion flows directly with each roofing search intent so more clicks converted into real calls.',
      },
      {
        question: 'Can this same SEO and SEM framework work for roofing companies in Monmouth County NJ and South FL?',
        answer:
          'Yes. Today we pair this exact local SEO and paid-search framework with sub-second Next.js web builds, Answer Engine Optimization (AEO/GEO) for ChatGPT and AI Overviews, and 24/7 bilingual AI Voice call capture so crews never lose storm-season leads to voicemail.',
      },
      {
        question: 'How long does it take to see measurable paid CPA savings vs. organic ranking gains?',
        answer:
          'Paid search waste elimination and conversion tracking fixes typically begin improving Cost Per Acquisition within the first 14 to 30 days, while 20-mile organic ranking and Map Pack coverage compound steadily over 60 to 120 days.',
      },
    ],
    relatedServiceSlugs: ['digital-marketing', 'aeo-geo-ai-search', 'google-lsa-management'],
    relatedIndustrySlugs: ['roofing-storm-restoration', 'remodeling-impact-windows-pools'],
    relatedLocationSlugs: ['delray-beach-fl', 'boca-raton-fl', 'boynton-beach-fl'],
  },
  {
    slug: 'diversified-roofing',
    clientName: 'Diversified Roofing',
    locationLabel: 'South Florida',
    category: 'Conversion Funnel Leak Audit & Local SEO',
    imageKey: 'case-diversified',
    headlineMetric: '100% Direct Lead Routing Restored',
    secondaryMetric: 'Third-Party Form Leak Eliminated',
    metaTitle: 'Diversified Roofing Case Study: Funnel Leak Fix | Lion Heart',
    metaDesc:
      'How Lion Heart Advertising uncovered broken third-party form routing leaking Diversified Roofing leads, restored 100% direct ownership, and grew organic calls.',
    h1: 'Diversified Roofing: Uncovering Hidden Form Leaks and Restoring 100% Lead Ownership',
    eyebrow: 'VERIFIED CASE STUDY · FUNNEL DIAGNOSTICS & ORGANIC GROWTH',
    lead: 'Why auditing technical lead routing before spending another dollar on ads rescued warm homeowner roofing inquiries silently leaking away to third parties.',
    directAnswer:
      'During a technical conversion and SEO audit for Diversified Roofing, Lion Heart Advertising discovered that legacy website form routing was silently redirecting warm homeowner estimate requests to third-party directories instead of the client inbox. Restoring direct exclusive routing recovered 100% of inbound web leads immediately and laid the foundation for localized organic search growth.',
    verifiedMetrics: [
      {
        label: 'Direct Lead Ownership',
        value: '100% Restored',
        note: 'Eliminated silent third-party form routing leaks draining warm inquiries',
      },
      {
        label: 'Audit Priority',
        value: 'Funnel First',
        note: 'Fixed conversion capture before scaling traffic or ad spend',
      },
      {
        label: 'Growth Layer Added',
        value: 'Local Organic SEO',
        note: 'Clean on-page hierarchy and localized roofing search signals',
      },
      {
        label: 'Client Asset Control',
        value: '100% Exclusive',
        note: 'Every form submission and phone call routed directly to client team',
      },
    ],
    sections: [
      {
        heading: 'The Hidden Leak Most Business Owners Never Notice',
        paragraphs: [
          'When a local service website gets traffic but the sales calendar feels quiet, most marketing vendors immediately pitch a bigger ad budget or a social media package. At Lion Heart Advertising, our first rule is to inspect the plumbing before turning up the water pressure.',
          'When we ran a live technical intake audit on Diversified Roofing, test submissions revealed a costly failure buried inside legacy site configuration: warm homeowner inquiries were not landing cleanly in the client sales pipeline and were leaking toward third-party directory routing.',
        ],
      },
      {
        heading: 'Technical Diagnostics and Immediate Lead Recovery',
        paragraphs: [
          'Every missed roofing estimate in South Florida represents thousands of dollars in lost gross margin. We traced every form endpoint, email delivery rule, click-to-call link, and mobile navigation path end to end.',
        ],
        bullets: [
          'Replaced compromised third-party form handling with clean, verified direct submission routing owned exclusively by Diversified Roofing.',
          'Verified live form delivery, instant confirmation states, and click-to-call tap paths across mobile and desktop browsers.',
          'Removed competing outbound links and third-party directory distractions that pulled high-intent homeowners off the conversion path.',
        ],
      },
      {
        heading: 'Building Localized Organic Search Visibility on Clean Infrastructure',
        paragraphs: [
          'Once every visitor had a direct, leak-free path to request an estimate or call the office, we launched clean on-page SEO and localized keyword architecture so high-intent local roofing searches flowed into a funnel that actually captured them.',
          'Every service page, heading hierarchy, click-to-call button, and mobile form endpoint was audited end to end across iOS and Android viewports so homeowners checking roof leak quotes from their kitchen table reached Diversified Roofing directly without third-party brokerage friction or hidden lead sharing.',
          'This exact audit-first discipline is why we still embed a free Live Site Audit scanner on our homepage and verify form delivery, CRM webhooks, and 24/7 AI Voice call answering before scaling paid traffic for any NJ or FL client.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How common are silent website form and call-routing leaks on local contractor sites?',
        answer:
          'Far more common than most owners realize. Expired SMTP plugins, old agency lead-aggregator embeds, broken mobile tap links, and unanswered after-hours calls quietly cost local contractors a huge share of inquiries they already paid to earn.',
      },
      {
        question: 'What does Lion Heart check during a free technical funnel audit?',
        answer:
          'We test live form submissions, click-to-call mobile usability, page speed and Core Web Vitals, Google Business Profile accuracy, schema validity, and after-hours phone response speed before recommending any monthly campaign.',
      },
      {
        question: 'Do clients keep full ownership of forms, domains, and lead databases?',
        answer:
          'Yes, 100%. Every form, CRM pipeline, domain, and website codebase we build belongs strictly to your business with zero third-party lead sharing and zero lock-in contracts.',
      },
    ],
    relatedServiceSlugs: ['strategy-analytics', 'web-development', 'ai-voice-receptionist'],
    relatedIndustrySlugs: ['roofing-storm-restoration', 'water-fire-mold-restoration'],
    relatedLocationSlugs: ['delray-beach-fl', 'boynton-beach-fl', 'west-palm-beach-palm-beach-fl'],
  },
  {
    slug: 'big-apple-shopping-bazaar',
    clientName: 'The Big Apple Shopping Bazaar',
    locationLabel: 'Delray Beach & Palm Beach County, FL',
    category: 'Microsoft (Bing) & Google SEM + Local Directories',
    imageKey: 'case-bigapple',
    headlineMetric: 'Lower Regional CPC via Bing + Google SEM',
    secondaryMetric: 'Higher Seasonal Foot Traffic & Merchant Inquiries',
    metaTitle: 'Big Apple Shopping Bazaar Case Study: Bing SEM | Lion Heart',
    metaDesc:
      'How Lion Heart Advertising paired Microsoft (Bing) Ads, Google localized SEM, and directory hygiene to drive Delray Beach foot traffic at lower CPCs.',
    h1: 'The Big Apple Shopping Bazaar: Winning Regional Foot Traffic With Dual Bing & Google SEM',
    eyebrow: 'VERIFIED CASE STUDY · SOUTH FLORIDA RETAIL & BING SEM',
    lead: 'How pairing underpriced Microsoft (Bing) Search Ads with localized Google campaigns and clean local directory profiles lowered Cost Per Click while growing seasonal visitor and vendor demand.',
    directAnswer:
      'Lion Heart Advertising restructured paid search and local directory visibility for The Big Apple Shopping Bazaar in Delray Beach, FL by pairing high-CTR Microsoft (Bing) Ads with localized Google search campaigns and verified business listings. Capturing older, affluent South Florida desktop searchers on Bing lowered average Cost Per Click while increasing seasonal shopper foot traffic and merchant inquiries.',
    verifiedMetrics: [
      {
        label: 'Search Channel Arbitrage',
        value: 'Bing + Google',
        note: 'Captured lower-CPC Microsoft Search traffic ignored by local rivals',
      },
      {
        label: 'Primary Market',
        value: 'Delray Beach, FL',
        note: 'Palm Beach County shoppers, seasonal visitors, and local jewelry/retail vendors',
      },
      {
        label: 'Conversion Focus',
        value: 'Foot Traffic + Vendors',
        note: 'Dual campaigns serving both weekend shoppers and merchant booth inquiries',
      },
      {
        label: 'Local Visibility',
        value: 'Directory Hygiene',
        note: 'Consistent local NAP, hours, and venue details across search engines',
      },
    ],
    sections: [
      {
        heading: 'The Opportunity Most South Florida Advertisers Miss',
        paragraphs: [
          'Nearly every local advertiser in Palm Beach County pours 100% of their search budget into Google Ads, driving auction prices up while ignoring Microsoft (Bing) Search. Yet in Delray Beach, Boca Raton, Boynton Beach, and West Palm Beach, a massive demographic of affluent homeowners, seasonal residents, and desktop buyers default to Edge and Bing every day.',
          'For a landmark multi-vendor retail and jewelry destination like The Big Apple Shopping Bazaar, capturing both weekend shoppers and prospective retail vendors profitably meant going where qualified local attention was underpriced.',
        ],
      },
      {
        heading: 'Dual-Engine Paid Search and Local Directory Architecture',
        paragraphs: [
          'We engineered localized search campaigns across both Microsoft Advertising (Bing) and Google Ads, separating shopper-intent venue searches from commercial vendor and merchant booth queries so ad copy and landing paths spoke directly to each audience.',
        ],
        bullets: [
          'Built tightly geo-targeted Microsoft (Bing) Ads campaigns capturing high-intent local desktop searches at lower Cost Per Click than Google-only auctions.',
          'Paired high-CTR local ad extensions (location, callouts, structured venue highlights) with cleaned-up local directory citations and consistent business hours.',
          'Segmented shopper foot-traffic messaging from vendor-leasing inquiries so budget stayed accountable to both sides of the marketplace.',
        ],
      },
      {
        heading: 'Why Bing + Directory Hygiene Matters Even More in the AI Era',
        paragraphs: [
          'Lowering Cost Per Click through Microsoft Ads was already a proven direct-response edge. Today, Bing index cleanliness and Bing Places accuracy carry a second multiplier: Bing directly feeds live web retrieval for Microsoft Copilot and ChatGPT Search.',
          'Businesses across South Florida and Monmouth County NJ that maintain clean Bing Webmaster indexing, IndexNow pings, and verified local entity data earn both cheaper paid clicks and stronger AI recommendation visibility.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does Lion Heart still recommend Microsoft (Bing) Ads alongside Google Ads in Florida and NJ?',
        answer:
          'Microsoft Search reaches high-income desktop users and seasonal residents across Palm Beach County and Monmouth County at meaningfully lower Cost Per Click because far fewer local businesses actively bid on Bing.',
      },
      {
        question: 'Does Bing optimization also help our business appear in ChatGPT Search?',
        answer:
          'Yes. Bing Webmaster Tools indexing, IndexNow instant submissions, and clean Bing Places NAP consistency feed the exact search index relied on by Microsoft Copilot and ChatGPT web retrieval.',
      },
      {
        question: 'Can you run both local retail/venue foot-traffic campaigns and B2B vendor acquisition?',
        answer:
          'Yes. We separate consumer and B2B audiences into distinct ad groups, landing pages, and call-tracking lines so you see exact Cost Per Acquisition for every channel.',
      },
    ],
    relatedServiceSlugs: ['digital-marketing', 'strategy-analytics', 'geo-exif-gbp-velocity'],
    relatedIndustrySlugs: ['real-estate-commercial-hospitality', 'remodeling-impact-windows-pools'],
    relatedLocationSlugs: ['delray-beach-fl', 'west-delray-kings-point-fl', 'boca-raton-fl'],
  },
]

export const caseStudiesBySlug: Record<string, CaseStudyData> = Object.fromEntries(
  allCaseStudies.map((c) => [c.slug, c]),
)
