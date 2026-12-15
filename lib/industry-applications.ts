export interface IndustryServiceApplication {
  serviceSlug: string
  pillarTag: string
  headline: string
  painPoint: string
  howItApplies: string
  first30DaysOutcome: string
  ctaLabel: string
}

export interface IndustryApplicationPlan {
  introSummary: string
  recommendedAction: {
    label: string
    href: string
    note: string
  }
  applications: IndustryServiceApplication[]
}

export const industryApplications: Record<string, IndustryApplicationPlan> = {
  'roofing-storm-restoration': {
    introSummary:
      'Roofing contractors rarely have a shortage of demand after heavy wind or hail. They lose $15,000 replacements because calls ring to voicemail while estimators are on ladders and websites force homeowners through slow forms.',
    recommendedAction: {
      label: 'Hear the Live Roofing Storm AI Voice Demo →',
      href: '/demos/ai-voice',
      note: 'Listen to how our bilingual voice agent qualifies leak urgency and books roof inspections in under 90 seconds.',
    },
    applications: [
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'STORM CALL CAPTURE',
        headline: 'Answer Every Storm Call on Ring Two While Crews Are Up on Ladders',
        painPoint: 'After a nor-easter or tropical storm, twenty homeowners call at once and 75% hang up on voicemail.',
        howItApplies: 'Our 24/7 English and Spanish AI Voice Receptionist handles simultaneous storm calls, asks roof material, leak severity, and insurance vs. retail intent, and books inspection windows directly onto your estimator calendar.',
        first30DaysOutcome: 'Live on your existing phone number in 5 business days with under-60-second missed-call SMS text-back.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'geo-exif-gbp-velocity',
        pillarTag: '25-MILE MAP PACK',
        headline: 'Turn Completed Shingle, Tile & Metal Roof Jobs Into 25-Mile Map Pack Rankings',
        painPoint: 'Most roofers rank near their yard address and vanish three towns over in wealthier zip codes.',
        howItApplies: 'We clean broken Google Business Profile categories, embed binary GPS EXIF coordinates into every completed roof photo across Monmouth County or Palm Beach, and publish weekly town-anchored job updates.',
        first30DaysOutcome: 'Cleaned GBP service catalog, UTM-tracked roofing products, and geo-tagged photo cadence live in Week 2.',
        ctaLabel: 'Explore Geo-EXIF GBP Velocity Engine →',
      },
      {
        serviceSlug: 'custom-app-development',
        pillarTag: 'INTERACTIVE ESTIMATOR',
        headline: 'Replace 10-Field Contact Walls With an Instant Roof Cost Calculator',
        painPoint: 'Homeowners checking standing seam metal or shingle ballpark pricing bounce off generic contact forms.',
        howItApplies: 'We embed a fast interactive roof estimator on your Next.js site that gathers address, roof material, and replacement timeline, then pushes clean UTM-attributed opportunities straight into GoHighLevel, AccuLynx, or JobNimbus.',
        first30DaysOutcome: 'Higher-intent driveway inspections where estimators arrive already knowing roof type and budget range.',
        ctaLabel: 'Explore Custom Apps & AI Calculators →',
      },
      {
        serviceSlug: 'google-lsa-management',
        pillarTag: 'GOOGLE GUARANTEED LSA',
        headline: 'Hold Top Google Guaranteed Placement & Recover Junk LSA Lead Credits',
        painPoint: 'Paying $90+ for wrong-number or small repair LSA calls while slow answer rates silently drop your rank.',
        howItApplies: 'We manage zip-code bid controls, pair LSA lines with sub-2-ring AI pickup to keep responsiveness near 100%, and audit call recordings every week to dispute invalid leads back into your budget.',
        first30DaysOutcome: 'Cleaner cost per qualified roof inspection with weekly dispute credit tracking.',
        ctaLabel: 'Explore Google Local Services Ads →',
      },
    ],
  },

  'hvac-air-conditioning': {
    introSummary:
      'HVAC revenue swings wildly between 2 AM emergency breakdowns and quiet spring or fall weeks. Our stack captures urgent no-cool and no-heat calls overnight while filling slow shoulder-season boards from your own customer list.',
    recommendedAction: {
      label: 'Hear the Live 2 AM HVAC Emergency AI Demo →',
      href: '/demos/ai-voice',
      note: 'Test how our AI separates true emergency dispatches from next-morning tune-up slots.',
    },
    applications: [
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: '2 AM EMERGENCY TRIAGE',
        headline: 'Capture Every No-Heat & No-Cool Call Without Burning Out On-Call Techs',
        painPoint: 'When a furnace dies in January or an AC quits in July, homeowners dial the next listing if voicemail answers.',
        howItApplies: 'Our bilingual AI receptionist answers by ring two, screens true emergencies vs. morning diagnostic visits, explains your dispatch fee clearly, and escalates urgent jobs to your on-call tech while booking routine calls straight into morning slots.',
        first30DaysOutcome: 'Zero lost after-hours calls and instant SMS confirmation texts sent to every caller.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'crm-dispatch-ai-integrations',
        pillarTag: 'DISPATCH CRM SYNC',
        headline: 'Write Live Call Transcripts & Bookings Straight Into ServiceTitan or Jobber',
        painPoint: 'Office staff waste mornings manually re-typing answering-service messages with misspelled street names.',
        howItApplies: 'We build direct API bridges connecting your website forms, AI phone transcripts, unit age, and urgency tags directly into ServiceTitan, Jobber, Housecall Pro, or GoHighLevel with zero double entry.',
        first30DaysOutcome: 'Automated sub-2-second lead and transcript delivery straight into your dispatch board.',
        ctaLabel: 'Explore CRM & Dispatch Integrations →',
      },
      {
        serviceSlug: 'email-sms-retention',
        pillarTag: 'SHOULDER-SEASON FILL',
        headline: 'Fill Slow April & October Tune-Up Weeks at $0 Ad Spend',
        painPoint: 'HVAC shops spend thousands on cold spring PPC clicks while 2,000 past repair customers sit untouched in their CRM.',
        howItApplies: 'We run A2P 10DLC compliant two-way SMS and email tune-up reactivation campaigns targeting past repairs, aging 10+ year units, and unclosed replacement quotes so techs stay booked through mild weather.',
        first30DaysOutcome: 'First automated reactivation wave launched cleanly with live two-way calendar booking.',
        ctaLabel: 'Explore Email, SMS & Lead Reactivation →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'SYSTEM SWAP AEO/GEO',
        headline: 'Rank in Google Maps & ChatGPT for High-Margin Full System Replacements',
        painPoint: 'Generic AC repair pages attract $89 diagnostic shoppers instead of $12,000 heat-pump and ductless buyers.',
        howItApplies: 'We build fast Next.js service and town pages for mini-splits, heat pumps, boiler swaps, and IAQ upgrades backed by connected JSON-LD schema and llms.txt so Google AI Overviews and ChatGPT cite your company by name.',
        first30DaysOutcome: 'Full technical SEO, AEO, and GEO foundation indexed across Google Search Console and Bing.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
    ],
  },

  'plumbing-drain-septic': {
    introSummary:
      'Homeowners standing next to a leaking water heater or backed-up main line call from the first three Google Map Pack listings and hire the first company that answers live. We engineer both your top-3 visibility and ring-two booking speed.',
    recommendedAction: {
      label: 'Compare SEO vs. Google Ads ROI for Plumbers →',
      href: '/tools/seo-vs-ppc-roi-calculator',
      note: 'Model your 12-month cost per booked plumbing call across organic Map Pack vs. high-CPC emergency clicks.',
    },
    applications: [
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'RING-TWO BURST-PIPE RESCUE',
        headline: 'Book Urgent Drain, Sewer & Water Heater Callers Before They Redial',
        painPoint: 'Plumbers working under crawlspaces or running jetters cannot stop mid-job to answer every ringing phone.',
        howItApplies: 'Our 24/7 bilingual AI Voice agent answers by ring two, confirms property address, shutoff status, and issue type (slab leak, sewer backup, tankless swap), and texts an instant photo link so techs arrive with the right parts.',
        first30DaysOutcome: 'Sub-2-ring live pickup plus automated photo-intake SMS active across main and tracking numbers.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'digital-marketing',
        pillarTag: 'HIGH-TICKET SERVICE SILOS',
        headline: 'Win High-Margin Sewer Line, Septic & Tankless Water Heater Searches',
        painPoint: 'Competing only on broad plumber keywords drags down average ticket size and wastes paid clicks.',
        howItApplies: 'We launch dedicated local pages for hydro-jetting, trenchless sewer replacement, tankless installs, sump pumps, and septic pumping paired with negative-keyword-hardened Google and Bing Search campaigns.',
        first30DaysOutcome: 'Town-mapped plumbing landing pages live with zero wasted clicks on DIY parts queries.',
        ctaLabel: 'Explore Local Digital Marketing →',
      },
      {
        serviceSlug: 'google-lsa-management',
        pillarTag: 'LSA RANK PROTECTION',
        headline: 'Stay in the Top Google Guaranteed Row Without Paying for Out-of-Area Calls',
        painPoint: 'Missed rings push plumbing accounts down the LSA carousel while irrelevant calls burn weekly budgets.',
        howItApplies: 'We tighten service-type toggles, guard call-answer scores with instant AI backup, and review every recorded LSA call weekly to recover credits on wrong-number or rental-tenant disputes.',
        first30DaysOutcome: 'Verified Google Guaranteed hygiene with structured weekly credit-recovery logs.',
        ctaLabel: 'Explore Google Local Services Ads →',
      },
      {
        serviceSlug: 'reputation-review-management',
        pillarTag: '5-STAR MAP PACK MOAT',
        headline: 'Turn Completed Truck Rolls Into Town-Tagged 5-Star Google Reviews',
        painPoint: 'Great field techs finish five jobs a day without ever asking for a Google review while competitors pull ahead.',
        howItApplies: 'Right after invoice close, our automated SMS review link prompts happy homeowners to mention both the specific repair and town, then publishes timely owner replies that reinforce Map Pack relevance.',
        first30DaysOutcome: 'Automated post-job review engine running on every completed work order.',
        ctaLabel: 'Explore Reputation & 5-Star Reviews →',
      },
    ],
  },

  'electrical-generators-solar': {
    introSummary:
      'Licensed electricians make their real margin on 200-amp service upgrades, whole-home standby generators, and Level 2 EV chargers, not minor outlet calls. We position your business specifically for affluent homeowners planning whole-home power projects.',
    recommendedAction: {
      label: 'Compare Local SEO vs. PPC for Electrical Contractors →',
      href: '/tools/seo-vs-ppc-roi-calculator',
      note: 'See how compounding town-level SEO lowers cost per panel, generator, and EV charger lead.',
    },
    applications: [
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'HIGH-TICKET TRADE AEO',
        headline: 'Own Local Google & ChatGPT Answers for 200A Panels, Generac & EV Chargers',
        painPoint: 'Generic five-page electrician websites never rank for $12,000 standby generator or $4,500 panel upgrade queries.',
        howItApplies: 'We publish detailed Next.js pages covering NJ and FL electrical permit timelines, load calculations, Generac and Kohler installs, and Tesla Wall Connector setups wired with ElectricalContractor JSON-LD and Speakable FAQs.',
        first30DaysOutcome: 'Dedicated high-ticket electrical service hubs live and indexed in Google and Bing.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'ai-omnichannel-inbox',
        pillarTag: 'PHOTO-BASED PRE-QUOTES',
        headline: 'Collect Breaker-Panel Photos by Text in Under 30 Seconds',
        painPoint: 'Estimators burn half a tank of gas driving to quote a simple panel swap or EV charger install.',
        howItApplies: 'Our unified SMS and web-chat AI responds in under 30 seconds, asks homeowners to text one clear photo of their open breaker box and garage wall, and packages the details straight into your estimating pipeline.',
        first30DaysOutcome: 'Instant SMS/web-chat photo qualification saving hours of windshield time every week.',
        ctaLabel: 'Explore Unified AI Omnichannel Inbox →',
      },
      {
        serviceSlug: 'web-development',
        pillarTag: '100/100 CWV SPEED',
        headline: 'Replace Cluttered Contractor Templates With Trust-First Conversion UX',
        painPoint: 'Homeowners spending $15,000 on a standby generator check your license number, reviews, and site speed before dialing.',
        howItApplies: 'We build a sub-second Next.js site showcasing your state electrical license, clean project photography, interactive service-area hubs, and sticky click-to-call buttons built for mobile thumbs.',
        first30DaysOutcome: 'Production-hardened site passing Core Web Vitals and mobile accessibility checks cleanly.',
        ctaLabel: 'Explore Web Development & CRO →',
      },
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'OUTAGE SURGE CAPTURE',
        headline: 'Capture Storm-Outage & Generator Demand Around the Clock',
        painPoint: 'Every coastal storm triggers a 72-hour flood of standby generator and power-loss calls that overwhelm office lines.',
        howItApplies: 'Our 24/7 bilingual AI Voice line answers overflow and evening inquiries cleanly, separates emergency power diagnostics from scheduled generator site surveys, and routes warm estimates straight to your calendar.',
        first30DaysOutcome: 'Zero dropped surge calls during severe weather or weekend evenings.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
    ],
  },

  'water-fire-mold-restoration': {
    introSummary:
      'Water, fire, and mold mitigation firms get squeezed from both ends: $150 emergency PPC clicks and insurance TPA programs taking deep cuts out of every job. We build direct homeowner-first visibility and instant 2 AM warm-transfer dispatch.',
    recommendedAction: {
      label: 'Test Live 24/7 Emergency Dispatch AI Voice →',
      href: '/demos/ai-voice',
      note: 'Hear how calmly our AI captures flood address, standing water depth, and triggers live on-call dispatch.',
    },
    applications: [
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: '2 AM FLOOD DISPATCH',
        headline: 'Answer Panicked Midnight Flood Calls Instantly & Warm-Transfer On-Call Leads',
        painPoint: 'When a basement pipe bursts at 2 AM, one missed ring sends a $9,000 mitigation job straight to a national franchise.',
        howItApplies: 'Our 24/7 bilingual AI Voice receptionist picks up on ring two, calms the homeowner, captures street address, water source, and affected rooms, and warm-transfers live emergencies straight to your on-call project manager.',
        first30DaysOutcome: 'Sub-2-ring emergency answering plus instant SMS arrival confirmation running 24/7.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'DIRECT HOMEOWNER SEO',
        headline: 'Win Organic Flood & Mold Searches Directly Without TPA Fee Splits',
        painPoint: 'Relying solely on third-party administrator carrier programs caps your margin and delays payouts.',
        howItApplies: 'We build IICRC-grounded local mitigation, drying, sewage cleanup, and mold remediation pages engineered for Google Map Pack, Bing, and ChatGPT Search so panicked property owners call you directly first.',
        first30DaysOutcome: 'Multi-town restoration hubs and emergency FAQ schema live across your service radius.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'geo-exif-gbp-velocity',
        pillarTag: 'COASTAL MAP PACK SPEED',
        headline: 'Expand Your Google Map Pack Pin Across Flood-Prone Coastal Towns',
        painPoint: 'Franchise competitors crowd out independent restoration firms across neighboring shore municipalities.',
        howItApplies: 'We post weekly drying-equipment, containment, and moisture-mapping proof tagged with accurate GPS EXIF data across coastal NJ and South Florida zones, strengthening local prominence steadily.',
        first30DaysOutcome: 'Cleaned GBP profile, 24-hour emergency attributes, and geo-verified media pipeline active.',
        ctaLabel: 'Explore Geo-EXIF GBP Velocity Engine →',
      },
      {
        serviceSlug: 'ai-call-scoring-sales-coaching',
        pillarTag: 'INTAKE CONVERSION AUDIT',
        headline: 'Audit Every Paid & Organic Mitigation Call So Zero Live Jobs Slip Away',
        painPoint: 'At $120 to $180 per emergency search click, one mishandled daytime phone call burns hundreds of dollars.',
        howItApplies: 'Our AI call-scoring layer transcribes and grades daytime office calls on empathy, speed to dispatch, and insurance explanation, sending same-day manager alerts if a viable homeowner hangs up unbooked.',
        first30DaysOutcome: 'Automated daily call scorecards and instant unbooked-lead rescue alerts live.',
        ctaLabel: 'Explore AI Call Scoring & Coaching →',
      },
    ],
  },

  'remodeling-impact-windows-pools': {
    introSummary:
      'High-net-worth homeowners planning $50,000+ kitchens, custom pools, or impact windows judge your craftsmanship within seconds of opening your website on their phone. We pair sub-second editorial showcases with long-cycle quote follow-up.',
    recommendedAction: {
      label: 'Inspect Live Coastal Contractor Case Studies →',
      href: '/showcase',
      note: 'See real Core Web Vitals, local SEO, and lead-capture rebuilds engineered for South Florida and NJ contractors.',
    },
    applications: [
      {
        serviceSlug: 'web-development',
        pillarTag: 'FAST PORTFOLIO ARCHITECTURE',
        headline: 'Load Luxury Kitchen, Pool & Impact-Window Galleries in Under One Second',
        painPoint: 'Heavy 25MB WordPress photo galleries stall on mobile and make premium design-build firms look dated.',
        howItApplies: 'We engineer lean Next.js portfolios with next-gen WebP project galleries, town-specific case studies, and sticky consultation CTAs that hit 95 to 100 mobile speed without sacrificing visual craft.',
        first30DaysOutcome: 'Sub-second project showcase live with clean Core Web Vitals and zero layout shift.',
        ctaLabel: 'Explore Web Development & CRO →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'AFFLUENT TOWN HUBS',
        headline: 'Rank Across Rumson, Colts Neck, Boca Raton & Delray Coastal Estates',
        painPoint: 'Broad contractor sites attract price-shoppers instead of waterfront and estate homeowners.',
        howItApplies: 'We write deeply local pages addressing HVHZ impact-window codes, coastal salt-air materials, township permits, and gunite pool engineering so affluent homeowners find you first on Google and ChatGPT.',
        first30DaysOutcome: 'Affluent zip-code authority pages and Service JSON-LD indexed across search and AI engines.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'email-sms-retention',
        pillarTag: 'LONG-CYCLE FOLLOW-UP',
        headline: 'Stay Top-of-Mind Across 30-to-90-Day Design & Permit Decisions',
        painPoint: 'Design-build quotes take weeks for couples to review, and busy project managers stop checking in after day five.',
        howItApplies: 'Automated, respectful SMS and email check-ins share completed nearby projects, financing options, and permit timelines on Days 3, 10, 21, and 45 so warm $60K+ estimates keep moving toward deposit.',
        first30DaysOutcome: 'Automated multi-touch estimate nurture running directly off your CRM pipeline stages.',
        ctaLabel: 'Explore Email, SMS & Lead Reactivation →',
      },
      {
        serviceSlug: 'video-production',
        pillarTag: 'VISUAL PROOF & VIDEO SEO',
        headline: 'Turn Walkthroughs & Drone Footage Into Search-Indexed Trust Assets',
        painPoint: 'Finished pool and kitchen videos sit unseen on Instagram instead of closing website visitors and ranking on Google.',
        howItApplies: 'We structure project walkthroughs and vertical Reels with clear 3-second proof hooks, burned captions, and VideoObject JSON-LD embeds that lift consultation conversion rates across mobile and desktop.',
        first30DaysOutcome: 'Search-indexed project video assets paired with retargeting cuts for active prospects.',
        ctaLabel: 'Explore Commercial Video Production →',
      },
    ],
  },

  'dental-orthodontics': {
    introSummary:
      'Dental and orthodontic practices rarely need more low-margin cleanings. They need steady $5,000+ implant, veneer, and Invisalign consultations, zero front-desk hold drops during check-ins, and empty hygiene chairs automatically backfilled.',
    recommendedAction: {
      label: 'Hear the Live Bilingual Dental AI Receptionist Demo →',
      href: '/demos/ai-voice',
      note: 'Listen to how warmly our English and Spanish voice concierge books implant and Invisalign consults 24/7.',
    },
    applications: [
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'ZERO HOLD-QUEUE BOOKING',
        headline: 'Catch High-Value Implant & Invisalign Callers During Lunch & After 5 PM',
        painPoint: 'Front-desk coordinators verifying insurance and checking in patients inevitably push 25% to 35% of incoming calls to voicemail.',
        howItApplies: 'Our warm, bilingual English and Spanish AI Voice concierge answers overflow, lunch-hour, and evening calls on ring two, answers financing and parking questions calmly, and books new-patient consults onto your schedule.',
        first30DaysOutcome: 'Zero hold-queue drop-offs and bilingual after-hours booking live in 5 business days.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'ai-appointment-confirmation-no-show',
        pillarTag: 'CHAIR BACKFILL SHIELD',
        headline: 'Cut Hygiene & Consult No-Shows With One-Tap Confirm & Waitlist Backfill',
        painPoint: 'Last-minute cancellations leave $600 to $2,500 holes in the doctor or hygiene column that staff lack time to fill.',
        howItApplies: 'Automated 24-hour and 2-hour bilingual SMS/voice confirmations let patients confirm or reschedule with one tap, immediately texting waitlisted patients whenever an opening appears.',
        first30DaysOutcome: 'Automated confirmation and waitlist backfill flows protecting chair utilization every week.',
        ctaLabel: 'Explore AI Appointment Confirmation →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'ELECTIVE PROCEDURE GEO',
        headline: 'Earn Named Google & ChatGPT Recommendations for Implants & Veneers',
        painPoint: 'Generic family-dentist websites fail to rank when patients ask ChatGPT for the best All-on-4 or Invisalign provider nearby.',
        howItApplies: 'We craft doctor-attributed procedure hubs covering dental implants, Invisalign, porcelain veneers, and sedation options backed by Dentist/Person JSON-LD, transparent FAQs, and llms.txt indexing.',
        first30DaysOutcome: 'Elective high-margin procedure pages and verified clinician E-E-A-T schema live.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'bilingual-hispanic-marketing',
        pillarTag: 'ENGLISH & ESPAÑOL GROWTH',
        headline: 'Attract Spanish-Speaking Families Across South Florida & Central NJ',
        painPoint: 'Practices advertising only in English miss an underserved, high-loyalty patient market with lower ad competition.',
        howItApplies: 'We pair culturally fluent Spanish landing pages, bilingual Google Business Profile updates, and native Spanish AI voice booking so patients feel welcomed from search click through check-in.',
        first30DaysOutcome: 'Bilingual patient acquisition funnel live across search, Maps, and phone intake.',
        ctaLabel: 'Explore Bilingual & Hispanic Marketing →',
      },
    ],
  },

  'med-spa-aesthetics-dermatology': {
    introSummary:
      'Med-spa buyers scroll Instagram at 10 PM asking about Botox, filler, or laser packages and book the first clinic that answers warmly. We turn late-night DMs into booked consults and convert one-time promo visitors into predictable 90-day members.',
    recommendedAction: {
      label: 'Hear the Live Med-Spa Concierge AI Demo →',
      href: '/demos/ai-voice',
      note: 'Experience how our AI concierge answers treatment prep questions and collects consult bookings 24/7.',
    },
    applications: [
      {
        serviceSlug: 'ai-omnichannel-inbox',
        pillarTag: '10 PM DM & SMS CONCIERGE',
        headline: 'Respond to Instagram DMs, Web Chat & Texts in Under 30 Seconds 24/7',
        painPoint: 'Nighttime Instagram inquiries about lip filler or laser resurfacing sit untouched until noon, by which time the prospect booked elsewhere.',
        howItApplies: 'Our unified AI inbox responds warmly across Instagram DMs, Facebook Messenger, web chat, and SMS in under 30 seconds, shares realistic treatment info, and guides prospects straight to deposit or consultation booking.',
        first30DaysOutcome: 'Sub-30-second 24/7 concierge live across social DMs, website chat, and SMS.',
        ctaLabel: 'Explore Unified AI Omnichannel Inbox →',
      },
      {
        serviceSlug: 'email-sms-retention',
        pillarTag: '90-DAY REBOOKING LOOP',
        headline: 'Automate 90-Day Botox, Filler & Laser Touch-Up Reminders',
        painPoint: 'Patients love their results, get busy, and stretch 3-month injectables into 6 months, quietly cutting annual clinic revenue in half.',
        howItApplies: 'We configure tasteful, compliant SMS and email maintenance check-ins triggered at day 80 for neuromodulators and quarterly intervals for facials and lasers with one-tap rebooking.',
        first30DaysOutcome: 'Automated retention cadence lifting recurring membership and repeat visit revenue.',
        ctaLabel: 'Explore Email, SMS & Lead Reactivation →',
      },
      {
        serviceSlug: 'social-media-marketing',
        pillarTag: 'ROI-TRACKED META & REELS',
        headline: 'Pair Scroll-Stopping Treatment Reels With Server-Side Meta Attribution',
        painPoint: 'Boosted posts burn ad dollars on curiosity likes without tracking which campaigns actually filled treatment rooms.',
        howItApplies: 'We run geo-targeted Meta ad campaigns using authentic provider explainers and before/after proof wired directly to server-side Meta Conversions API and instant AI DM follow-up.',
        first30DaysOutcome: 'Deduplicated Meta CAPI tracking tied straight to booked aesthetic consultations.',
        ctaLabel: 'Explore Social Media & Paid Social →',
      },
      {
        serviceSlug: 'branding-design',
        pillarTag: 'LUXURY VISUAL TRUST',
        headline: 'Match Your Website Polish to the Experience Inside Your Treatment Rooms',
        painPoint: 'Disjointed booking pages and slow mobile menus erode pricing power in competitive Boca Raton and Red Bank markets.',
        howItApplies: 'We craft an editorial, high-contrast visual system paired with fast Next.js treatment guides and verified provider credentials so new patients trust your injectors before stepping inside.',
        first30DaysOutcome: 'Cohesive brand presentation and high-conversion mobile treatment pages live.',
        ctaLabel: 'Explore Creative Design & Branding →',
      },
    ],
  },

  'medical-chiropractic-wellness': {
    introSummary:
      'Patients dealing with back pain, post-op rehab, or a sick pet hang up on robotic phone trees and book the next local clinic. We replace confusing menus with plain-English symptom SEO and calm ring-two scheduling.',
    recommendedAction: {
      label: 'Hear Calm Ring-Two Clinic Intake AI Live →',
      href: '/demos/ai-voice',
      note: 'Test how naturally our receptionist greets new patients without cold press-1 phone trees.',
    },
    applications: [
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'ZERO PHONE TREES',
        headline: 'Greet Patients in Pain With a Calm Live Voice Instead of Press-1 Menus',
        painPoint: 'Robotic IVR menus and 4-minute hold queues cause frustrated new patients to hang up and call the next clinic on Google Maps.',
        howItApplies: 'Our bilingual AI receptionist answers on ring two in a calm human tone, answers accepted-insurance and parking questions accurately, and routes new evaluations onto your schedule while protecting patient privacy.',
        first30DaysOutcome: 'Immediate elimination of new-patient voicemail drop-off during peak clinic hours.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'SYMPTOM-FIRST LOCAL SEO',
        headline: 'Rank for Specific Conditions Patients Search Before Calling a Clinic',
        painPoint: 'Listing only generic specialty names misses high-intent searches like sciatica relief, sports PT, or same-day vet urgent care.',
        howItApplies: 'We build plain-English condition and treatment pages reviewed for clinician E-E-A-T, wired with MedicalClinic and Physician schema so Google AI Overviews and local searchers discover your practice first.',
        first30DaysOutcome: 'Condition-specific local landing pages and clinician schema live and indexed.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'ai-appointment-confirmation-no-show',
        pillarTag: 'EVALUATION NO-SHOW SHIELD',
        headline: 'Keep Treatment Plans on Track With Automated Confirmations & Backfill',
        painPoint: 'Missed initial evaluations and mid-plan drop-offs leave clinicians sitting idle and slow patient recovery.',
        howItApplies: 'Automated bilingual reminders confirm visits 24 hours and 2 hours prior, offer quick text rescheduling without tying up phone lines, and notify waitlisted patients immediately when a slot frees up.',
        first30DaysOutcome: 'Measurable drop in empty evaluation slots and front-desk reminder call workload.',
        ctaLabel: 'Explore AI Appointment Confirmation →',
      },
      {
        serviceSlug: 'reputation-review-management',
        pillarTag: 'PATIENT TRUST SIGNALS',
        headline: 'Build Steady, HIPAA-Safe Google Reviews Across Every Provider & Town',
        painPoint: 'Competitors with 300+ fresh reviews dominate local Map Pack clicks even when your clinical outcomes are stronger.',
        howItApplies: 'We trigger polite post-visit review invitations and publish strictly HIPAA-compliant owner responses (never revealing protected health details) that boost local trust and Map Pack prominence.',
        first30DaysOutcome: 'Consistent weekly review velocity running cleanly with zero compliance guesswork.',
        ctaLabel: 'Explore Reputation & 5-Star Reviews →',
      },
    ],
  },

  'law-firms-legal-intake': {
    introSummary:
      'Law firms routinely pay $120 to $250 per Google Ads click only to lose urgent injury, family, or defense calls after 5 PM and on weekends. We combine compounding Legal SEO, ChatGPT citation authority, and 24/7 bilingual legal intake.',
    recommendedAction: {
      label: 'Hear 24/7 Bilingual Legal Intake AI Live →',
      href: '/demos/ai-voice',
      note: 'Listen to how our legal intake agent gathers incident facts cleanly in English or Spanish without giving legal advice.',
    },
    applications: [
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: '24/7 BILINGUAL LEGAL INTAKE',
        headline: 'Capture Night & Weekend Case Calls in English & Spanish Without Delay',
        painPoint: 'Accident victims and urgent family-law callers dial at 9 PM and on Sundays when receptionist desks are closed.',
        howItApplies: 'Our bilingual AI intake line answers on ring two, follows strict non-advice guardrails, captures incident date, county, injuries, or matter type, and triggers immediate attorney callback alerts for qualified cases.',
        first30DaysOutcome: '24/7 English and Spanish intake running with instant structured case summaries to partners.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'NAMED ATTORNEY GEO',
        headline: 'Earn Cited Recommendations in ChatGPT, Perplexity & Google AI Overviews',
        painPoint: 'Thin brochure firm sites get ignored by AI answer engines looking for verifiable credentials and state-specific statute depth.',
        howItApplies: 'We connect Attorney Person schema, state Bar admissions, county-specific practice guides, Speakable FAQs, and llms.txt feeds so prospective clients asking AI for top local counsel see your firm cited clearly.',
        first30DaysOutcome: 'Full Attorney/LegalService JSON-LD graph and local statute guides indexed cleanly.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'public-relations',
        pillarTag: 'EARNED LEGAL AUTHORITY',
        headline: 'Build High-Trust Editorial Mentions That Slash Reliance on $150 PPC Clicks',
        painPoint: 'Buying spammy directory backlinks risks YMYL rankings, while paying forever for legal PPC squeezes firm margins.',
        howItApplies: 'We pair AP-style firm announcements, community commentary, and white-hat Digital PR outreach to earn genuine local news and legal citations that lift Domain Rating and organic case volume.',
        first30DaysOutcome: 'Structured Digital PR authority roadmap and verified sameAs entity footprint live.',
        ctaLabel: 'Explore Public Relations & Digital PR →',
      },
      {
        serviceSlug: 'ai-call-scoring-sales-coaching',
        pillarTag: 'INTAKE CALL GRADING',
        headline: 'Score Every Daytime Intake Call & Rescue Unsigned Viable Inquiries Same Day',
        painPoint: 'Partners spend tens of thousands generating calls without seeing how many qualified prospects get brushed off at the front desk.',
        howItApplies: 'Every intake call is transcribed and scored on empathy, conflict-check capture, and consultation booking, with same-day partner alerts whenever a high-value prospect hangs up without a scheduled consult.',
        first30DaysOutcome: 'Weekly intake conversion scorecards and live rescue alerts protecting retainer ROI.',
        ctaLabel: 'Explore AI Call Scoring & Coaching →',
      },
    ],
  },

  'marine-yacht-auto-services': {
    introSummary:
      'Boat owners along Sandy Hook Bay or the Intracoastal and exotic car collectors arriving for the season search Google Maps first. We combine waterfront marina town pages, fast PPF and refit galleries, and instant SMS quote intake.',
    recommendedAction: {
      label: 'Compare Local SEO vs. Paid Search ROI →',
      href: '/tools/seo-vs-ppc-roi-calculator',
      note: 'Calculate the return of owning high-ticket marine, seawall, and luxury auto searches year-round.',
    },
    applications: [
      {
        serviceSlug: 'digital-marketing',
        pillarTag: 'MARINA & CORRIDOR SEO',
        headline: 'Capture Affluent Boat, Seawall & Exotic Auto Searches Across NJ & FL',
        painPoint: 'Seasonal slip holders and coastal collectors search specific marinas, makes, and services that generic shops never target.',
        howItApplies: 'We build dedicated pages for Atlantic Highlands Marina, Red Bank, Palm Beach, and Delray Beach covering outboard repowers, seawall repair, PPF, ceramic coating, and European auto diagnostics.',
        first30DaysOutcome: 'Waterfront and specialty service hubs live across Google Maps, Search, and Bing.',
        ctaLabel: 'Explore Local Digital Marketing →',
      },
      {
        serviceSlug: 'ai-omnichannel-inbox',
        pillarTag: 'INSTANT PHOTO QUOTE SMS',
        headline: 'Quote Vessel Repairs, Seawall Cracks & Paint Correction Fast via Text',
        painPoint: 'Marine techs in bilges and detailers in spray booths cannot take 15-minute phone calls to get basic hull or vehicle specs.',
        howItApplies: 'Our unified AI inbox responds in under 30 seconds by SMS or web chat, collects vessel length/engine make or vehicle model plus quick photos, and books drop-off or dockside inspection times.',
        first30DaysOutcome: 'Instant SMS/DM photo qualification saving shop managers hours every week.',
        ctaLabel: 'Explore Unified AI Omnichannel Inbox →',
      },
      {
        serviceSlug: 'geo-exif-gbp-velocity',
        pillarTag: 'GEO-TAGGED CRAFT PROOF',
        headline: 'Turn Completed Yacht, Dock & Exotic Car Builds Into Google Image & Map Leads',
        painPoint: 'Incredible paint-correction and marine refit photos sit on shop phones instead of ranking in local Google Maps.',
        howItApplies: 'We compress, GPS-tag, and publish weekly before-and-after craft galleries into both your Next.js site and Google Business Profile so affluent owners see verified local proof immediately.',
        first30DaysOutcome: 'Geo-EXIF project gallery workflow and cleaned GBP service catalog live.',
        ctaLabel: 'Explore Geo-EXIF GBP Velocity Engine →',
      },
      {
        serviceSlug: 'web-development',
        pillarTag: 'LUXURY MOBILE UX',
        headline: 'Deliver a Fast, High-Trust Site Matching $100K+ Vessels & Exotic Vehicles',
        painPoint: 'Clunky, outdated shop websites make discerning yacht and exotic car owners question attention to detail.',
        howItApplies: 'We build a sharp, sub-second Next.js showcase featuring transparent service menus, direct click-to-call buttons, and mobile-first inquiry steps with zero bloat.',
        first30DaysOutcome: 'Sub-second luxury service website live with clean Core Web Vitals and full ownership.',
        ctaLabel: 'Explore Web Development & CRO →',
      },
    ],
  },

  'real-estate-commercial-hospitality': {
    introSummary:
      'Independent brokerages, commercial teams, and local hospitality venues get trapped on duplicate IDX templates and disconnected CRMs. We build owned editorial platforms, bilingual GBP walk-in funnels, and custom client portals.',
    recommendedAction: {
      label: 'Inspect Our Live Luxury Real Estate & Local Venue Builds →',
      href: '/showcase',
      note: 'Review Safebound Realty (custom CRM + client portal) and Barba Shop (bilingual GBP funnel) live in production.',
    },
    applications: [
      {
        serviceSlug: 'custom-app-development',
        pillarTag: 'CUSTOM BROKERAGE CRM',
        headline: 'Unify Listings, Showing Sync, Client Portals & Marketing Under One Roof',
        painPoint: 'Fragmented brokerage CRMs, disconnected calendars, and third-party IDX wrappers bleed monthly seat fees and drop buyers.',
        howItApplies: 'Just like our Safebound Realty architecture, we engineer custom Next.js + Supabase portals pairing role-scoped agent pipelines, Outlook/Google showing sync, CMA valuation tools, and private buyer/seller portals you own 100%.',
        first30DaysOutcome: 'Scoped architecture and conversion-first public listings/booking foundation deployed cleanly.',
        ctaLabel: 'Explore Custom Apps & AI Employees →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'SUBDIVISION & CORRIDOR GEO',
        headline: 'Outrank Duplicate MLS Templates With Original Neighborhood & Venue Guides',
        painPoint: 'Cookie-cutter IDX pages never beat portals on Google or earn recommendations inside ChatGPT relocation searches.',
        howItApplies: 'We build original subdivision, waterfront, equestrian, and commercial corridor pages backed by RealEstateAgent/LocalBusiness JSON-LD, news sitemaps, and llms.txt discovery.',
        first30DaysOutcome: 'Original hyper-local destination hubs and connected schema graph live.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'bilingual-hispanic-marketing',
        pillarTag: 'WALK-IN & RELOCATION FUNNELS',
        headline: 'Convert English & Spanish Local Searches Into Direct Calls & Foot Traffic',
        painPoint: 'Unmonitored contact forms and English-only menus cost local venues and South Florida brokerages ready-to-act buyers every day.',
        howItApplies: 'We launch fast bilingual pages, transparent pricing or property highlights, and direct Google Business Profile call/directions buttons engineered for mobile searchers ready to visit or tour today.',
        first30DaysOutcome: 'Bilingual local funnel and GBP routing verified live across mobile devices.',
        ctaLabel: 'Explore Bilingual & Hispanic Marketing →',
      },
      {
        serviceSlug: 'ai-omnichannel-inbox',
        pillarTag: 'INSTANT SHOWING & TABLE INTAKE',
        headline: 'Qualify Buyers, Tenants & Event Inquiries in Under 30 Seconds 24/7',
        painPoint: 'Relocation buyers and private-event hosts message after dinner and move on if they wait until tomorrow morning.',
        howItApplies: 'Our 24/7 AI inbox replies instantly across web chat, SMS, and Instagram DMs, gathers pre-approval, dates, or party size, and syncs confirmed showings or bookings straight into your calendar.',
        first30DaysOutcome: 'Under-30-second inquiry response running across chat, SMS, and social DMs.',
        ctaLabel: 'Explore Unified AI Omnichannel Inbox →',
      },
    ],
  },

  'home-care-senior-living': {
    introSummary:
      'National senior referral brokers sell one worried adult child to six agencies at once and take steep placement cuts. We help independent home-care agencies earn direct private-pay family calls through local authority and warm 24/7 answering.',
    recommendedAction: {
      label: 'Hear Warm, Patient 24/7 Family Intake AI →',
      href: '/demos/ai-voice',
      note: 'Listen to how respectfully our voice receptionist supports families calling after hospital discharge or late at night.',
    },
    applications: [
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'DIRECT PRIVATE-PAY SEO',
        headline: 'Reach Families Researching Dementia & Post-Hospital Care Directly',
        painPoint: 'Relying on A Place for Mom and referral directories forces you into bidding wars over shared leads.',
        howItApplies: 'We publish compassionate, practical guides covering memory care, respite hours, discharge checklists, and hospital-corridor town pages around Riverview, Monmouth Medical, and Delray Medical Center so families find you organically.',
        first30DaysOutcome: 'Hospital-corridor and care-specialty SEO/AEO pages live and indexed cleanly.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'COMPASSIONATE 24/7 VOICE',
        headline: 'Answer Late-Night Family Calls Calmly With Zero Cold Voicemail',
        painPoint: 'Adult children searching for home care at 10 PM after a fall will not leave a message on a generic machine.',
        howItApplies: 'Our warm, unhurried bilingual AI receptionist listens patiently, gathers care needs, schedule preferences, and city, and schedules a next-morning care coordinator assessment with instant family text confirmation.',
        first30DaysOutcome: '24/7 compassionate English and Spanish family answering active in 5 business days.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'content-creation',
        pillarTag: 'FAMILY E-E-A-T AUTHORITY',
        headline: 'Publish Plain-English Family Guides That Earn Google & ChatGPT Trust',
        painPoint: 'Stiff corporate home-care copy fails to answer the real cost, safety, and vetting questions families ask AI search.',
        howItApplies: 'We write human-voiced editorial guides explaining caregiver screening, long-term care insurance billing, and aging-in-place safety wired with FAQPage and Person review schema.',
        first30DaysOutcome: 'Trust-building family resource hub strengthening both organic rankings and close rates.',
        ctaLabel: 'Explore Human-Voice Content Creation →',
      },
      {
        serviceSlug: 'reputation-review-management',
        pillarTag: 'VERIFIED FAMILY PROOF',
        headline: 'Surface Genuine Family Testimonials Across Google Maps & Search',
        painPoint: 'Families compare star ratings and detailed care stories before inviting any caregiver into a parent’s home.',
        howItApplies: 'We build a gentle, compliant review workflow inviting grateful families to share their experience on Google Maps, steadily expanding your local trust lead over national franchises.',
        first30DaysOutcome: 'Consistent ethical review velocity and cleaned local citation profile across 50 directories.',
        ctaLabel: 'Explore Reputation & 5-Star Reviews →',
      },
    ],
  },

  'pest-control-wildlife': {
    introSummary:
      'Pest control profit lives and dies on route density: driving 45 minutes between stops eats technician margin alive. We stack recurring quarterly stops inside your best 10-mile zip codes while capturing urgent wildlife calls 24/7.',
    recommendedAction: {
      label: 'Compare Local SEO vs. Paid Ads Cost Per Recurring Stop →',
      href: '/tools/seo-vs-ppc-roi-calculator',
      note: 'See how hyper-local SEO lowers acquisition cost for quarterly residential pest protection plans.',
    },
    applications: [
      {
        serviceSlug: 'geo-exif-gbp-velocity',
        pillarTag: '10-MILE ROUTE DENSITY',
        headline: 'Dominate Google Maps Inside Your Most Profitable Neighboring ZIP Codes',
        painPoint: 'Broad ad targeting scatters one-off jobs across the county, wasting hours in traffic between technician stops.',
        howItApplies: 'We focus geo-EXIF photography, weekly GBP updates, and service-area signals specifically on your highest-density target towns so organic inquiries cluster tightly around existing routes.',
        first30DaysOutcome: 'Tightly geo-targeted GBP optimization and local photo cadence live across priority zips.',
        ctaLabel: 'Explore Geo-EXIF GBP Velocity Engine →',
      },
      {
        serviceSlug: 'digital-marketing',
        pillarTag: 'PEST-SPECIFIC SILOS',
        headline: 'Rank Separately for Termites, Rodents, Mosquitoes & Attic Wildlife',
        painPoint: 'A single generic pest control page loses high-ticket termite bond and wildlife exclusion searches to specialists.',
        howItApplies: 'We build dedicated local pages for termite inspections, humane raccoon/squirrel exclusion, bed bugs, and seasonal mosquito plans backed by tightly filtered local search ads.',
        first30DaysOutcome: 'Pest-specific landing pages indexed and converting directly to inspection bookings.',
        ctaLabel: 'Explore Local Digital Marketing →',
      },
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: '24/7 WILDLIFE & BUG RESCUE',
        headline: 'Book Panicked Nighttime Rodent & Wasp Callers Before They Call Orkin',
        painPoint: 'Homeowners hearing scratching in the attic at 9 PM want immediate reassurance and a confirmed morning inspection.',
        howItApplies: 'Our 24/7 bilingual AI Voice agent answers on ring two, identifies pest species and entry signs, explains your inspection process, and books the tech slot right on your route calendar.',
        first30DaysOutcome: 'Zero missed urgent pest or wildlife calls after hours or during peak summer rush.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'email-sms-retention',
        pillarTag: 'QUARTERLY PLAN RETENTION',
        headline: 'Convert One-Time Spray Calls Into Recurring Quarterly Maintenance Plans',
        painPoint: 'One-off ant or wasp calls rarely pay back marketing spend unless they graduate into recurring quarterly service.',
        howItApplies: 'Automated seasonal SMS and email check-ins follow up 30 days after an initial treatment and before spring/fall pest surges, smoothly enrolling past customers into predictable quarterly plans.',
        first30DaysOutcome: 'Automated seasonal conversion and renewal flows running cleanly from your customer list.',
        ctaLabel: 'Explore Email, SMS & Lead Reactivation →',
      },
    ],
  },

  'tree-service-estate-landscaping': {
    introSummary:
      'Tree crews and estate landscapers burn fuel and daylight driving out to small trim quotes while incoming storm-damage calls ring unanswered over chainsaws. We pair 30-second SMS photo quoting with affluent town SEO.',
    recommendedAction: {
      label: 'Hear Live Storm & Tree-Quote AI Answering →',
      href: '/demos/ai-voice',
      note: 'Test how our AI answers loud job-site overflow calls and texts an instant tree-photo quote link.',
    },
    applications: [
      {
        serviceSlug: 'ai-omnichannel-inbox',
        pillarTag: '30-SECOND PHOTO QUOTES',
        headline: 'Pre-Qualify Tree Removals & Yard Projects With Instant SMS Photos',
        painPoint: 'Estimators waste half the week driving to $250 branch trims instead of focusing on $6,000 removals and $40,000 hardscapes.',
        howItApplies: 'Homeowners clicking from Google Maps or your site immediately receive a text asking for two yard or tree photos and access details, letting estimators price clear jobs fast and prioritize big projects.',
        first30DaysOutcome: 'Instant SMS photo-quote intake cutting unproductive estimator driving immediately.',
        ctaLabel: 'Explore Unified AI Omnichannel Inbox →',
      },
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'JOB-SITE CALL RESCUE',
        headline: 'Never Miss High-Ticket Removals While Crews Run Chippers & Chainsaws',
        painPoint: 'Owner-operators and foremen cannot hear or take calls cleanly on active job sites, sending urgent storm work straight to competitors.',
        howItApplies: 'Our bilingual AI receptionist picks up every unanswered ring in seconds, screens hazardous fallen limbs vs. planned landscaping installs, and logs full address and photo details for rapid callback.',
        first30DaysOutcome: 'Zero missed calls during work hours or storm cleanups within 5 business days.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'geo-exif-gbp-velocity',
        pillarTag: 'ESTATE NEIGHBORHOOD MAPS',
        headline: 'Win Google Maps Across Rumson, Colts Neck, Holmdel & Wellington Estates',
        painPoint: 'High-acreage properties need certified arborists and full hardscape crews, yet generic landscaping profiles blend together.',
        howItApplies: 'We publish weekly crane-removal, stonework, lighting, and estate lawn photos tagged with exact local GPS EXIF metadata, pushing your Map Pack visibility across high-value residential towns.',
        first30DaysOutcome: 'Geo-verified visual proof pipeline and optimized arborist/landscaping GBP categories live.',
        ctaLabel: 'Explore Geo-EXIF GBP Velocity Engine →',
      },
      {
        serviceSlug: 'web-development',
        pillarTag: 'MOBILE QUOTE SPEED',
        headline: 'Showcase Crane Capability, Insurance & Hardscape Craft in Under a Second',
        painPoint: 'Estate homeowners will not hire an uninsured tree crew or trust a broken website with a $50,000 outdoor kitchen.',
        howItApplies: 'We engineer a fast Next.js showcase highlighting ISA credentials, full liability coverage, sharp project photography, and one-tap photo-quote triggers built for phones.',
        first30DaysOutcome: 'Mobile-first conversion site passing Core Web Vitals and accessibility audits cleanly.',
        ctaLabel: 'Explore Web Development & CRO →',
      },
    ],
  },

  'garage-doors-gate-automation': {
    introSummary:
      'Garage door repair is one of the fiercest Google Local Services Ads arenas in the country: fake listings, wrong-number calls, and instant rank drops whenever rings go unanswered. We combine LSA spam defense with ring-two AI capture and hurricane-door SEO.',
    recommendedAction: {
      label: 'Hear Ring-Two Broken-Spring Dispatch AI →',
      href: '/demos/ai-voice',
      note: 'Test how fast our voice agent captures trapped-car spring emergencies and books same-day techs.',
    },
    applications: [
      {
        serviceSlug: 'google-lsa-management',
        pillarTag: 'LSA SPAM DEFENSE',
        headline: 'Hold #1 Google Guaranteed Placement & Recover Invalid Lead Credits Weekly',
        painPoint: 'Broken-spring advertisers lose hundreds weekly to wrong numbers, parts shoppers, and rank penalties triggered by slow call pickup.',
        howItApplies: 'We tighten zip and service-type controls, protect call responsiveness with instant ring-two AI backup, and audit call logs every Friday to dispute bogus leads back into your ad balance.',
        first30DaysOutcome: 'Protected LSA answer score and structured weekly credit recovery active.',
        ctaLabel: 'Explore Google Local Services Ads →',
      },
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'TRAPPED-CAR DISPATCH AI',
        headline: 'Book Stuck-Door & Snapped-Spring Emergencies Before Callers Redial',
        painPoint: 'A homeowner whose car is trapped in the garage at 7:15 AM hires the very first company that answers live.',
        howItApplies: 'Our 24/7 bilingual AI Voice agent answers on ring two, confirms door size, opener vs. torsion spring symptom, and safety clearance, and books your next available service truck immediately.',
        first30DaysOutcome: 'Sub-2-ring live answering and under-60-second SMS rescue live on all ad lines.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'NEW DOOR & GATE SEO',
        headline: 'Capture High-Margin Hurricane-Impact Door & Smart Gate Installations',
        painPoint: 'Emergency spring repairs keep trucks moving, but $4,000 to $15,000 impact door and estate gate installs build real profit.',
        howItApplies: 'We build dedicated pages for Miami-Dade/HVHZ hurricane garage doors, custom carriage doors, and LiftMaster estate gate automation engineered to rank in Google Search and ChatGPT answers.',
        first30DaysOutcome: 'High-ticket replacement door and automated gate authority pages indexed cleanly.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'crm-dispatch-ai-integrations',
        pillarTag: 'TRUCK-READY CRM ROUTING',
        headline: 'Push Call Details, Door Specs & Attribution Straight Into Housecall Pro or ServiceTitan',
        painPoint: 'Technicians dispatched without spring type or door height waste extra trips back to the supply house.',
        howItApplies: 'We connect your web quote forms and AI call transcripts straight into your dispatch CRM with source attribution (LSA vs. organic Maps) so you know exact profit per truck roll.',
        first30DaysOutcome: 'Automated CRM ticket creation with clean call attribution live.',
        ctaLabel: 'Explore CRM & Dispatch Integrations →',
      },
    ],
  },

  'moving-junk-removal-dumpsters': {
    introSummary:
      'Independent truck-owning movers and junk haulers battle non-asset moving brokers, spam form bots, and national franchises across dozens of suburbs. We build 25-mile municipal SEO footprints, interactive volume estimators, and anti-fraud CRM routing.',
    recommendedAction: {
      label: 'Inspect Our Live Moving & Junk Removal Builds →',
      href: '/showcase',
      note: 'Review Movers To Trust (22,480 carriers), Safebound Junk Removal (70 pages, 38 cities), and Best American Van Lines.',
    },
    applications: [
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: '25-MILE CITY & ROUTE SEO',
        headline: 'Outrank National Franchises & Brokers Across 30+ Surrounding Suburbs',
        painPoint: 'A thin 5-page moving or junk site cannot compete against 1-800-GOT-JUNK? or lead-broker directories across county lines.',
        howItApplies: 'Following our proven Safebound Junk Removal and Movers To Trust blueprints, we deploy 96%+ unique municipal pages, dedicated service silos, verified USDOT/license schema, and llms.txt feeds so local customers book your trucks directly.',
        first30DaysOutcome: 'Clean multi-city architecture, XML image sitemaps, and carrier trust schema live.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'custom-app-development',
        pillarTag: 'VOLUME CALCULATORS',
        headline: 'Capture Accurate Room Inventories & Truck-Load Sizes Before Calling Back',
        painPoint: 'Vague "need a quote" forms force sales reps into slow phone tag while homeowners shop three competitors.',
        howItApplies: 'We build interactive room-by-room moving calculators and 18-cubic-yard junk volume estimators that pre-fill exact load tiers and origin/destination ZIPs straight into your quote funnel.',
        first30DaysOutcome: 'Interactive self-serve volume estimator boosting qualified quote completion rates.',
        ctaLabel: 'Explore Custom Apps & AI Calculators →',
      },
      {
        serviceSlug: 'crm-dispatch-ai-integrations',
        pillarTag: 'ANTI-FRAUD GRANOT / GHL SYNC',
        headline: 'Block Bot Submissions & Route Clean Moves Directly Into Granot or GoHighLevel',
        painPoint: 'Fake phone numbers, disposable emails, and bot leads inflate Google Ads CPL and waste sales-floor time.',
        howItApplies: 'We wire server-side honeypot traps, 50+ disposable-domain blocklists, ZIP validation, and full gclid/UTM passthrough routing clean leads directly into Granot, SmartMoving, or GoHighLevel.',
        first30DaysOutcome: 'Clean, deduplicated CRM lead delivery with measurable spam reduction.',
        ctaLabel: 'Explore CRM & Dispatch Integrations →',
      },
      {
        serviceSlug: 'strategy-analytics',
        pillarTag: 'CLOSED-LOOP AD ATTRIBUTION',
        headline: 'Tie Every Google, Bing & CallRail Lead Directly to Booked Truck Revenue',
        painPoint: 'Double-firing conversion tags and disconnected call tracking blind moving companies to which routes actually profit.',
        howItApplies: 'We clean GTM containers, configure GA4 Enhanced Conversions, Microsoft UET, and CallRail DNI with click-ID persistence so every dollar spent ties cleanly to booked moves and hauls.',
        first30DaysOutcome: 'Zero duplicate conversion firing and full route-level CPL visibility.',
        ctaLabel: 'Explore Strategy & Closed-Loop GA4 →',
      },
    ],
  },

  'insurance-cpa-financial-advisors': {
    introSummary:
      'Google and ChatGPT hold financial, tax, and insurance websites to strict Your Money or Your Life (YMYL) trust rules. Anonymous blog posts never rank. We pair named advisor E-E-A-T authority with local coastal tax and policy guides.',
    recommendedAction: {
      label: 'Compare Long-Term SEO vs. Paid Search for Advisory Firms →',
      href: '/tools/seo-vs-ppc-roi-calculator',
      note: 'Model how compounding YMYL organic authority lowers cost per high-net-worth household and B2B retainer.',
    },
    applications: [
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'YMYL E-E-A-T & GEO',
        headline: 'Earn Named Citations in ChatGPT & Google AI Overviews With Verified Credentials',
        painPoint: 'Generic financial websites lacking named licensed authors get filtered out by YMYL quality systems and AI answer engines.',
        howItApplies: 'We wire named Person JSON-LD for every CPA, agent, or CFP, connect state licenses and verified professional profiles via sameAs, and publish clean llms.txt directories so AI search cites your partners accurately.',
        first30DaysOutcome: 'Verified partner E-E-A-T schema graph and compliant AI discovery architecture live.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'content-creation',
        pillarTag: 'LOCAL TAX & POLICY GUIDES',
        headline: 'Win Affluent NJ & South FL Searches Around Flood, Condo & Tax Planning',
        painPoint: 'National publishers dominate generic terms like "life insurance," leaving local advisors invisible to business owners nearby.',
        howItApplies: 'We publish plain-English, compliance-conscious local guides covering Florida wind/flood mitigation, NJ business tax strategy, S-Corp transitions, and retirement rollover checklists that attract high-LTV clients.',
        first30DaysOutcome: 'Targeted local advisory topic cluster live and interlinked to consultation funnels.',
        ctaLabel: 'Explore Human-Voice Content Creation →',
      },
      {
        serviceSlug: 'public-relations',
        pillarTag: 'THIRD-PARTY CREDIBILITY',
        headline: 'Build Regional Press & Editorial Citations That Confirm Advisor Authority',
        painPoint: 'High-net-worth households and business CFOs research your firm across Google News and LinkedIn before booking a review.',
        howItApplies: 'We coordinate AP-style announcements, local tax/insurance commentary, and clean regional press placements that corroborate your firm across both Google Knowledge Graph and generative AI engines.',
        first30DaysOutcome: 'Corroborated digital PR entity footprint reinforcing YMYL domain trust.',
        ctaLabel: 'Explore Public Relations & Digital PR →',
      },
      {
        serviceSlug: 'strategy-analytics',
        pillarTag: 'B2B & RETAINER ATTRIBUTION',
        headline: 'Track High-Value Consultations Across Google, Microsoft (Bing) & LinkedIn',
        painPoint: 'Advisory firms often waste paid search budget on consumer queries instead of tracking qualified commercial and household reviews.',
        howItApplies: 'We pair clean GA4 conversion tracking with lower-CPC Microsoft Advertising (using native LinkedIn job-title targeting) so you capture executive and business-owner inquiries at measurable acquisition cost.',
        first30DaysOutcome: 'Clean multi-channel attribution dashboard tied directly to booked advisory reviews.',
        ctaLabel: 'Explore Strategy & Closed-Loop GA4 →',
      },
    ],
  },

  'funeral-homes-cremation': {
    introSummary:
      'Independent, family-owned funeral homes face aggressive national consolidators buying top search ads while grieving families compare local options at 2 AM. We protect your generational community trust with transparent local SEO and calm 24/7 support.',
    recommendedAction: {
      label: 'Hear Calm, Respectful 24/7 First-Call AI Support →',
      href: '/demos/ai-voice',
      note: 'Experience the quiet, dignified tone used to support grieving families and trigger immediate director callbacks.',
    },
    applications: [
      {
        serviceSlug: 'content-creation',
        pillarTag: 'HONEST LOCAL PRICING FAQS',
        headline: 'Answer 2 AM Cremation & Arrangement Questions With Dignity & Clarity',
        painPoint: 'Corporate chains hide behind vague national call centers while families simply want transparent local options from a neighbor.',
        howItApplies: 'We write clear, compassionate, FTC-Funeral-Rule-conscious pages covering traditional services, direct cremation, veterans benefits, and pre-need planning in a calm human voice families trust immediately.',
        first30DaysOutcome: 'Compassionate local service and transparent FAQ architecture live and indexed.',
        ctaLabel: 'Explore Human-Voice Content Creation →',
      },
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'CALM 24/7 FIRST-CALL BACKUP',
        headline: 'Support Grieving Families Instantly When Directors Are Serving Another Room',
        painPoint: 'Traditional call centers sound scripted and detached, while unanswered rings at 2 AM break trust during a family’s hardest hour.',
        howItApplies: 'Our calm, gentle bilingual voice assistant greets callers softly, answers service-hour and location questions accurately, and immediately relays urgent first-call death notifications straight to your on-call funeral director.',
        first30DaysOutcome: 'Respectful 24/7 first-call backup and instant director escalation running smoothly.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'INDEPENDENT CHAPEL GEO',
        headline: 'Outrank National Consolidators in Google Maps & ChatGPT Local Answers',
        painPoint: 'Multi-location corporate funeral brands use deep ad budgets to bury multi-generation family chapels.',
        howItApplies: 'We wire clean LocalBusiness JSON-LD, accurate 24-hour chapel attributes, town-level community heritage pages, and llms.txt feeds so local families searching Google or ChatGPT find your independent chapel first.',
        first30DaysOutcome: 'Verified local entity graph and multi-town visibility protecting community market share.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'reputation-review-management',
        pillarTag: 'GENERATIONAL TRUST MOAT',
        headline: 'Preserve Accurate Chapel Listings & Respectful Family Reviews Everywhere',
        painPoint: 'Outdated directory hours, wrong obituary links, or unaddressed listings cause avoidable stress for visiting mourners.',
        howItApplies: 'We audit and synchronize NAP accuracy across Google Maps, Apple Maps, Bing Places, and local directories while providing a gentle, dignified process for families who wish to leave words of appreciation.',
        first30DaysOutcome: 'Clean 50-directory accuracy and dignified reputation stewardship active.',
        ctaLabel: 'Explore Reputation & 5-Star Reviews →',
      },
    ],
  },

  'concrete-pavers-epoxy-flooring': {
    introSummary:
      'Driveway paver, stamped concrete, and polyaspartic epoxy crews sit on hundreds of stunning before-and-after job photos buried on crew phones. We turn those finished jobs into GPS-indexed Google leads and instant SMS square-foot quotes.',
    recommendedAction: {
      label: 'Compare Local SEO vs. Paid Search for Exterior Trades →',
      href: '/tools/seo-vs-ppc-roi-calculator',
      note: 'See how visual SEO and Map Pack rankings lower acquisition cost on $8,000 to $25,000 hardscape jobs.',
    },
    applications: [
      {
        serviceSlug: 'geo-exif-gbp-velocity',
        pillarTag: 'GPS-TAGGED JOB GALLERIES',
        headline: 'Turn Finished Paver Driveways & Epoxy Garages Into Google Maps Proof',
        painPoint: 'Hundreds of crisp job-site photos stay trapped in camera rolls instead of proving local craftsmanship across surrounding towns.',
        howItApplies: 'We compress finished driveway, pool-deck, and flake-epoxy photos into fast WebP assets, embed accurate binary GPS EXIF coordinates by town, and publish them across your site and Google Business Profile weekly.',
        first30DaysOutcome: 'Geo-EXIF visual showcase and weekly GBP photo cadence live.',
        ctaLabel: 'Explore Geo-EXIF GBP Velocity Engine →',
      },
      {
        serviceSlug: 'ai-omnichannel-inbox',
        pillarTag: 'SMS SQ-FT PHOTO QUOTING',
        headline: 'Collect Garage & Driveway Dimensions by Text in Under 30 Seconds',
        painPoint: 'Homeowners want a realistic ballpark before booking an on-site visit, while crews pouring concrete cannot pause to answer phones.',
        howItApplies: 'Our unified SMS and web-chat AI responds instantly, asks whether it is a 2-car or 3-car garage or approximate driveway square footage plus one photo, and delivers pre-qualified estimates straight to your calendar.',
        first30DaysOutcome: 'Automated SMS photo and dimension capture saving hours of estimator travel.',
        ctaLabel: 'Explore Unified AI Omnichannel Inbox →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'MATERIAL-SPECIFIC SEO',
        headline: 'Rank Separately for Travertine Pavers, Polyaspartic Epoxy & Stamped Concrete',
        painPoint: 'Broad concrete websites fail to show up when homeowners search specific coatings, driveway replacements, or pool-deck resurfacing.',
        howItApplies: 'We create focused Next.js material guides explaining freeze-thaw NJ durability vs. South FL UV resistance, realistic cost ranges per square foot, and FAQ schema extracted by Google AI Overviews.',
        first30DaysOutcome: 'Material-specific service hubs live and indexed across Google and ChatGPT.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'social-media-marketing',
        pillarTag: 'VISUAL REELS & RETARGETING',
        headline: 'Turn Dramatic Before-and-After Floor Reveals Into Local Booked Estimates',
        painPoint: 'Epoxy and paver reveals naturally grab attention on Facebook and Instagram, yet most contractors never retarget local viewers.',
        howItApplies: 'We pair crisp 15-second flake-broadcast and pressure-seal Reels with tight zip-code Meta campaigns wired directly into instant AI DM/SMS quote capture.',
        first30DaysOutcome: 'Local visual ad funnel tracking every dollar straight to qualified driveway and garage quotes.',
        ctaLabel: 'Explore Social Media & Paid Social →',
      },
    ],
  },

  'fencing-screen-enclosures-gutters': {
    introSummary:
      'Fence, pool-screen lanai, and continuous aluminum gutter contractors frequently deliver a great quote only to lose the signed contract in Week 4 while the homeowner waits on HOA approval. We automate patient follow-up and local exterior SEO.',
    recommendedAction: {
      label: 'Compare Local SEO vs. Paid Ads for Exterior Contractors →',
      href: '/tools/seo-vs-ppc-roi-calculator',
      note: 'Model your break-even timeline owning local vinyl fence, pool cage, and gutter searches.',
    },
    applications: [
      {
        serviceSlug: 'email-sms-retention',
        pillarTag: 'HOA APPROVAL FOLLOW-UP',
        headline: 'Stay Top-of-Mind Automatically Until the HOA Stamps the Approval Letter',
        painPoint: 'Sales reps stop checking in after Week 2, so by the time the HOA board meets in Week 4, the homeowner calls whoever texted last.',
        howItApplies: 'Polite, A2P-compliant SMS and email check-ins automatically follow up on open fence, lanai, and gutter quotes at Days 3, 10, 21, and 35, offering HOA spec packets and locking in install dates the day approval clears.',
        first30DaysOutcome: 'Automated HOA quote follow-up recovering stalled estimates from your existing pipeline.',
        ctaLabel: 'Explore Email, SMS & Lead Reactivation →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'NICHE EXTERIOR HUBS',
        headline: 'Rank for South FL Hurricane Pool Screens, NJ Vinyl Fencing & Gutter Guards',
        painPoint: 'Combining three different trades on one cramped homepage confuses both Google and local homeowners.',
        howItApplies: 'We build clean, separate service hubs covering picture-window pool cages, rescreening, coastal aluminum and vinyl privacy fences, and 6-inch continuous aluminum gutters wired with Service and FAQ JSON-LD.',
        first30DaysOutcome: 'Clean trade-specific landing pages indexed across Monmouth County and Palm Beach towns.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'STORM RESCREEN SURGE',
        headline: 'Capture Every Torn-Screen & Blown-Down Fence Call After Coastal Storms',
        painPoint: 'High winds trigger sudden spikes of rescreening and fence repair calls while installation crews are fully booked in the field.',
        howItApplies: 'Our 24/7 bilingual AI Voice agent picks up overflow calls on ring two, distinguishes full new enclosures from panel rescreens, and texts a fast photo-estimate link automatically.',
        first30DaysOutcome: 'Zero missed post-storm exterior calls and instant photo intake live in 5 days.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'geo-exif-gbp-velocity',
        pillarTag: 'HOA COMMUNITY MAPS',
        headline: 'Expand Google Map Pack Reach Across Gated & Suburban Subdivisions',
        painPoint: 'Exterior installers often rank near their warehouse instead of the high-density HOA communities buying new enclosures and fences.',
        howItApplies: 'We geo-tag completed fence, screen-room, and gutter installs by neighborhood and maintain weekly Google Business Profile updates showing real local permits and finishes.',
        first30DaysOutcome: 'Geo-verified local proof and cleaned GBP service catalog lifting Map Pack visibility.',
        ctaLabel: 'Explore Geo-EXIF GBP Velocity Engine →',
      },
    ],
  },

  'commercial-refrigeration-fire-security': {
    introSummary:
      'Restaurant managers facing a failing walk-in cooler or property directors facing an NFPA inspection deadline do not wait for next-day callbacks. We help commercial refrigeration, fire-safety, and field IT teams convert urgent calls into annual B2B SLA contracts.',
    recommendedAction: {
      label: 'Inspect Our Custom Enterprise Field Dispatch Build →',
      href: '/showcase/tech-service-today',
      note: 'See how we architected a custom Next.js field-dispatch and quoting operations platform to replace fragmented SaaS.',
    },
    applications: [
      {
        serviceSlug: 'custom-app-development',
        pillarTag: 'FIELD DISPATCH & QUOTING',
        headline: 'Consolidate Fragmented Dispatch, CRM & Quoting Tools Into One Owned Portal',
        painPoint: 'Commercial field-service teams bleed thousands per month in per-seat SaaS tools while dispatchers copy-paste tickets across five tabs.',
        howItApplies: 'Drawing directly on our Tech Service Today enterprise dispatch prototype, we design custom Next.js work-order boards, GPS technician matching, mobile tech sign-off portals, and QuickBooks API bridges you own outright.',
        first30DaysOutcome: 'Scoped workflow architecture and high-converting commercial SLA intake portal deployed.',
        ctaLabel: 'Explore Custom Apps & AI Employees →',
      },
      {
        serviceSlug: 'crm-dispatch-ai-integrations',
        pillarTag: '24/7 SLA DISPATCH BRIDGE',
        headline: 'Route Urgent Walk-In Cooler, Fire Panel & Network Outages Straight to Dispatch',
        painPoint: 'Commercial accounts expect under-4-hour emergency SLA response, and slow email forms risk losing multi-site facility contracts.',
        howItApplies: 'We connect 24/7 phone and web SLA intake directly into your dispatch queue with priority tiering, site address validation, and automated escalation alerts for contracted accounts.',
        first30DaysOutcome: 'Automated sub-2-second commercial ticket intake and urgent SLA routing live.',
        ctaLabel: 'Explore CRM & Dispatch Integrations →',
      },
      {
        serviceSlug: 'strategy-analytics',
        pillarTag: 'B2B MICROSOFT & SEARCH ROI',
        headline: 'Capture Facility Managers on Bing, LinkedIn & Google Without Wasted Residential Clicks',
        painPoint: 'Broad HVAC or security ads waste 60%+ of budget on homeowners asking about home thermostats or Ring cameras.',
        howItApplies: 'We run negative-keyword-hardened commercial search campaigns paired with Microsoft Advertising (LinkedIn job-title targeting for facility directors and restaurant groups) tied directly to closed contract value.',
        first30DaysOutcome: 'Residential click waste stripped out with closed-loop B2B inquiry attribution live.',
        ctaLabel: 'Explore Strategy & Closed-Loop GA4 →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'COMMERCIAL SLA AUTHORITY',
        headline: 'Rank Across Industrial & Commercial Corridors for NFPA, Refrigeration & IT SLAs',
        painPoint: 'Procurement teams researching certified fire-suppression, walk-in freezer, or structured-cabling vendors skip thin residential sites.',
        howItApplies: 'We publish spec-driven commercial compliance pages (NFPA 25/72, EPA refrigeration, Cat6/fiber SLAs) wired with Service JSON-LD and llms.txt so B2B buyers and AI assistants shortlist your firm.',
        first30DaysOutcome: 'Commercial compliance hubs and verified B2B schema live across NJ and South FL corridors.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
    ],
  },

  'appliance-repair-locksmith-restoration': {
    introSummary:
      'High-end Sub-Zero and Viking repair callers and 11 PM lockout customers book the very first live voice that answers, while Google strictly scrutinizes locksmith and appliance profiles. We pair suspension-safe GBP hygiene with ring-two AI dispatch.',
    recommendedAction: {
      label: 'Hear Ring-Two Locksmith & Luxury Appliance AI Live →',
      href: '/demos/ai-voice',
      note: 'Test how smoothly our receptionist captures appliance model numbers or lockout addresses on ring two.',
    },
    applications: [
      {
        serviceSlug: 'ai-voice-receptionist',
        pillarTag: 'RING-TWO DISPATCH AI',
        headline: 'Book Sub-Zero Repairs & Emergency Lockouts Before Callers Dial Next',
        painPoint: 'Solo techs and small dispatch teams miss 30%+ of urgent calls while hands-deep inside a built-in refrigerator or rekeying a door.',
        howItApplies: 'Our 24/7 bilingual AI Voice agent picks up on ring two, captures exact brand/model (Sub-Zero, Wolf, Viking, Miele) or lockout location and vehicle year, quotes your service-call fee clearly, and books the tech window.',
        first30DaysOutcome: 'Instant ring-two pickup and under-60-second SMS rescue running 24/7.',
        ctaLabel: 'Explore 24/7 AI Voice & Call Rescue →',
      },
      {
        serviceSlug: 'google-lsa-management',
        pillarTag: 'COMPLIANT LSA & VERIFICATION',
        headline: 'Protect High-Scrutiny Locksmith & Appliance Google Profiles From Suspension',
        painPoint: 'Google suspends locksmith and appliance profiles aggressively over minor NAP mismatches, while unscreened LSA clicks drain cash.',
        howItApplies: 'We enforce strict Google Business Profile verification hygiene, clean category alignment, weekly LSA bad-lead credit disputes, and near-100% AI call responsiveness so your verified badge stays live and on top.',
        first30DaysOutcome: 'Suspension-safe GBP compliance check and disciplined LSA bid/dispute workflow live.',
        ctaLabel: 'Explore Google Local Services Ads →',
      },
      {
        serviceSlug: 'aeo-geo-ai-search',
        pillarTag: 'LUXURY BRAND REPAIR HUBS',
        headline: 'Rank for High-Margin Sub-Zero, Viking, Miele & Commercial Smart-Lock Queries',
        painPoint: 'Generic appliance repair pages pull low-ticket microwave calls instead of $650+ luxury built-in kitchen repairs.',
        howItApplies: 'We build dedicated brand-specific repair pages and smart-access locksmith hubs engineered for local Google Search, Maps, and ChatGPT recommendations across affluent Monmouth County and Boca Raton towns.',
        first30DaysOutcome: 'High-ticket brand repair and commercial locksmith hubs live and indexed.',
        ctaLabel: 'Explore AEO, GEO & ChatGPT Citations →',
      },
      {
        serviceSlug: 'reputation-review-management',
        pillarTag: 'VERIFIED TRUST MOAT',
        headline: 'Stand Apart From Bait-and-Switch Lead Scammers With Real Local Reviews',
        painPoint: 'Homeowners distrust shady national dispatch call centers and look closely at verified local Google reviews before opening their door.',
        howItApplies: 'Automated post-service SMS invitations collect genuine town-and-brand-tagged 5-star reviews immediately after repairs finish, reinforcing both Google Map Pack trust and higher booking rates.',
        first30DaysOutcome: 'Automated post-job review engine steadily building your verified local review lead.',
        ctaLabel: 'Explore Reputation & 5-Star Reviews →',
      },
    ],
  },
}

export function getIndustryApplications(slug: string): IndustryApplicationPlan {
  return industryApplications[slug] || industryApplications['roofing-storm-restoration']
}
