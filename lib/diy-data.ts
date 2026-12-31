import type { ImageManifestKey } from './hero-images'

export interface DIYStep {
  number: string
  title: string
  description: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface DIYGuideData {
  slug: string
  heroImageKey: ImageManifestKey
  metaTitle: string
  metaDesc: string
  tagline: string
  h1: string
  lead: string
  directAnswer: string
  burnTitle: string
  burnParagraphs: string[]
  steps: DIYStep[]
  legiitTitle: string
  legiitDesc: string
  legiitLink: string
  checklist: string[]
  faqs: FAQItem[]
  relatedServiceSlug: string
  relatedBlogSlugs: string[]
  relatedDiySlugs: string[]
}

export const diyData: Record<string, DIYGuideData> = {
  'claim-google-map': {
    slug: 'claim-google-map',
    heroImageKey: 'diy-claim-google-map',
    metaTitle: 'How to Claim Google Business Profile Manually | Lion Heart',
    metaDesc:
      'Step-by-step DIY SOP to claim and verify your Google Business Profile, align exact NAP records, pass video verification, and avoid $1,500 retainers.',
    tagline: 'DIY GOOGLE MAPS SOP // ZERO AGENCY MARKUP',
    h1: 'How to Claim & Verify Your Google Business Profile',
    lead: 'A plain-English, zero-fluff blueprint to claim, verify, and lock down your Google Map listing yourself: without paying a $1,500 monthly agency markup.',
    directAnswer:
      'Claiming a Google Business Profile manually takes under an afternoon and costs $0 in software fees: locate or create your listing at google.com/business, match your exact legal Name, Address, and Phone (NAP) to IRS/utility records, complete Google video or postcard verification without editing fields mid-review, and choose one exact primary category plus 2–3 tight secondary categories.',
    burnTitle: 'Why Agencies Charge $1,500/Month for a One-Afternoon Setup',
    burnParagraphs: [
      'One of the easiest markups in local marketing is quoting business owners $1,000 to $1,500 a month just to "claim and babysit" a Google Business Profile. Agencies dress it up as proprietary map engineering, when the truth is straightforward: claiming, verifying, and structuring your profile cleanly takes one focused afternoon and zero recurring license fees.',
      'Whether you operate a storefront on First Avenue in Atlantic Highlands, run service trucks off Route 35 in Middletown, or manage an office in Delray Beach, you should always own your Google Business Profile directly inside your own Google Workspace account: never under an agency login that holds your listing hostage.',
    ],
    steps: [
      {
        number: '01',
        title: 'Check Google Maps for an Existing Unclaimed Listing',
        description:
          'Open Google Maps on desktop and search your exact business name plus city. If a profile already exists, click "Claim this business" or "Own this business?" in the left panel. If nothing exists yet, visit google.com/business signed into your primary business Google account and click "Manage now" to create a clean record.',
      },
      {
        number: '02',
        title: 'Enter Exact Legal NAP Matching Tax & Utility Records',
        description:
          'Type your exact registered legal business name: never stuff extra city or service keywords into the title unless they appear on your state registration, or Google’s automated filter will suspend the listing. Match punctuation verbatim (for example, keep "Suite 100" identical everywhere rather than mixing "Ste 100" and "#100").',
      },
      {
        number: '03',
        title: 'Pass Google Video or Postcard Verification Cleanly',
        description:
          'Most new verifications now require a continuous, unedited 60-to-90-second smartphone video. Plan your walk before pressing record: (1) pan across the street sign and building exterior, (2) show permanent business signage or branded work vehicle, and (3) open up the office door and show tools, workstation, or business paperwork. Never edit your business name, category, or address while verification is pending.',
      },
      {
        number: '04',
        title: 'Lock In One Precision Primary Category & Geo-Tagged Media',
        description:
          'Once verified, select the single most commercial Primary Category (for example, "Roofing Contractor" or "Advertising Agency") plus at most 2–3 closely aligned secondary categories. Set exact operating hours, link directly to your clean HTTPS homepage, and upload real exterior, interior, team, and project photos with clean geo-EXIF location data.',
      },
    ],
    legiitTitle: 'Prefer to Delegate Setup for Under $50 Instead of Doing It Yourself?',
    legiitDesc:
      'If you would rather skip manual directory cross-checks and initial GBP hygiene, you can hire a vetted local SEO freelancer directly on Legiit for a flat one-time project fee: while keeping 100% owner access in your own Google account.',
    legiitLink: 'https://www.legiit.com/services/seo',
    checklist: [
      'Listing is owned by your company Google account (Primary Owner role: never an agency email).',
      'Business name matches official state registration and storefront signage with zero keyword stuffing.',
      'Street address, suite formatting, and local phone number match your website footer character-for-character.',
      'Primary category matches your highest-margin core service; secondary categories limited to 2–3 relevant entries.',
      'At least 5 crisp real-world photos uploaded (exterior signage, workspace, team, and work-in-progress).',
      'Website URL resolves cleanly via HTTPS with HTTP 200 and zero broken redirects.',
    ],
    faqs: [
      {
        question: 'Why do Google Business Profiles get suspended right after creation?',
        answer:
          'Most immediate suspensions come from using a P.O. Box or virtual mailbox as a storefront address, stuffing extra keywords into the business name, or editing core fields (name, address, category) while verification is still pending.',
      },
      {
        question: 'How long does Google video verification take to approve?',
        answer:
          'Most clear, continuous video verifications that clearly show exterior street context, permanent signage, and physical access approve within 2 to 5 business days.',
      },
      {
        question: 'Should home-based service contractors hide their street address on Google Maps?',
        answer:
          'Yes. If customers do not visit your home office, toggle your listing to a Service Area Business (SAB), hide the residential street address publicly, and list your real surrounding service towns and zip codes.',
      },
      {
        question: 'When should we move from DIY Google Maps setup to Lion Heart’s $499/mo plan?',
        answer:
          'Once your listing is verified, if you want automated weekly GBP updates, geo-EXIF photography, 5-star review velocity, and a 24/7 bilingual AI Voice Receptionist answering every Google Maps call in under two rings, our $499/mo Rescue Plan takes over month-to-month.',
      },
    ],
    relatedServiceSlug: 'digital-marketing',
    relatedBlogSlugs: [
      'local-seo-google-map-pack-20-mile-radius-monmouth-county',
      'what-is-lead-generation-comprehensive-guide',
    ],
    relatedDiySlugs: ['local-seo', 'image-optimization', 'clean-phone-number'],
  },

  'clean-phone-number': {
    slug: 'clean-phone-number',
    heroImageKey: 'diy-clean-phone-number',
    metaTitle: 'Fix Spam Likely Phone Numbers & Call Tracking | Lion Heart',
    metaDesc:
      'Remove T-Mobile, Verizon & AT&T Spam Likely flags via FreeCallerRegistry and configure clean Twilio inbound call tracking with whisper prompts.',
    tagline: 'DIY PHONE REPUTATION // CALLER ID & TRACKING SOP',
    h1: 'How to Clean a "Spam Likely" Phone Number & Setup Call Tracking',
    lead: 'Stop watching warm prospects ignore your callbacks. Whitelist your business line directly with major U.S. carriers and build $2/month inbound call tracking yourself.',
    directAnswer:
      'To remove a "Spam Likely" or "Potential Spam" caller ID flag across T-Mobile, AT&T, and Verizon, register your exact legal business name, EIN, physical address, and phone number for free at FreeCallerRegistry.com (covering First Orion, Hiya, and TNS), then use a clean local Twilio number ($1.15/mo) with whisper prompts to track marketing channels cleanly.',
    burnTitle: 'Why Legitimate Local Businesses Get Labeled "Spam Likely"',
    burnParagraphs: [
      'If your estimates and callback attempts suddenly go unanswered, dial your own mobile phone from your office line right now. Predatory robocall networks routinely spoof local area codes: poisoning carrier reputation databases like Hiya, First Orion, and TNS until Verizon, AT&T, and T-Mobile slap "Spam Likely" across innocent local contractors and clinics.',
      'Software vendors try to sell $300/month "reputation protection suites" to fix a problem you can register directly with the three authoritative carrier registries yourself in fifteen minutes for zero dollars.',
    ],
    steps: [
      {
        number: '01',
        title: 'Diagnose Active Carrier Flags Across Networks',
        description:
          'Test outbound calls from your primary office line to three mobile handsets, one on Verizon, one on AT&T, and one on T-Mobile, and note the exact caller ID string displayed. Document every phone number your team dials from so nothing is missed.',
      },
      {
        number: '02',
        title: 'Register Your Business Line on FreeCallerRegistry.com',
        description:
          'Go directly to FreeCallerRegistry.com, which feeds First Orion (T-Mobile), Hiya (AT&T), and TNS (Verizon) simultaneously. Enter your exact legal corporate name, physical street address, business email domain, EIN, and phone numbers. Describe call intent accurately (e.g., "Inbound customer callbacks, appointment confirmations, and service estimates; zero robocalls"). Approval typically propagates in 48 to 72 hours.',
      },
      {
        number: '03',
        title: 'Configure Clean Inbound Call Tracking on Twilio',
        description:
          'Never buy overpriced agency tracking numbers that disappear if you switch vendors. Open your own Twilio account, purchase a dedicated local area-code number (~$1.15/month), and build a simple Twilio Studio Flow using the "Connect Call To" widget forwarding directly to your office or mobile line.',
      },
      {
        number: '04',
        title: 'Add a 2-Second Whisper Prompt to Prove Marketing ROI',
        description:
          'Inside Twilio Studio, insert a "Say/Play" whisper widget directly before the call connects to your phone reading "Incoming lead from Google Maps" or "Website inquiry." Only your staff hears the whisper: giving instant attribution before saying hello.',
      },
    ],
    legiitTitle: 'Rather Have a VoIP Technician Configure Twilio Flows for Under $50?',
    legiitDesc:
      'Hire a vetted VoIP/Twilio freelancer directly on Legiit to wire up your call forwarding, whisper alerts, and missed-call logging inside an account you own 100%.',
    legiitLink: 'https://www.legiit.com/services/programming-tech',
    checklist: [
      'All primary outbound company numbers registered and confirmed on FreeCallerRegistry.com.',
      'CNAM (Caller ID Name) verified with your primary telecom carrier to display your real brand name.',
      'Test calls placed to Verizon, AT&T, and T-Mobile devices confirm zero "Spam Likely" badges.',
      'Dedicated marketing tracking numbers purchased inside a Twilio account owned by your company.',
      'Whisper prompt tested live to confirm clear 2-second channel attribution before greeting.',
      'After-hours forwarding or 24/7 AI Voice / missed-call SMS fallback verified so zero calls hit dead air.',
    ],
    faqs: [
      {
        question: 'Why does a legitimate local phone number suddenly show "Spam Likely"?',
        answer:
          'Numbers get flagged when automated spammers spoof your digits, when your business line was recycled from a previous heavy dialer, or when you have never registered your corporate identity with carrier analytics providers (Hiya, First Orion, TNS).',
      },
      {
        question: 'How long does FreeCallerRegistry take to clear a Spam Likely warning?',
        answer:
          'Most verified small business submissions clear across T-Mobile, AT&T, and Verizon networks within 2 to 5 business days after verification.',
      },
      {
        question: 'Does using a tracking number on Google Business Profile hurt Local SEO?',
        answer:
          'Not if configured correctly: place your tracking number as the Primary phone on Google Business Profile and list your permanent local main line as the Additional phone number so NAP consistency remains 100% intact.',
      },
      {
        question: 'What happens when a clean phone number rings after 5:00 PM?',
        answer:
          'Fixing caller ID gets customers to answer: but 62% of local inquiries still ring while you are busy or closed. Lion Heart’s $499/mo 24/7 Bilingual AI Voice Receptionist and 60-second missed-call text-back catches every single one automatically.',
      },
    ],
    relatedServiceSlug: 'ai-voice-receptionist',
    relatedBlogSlugs: [
      'why-missed-calls-cost-local-businesses-thousands-ai-voice-fix',
      'bilingual-ai-receptionist-60-second-missed-call-text-back',
    ],
    relatedDiySlugs: ['claim-google-map', 'lead-generation', 'local-seo'],
  },

  'image-optimization': {
    slug: 'image-optimization',
    heroImageKey: 'diy-image-optimization',
    metaTitle: 'DIY Image Speed, EXIF & Core Web Vitals Guide | Lion Heart',
    metaDesc:
      'Speed up mobile LCP by compressing oversized website photos, adding explicit width/height attributes, descriptive alt tags, and local geo-EXIF data.',
    tagline: 'DIY SITE SPEED // CORE WEB VITALS & GEO EXIF',
    h1: 'How to Outsource Image Speed & Geo-EXIF Optimization',
    lead: 'Fix the #1 cause of slow mobile load times and failed Core Web Vitals: compressing heavy assets, preventing layout shift, and tagging local photos cleanly for under $50.',
    directAnswer:
      'Fixing slow website images requires four concrete steps: resize photos to exact rendered pixel dimensions (typically 1280×720 for heroes), compress files below 150 KB in optimized JPEG or WebP format, declare explicit width and height HTML attributes plus descriptive alt text on every image element, and embed local EXIF GPS/keyword metadata on original local photography.',
    burnTitle: 'Why Agencies Quote $1,200 to Fix Uncompressed 4 MB Photos',
    burnParagraphs: [
      'Open Google PageSpeed Insights on almost any struggling local service website and the exact same red warning screams at the top: Largest Contentful Paint (LCP) over 5 seconds caused by raw 3 MB to 6 MB stock PNGs and iPhone camera uploads shoved straight onto the homepage.',
      'Agencies love packaging a 45-minute compression cleanup as a "$1,200 Performance Optimization Project." You can audit every oversized asset yourself in five minutes, compress the batch cleanly (or hire a vetted image specialist for under $50), and cut mobile load times in half.',
    ],
    steps: [
      {
        number: '01',
        title: 'Run Google PageSpeed Insights & Export Oversized Assets',
        description:
          'Test your homepage and top service pages in Google PageSpeed Insights (Mobile view). Open the "Properly size images" and "Efficiently encode images" diagnostics to list every image exceeding 150 KB or serving dimensions larger than its rendered container.',
      },
      {
        number: '02',
        title: 'Resize to Exact Display Ratios & Compress Under 150 KB',
        description:
          'Batch-resize hero banners to 1280×720 (16:9) and feature cards to 800×500 (16:10). Export crisp sRGB JPEGs (quality 82–85) or WebP so hero visuals stay under 160 KB and body thumbnails stay under 70 KB with zero visible blur.',
      },
      {
        number: '03',
        title: 'Embed Keyword-Specific Local EXIF & XMP Geo-Metadata',
        description:
          'For local business and Google Business Profile JPEG photos, embed verified WGS-84 GPS coordinates for your real service area alongside clean EXIF title, description, copyright, and keyword tags matching the exact page topic.',
      },
      {
        number: '04',
        title: 'Update HTML Width, Height, Alt Text & Fetch Priority',
        description:
          'Ensure every HTML image element includes explicit width and height attributes (eliminating Cumulative Layout Shift) and a clear, human-readable alt attribute describing the scene and service. Set fetchpriority="high" and loading="eager" on your single above-the-fold hero image, and loading="lazy" on all images below the fold.',
      },
    ],
    legiitTitle: 'Need a Specialist to Batch-Compress & Geo-Tag Your Entire Library?',
    legiitDesc:
      'Hire a vetted speed and image optimization technician on Legiit with our exact size/dimension checklist so you get crisp, web-ready files back in 24 hours.',
    legiitLink: 'https://www.legiit.com/services/seo',
    checklist: [
      'Every hero image is sized cleanly (e.g. 1280×720) and compressed under 180 KB.',
      'Every card and blog thumbnail is compressed under 100 KB with crisp edge clarity.',
      '100% of image tags contain meaningful, non-stuffed descriptive alt attributes (zero Bing/Semrush missing-alt flags).',
      'Explicit width and height attributes declared on every image to achieve 0.00 Cumulative Layout Shift (CLS).',
      'Above-the-fold hero uses loading="eager" + fetchpriority="high"; below-the-fold assets use loading="lazy".',
      'Local JPEG images carry verified EXIF GPS coordinates and page-specific keyword/XMP metadata.',
    ],
    faqs: [
      {
        question: 'Should local businesses use JPEG or WebP for geo-EXIF SEO photos?',
        answer:
          'Optimized JPEGs (quality 82–86) preserve universal EXIF 2.32, Windows XP tags, GPSInfo, and Adobe XMP/IPTC metadata cleanly across Google Business Profile and crawlers while still loading fast (~80–160 KB). WebP works great for UI graphics where EXIF isn’t required.',
      },
      {
        question: 'Why do explicit width and height HTML attributes matter for Google?',
        answer:
          'Declaring exact pixel dimensions lets browsers reserve the exact aspect-ratio box before the image downloads: preventing layout jumps that trigger Cumulative Layout Shift (CLS) penalties in Google Search Console.',
      },
      {
        question: 'Does adding missing alt attributes fix Bing Webmaster and Semrush warnings?',
        answer:
          'Yes. Both Bing Webmaster Tools and Semrush Site Audit specifically flag images missing alt text as accessibility and image-SEO defects. Writing accurate, natural alt text clears those warnings immediately.',
      },
      {
        question: 'Can bloated WordPress themes still fail Core Web Vitals after optimizing images?',
        answer:
          'Yes: if heavy page-builder JavaScript and render-blocking CSS are the real bottleneck. Upgrading to clean Next.js architecture (included in our $995/mo Growth Engine) solves both image and script speed permanently.',
      },
    ],
    relatedServiceSlug: 'web-development',
    relatedBlogSlugs: [
      'nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio',
      'local-seo-google-map-pack-20-mile-radius-monmouth-county',
    ],
    relatedDiySlugs: ['on-page', 'local-seo', 'claim-google-map'],
  },

  'keyword-research': {
    slug: 'keyword-research',
    heroImageKey: 'diy-keyword-research',
    metaTitle: 'Outsource High-Intent Keyword Research | Lion Heart DIY',
    metaDesc:
      'Extract high-converting commercial keywords and AI buyer questions using Semrush/Ahrefs exports without paying $1,000 agency research markups.',
    tagline: 'DIY KEYWORD & AEO RESEARCH // COMMERCIAL INTENT',
    h1: 'How to Outsource Commercial Keyword & AI Prompt Research',
    lead: 'Target the exact searches and ChatGPT buyer prompts that generate phone calls: without paying $1,000 agency "discovery fees" for a 15-minute export.',
    directAnswer:
      'Effective DIY keyword research focuses on buyer intent rather than vanity search volume: list your 5–10 highest-margin core services, identify your top 3 local ranking competitors, export their commercial and question-based keywords from Semrush or Ahrefs (or hire a vetted $40 Legiit researcher to pull the raw CSV), and map each keyword cluster to one dedicated page with zero cannibalization.',
    burnTitle: 'Why Paying $1,000 for a "Keyword Discovery Deck" Is Nonsense',
    burnParagraphs: [
      'When you ask a traditional agency to start SEO, they frequently charge $750 to $1,500 upfront for "Comprehensive Keyword Analysis." In reality, an analyst opens Semrush or Ahrefs, pastes three competitor domains, hits Export CSV, drops the top 50 rows into a branded slide deck, and bills you a grand.',
      'Even worse, agency decks routinely obsess over broad informational keywords with massive volume and zero local buying intent: sending you traffic from three states away that never turns into a single estimate.',
      'In 2026 and 2027, smart local operators expand traditional keyword lists into full conversational buyer prompts. Homeowners across Monmouth County NJ and Palm Beach County FL no longer type only two-word fragments like "roofer NJ"; they ask ChatGPT, Perplexity, and Google AI Mode layered questions naming their town, project scope, insurance requirements, and pricing expectations. Capturing those exact high-intent buyer questions inside one clean spreadsheet costs under $40 when you brief a vetted researcher cleanly.',
    ],
    steps: [
      {
        number: '01',
        title: 'List Your 5–10 Highest-Margin Services & Top 3 Local Competitors',
        description:
          'Write down the exact services that generate your best profit margins (e.g., "standing seam metal roof installation" rather than just "roofing") alongside the exact URLs of the top 3 businesses currently beating you in Google Search and Maps.',
      },
      {
        number: '02',
        title: 'Pull Competitor Gaps & Question Queries (Semrush / Ahrefs)',
        description:
          'Run a Keyword Gap export comparing your domain against those 3 competitors, filtering specifically for Commercial and Transactional intent plus real "How much / Who is / Best near me" question queries that power Google AI Overviews and ChatGPT Search.',
      },
      {
        number: '03',
        title: 'Filter Out Vanity Traffic & Prioritize Low-KD Local Wins',
        description:
          'Remove out-of-area cities and DIY hobby searches. Highlight commercial keywords with Keyword Difficulty (KD) under 35 and strong local modifiers (town names, county names, zip codes, "near me", "cost", "agency", "contractor").',
      },
      {
        number: '04',
        title: 'Assign One Primary Topic Cluster Per URL (Zero Cannibalization)',
        description:
          'Map each distinct service intent to exactly one pillar service page and assign supporting "how / cost / comparison" questions to interlinked blog posts: ensuring two pages never fight each other for the same keyword.',
      },
    ],
    legiitTitle: 'Get Raw Semrush & Ahrefs Competitor Exports for Under $40',
    legiitDesc:
      'Skip paying $139+/month for enterprise SEO subscriptions: commission a vetted keyword researcher on Legiit to deliver clean, intent-tagged spreadsheets.',
    legiitLink: 'https://www.legiit.com/services/seo',
    checklist: [
      'Deliverable comes directly from Ahrefs, Semrush, or Google Keyword Planner (never empty random word scrapers).',
      'Every keyword is labeled by intent: Transactional, Commercial, Local, or Informational.',
      'Includes conversational question queries ("how much...", "best... near me") for AEO and ChatGPT visibility.',
      'Keywords are grouped into clean page-level clusters so no two URLs cannibalize the same primary term.',
      'Local modifiers cover your real 15-to-20-mile service territory and adjacent high-value zip codes.',
    ],
    faqs: [
      {
        question: 'What is the difference between commercial intent and informational keywords?',
        answer:
          'Commercial/transactional keywords signal a buyer ready to hire right now ("roof repair Middletown NJ", "24/7 AI receptionist pricing"). Informational keywords ("how long do asphalt shingles last") educate early-stage researchers and work best as interlinked blog articles supporting your money pages.',
      },
      {
        question: 'Do keywords still matter in the age of ChatGPT and Google AI Overviews?',
        answer:
          'Yes, though phrasing has expanded from two-word fragments into full natural questions. Mapping real buyer questions lets you capture traditional Google rankings and earn direct AI quotes simultaneously.',
      },
      {
        question: 'What is keyword cannibalization and why does Semrush warn about it?',
        answer:
          'Cannibalization happens when multiple thin pages on your site target the exact same keyword: splitting backlinks and confusing Google about which page should rank. Clean one-topic-per-URL mapping eliminates it completely.',
      },
      {
        question: 'Can Lion Heart handle keyword mapping, content, and AEO engineering for us?',
        answer:
          'Yes. Our $995/mo Autonomous SEO + AEO + GEO Engine includes complete local keyword/prompt architecture, human-voiced pillar copy, connected schema markup, and ongoing Search Console optimization.',
      },
      {
        question: 'How often should a local business refresh its keyword and AI prompt research?',
        answer:
          'Run a full competitor gap and Search Console query review once per quarter. Reviewing real queries inside Google Search Console and Bing Webmaster Tools reveals new neighborhood modifiers, seasonal emergency spikes, and high-converting question phrases your competitors missed.',
      },
    ],
    relatedServiceSlug: 'content-creation',
    relatedBlogSlugs: [
      'human-voice-content-clusters-beating-generic-ai-slop',
      'how-to-rank-in-chatgpt-perplexity-google-ai-overviews',
    ],
    relatedDiySlugs: ['on-page', 'local-seo', 'lead-generation'],
  },

  'lead-generation': {
    slug: 'lead-generation',
    heroImageKey: 'diy-lead-generation',
    metaTitle: 'How to Outsource B2B Lead Generation Safely | Lion Heart DIY',
    metaDesc:
      'Protect your primary domain with secondary warmup inboxes, SPF/DKIM/DMARC hygiene, verified B2B prospect lists, and direct appointment setting.',
    tagline: 'DIY B2B OUTBOUND // DOMAIN HYGIENE & VERIFIED LISTS',
    h1: 'How to Outsource B2B Lead Generation & Appointment Setting',
    lead: 'Protect your main business email from spam blacklists while building a verified, high-deliverability B2B outreach pipeline: without $3,500/month agency retainers.',
    directAnswer:
      'To outsource B2B cold outreach safely, never email from your primary company domain: purchase a lookalike secondary domain, verify green SPF/DKIM/DMARC DNS records on MXToolbox, warm the inbox for 14 full days, verify every scraped contact list below a 2% bounce rate with ZeroBounce or NeverBounce, and send short, plain-text value messages.',
    burnTitle: 'Why Cheap "Lead Blast" Agencies Burn Your Company Domain',
    burnParagraphs: [
      'Countless B2B owners sign $2,500 to $4,000 monthly contracts with outbound lead agencies: only to discover two months later that even invoices to existing clients are landing in Gmail and Outlook spam folders. Why? Sloppy vendors blast unverified, recycled contact lists straight from your primary domain with zero warmup.',
      'When you control your own secondary outreach domain, verify every email before a single message sends, and keep copy crisp and human, your deliverability stays pristine and your acquisition cost drops by 70%.',
      'Treat outbound email infrastructure like a commercial phone line: protect sender reputation first, validate every prospect record against real company websites and LinkedIn titles, cap daily sending limits cleanly per mailbox, and pair positive replies with immediate live phone callbacks or automated SMS scheduling so hot B2B conversations never go cold in an unmonitored inbox.',
    ],
    steps: [
      {
        number: '01',
        title: 'Isolate Your Primary Brand With a Secondary Outreach Domain',
        description:
          'Register a clean lookalike domain (for example, if your main site is acmeroofing.com, buy acmeroofingnj.com for ~$12/year) and forward it cleanly to your main site. Never risk your primary operational email reputation on cold outreach.',
      },
      {
        number: '02',
        title: 'Lock Down SPF, DKIM, DMARC & Run a 14-Day Inbox Warmup',
        description:
          'Configure SPF, DKIM, and DMARC DNS records and verify all three show green checks on MXToolbox.com. Run automated peer-to-peer inbox warmup for at least 14 days before sending your first live prospect email, capping initial volume under 30 emails/day per inbox.',
      },
      {
        number: '03',
        title: 'Source Targeted B2B Decision-Makers & Verify Under 2% Bounce',
        description:
          'Hire a vetted B2B researcher to filter contacts strictly by industry, company size, title, and geography (e.g., Monmouth County NJ or Palm Beach County FL). Run 100% of the CSV through ZeroBounce or NeverBounce and delete invalid or catch-all addresses.',
      },
      {
        number: '04',
        title: 'Send Short, Plain-English Value Emails (Zero HTML Brochures)',
        description:
          'Skip heavy newsletter graphics and pushy calendar dumps. Write 4-sentence plain-text notes referencing a concrete observation about the prospect’s business and asking a low-friction question: then pair responses with fast phone or SMS follow-up.',
      },
    ],
    legiitTitle: 'Hire Vetted DNS Techs & Verified B2B List Researchers Directly',
    legiitDesc:
      'Skip middleman markups by commissioning exact technical DNS setup and targeted B2B prospect research directly from high-rated specialists on Legiit.',
    legiitLink: 'https://www.legiit.com/services/leads',
    checklist: [
      'Secondary lookalike outreach domain purchased so primary business email is 100% insulated.',
      'SPF, DKIM, and DMARC DNS records pass green on MXToolbox with zero syntax errors.',
      'Inbox warmed steadily for 14+ days prior to launching prospect campaigns.',
      '100% of scraped B2B emails verified via ZeroBounce/NeverBounce with predicted bounce rate under 2%.',
      'Plain-text copy under 90 words with clear physical mailing address and simple opt-out line.',
      'Replies monitored daily with under-15-minute response protocol or automated CRM routing.',
    ],
    faqs: [
      {
        question: 'Why must I use a secondary domain for B2B cold outreach?',
        answer:
          'Using a dedicated secondary domain insulates your primary corporate domain from recipient spam complaints or filtering: ensuring your client proposals, support emails, and invoices always land in the primary inbox.',
      },
      {
        question: 'How do I verify a freelance B2B lead list before accepting the order?',
        answer:
          'Spot-check 25 contacts against LinkedIn to confirm titles and territories match your brief, and run the full list through an email verifier. Bounce rates above 3% or generic info@ addresses mean the seller cut corners.',
      },
      {
        question: 'Is inbound SEO/AEO lead generation better than cold outreach?',
        answer:
          'Inbound search and AI recommendations convert at far higher close rates because the buyer is actively looking to hire you today. Smart B2B teams combine clean outbound for quick pipeline wins while building compounding SEO, AEO, and GEO equity.',
      },
      {
        question: 'Can Lion Heart automate follow-up on leads and past estimates for us?',
        answer:
          'Yes. Our Custom AI Employees and 24/7 AI Voice & SMS systems automatically follow up with incoming inquiries and revive dormant CRM quotes around the clock.',
      },
      {
        question: 'How many cold emails per day is safe per warmed secondary inbox?',
        answer:
          'Keep daily cold outreach strictly between 25 and 40 emails per warmed mailbox, spaced across business hours with plain-text formatting and zero heavy image attachments. If you need higher volume, scale horizontally across additional properly warmed secondary domains rather than blasting 300 messages from one mailbox.',
      },
    ],
    relatedServiceSlug: 'custom-app-development',
    relatedBlogSlugs: [
      'what-is-lead-generation-comprehensive-guide',
      'custom-ai-employees-crm-automation-small-business-roi',
    ],
    relatedDiySlugs: ['clean-phone-number', 'keyword-research', 'local-ads-video'],
  },

  'local-ads-video': {
    slug: 'local-ads-video',
    heroImageKey: 'diy-local-ads-video',
    metaTitle: 'DIY Google Local Service Ads & Video Guide | Lion Heart',
    metaDesc:
      'Set up Google Guaranteed Local Service Ads (pay-per-lead) directly and commission crisp commercial spokesperson videos without $5,000 markups.',
    tagline: 'DIY PAID LEADS & VIDEO // GOOGLE GUARANTEED LSA',
    h1: 'How to Setup Google Local Service Ads & Video Ads Yourself',
    lead: 'Stop paying lead brokers $100 per shared lead. Claim the Google Guaranteed top slot yourself and produce crisp commercial video cuts for a fraction of studio prices.',
    directAnswer:
      'Google Local Service Ads (LSAs) sit above regular Google Ads and operate on a pay-per-lead basis rather than pay-per-click. Local owners can enroll directly at ads.google.com/local-services-ads using existing liability insurance, state licenses, and Google’s free background check: then pair LSA traffic with fast 24/7 phone response and crisp 30-second vertical/widescreen video ads.',
    burnTitle: 'End Lead-Broker Arbitrage and $5,000 Studio Markups',
    burnParagraphs: [
      'Two silent budget traps drain local trades and professional firms every year: "lead aggregators" selling the exact same homeowner inquiry to five competing companies at once, and agencies charging $4,000 to shoot a basic 30-second spokesperson clip.',
      'Google Local Service Ads put the green "Google Guaranteed" or "Google Screened" trust badge directly at the top of search results, charge only for real exclusive calls, and let you dispute non-lead spam calls for instant billing credits.',
      'Pairing direct Google Guaranteed calls with short, authentic 30-to-60-second vertical and horizontal video cuts filmed right from your shop or job site closes the trust gap before the buyer ever dials. Homeowners in Monmouth County, NJ and Palm Beach County, FL want to see the real owner, license number, and truck on camera, not a polished stock commercial that looks identical to every franchise in town.',
    ],
    steps: [
      {
        number: '01',
        title: 'Enroll Directly in Google Local Service Ads & Upload Credentials',
        description:
          'Visit Google’s Local Services Ads portal under your own business Google account. Select your verified trade/service category, exact service zip codes, upload current proof of general liability insurance and NJ/FL state licenses, and complete the free third-party background check.',
      },
      {
        number: '02',
        title: 'Link Your Google Business Profile Reviews & Enable Call Recording',
        description:
          'Connect your existing Google Business Profile so your 5-star review count displays immediately inside your LSA badge. Google’s LSA ranking algorithm heavily rewards rapid call answer rates, meaning missed calls push your ad down fast.',
      },
      {
        number: '03',
        title: 'Script a Tight 30-Second Direct-Response Commercial Video',
        description:
          'Write a crisp 75-word script following four beats: (1) call out your local town and customer problem in the first 3 seconds, (2) show your clear solution, (3) drop one verifiable trust fact (years licensed, reviews, or written warranty), and (4) give one direct call-to-action.',
      },
      {
        number: '04',
        title: 'Commission Clean Presenter & Vertical/Widescreen Edits',
        description:
          'Hire a vetted video presenter and editor with clean lighting, crisp lapel audio, safe mobile text margins, and burned-in captions so your clip works cleanly across YouTube, Meta Reels, TikTok, and your website.',
      },
      {
        number: '05',
        title: 'Audit LSA Call Recordings Weekly & Send Paid Clicks to One Focused Page',
        description:
          'Block 15 minutes every Friday to listen to incoming LSA recordings, mark booked jobs so Google optimizes toward high-ticket calls, and dispute robocalls or out-of-area inquiries for automatic credit. Whenever you run YouTube or Meta video ads alongside LSA, point clicks to a fast, single-offer landing page with a clickable phone button and a 2-step intake form rather than a cluttered homepage.',
      },
    ],
    legiitTitle: 'Commission Vetted Video Presenters & Commercial Editors Directly',
    legiitDesc:
      'Browse verified video spokespersons and editors on Legiit to produce crisp 1080p horizontal and vertical ad cuts without agency production markups.',
    legiitLink: 'https://www.legiit.com/services/video-creation',
    checklist: [
      'Google LSA account owned directly by your company with active insurance & license verification.',
      'Service areas tightly restricted to profitable zip codes (zero wasted out-of-radius calls).',
      'Weekly LSA inbox review scheduled to dispute robocalls or wrong-service inquiries for credit.',
      'Video ad hooks the local buyer inside the first 3 seconds with clean, legible burned-in captions.',
      'Audio mix tested on a smartphone speaker so music never drowns out speech.',
      '24/7 live call answering enabled so Google LSA’s responsiveness algorithm rewards you with top placement.',
      'Both 16:9 widescreen (YouTube/landing page) and 9:16 vertical (Reels/Shorts/TikTok) masters exported with safe caption margins.',
      'Dedicated conversion landing page wired with clickable tel: links, 2-step form tracking, and verified trade license proof.',
    ],
    faqs: [
      {
        question: 'How are Google Local Service Ads different from standard Google Ads (PPC)?',
        answer:
          'Standard Google Ads charge every time someone clicks your link, even competitors or researchers. Local Service Ads display the Google Guaranteed badge at the very top of results and charge only when a customer calls or messages directly.',
      },
      {
        question: 'Why does missing phone calls ruin Google Local Service Ads performance?',
        answer:
          'Google actively tracks your LSA call answer rate and responsiveness. Businesses that let LSA calls roll to voicemail get throttled in impressions fast, which is why pairing LSA with a 24/7 AI Voice Receptionist pays immediate dividends.',
      },
      {
        question: 'How do I get billing credits for spam or wrong-service LSA calls?',
        answer:
          'Open your Local Services Ads Leads inbox each week, review the call recording or message transcript, and rate every non-qualified inquiry (robocalls, solicitations, out-of-area ZIPs, or services you do not offer) directly inside the Google dashboard. Google’s automated credit system reviews recorded mismatches and applies credits straight back to your monthly ad spend.',
      },
      {
        question: 'What specs should I demand from a freelance commercial video editor?',
        answer:
          'Request 1080p MP4 masters in both 16:9 widescreen (for YouTube and landing pages) and 9:16 vertical (for Reels/Shorts/TikTok), clean caption files (.SRT), safe mobile margins, and royalty-free music licensing.',
      },
      {
        question: 'Does Lion Heart produce on-location NJ/FL commercial videos and Video SEO?',
        answer:
          'Yes. When you are ready to step beyond DIY spokesperson clips into on-location customer testimonials, brand films, and full VideoObject schema SEO, our Video Production team handles everything end-to-end.',
      },
    ],
    relatedServiceSlug: 'video-production',
    relatedBlogSlugs: [
      'short-form-commercial-video-ads-that-actually-convert',
      'video-seo-youtube-schema-local-business-lead-generation',
    ],
    relatedDiySlugs: ['claim-google-map', 'clean-phone-number', 'local-seo'],
  },

  'local-seo': {
    slug: 'local-seo',
    heroImageKey: 'diy-local-seo',
    metaTitle: 'DIY Local SEO Citations & Map Pack Blueprint | Lion Heart',
    metaDesc:
      'Clean duplicate directories, lock in exact NAP consistency across 50+ citations, and climb the Google Local 3-Pack without $1,500/mo retainers.',
    tagline: 'DIY LOCAL SEO // NAP HYGIENE & CITATION SIGNALS',
    h1: 'How to Outsource Local SEO Citations & Map Pack Cleanup',
    lead: 'Audit duplicate listings, lock down exact Name-Address-Phone consistency across top directories, and expand your Google Map Pack reach cleanly.',
    directAnswer:
      'Local Map Pack rankings rely heavily on verifiable NAP (Name, Address, Phone) consistency, zero duplicate directory records, steady 5-star Google review velocity, and localized website signals. Cleaning duplicates and building 50 authoritative local citations is a one-time structural project you can execute or outsource cleanly for under $100 instead of paying $1,500/month retainers.',
    burnTitle: 'Why "Ongoing Monthly Citation Retainers" Drain Small Businesses',
    burnParagraphs: [
      'Walk through the invoice of almost any $1,200/month "Local SEO package" and look closely at month four through month twelve. Many legacy vendors run one bulk citation submission in month one, never touch your website architecture or schema again, and auto-bill your credit card for the rest of the year.',
      'Local citation hygiene is foundational infrastructure: audit it once, suppress conflicting old addresses and duplicate Yelp or YellowPages records, build clean top-tier directories you own permanently, and then put your ongoing energy into real customer reviews and localized authority pages.',
    ],
    steps: [
      {
        number: '01',
        title: 'Create Your Single Master NAP & Entity Sheet',
        description:
          'Write down your exact canonical Business Name, Street Address, Suite format, Local Phone Number, Website URL, Hours, Primary Category, and 150-word description. Every single directory submission must copy-paste from this master sheet verbatim.',
      },
      {
        number: '02',
        title: 'Hunt Down Conflicting Old Addresses & Duplicate Profiles',
        description:
          'Search Google for your phone number and previous street addresses in quotes. List every conflicting or duplicate record across Apple Business Connect, Bing Places, Yelp, BBB, Facebook, MapQuest, and industry directories so they can be merged or corrected.',
      },
      {
        number: '03',
        title: 'Claim Core Data Aggregators & Top 40 Niche Directories',
        description:
          'Ensure you control Apple Business Connect, Bing Places (crucial for ChatGPT Search & Copilot), Yelp, Nextdoor, and top trade-specific directories (such as Angi, Houzz, Avvo, or Healthgrades) before building 30–50 clean secondary citations.',
      },
      {
        number: '04',
        title: 'Verify Live URLs, Account Ownership & Review Velocity',
        description:
          'Require a complete spreadsheet containing every live citation URL plus your direct login credentials. Then establish a simple post-job text message asking satisfied local customers for honest Google reviews mentioning the town and service completed.',
      },
    ],
    legiitTitle: 'Outsource Citation Cleanup & 50-Directory Submissions Safely',
    legiitDesc:
      'Commission a top-rated local citation specialist on Legiit using your master NAP brief: demanding full live URL reports and account login ownership.',
    legiitLink: 'https://www.legiit.com/services/seo',
    checklist: [
      'Master NAP sheet matches Google Business Profile, website footer, and JSON-LD schema character-for-character.',
      'Apple Business Connect and Bing Places for Business claimed and synced directly.',
      'Duplicate or old-address directory listings audited, suppressed, or corrected.',
      'Spot-checked at least 10 delivered citation URLs live in browser with exact NAP accuracy.',
      'Received full login credentials spreadsheet so your business retains 100% directory control.',
      'Automated 5-star Google review request workflow active after every completed client job.',
    ],
    faqs: [
      {
        question: 'What does NAP consistency mean and why does Google care so much?',
        answer:
          'NAP stands for Name, Address, and Phone number. Google and AI answer engines cross-reference dozens of independent web sources to confirm a local business is real: conflicting suite numbers or old disconnected phone lines erode trust and depress Map Pack rankings.',
      },
      {
        question: 'Why is Bing Places suddenly essential for local businesses in 2026?',
        answer:
          'Bing Places feeds Microsoft Bing Maps, Microsoft Copilot, and ChatGPT Search local business retrieval. Syncing your verified Google Business Profile straight into Bing Places takes five minutes and opens up immediate AI discovery upside.',
      },
      {
        question: 'How many directory citations does a local business actually need?',
        answer:
          'Quality beats spam every time. Fifty clean, accurate, indexed listings across major platforms, local chambers, and your specific industry directories outperform 500 junk auto-generated profiles.',
      },
      {
        question: 'How do we expand Map Pack rankings across an entire 20-mile Monmouth County radius?',
        answer:
          'Combine spotless citations with real town-specific authority pages, geo-EXIF photography, consistent reviews, and fast Next.js architecture: all automated inside Lion Heart’s $499–$995/mo growth tiers.',
      },
    ],
    relatedServiceSlug: 'digital-marketing',
    relatedBlogSlugs: [
      'local-seo-google-map-pack-20-mile-radius-monmouth-county',
      'llms-txt-schema-markup-guide-for-local-businesses',
    ],
    relatedDiySlugs: ['claim-google-map', 'on-page', 'image-optimization'],
  },

  'on-page': {
    slug: 'on-page',
    heroImageKey: 'diy-on-page',
    metaTitle: 'DIY On-Page SEO, Headings & Schema Checklist | Lion Heart',
    metaDesc:
      'Audit every on-page SEO signal Semrush, Ahrefs & Google inspect: unique titles, single H1, high text-to-HTML ratio, internal links & JSON-LD.',
    tagline: 'DIY ON-PAGE SEO // TECHNICAL & CONTENT CHECKLIST',
    h1: 'How to Outsource & Audit On-Page SEO Optimization',
    lead: 'Master the exact on-page signals that make Google Search Console, Bing Webmaster Tools, Semrush, and Ahrefs turn 100% green: without paying $800/page agency markups.',
    directAnswer:
      'Spotless on-page SEO requires a unique 45–60 character title tag, a 130–155 character meta description, exactly one H1 heading, logical H2/H3 nesting, a clean self-referencing canonical tag, >=15% text-to-HTML ratio with genuine human-written depth, contextual internal links, explicit image dimensions + alt attributes, and validated Schema.org JSON-LD markup.',
    burnTitle: 'How Legacy Agencies Mark Up $50 On-Page Edits by 1,000%',
    burnParagraphs: [
      'Many agencies bill $400 to $800 per page to "optimize your on-page SEO": then spend fifteen minutes tweaking a Yoast title field while leaving broken heading hierarchies, duplicate meta descriptions, zero structured data, and sluggish 8% text-to-HTML page-builder bloat untouched.',
      'Follow the exact four-stage technical and editorial checklist below to audit your own money pages: or brief an independent specialist with crystal-clear pass/fail standards before paying a single invoice.',
    ],
    steps: [
      {
        number: '01',
        title: 'Lock Down Title Tag, Meta Description & Canonical Parity',
        description:
          'Every indexable URL must have a unique <title> tag between 40 and 60 characters featuring your core service + geography, a persuasive meta description between 125 and 155 characters, and an exact self-referencing HTTPS canonical tag.',
      },
      {
        number: '02',
        title: 'Enforce Clean H1 → H2 → H3 Semantic Heading Hierarchy',
        description:
          'Use strictly one H1 heading per page declaring the primary topic. Organize major sections under clear H2 headings (including question-phrased headings that directly answer buyer questions for Answer Engine Optimization) and nest sub-points cleanly under H3 headings.',
      },
      {
        number: '03',
        title: 'Write Deep Human Prose & Keep Text-to-HTML Ratio High',
        description:
          'Thin 250-word pages wrapped in heavy page-builder divs trigger low text-to-HTML warnings in Semrush. Aim for 900–1,800+ words of authentic, scannable human expertise with clean semantic HTML5 lists, comparison tables, and direct-answer summaries.',
      },
      {
        number: '04',
        title: 'Wire Contextual Internal Links & Validated JSON-LD Schema',
        description:
          'Link every core page naturally to related services, location hubs, and supporting blog guides so zero pages sit orphaned. Embed valid Schema.org JSON-LD (LocalBusiness, Service, BreadcrumbList, FAQPage, ImageObject) and validate cleanly in Google’s Rich Results Test.',
      },
    ],
    legiitTitle: 'Commission Vetted On-Page SEO & Copy Specialists With This Brief',
    legiitDesc:
      'Hire vetted on-page optimizers directly on Legiit and verify every single item against our 6-point QA checklist before approving delivery.',
    legiitLink: 'https://www.legiit.com/services/seo/on-page',
    checklist: [
      'Unique <title> (40–60 chars) and meta description (125–155 chars) with zero site-wide duplicates.',
      'Strictly one H1 tag per page and logical H2 / H3 heading outline including AEO buyer questions.',
      'Self-referencing HTTPS canonical tag matches live URL with zero redirect chains or 404 internal links.',
      'Visible copy exceeds 800 words of authentic human prose with raw text-to-HTML ratio comfortably above 12%.',
      'At least 3 contextual internal links connecting to parent service hubs, local pages, and supporting guides.',
      'JSON-LD structured data passes Google Rich Results Test and Schema.org Validator with zero errors.',
    ],
    faqs: [
      {
        question: 'Why does Semrush flag a low text-to-HTML ratio below 10%?',
        answer:
          'A low text-to-HTML ratio tells crawlers your page is mostly bloated code, nested wrappers, or inline scripts with thin visible substance. Stripping code bloat and publishing clear, helpful long-form prose improves crawl efficiency, Core Web Vitals, and AI extraction.',
      },
      {
        question: 'What is semantic entity optimization vs. old-school keyword stuffing?',
        answer:
          'Keyword stuffing repeats one exact phrase robotically: hurting readability and triggering spam filters. Semantic entity optimization covers the complete web of real concepts, pricing details, local landmarks, and buyer questions naturally expected on an authoritative page.',
      },
      {
        question: 'How many internal links should a service or blog page include?',
        answer:
          'Focus on genuine usefulness rather than rigid quotas: typically 4 to 10 contextual internal links pointing naturally to parent services, neighboring location hubs, related blog posts, and your main conversion path.',
      },
      {
        question: 'Can Lion Heart rebuild our site to pass Semrush, Ahrefs & Webmaster Tools at 100%?',
        answer:
          'Yes. Every Next.js build inside our $995/mo Autonomous SEO + AEO + GEO Engine is engineered and audited across every route to pass Google Search Console, Bing Webmaster Tools, Semrush, and Ahrefs with flying colors.',
      },
    ],
    relatedServiceSlug: 'aeo-geo-ai-search',
    relatedBlogSlugs: [
      'nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio',
      'llms-txt-schema-markup-guide-for-local-businesses',
    ],
    relatedDiySlugs: ['keyword-research', 'image-optimization', 'local-seo'],
  },

  'write-press-release': {
    slug: 'write-press-release',
    heroImageKey: 'diy-write-press-release',
    metaTitle: 'How to Format an AP-Style Press Release | Lion Heart DIY',
    metaDesc:
      'Write AP-style press releases that pass editorial wire checks: headline rules, datelines, 5 Ws inverted pyramid, boilerplate, and direct distribution.',
    tagline: 'DIY DIGITAL PR // AP STYLE & WIRE SYNDICATION SOP',
    h1: 'How to Write & Format an AP-Style Press Release',
    lead: 'Draft clean, journalist-ready press announcements that pass strict wire editorial reviews and build brand citations: without paying $3,000 PR agency markups.',
    directAnswer:
      'An AP-style press release that passes editorial wire review follows five non-negotiable rules: an active, non-promotional headline under 80 characters, an exact uppercase AP dateline (e.g. "ATLANTIC HIGHLANDS, N.J. Dec. 9, 2026: "), a first paragraph answering Who/What/When/Where/Why, one attributed executive quote, and a factual boilerplate ending with a centered "###".',
    burnTitle: 'Skip the $3,000 PR Retainer for a 500-Word News Release',
    burnParagraphs: [
      'Traditional PR firms love treating press release distribution like an exclusive members-only club: charging $2,500 to $4,000 to draft a 500-word announcement and paste it into a wire distribution dashboard that costs a fraction of that fee.',
      'Wire editors and regional business journalists are not impressed by hype or exclamation marks; they look for clean Associated Press (AP) structure, verifiable local facts, and zero promotional fluff. Use this exact blueprint to write press-ready announcements that build real third-party citations for Google News and Generative Engine Optimization (GEO).',
      'In 2026 and 2027, corroborated third-party brand mentions carry massive weight inside ChatGPT Search, Perplexity, and Google AI Overviews. Anchor every quarterly press release around a real local news hook (original county benchmark data, a free community tool launch, seasonal storm safety readiness, or a verifiable service expansion) rather than generic promotional discounts, and send the exact same factual brief straight to regional NJ and South Florida business reporters before syndicating on a wire.',
    ],
    steps: [
      {
        number: '01',
        title: 'Write a Factual, Active Headline Under 80 Characters',
        description:
          'Lead with your company name, an active verb, and concrete news (e.g. "Atlantic Highlands Contractor Launches Storm-Ready Roof Inspections Across Monmouth County"). Strip all superlatives like "Best," "Amazing," or "World-Class": editorial desks reject ad copy immediately.',
      },
      {
        number: '02',
        title: 'Format the Exact AP Dateline & Inverted-Pyramid Lead',
        description:
          'Begin paragraph one with the uppercase city, AP state abbreviation, date, and em-dash: "ATLANTIC HIGHLANDS, N.J. Dec. 9, 2026: ". Your very first sentence must answer Who, What, Where, When, and Why in plain English so an editor can grasp the entire story in five seconds.',
      },
      {
        number: '03',
        title: 'Add Supporting Facts, Local Context & One Grounded Quote',
        description:
          'Use paragraphs two and three for concrete proof (launch dates, local towns served, measurable metrics) followed by one natural executive quote explaining why the milestone matters to customers: not stiff corporate buzzwords. Include 1–2 clean, relevant links back to your canonical site.',
      },
      {
        number: '04',
        title: 'Close With a Clean Boilerplate, Media Contact & "###"',
        description:
          'Finish with a 3-sentence "About [Company Name]" boilerplate containing your exact NAP (street address, phone, website URL), list a real media contact name/email/phone, and center the classic triple-hash mark ("###") at the bottom.',
      },
    ],
    legiitTitle: 'Outsource Direct Press Writing & Google News Wire Distribution',
    legiitDesc:
      'Hire vetted AP-style PR writers and direct syndication services on Legiit for transparent one-time fees instead of bloated PR retainers.',
    legiitLink: 'https://www.legiit.com/services/writing',
    checklist: [
      'Headline is strictly under 80 characters, active voice, with zero promotional hype or exclamation points.',
      'Correct AP-style dateline formatted cleanly at the opening of paragraph one.',
      'Lead paragraph answers Who, What, When, Where, and Why clearly in third-person objective tone.',
      'Includes one natural, attributed quote from a real company leader with accurate title.',
      'Boilerplate matches exact Google Business Profile NAP (Name, Address, Phone, Website URL).',
      'Ends cleanly with real media contact details and centered "###" end-of-release marker.',
    ],
    faqs: [
      {
        question: 'Why do wire services reject small business press releases?',
        answer:
          'The top rejection triggers are first-person sales language ("We are excited to offer..."), hype words ("#1 Best"), missing AP datelines, broken links, or writing a discount coupon instead of a genuine company milestone.',
      },
      {
        question: 'Do press releases still help SEO and AI citations (GEO) in 2026?',
        answer:
          'Yes: when used properly. While syndicated wire links are usually nofollow, consistent factual brand mentions across reputable regional business feeds strengthen brand entity consensus inside Google Knowledge Panels, ChatGPT, and Perplexity.',
      },
      {
        question: 'How long should a business press release be?',
        answer:
          'Aim for 400 to 650 crisp words. That gives journalists and wire aggregators every necessary fact without burying the lead in fluff.',
      },
      {
        question: 'When should we upgrade to Lion Heart’s full Digital PR & Earned Media service?',
        answer:
          'Use DIY releases for routine milestones. When you want custom journalist pitching, local magazine features, podcast placements, and high-authority followed editorial backlinks that lift Ahrefs Domain Rating permanently, partner with our Digital PR team.',
      },
      {
        question: 'How should I wire published press mentions into my website SEO and AEO setup?',
        answer:
          'Archive major press releases cleanly on your newsroom or case-study page, add authoritative media mentions and verified profile links into your LocalBusiness JSON-LD sameAs array, and cross-link the release back to the exact service page or public data study it references.',
      },
    ],
    relatedServiceSlug: 'public-relations',
    relatedBlogSlugs: [
      'how-ap-style-press-releases-boost-geo-brand-citations',
      'earned-backlinks-digital-pr-vs-spammy-link-building',
    ],
    relatedDiySlugs: ['local-seo', 'on-page', 'claim-google-map'],
  },
}
