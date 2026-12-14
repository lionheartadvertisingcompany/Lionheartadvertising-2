import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

const sdk = createZapierSdk();

const SITE_URL = "https://lionheartadvertising.com";

const BOARDS = ["1053631344013198533", "1053631344013198532", "1053631344013198534", "1053631344013198535", "1053631344013198536", "1053631344013198537", "1053631344013198538"] as const;
type CalendarRow = [string,number,number,string,string,string,string,number,string,string,string,string,string,string,string,string,string];
const ROWS: CalendarRow[] = [["2026-12-11",2,0,"AEO, GEO & AI Search","how to rank in ChatGPT and AI Overviews","/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews","/images/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews-nj.jpg",1,"LEARN_MORE","Ranking #1 on Google Blue Links Isn't Enough If ChatGPT Recommends Your Competitor","#AEO #GEO #ChatGPTSEO #AISearch","Does ChatGPT Recommend YOUR Business or Your Competitor?","See How to Rank in ChatGPT & AI Overviews","How to Rank in ChatGPT, Perplexity & Google AI Overviews (2026 AEO + GEO Checklist)","How Local Businesses Win ChatGPT, Perplexity & Google AI Overviews in 2026","chatgpt seo, aeo, geo optimization, digital marketing, seo tips, google ai overviews, perplexity seo, local seo, ai search","Blue links won't save you if ChatGPT recommends your rival.\n\n4 AI Overviews & Perplexity signals in 2026: JSON-LD @graph, llms.txt, fast SSR HTML & verified sameAs NAP.\n\nhttps://lionheartadvertising.com/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews #AEO"],["2026-12-12",3,1,"Next.js Web Development & CRO","Next.js vs WordPress SEO","/blog/nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio","/images/blog/nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio.jpg",2,"LEARN_MORE","Why Bloated WordPress Themes Quietly Kill Your Mobile Conversions & AI Rankings","#NextJS #CoreWebVitals #WebDevelopment #TechnicalSEO","Next.js vs. WordPress in 2026: Why Slow Sites Lose 50% of Mobile Leads","Compare Next.js vs. WordPress","Next.js vs WordPress in 2026: Core Web Vitals, Security & SEO Speed Comparison","Next.js vs. WordPress in 2026: Core Web Vitals, Security & Text-to-HTML Ratios","web design, nextjs, wordpress, core web vitals, seo, web development, technical seo, page speed, small business website","WordPress builders often ship a 4% text-to-HTML ratio & 40/100 mobile speed.\n\nClean Next.js = 100/100 Core Web Vitals, zero plugin chaos & instant AI readability.\n\nhttps://lionheartadvertising.com/blog/nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio #NextJS"],["2026-12-13",4,1,"Digital Marketing & Local SEO","Google Map Pack local SEO","/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county","/images/blog/local-seo-google-map-pack-20-mile-monmouth-county.jpg",3,"LEARN_MORE","Why Your Google Map Pack Pin Drops Off 2 Miles From Your Office (And How to Expand to 20 Miles)","#LocalSEO #GoogleBusinessProfile #GoogleMaps #SmallBusinessMarketing","Ranking #1 on Your Block Isn't Enough—Own the Full 20-Mile Map Pack!","Read the 20-Mile Map Pack Guide","Local SEO Blueprint: Expand Your Google Map Pack Visibility Across a 20-Mile Radius","How to Expand Your Google Map Pack Visibility Across a 20-Mile Service Radius","local seo, google maps, google business profile, digital marketing, small business, map pack, monmouth county nj, local marketing, seo strategy","Rank #1 in your own ZIP code but vanish 3 miles away?\n\n20-mile Google Map Pack = GBP Products + review velocity + GeoCircle JSON-LD + real town hubs.\n\nhttps://lionheartadvertising.com/blog/local-seo-google-map-pack-20-mile-radius-monmouth-county #LocalSEO"],["2026-12-14",5,0,"24/7 AI Voice Receptionist","missed call text back software","/blog/bilingual-ai-receptionist-60-second-missed-call-text-back","/images/blog/bilingual-ai-receptionist-60-second-missed-call-text-back.jpg",0,"LEARN_MORE","Speed-to-Lead Is Won in Under 60 Seconds—And in Both English & Spanish","#SpeedToLead #MissedCallTextBack #BilingualAI #LeadConversion","Answer Every Call in English & Spanish + Text Back in Under 60 Seconds","Read the 60-Second Speed-to-Lead Guide","Bilingual AI Receptionist & 60-Second Missed-Call Text-Back: Speed-to-Lead Guide","Bilingual AI Receptionists & 60-Second Missed-Call Text-Back: The Speed-to-Lead Guide","missed call text back, ai automation, lead conversion, small business, digital marketing, bilingual ai, speed to lead, sms marketing, local business","The first business to reply wins 70%+ of urgent local inquiries.\n\nPairing 24/7 bilingual AI Voice + under-60s missed-call SMS stops prospects from calling the next Google listing.\n\nGuide: https://lionheartadvertising.com/blog/bilingual-ai-receptionist-60-second-missed-call-text-back #SpeedToLead #AI"],["2026-12-15",6,0,"AEO, GEO & AI Search","llms.txt schema markup SEO","/blog/llms-txt-schema-markup-guide-for-local-businesses","/images/blog/llms-txt-json-ld-schema-markup-local-business-nj.jpg",1,"LEARN_MORE","95% of Local Business Websites Have Disconnected Schema—And Zero llms.txt File","#llmsTxt #SchemaMarkup #JSONLD #TechnicalSEO","What Is llms.txt—And Why Are Smart Local Businesses Adding It in 2026?","Read the llms.txt & Schema Blueprint","llms.txt & Connected JSON-LD Schema Markup: Technical AIO Guide for Local SEO","llms.txt & Connected JSON-LD Schema: The Technical AIO Blueprint for Local Brands","technical seo, schema markup, llms txt, ai search, web development, json ld, aeo, geo, local seo","robots.txt controls crawlers. sitemap.xml lists URLs.\n\nIn 2026, /llms.txt + connected JSON-LD @graph (LocalBusiness, GeoCircle, sameAs) tell ChatGPT & Perplexity exactly why to cite you.\n\nBlueprint: https://lionheartadvertising.com/blog/llms-txt-schema-markup-guide-for-local-businesses #SEO #AIO"],["2026-12-16",7,0,"Agency Economics & Trust","affordable local SEO agency","/agency","/images/heroes/about-lion-heart-advertising-atlantic-highlands-hq-hero.jpg",3,"LEARN_MORE","Why We Tore Up the $5,000/Month Retainer Model After 17+ Years in Business","#MarketingAgency #TransparentPricing #LocalSEO #SmallBusinessROI","Stop Paying $5,000/Month Retainers With 12-Month Lock-Ins","Meet Lion Heart Advertising","Affordable Local SEO & AI Marketing Agency: $499-$995/Mo Month-to-Month vs $5K Retainers","17+ Years of Direct-Response Discipline Meets Autonomous AI — Zero Lock-In","digital marketing, marketing agency, small business, local seo, entrepreneur, nj business, south florida business, month to month seo, marketing roi","Legacy agencies charge $5,000/mo on 12-month lock-ins for slow WordPress maintenance and vanity PDFs.\n\nFounded 2009 (NJ & FL): we automate the technical stack so SEO+AEO+GEO+AI Voice starts at $499-$995/mo, month-to-month, 100% ownership.\n\nhttps://lionheartadvertising.com/agency #LocalSEO"],["2026-12-17",8,0,"Digital Marketing & Lead Generation","what is lead generation","/blog/what-is-lead-generation-comprehensive-guide","/images/blog/what-is-lead-generation-comprehensive-guide-nj.jpg",1,"LEARN_MORE","The 2026 Local & B2B Lead Generation Stack: Stop Buying Shared Leads","#LeadGeneration #B2BMarketing #LocalSEO #DigitalMarketing","What Actually Works for Local Lead Generation in 2026?","Read the 2026 Lead Gen Guide","What Is Lead Generation? Complete 2026 Local & B2B Marketing Channel Blueprint","What Is Lead Generation? A Practical 2026 Guide for Local & B2B Businesses","lead generation, digital marketing, small business, b2b marketing, seo, local marketing, inbound marketing, sales funnel, ai marketing","Buying shared directory leads puts you in a race to the bottom against 5 competitors.\n\nBuild an owned 2026 pipeline: Map Pack + ChatGPT AEO + targeted search + 60s AI call rescue.\n\nFull guide: https://lionheartadvertising.com/blog/what-is-lead-generation-comprehensive-guide #LeadGen #SEO"],["2026-12-18",9,0,"Paid Search (Microsoft Advertising)","Bing Ads vs Google Ads","/blog/benefits-of-bing-ads-microsoft-advertising-guide","/images/blog/benefits-of-bing-ads-microsoft-advertising-chatgpt-nj.jpg",1,"LEARN_MORE","Why Smart B2B & Local Advertisers Are Shifting 20% of PPC Budget to Bing Ads in 2026","#MicrosoftAdvertising #BingAds #PPC #B2BMarketing","Pay 30%–45% Less Per Click? Don't Sleep on Bing Ads in 2026","See the 2026 Bing Ads Advantage","Bing Ads vs Google Ads (2026): 30-45% Lower CPCs, LinkedIn Targeting & ChatGPT Synergy","The Benefits of Bing Ads (Microsoft Advertising) in the Era of ChatGPT & Copilot","bing ads, ppc marketing, google ads, digital marketing, b2b marketing, microsoft advertising, chatgpt search, paid search, lead generation","Google Ads CPCs keep climbing, while Microsoft Advertising delivers 30–45% cheaper clicks, native LinkedIn job-title targeting & Copilot/ChatGPT synergy.\n\nFull 2026 Bing Ads guide: https://lionheartadvertising.com/blog/benefits-of-bing-ads-microsoft-advertising-guide #PPC #B2B"],["2026-12-19",10,1,"Next.js Web Development & CRO","local service landing page design","/blog/high-converting-local-service-landing-page-ux-checklist","/images/blog/high-converting-local-service-landing-page-mobile-ux.jpg",2,"LEARN_MORE","Doubling Your Leads Often Has Nothing to Do With Traffic—Fix Your Mobile Above-the-Fold UX","#CRO #LandingPageDesign #MobileUX #WebDesign","Open Your Website on Your Phone Right Now—Would YOU Call?","Get the Mobile UX Checklist","Mobile-First Local Service Landing Page UX Checklist That Doubles Inquiries","The Mobile-First Local Service Landing Page UX Checklist That Doubles Inquiries","web design, ux design, conversion optimization, landing page, digital marketing, mobile ux, cro, small business website, lead generation","Lifting mobile conversion from 2.5% to 5% = doubling your ad budget for $0.\n\nFix above-the-fold clarity, sticky tap-to-call, real proof & <2s speed.\n\nhttps://lionheartadvertising.com/blog/high-converting-local-service-landing-page-ux-checklist #UX #CRO"],["2026-12-20",11,1,"Public Relations & Digital PR","digital PR link building","/blog/earned-backlinks-digital-pr-vs-spammy-link-building","/images/blog/earned-backlinks-digital-pr-vs-spammy-link-building.jpg",6,"LEARN_MORE","500 Cheap Backlinks Will Tank Your Domain—5 Earned Digital PR Links Will Carry It for Years","#DigitalPR #LinkBuilding #SEO #EarnedMedia","Never Buy Cheap '$199 Backlink Packages'—Here's What Actually Ranks in 2026","Read the Digital PR & Backlinks Guide","Digital PR Link Building vs Spammy Backlinks: White-Hat SEO Authority Guide","Earned Backlinks & Digital PR vs. Spammy Link Packages: What Passes Ahrefs & Google","digital pr, link building, seo tips, backlinks, content marketing, white hat seo, earned media, domain authority, public relations","5 earned editorial links from real local news & trade publications beat 500 '$199 high-DA' spam links every single time—in both Google and ChatGPT.\n\nWhite-hat Digital PR guide: https://lionheartadvertising.com/blog/earned-backlinks-digital-pr-vs-spammy-link-building #DigitalPR #SEO"],["2026-12-21",12,0,"Commercial Video Production & Video SEO","YouTube Video SEO","/blog/video-seo-youtube-schema-local-business-lead-generation","/images/blog/video-seo-youtube-videoobject-schema-lead-generation.jpg",6,"LEARN_MORE","Stop Uploading $4,000 Brand Videos Titled 'IMG_4821_Final.mp4' to Die at 37 Views","#VideoSEO #YouTubeSEO #VideoObjectSchema #VideoMarketing","Why Great Business Videos Sit at 40 Views—And the 5-Step Video SEO Fix","Read the Video SEO Playbook","YouTube Video SEO & VideoObject Schema Checklist: Rank Local Videos on Google","Video SEO & VideoObject Schema: Ranking Local Commercial Videos on Google & YouTube","video seo, youtube marketing, video marketing, seo tips, digital marketing, schema markup, youtube tips, small business video, content strategy","Great videos die at 40 views without Video SEO.\n\n5 fixes: buyer-question title, chapters, captions, VideoObject JSON-LD & lazy facade embeds.\n\nhttps://lionheartadvertising.com/blog/video-seo-youtube-schema-local-business-lead-generation #VideoSEO"],["2026-12-22",13,0,"Strategy & Closed-Loop Analytics","cost per lead marketing metrics","/blog/measuring-lead-generation-effectiveness-metrics-guide","/images/blog/measuring-lead-generation-effectiveness-cpl-cac-roi-nj.jpg",5,"LEARN_MORE","Impressions Don't Make Payroll: The Only 4 Marketing Metrics That Actually Matter","#MarketingAnalytics #MarketingROI #CPL #GrowthStrategy","Stop Paying for Vanity Reports—Track CPL, CAC & Real Booked Calls","Read the CPL & CAC ROI Guide","Marketing ROI Metrics Guide: How to Track CPL, CAC & Closed-Loop Lead Attribution","Measuring the Effectiveness of Lead Generation: CPL, CAC & Closed-Loop Attribution","marketing analytics, marketing roi, lead generation, small business, digital marketing, cpl, cac, ga4, growth strategy","Impressions don't make payroll.\n\nDemand 4 real numbers from marketing every 30 days:\n• Cost Per Qualified Lead\n• Call Answer / 60s Rescue Rate\n• Customer Acquisition Cost\n• LTV:CAC\n\nGuide: https://lionheartadvertising.com/blog/measuring-lead-generation-effectiveness-metrics-guide #MarketingROI"],["2026-12-23",14,0,"Commercial Video Production","short form video ads","/blog/short-form-commercial-video-ads-that-actually-convert","/images/blog/short-form-commercial-video-ads-that-actually-convert.jpg",6,"LEARN_MORE","Never Open a Short-Form Commercial Video With a Spinning 3D Logo","#VideoAds #ShortFormVideo #DirectResponse #VideoMarketing","The 4-Beat Short-Form Video Ad Formula That Stops the Scroll in 3 Seconds","Read the Short-Form Video Ad Formula","Short-Form Video Ads That Convert: 4-Beat Direct-Response Script & 3-Second Hook Formula","Short-Form Commercial Video Ads That Actually Convert: 3-Second Hooks, Proof & CTAs","video ads, video marketing, short form video, advertising, digital marketing, youtube shorts, direct response, commercial video, marketing tips","Opening a video ad with a 4-second spinning logo loses 80% of viewers instantly.\n\n4-beat winner: 3s local pain hook -> visual proof -> crush top objection -> single CTA + burned captions.\n\nGuide: https://lionheartadvertising.com/blog/short-form-commercial-video-ads-that-actually-convert #VideoAds"],["2026-12-24",15,0,"Custom Apps & AI Employees","AI CRM automation small business","/blog/custom-ai-employees-crm-automation-small-business-roi","/images/blog/custom-ai-employees-crm-database-reactivation-roi.jpg",0,"LEARN_MORE","The Highest-ROI Campaign You Can Run Before 2027 Costs $0 in Ad Spend: CRM Reactivation","#AIAutomation #CRMReactivation #AIEmployees #SmallBusinessROI","Turn Sleeping Old Quotes Into Booked Revenue Without Buying More Ads","Read the AI CRM Reactivation Blueprint","AI CRM Database Reactivation: Turn Unclosed Quotes Into Booked Revenue ($0 Ad Spend)","Autonomous 'AI Employees' & CRM Database Reactivation: Turning Old Quotes Into Cash","ai automation, crm, small business, lead conversion, digital marketing, ai employees, sales automation, business growth, roi","The fastest Q1 revenue boost costs $0 in ads: reviving the 500–5,000 unclosed quotes collecting dust in your CRM.\n\nTwo-way AI Employees re-engage & book warm leads cleanly.\n\nROI guide: https://lionheartadvertising.com/blog/custom-ai-employees-crm-automation-small-business-roi #AIAutomation"],["2026-12-25",16,0,"Human-Voice Content Creation","SEO content strategy AI content","/blog/human-voice-content-clusters-beating-generic-ai-slop","/images/blog/human-voice-content-clusters-beating-generic-ai-slop.jpg",1,"LEARN_MORE","Generic AI Blog Slop Doesn't Rank in Google OR ChatGPT—Here's What Beats It Every Time","#ContentStrategy #SEOContent #EEAT #Copywriting","Why Copy-Paste AI Blog Posts Get Ignored—And How Human-Voice Clusters Win","Read the Human-Voice Content Guide","SEO Content Strategy 2026: Human-Voice Hub-and-Spoke Clusters That Beat Generic AI Slop","Human-Voice Content & Hub-and-Spoke Clusters: How to Beat Generic AI Slop in 2026","content marketing, seo strategy, copywriting, blogging, digital marketing, topic clusters, eeat, ai content, seo writing","'In today's fast-paced digital landscape...' = instant back button from buyers and Google.\n\nReal pricing + local specifics + hub-and-spoke topic clusters beat generic AI slop every time.\n\nGuide: https://lionheartadvertising.com/blog/human-voice-content-clusters-beating-generic-ai-slop #SEO #Content"],["2026-12-26",17,1,"Public Relations & Digital PR","press release SEO AI citations","/blog/how-ap-style-press-releases-boost-geo-brand-citations","/images/blog/ap-style-press-releases-boost-geo-ai-brand-citations.jpg",6,"LEARN_MORE","Why AP-Style Press Releases Made a Massive Comeback in the AI Search (GEO) Era","#PressRelease #GEO #DigitalPR #BrandCitations","How AP-Style Press Releases Help ChatGPT & Google Trust Your Local Brand","Read the Press Release & GEO Guide","Press Release SEO in 2026: How AP-Style Releases Boost GEO & ChatGPT Brand Citations","How AP-Style Press Releases & Local News Mentions Fuel GEO & AI Brand Citations","public relations, press release, digital pr, seo, brand authority, geo, ai citations, knowledge graph, local marketing","Old SEO dismissed press releases because of nofollow links. In 2026, ChatGPT & Perplexity verify brands through corroborated news mentions matching your Schema & NAP.\n\nAP-style GEO guide: https://lionheartadvertising.com/blog/how-ap-style-press-releases-boost-geo-brand-citations #DigitalPR #GEO"],["2026-12-27",18,1,"Branding & Creative Design","corporate brand identity design","/blog/corporate-brand-identity-trust-signals-higher-conversion","/images/blog/corporate-brand-identity-trust-signals-higher-conversion.jpg",6,"LEARN_MORE","Prospects Judge Your Pricing Authority in 0.05 Seconds—Before Reading a Single Word","#BrandIdentity #CorporateBranding #ConversionOptimization #VisualDesign","Why Sharp Branding Lets You Charge Full Price Instead of Competing on Discounts","Read the Brand Identity ROI Guide","Corporate Brand Identity & Visual Trust Signals: How Cohesive Design Raises Conversions","Why Cohesive Brand Identity & Visual Trust Signals Raise Local Conversion Rates","brand identity, branding, graphic design, web design, small business, logo design, visual identity, conversion rate, marketing strategy","Prospects judge your credibility in 50ms. Blurry logos force discount wars.\n\nCohesive brand identity + real local photography lifts conversion & margins.\n\nhttps://lionheartadvertising.com/blog/corporate-brand-identity-trust-signals-higher-conversion #Branding"],["2026-12-28",19,0,"Branding & SEO Migration","website redesign SEO checklist","/blog/rebranding-without-losing-google-rankings-or-local-equity","/images/blog/rebranding-without-losing-google-rankings-seo-migration.jpg",2,"LEARN_MORE","Planning a 2027 Website Redesign or Rebrand? One Missing Redirect Map Can Wipe Out 50% of Your Traffic","#WebsiteRedesign #SEOMigration #Rebranding #TechnicalSEO","Redesigning Your Website for 2027? Don't Accidentally Tank Your Google Rankings!","Get the SEO-Safe Redesign Checklist","Website Redesign & Rebranding SEO Checklist: Protect 100% of Your Google Rankings","How to Rebrand or Redesign Your Website Without Losing Google Rankings or Local Equity","website redesign, seo checklist, rebranding, technical seo, web design, 301 redirects, seo migration, local seo, digital marketing","Redesigning your site for 2027? Skipping a 1-to-1 301 redirect map & Schema alternateName sync can erase 50%+ of organic traffic in 14 days.\n\nFull SEO-safe redesign checklist: https://lionheartadvertising.com/blog/rebranding-without-losing-google-rankings-or-local-equity #TechnicalSEO"],["2026-12-29",20,0,"Custom App Development","custom web application vs SaaS","/blog/when-to-build-custom-web-app-vs-off-the-shelf-saas","/images/blog/custom-web-application-vs-off-the-shelf-saas-roi.jpg",2,"LEARN_MORE","When Off-the-Shelf SaaS Subscriptions Quietly Cost MORE Than Owning a Custom Web App","#CustomSoftware #NextJS #SaaS #WebAppDevelopment","Paying $2,000+/Month in Duct-Taped SaaS Subscriptions? Run This Build vs. Buy Check","Compare Custom Web App vs. SaaS","Custom Web App vs Off-the-Shelf SaaS: 3-Year Business ROI & Build-vs-Buy Framework","Custom Web App vs. Off-the-Shelf SaaS: A Practical ROI Framework for Growing Companies","web development, saas, custom software, nextjs, business automation, web app, tech roi, startup tools, crm integration","Buy SaaS for commodities (payroll, email). Build custom Next.js apps when per-seat fee creep & manual copy-paste between 7 tools bleed margin.\n\n3-yr Build vs. Buy ROI guide: https://lionheartadvertising.com/blog/when-to-build-custom-web-app-vs-off-the-shelf-saas #NextJS #SaaS"],["2026-12-30",21,0,"Strategy & CRO / Customer Experience","improve lead conversion rate","/blog/lead-generation-metrics-customer-experience","/images/blog/lead-generation-metrics-customer-experience-cro-nj.jpg",5,"LEARN_MORE","Most 'Bad Lead Quality' Complaints Are Actually Friction Inside the First 5 Minutes of Customer Experience","#CustomerExperience #CRO #LeadConversion #SalesOptimization","Are Your Leads Really 'Bad'—Or Is Slow Follow-Up Killing Your Close Rate?","Read the CX & Close-Rate Guide","How to Improve Lead Conversion Rates Using Customer Experience & CRO Metrics","Using Lead Generation Metrics to Improve Customer Experience & Close Rates","conversion optimization, customer experience, lead generation, sales tips, small business, cro, close rate, marketing metrics, speed to lead","Mystery-shop your own website at 6 PM. If it says 'we'll reply in 24–48 hours,' you don't have a lead quality problem—you have a first-5-minute CX leak.\n\nFull CRO guide: https://lionheartadvertising.com/blog/lead-generation-metrics-customer-experience #CRO #LeadGen"],["2026-12-31",22,0,"Live AI Visibility Audit","free AI SEO visibility audit","/#ai-audit","/images/heroes/atlantic-highlands-nj-ai-seo-aeo-geo-agency-hero.jpg",1,"LEARN_MORE","Before Locking Your 2027 Marketing Budget, Run This 60-Second Live AI & SEO Visibility Scan","#SEOAudit #AISearch #2027Marketing #AEO","FREE 2027 Readiness Check: See How Google & ChatGPT Grade Your Website Live!","Run Your Free Live AI Audit","Free 2027 AI & SEO Visibility Audit Tool: Check Google, ChatGPT & Core Web Vitals","2027 Local Business Readiness: Run a Free Live AI & SEO Visibility Audit","seo audit, ai seo, 2027 marketing, small business, digital marketing, free seo tool, chatgpt seo, core web vitals, local seo","Before locking your 2027 marketing budget, see what Google & ChatGPT actually crawl on your site.\n\nFree 60s live scan (Core Web Vitals, JSON-LD, llms.txt & text-to-HTML): https://lionheartadvertising.com/#ai-audit #SEOAudit #AEO"],["2027-01-01",23,0,"Industry: Roofing & Storm Restoration","roofing SEO lead generation","/industries/roofing-storm-restoration","/images/heroes/industry-roofing-storm-restoration-seo-ai-hero.jpg",0,"LEARN_MORE","Roofing Contractors: Every Missed Storm Call Costs $12,000–$25,000 in Replacement Revenue","#RoofingMarketing #RoofingSEO #ContractorLeads #AIVoice","Roofers in NJ & FL: Stop Losing $15,000 Roof Jobs When You're Up on a Ladder!","See the Roofing AI & SEO Blueprint","Roofing SEO & 24/7 Storm Call AI Dispatch Blueprint for Roofing Contractors","Roofing & Storm Restoration AI SEO & 24/7 Storm-Surge Call Dispatch","roofing marketing, contractor seo, local seo, ai receptionist, lead generation, roofing contractor, storm restoration, google maps, home services","One missed storm call while on a ladder costs a roofing company $15K–$25K.\n\n20-mile Map Pack + ChatGPT GEO (+300% verified lift) + unlimited 24/7 bilingual AI storm dispatch from $499/mo.\n\nBlueprint: https://lionheartadvertising.com/industries/roofing-storm-restoration #RoofingSEO"],["2027-01-02",24,1,"Industry: HVAC & Air Conditioning","HVAC SEO AI receptionist","/industries/hvac-air-conditioning","/images/heroes/industry-hvac-air-conditioning-seo-ai-hero.jpg",0,"LEARN_MORE","HVAC Operators: When a Furnace Dies at 11 PM in January, Voicemail Means Zero Revenue","#HVACMarketing #HVACSEO #HomeServices #AIDispatch","HVAC Owners: Capture Every 2 AM No-Heat Call & Fill Slow Shoulder Seasons Automatically","Explore the HVAC AI & SEO Blueprint","HVAC SEO & 24/7 Emergency AI Dispatch: Capture After-Hours Calls & Fill Slow Seasons","HVAC & Air Conditioning SEO + 24/7 AI Emergency Dispatch & CRM Reactivation","hvac marketing, hvac seo, home services, ai receptionist, local seo, contractor marketing, ai dispatch, lead generation, small business","Nobody waits until Monday 9 AM when the furnace dies at 11 PM.\n\nHVAC growth stack: 20-mile Map Pack + ChatGPT GEO + 24/7 bilingual AI triage + shoulder-season CRM tune-up reactivation.\n\nBlueprint: https://lionheartadvertising.com/industries/hvac-air-conditioning #HVAC"],["2027-01-03",25,1,"Industry: Dental, Orthodontics & Med-Spa","dental marketing AI receptionist","/industries/dental-orthodontics","/images/heroes/industry-dental-orthodontics-seo-ai-hero.jpg",0,"LEARN_MORE","Dental & Med-Spa Practices Miss 30%+ of New-Patient Calls Right at the Front Desk","#DentalMarketing #MedSpaMarketing #HealthcareAI #PatientAcquisition","Dental Practices & Med-Spas: Stop Losing $5,000+ Consults to Front-Desk Hold Queues","View the Dental AI & SEO Blueprint","Dental & Med-Spa Marketing: 24/7 Bilingual AI Concierge & Local SEO Blueprint","Dental Practices, Implants & Orthodontics: Zero Hold-Queue Bilingual AI Scheduling","dental marketing, healthcare marketing, medspa marketing, ai receptionist, local seo, dentist seo, orthodontics, patient acquisition, practice growth","Busy dental & med-spa front desks miss 30%+ of high-value implant, Invisalign & aesthetic calls.\n\nZero hold-queue 24/7 bilingual AI concierge + <60s SMS booking + local GEO from $499/mo.\n\nBlueprint: https://lionheartadvertising.com/industries/dental-orthodontics #DentalSEO"],["2027-01-04",26,0,"Industry: Law Firms & Legal Intake","law firm SEO legal intake AI","/industries/law-firms-legal-intake","/images/heroes/industry-law-firms-legal-intake-seo-ai-hero.jpg",1,"LEARN_MORE","Law Firms: Paying $120–$250 Per Click on Google Ads Only to Miss Calls After 5 PM?","#LawFirmMarketing #LegalSEO #LegalIntake #LawFirmGrowth","NJ & FL Law Firms: Escape $150+ Legal PPC Clicks & Never Miss an Urgent Case Call","See the Law Firm GEO & Intake Blueprint","Law Firm SEO, ChatGPT GEO & 24/7 Bilingual AI Legal Intake Blueprint","Law Firms & 24/7 Bilingual Legal Intake: Slash $120+ PPC CPCs With GEO & Digital PR","law firm marketing, legal seo, legal tech, digital pr, ai intake, attorney marketing, personal injury seo, bilingual intake, geo","Paying $150/click for legal PPC and sending weekend calls to voicemail burns retainers.\n\nLaw Firm stack: Practice-Area SEO + Digital PR + ChatGPT GEO + 24/7 bilingual AI legal intake.\n\nBlueprint: https://lionheartadvertising.com/industries/law-firms-legal-intake #LegalSEO"],["2027-01-05",27,0,"NJ Geo Hub: Atlantic Highlands & Monmouth County","Monmouth County NJ SEO agency","/locations/atlantic-highlands-nj","/images/heroes/location-atlantic-highlands-nj-07716-seo-hero.jpg",3,"CALL","Monmouth County, NJ Business Owners: Why Pay $5,000+ Red Bank Agency Retainers in 2027?","#MonmouthCountyNJ #AtlanticHighlandsNJ #RedBankNJ #NJLocalSEO","Atlantic Highlands, Red Bank, Middletown & Rumson Business Owners — Meet Your Local AI & SEO Team!","Explore Our Monmouth County NJ Hub","Monmouth County NJ SEO, AEO & AI Voice Agency | Atlantic Highlands HQ (07716)","Atlantic Highlands & Monmouth County, NJ 20-Mile Local SEO, AEO & AI Voice Hub","monmouth county nj, new jersey business, local seo, digital marketing, jersey shore, atlantic highlands nj, red bank nj, middletown nj, seo agency","Monmouth County NJ business owners: headquartered in Atlantic Highlands (07716) since 2009, we power 20-mile Map Pack, ChatGPT GEO & 24/7 AI Voice from $499-$995/mo (zero lock-in).\n\nNJ Hub: https://lionheartadvertising.com/locations/atlantic-highlands-nj #MonmouthCountyNJ"],["2027-01-06",28,0,"FL Geo Hub: Delray Beach, Boca Raton & Palm Beach","Delray Beach Boca Raton SEO agency","/locations/delray-beach-fl","/images/heroes/location-delray-beach-fl-33445-seo-hero.jpg",4,"LEARN_MORE","South Florida Service Companies: Own Delray Beach, Boca Raton & Palm Beach Without $6K Boca Retainers","#DelrayBeachFL #BocaRatonFL #PalmBeachCounty #SouthFloridaSEO","Delray Beach, Boca Raton & Boynton Beach Businesses: Dominate Palm Beach County in 2027!","Explore Our Delray Beach FL Hub","Delray Beach & Boca Raton FL Local SEO, ChatGPT GEO & Bilingual AI Voice Hub","Delray Beach, Boca Raton & Palm Beach County FL — 20-Mile SEO, GEO & Bilingual AI Hub","delray beach, boca raton, palm beach, south florida, local seo, florida business, bilingual ai, seo agency, digital marketing","South Florida business owners: from our Delray Beach FL hub we power 20-mile Map Pack, ChatGPT GEO & 24/7 bilingual English/Spanish AI Voice across Boca Raton & Palm Beach from $499/mo.\n\nFL Hub: https://lionheartadvertising.com/locations/delray-beach-fl #DelrayBeach #BocaRaton"],["2027-01-07",29,0,"Free DIY Outsourcing SOPs & Phone Reputation","remove spam likely business phone number","/diy/clean-phone-number","/images/heroes/diy-clean-spam-likely-phone-number-twilio-hero.jpg",5,"LEARN_MORE","Calling Warm Leads Back From a 'Spam Likely' Number? Fix It Free in 20 Minutes","#CallerID #SpamLikely #SmallBusinessTips #LeadConversion","FREE SOP: Is Your Business Phone Showing Up as 'Spam Likely' on Customer Cell Phones?","Get the Free 'Spam Likely' Fix SOP","How to Remove 'Spam Likely' From Your Business Phone Number (Free Step-by-Step SOP)","Free DIY SOP: How to Remove 'Spam Likely' From Your Business Phone Number","small business tips, caller id, sales tips, diy marketing, lead generation, spam likely fix, twilio, business phone, sop","Calling warm leads back from a line flashing 'Spam Likely' destroys close rates.\n\nFix it free: Free Caller Registry + CNAM + SHAKEN/STIR + A2P 10DLC.\n\nFree step-by-step SOP (no gate): https://lionheartadvertising.com/diy/clean-phone-number #SmallBusiness"],["2027-01-08",30,0,"Verified Client Proof & 2027 ROI Roadmap","local SEO case studies ROI","/showcase","/images/heroes/client-case-studies-roi-results-nj-fl-hero.jpg",3,"BOOK","Proof Beats Promises: +300% Organic Rank Lifts, >$50 CPA Cuts & Funnel Rescues","#CaseStudies #MarketingROI #LocalSEO #LionHeartAdvertising","See Real Results: +300% Rank Lifts & >$50 CPA Reductions — Ready for Your 2027 Roadmap?","Inspect Verified Client Results","Local SEO & AI Marketing Case Studies: +300% Organic Rank Lift & >$50 CPA Reductions","Verified Client Case Studies: +300% Organic Rank Lifts, >$50 CPA Drops & Funnel Rescues","case studies, marketing roi, local seo, digital marketing, small business, seo results, lead generation, nj business, south florida","Proof > promises.\n\n+300% organic rank lifts, >$50 CPA reductions & full NJ/FL funnel rescues—all month-to-month with 100% ownership from $499-$995/mo.\n\nInspect our verified showcase & book a 15-min 2027 audit: https://lionheartadvertising.com/showcase #MarketingROI"]];

const InputSchema = z
  .object({
    id: z.string().nullable().optional(),
    pretty_date: z.string().nullable().optional(),
    pretty_time: z.string().nullable().optional(),
    day_of_week: z.string().nullable().optional(),
    pretty_day_of_week: z.string().nullable().optional(),
    date_year: z.union([z.string(), z.number()]).nullable().optional(),
    date_month: z.union([z.string(), z.number()]).nullable().optional(),
    date_day: z.union([z.string(), z.number()]).nullable().optional(),
    time_hour: z.union([z.string(), z.number()]).nullable().optional(),
    time_minute: z.union([z.string(), z.number()]).nullable().optional(),
    time_second: z.union([z.string(), z.number()]).nullable().optional(),
    next_occurrence: z.string().nullable().optional(),
    pretty_next_occurrence: z.string().nullable().optional(),
    week_of_year: z.union([z.string(), z.number()]).nullable().optional(),
    dryRun: z.boolean().nullable().optional(),
  })
  .loose();

const AI_APP_KEY = "AICLIAPI";

const GBP_APP_KEY = "GoogleMyBusinessCLIAPI";
const GBP_CONNECTION = "lionheart_gbp";
const GBP_LOCATION = "locations/10898551994135387453";

const BLUESKY_APP_KEY = "App216613CLIAPI";
const BLUESKY_CONNECTION = "lionheart_bluesky";

const LINKEDIN_APP_KEY = "LinkedInCLIAPI";
const LINKEDIN_CONNECTION = "lionheart_linkedin";
const LINKEDIN_COMPANY_ID = "27248992";

const FACEBOOK_APP_KEY = "FacebookV2CLIAPI";
const FACEBOOK_CONNECTION = "lionheart_facebook";
const FACEBOOK_PAGE_ID = "843855625476857";

const TUMBLR_APP_KEY = "TumblrCLIAPI";
const TUMBLR_CONNECTION = "lionheart_tumblr";
const TUMBLR_BLOG_ID = "lionheartadvertising";

const PINTEREST_APP_KEY = "PinterestCLIAPI";
const PINTEREST_CONNECTION = "lionheart_pinterest";

const YOUTUBE_APP_KEY = "YouTubeV4CLIAPI";
const YOUTUBE_CONNECTION = "lionheart_youtube";

interface YtShortEntry {
  slug: string;
  videoFile?: string;
  thumbFile?: string;
  isWidescreen?: boolean;
  location?: string;
  chapters?: string[];
  title: string;
  lead: string;
  tags: string[];
  hashtags: string;
}

const YT_SHORTS: Record<string, YtShortEntry> = {"2": {"slug": "day-02-rank-in-chatgpt-ai-overviews", "title": "How to Rank in ChatGPT, Perplexity & Google AI Overviews (2026) #Shorts", "lead": "Learn the 4 exact technical pillars (JSON-LD entity schema, llms.txt, fast SSR HTML, and consistent citations) that get local businesses recommended inside ChatGPT Search, Perplexity, Gemini, and Google AI Overviews in 2026.", "tags": ["how to rank in ChatGPT", "Google AI Overviews SEO", "AEO Answer Engine Optimization", "GEO Generative Engine Optimization", "Perplexity SEO", "ChatGPT SEO 2026", "AI search optimization", "local SEO 2026", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #AEO #GEO #ChatGPTSEO"}, "3": {"slug": "day-03-nextjs-vs-wordpress-seo-speed", "title": "Next.js vs WordPress for SEO in 2026 (Core Web Vitals Test) #Shorts", "lead": "Next.js vs. WordPress in 2026: see the real impact on Mobile Core Web Vitals, text-to-HTML ratio, plugin security risks, and SEO/AI search visibility for local service businesses.", "tags": ["Next.js vs WordPress", "Next.js SEO", "Core Web Vitals 2026", "WordPress slow mobile speed", "text to HTML ratio SEO", "web design agency", "Next.js web development", "technical SEO", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #NextJS #CoreWebVitals #WebDevelopment"}, "4": {"slug": "day-04-20-mile-google-map-pack-seo", "title": "How to Expand Your Google Map Pack Radius to 20 Miles (Local SEO) #Shorts", "lead": "Stop losing high-margin jobs two towns over! Learn how to expand your Google Business Profile Map Pack visibility across a full 20-mile radius with GeoCircle schema, GBP Products, review velocity, and genuine hyper-local pages.", "tags": ["Google Map Pack SEO", "local SEO 2026", "Google Business Profile optimization", "expand Google Maps radius", "local SEO geogrid", "Monmouth County SEO", "rank higher on Google Maps", "service area business SEO", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #LocalSEO #GoogleBusinessProfile #GoogleMaps"}, "5": {"slug": "day-05-60-second-missed-call-text-back", "title": "60-Second Missed-Call Text-Back & Bilingual AI Receptionist #Shorts", "lead": "See how combining a 24/7 bilingual English & Spanish AI voice receptionist with instant under-60-second missed-call SMS text-back transforms speed-to-lead and close rates for NJ & FL service businesses.", "tags": ["missed call text back software", "bilingual AI receptionist", "speed to lead automation", "Spanish AI voice receptionist", "SMS lead rescue", "small business phone automation", "contractor AI answering", "Delray Beach FL marketing", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #SpeedToLead #MissedCallTextBack #BilingualAI"}, "6": {"slug": "day-06-llms-txt-json-ld-schema-blueprint", "title": "llms.txt & JSON-LD Schema: Get Cited by ChatGPT & AI Search #Shorts", "lead": "Step-by-step technical AIO guide showing how /llms.txt and connected Schema.org JSON-LD @graph markup help local brands earn trusted citations in ChatGPT, Perplexity, Gemini, and Google AI Overviews.", "tags": ["llms.txt SEO", "JSON-LD schema markup", "LocalBusiness schema", "AIO AI optimization", "GeoCircle schema", "ChatGPT search optimization", "technical SEO 2026", "FAQPage schema", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #llmsTxt #SchemaMarkup #JSONLD"}, "7": {"slug": "day-07-why-5000-agency-retainers-are-dead", "title": "Why $5,000/Mo Marketing Agency Retainers Are Dying in 2026 #Shorts", "lead": "Why traditional $5,000+/month lock-in agency retainers no longer make sense in 2026—and how Lion Heart Advertising delivers autonomous SEO, AEO, GEO, Next.js web builds, and 24/7 AI Voice month-to-month starting at $499/mo.", "tags": ["affordable local SEO agency", "marketing agency pricing 2026", "month to month SEO agency", "small business marketing retainer", "NJ digital marketing agency", "Delray Beach marketing agency", "SEO agency without contracts", "Lion Heart Advertising", "Shorts", "marketing ROI"], "hashtags": "#Shorts #LionHeartAdvertising #MarketingAgency #TransparentPricing #LocalSEO"}, "8": {"slug": "day-08-2026-lead-generation-stack", "videoFile": "day-08-2026-lead-generation-stack-16x9-promo.mp4", "thumbFile": "day-08-2026-lead-generation-stack-thumb.jpg", "title": "What Is Lead Generation? Complete 2026 Local & B2B Blueprint", "lead": "What is lead generation in 2026? Get the practical, zero-fluff blueprint comparing Local SEO, ChatGPT/AEO, Google LSA, Bing Ads, outbound B2B, and 24/7 AI voice capture so you build an owned pipeline that compounds.", "tags": ["what is lead generation", "lead generation strategies 2026", "local business lead generation", "B2B lead generation guide", "how to get local leads", "SEO lead generation", "AI lead capture", "small business marketing", "digital marketing agency", "Lion Heart Advertising"], "hashtags": "#LeadGeneration #B2BMarketing #LocalSEO #DigitalMarketing #LionHeartAdvertising", "isWidescreen": true}, "9": {"slug": "day-09-bing-ads-vs-google-ads-2026", "title": "Bing Ads vs Google Ads in 2026: 40% Cheaper Clicks + ChatGPT? #Shorts", "lead": "Bing Ads vs. Google Ads in 2026: learn why Microsoft Advertising delivers 30-45% lower CPCs, native LinkedIn profile targeting, and direct synergy with Microsoft Copilot and ChatGPT Search.", "tags": ["Bing Ads vs Google Ads", "Microsoft Advertising 2026", "lower CPC PPC", "B2B PPC LinkedIn targeting", "ChatGPT Search ads", "Copilot advertising", "local PPC strategy", "paid search ROI", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #MicrosoftAdvertising #BingAds #PPC"}, "10": {"slug": "day-10-mobile-landing-page-ux-checklist", "title": "Local Service Landing Page UX Checklist That Doubles Leads #Shorts", "lead": "Turn existing website visitors into phone calls! Follow this mobile-first local service landing page UX checklist covering above-the-fold clarity, sticky call docks, trust proof, and conversion rate optimization.", "tags": ["local service landing page design", "landing page UX checklist", "mobile CRO tips", "increase website conversions", "small business web design", "conversion rate optimization", "above the fold design", "lead generation landing page", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #CRO #LandingPageDesign #MobileUX"}, "11": {"slug": "day-11-digital-pr-vs-spammy-backlinks", "title": "Digital PR Backlinks vs Spammy Link Packages (What Passes Google) #Shorts", "lead": "Stop risking Google penalties with spammy link packages. Learn how white-hat Digital PR and earned editorial backlinks build permanent domain authority and AI brand citations.", "tags": ["digital PR link building", "earned backlinks SEO", "white hat link building 2026", "spammy backlinks penalty", "Ahrefs SEO audit", "local PR SEO", "brand authority links", "Google link spam", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #DigitalPR #LinkBuilding #SEO"}, "12": {"slug": "day-12-youtube-video-seo-videoobject-schema", "title": "YouTube Video SEO & VideoObject Schema: Rank Videos on Google #Shorts", "lead": "Turn commercial and explainer videos into permanent Google & YouTube search assets using buyer-intent titles, chapter timestamps, transcripts, VideoObject JSON-LD schema, and Core Web Vitals-safe facade embeds.", "tags": ["YouTube Video SEO", "VideoObject schema", "rank YouTube videos on Google", "local video marketing", "YouTube chapters SEO", "video embed Core Web Vitals", "commercial video production", "YouTube lead generation", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #VideoSEO #YouTubeSEO #VideoObjectSchema"}, "13": {"slug": "day-13-cost-per-lead-cac-marketing-metrics", "title": "Cost Per Lead & CAC: The Only 4 Marketing Metrics That Matter #Shorts", "lead": "Cut through vanity marketing reports! Learn how to measure Cost Per Qualified Lead (CPQL), Customer Acquisition Cost (CAC), call answer rates, and closed-loop marketing ROI cleanly in GA4.", "tags": ["cost per lead marketing metrics", "customer acquisition cost CAC", "marketing ROI tracking", "closed loop attribution", "GA4 lead tracking", "small business marketing KPIs", "lead generation metrics", "marketing analytics", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #MarketingAnalytics #MarketingROI #CPL"}, "14": {"slug": "day-14-short-form-video-ads-3-second-hook", "title": "Short-Form Video Ads That Convert: The 3-Second Hook Formula #Shorts", "lead": "Stop wasting ad spend on swiped-past videos! Learn the exact 4-beat direct-response framework (3-second hook, visual proof, objection handling, burned-in CTA) for high-converting YouTube Shorts, Reels, and Facebook video ads.", "tags": ["short form video ads", "3 second video hooks", "direct response video ads", "YouTube Shorts ads", "local commercial video", "video ad script template", "high converting video ads", "small business video marketing", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #VideoAds #ShortFormVideo #DirectResponse"}, "15": {"slug": "day-15-ai-crm-database-reactivation-16x9", "title": "AI CRM Database Reactivation: Turn Old Quotes Into Cash (2026)", "lead": "Stop paying top dollar for cold clicks while thousands of warm past quotes sit untouched. Learn how custom autonomous AI Employees and CRM database reactivation turn old estimates into booked revenue cleanly and compliantly.", "tags": ["AI CRM automation small business", "CRM database reactivation", "AI employees for business", "automated lead follow up", "SMS reactivation campaign", "small business AI workflows", "convert old quotes", "A2P 10DLC SMS automation", "local business ROI", "Lion Heart Advertising"], "hashtags": "#AIAutomation #CRMReactivation #AIEmployees #SmallBusinessROI #LionHeartAdvertising", "isWidescreen": true, "chapters": ["0:00 The $0 Ad-Spend Campaign Inside Your CRM", "0:20 Why 80% of Local Deals Close After Touch 4", "0:38 How Conversational AI Employees Book Old Quotes", "0:56 A2P 10DLC Compliance & Opt-Out Guardrails", "1:08 Real HVAC, Dental & Remodeling Recovery Rates", "1:26 Free Site & AI Readiness Audit"]}, "16": {"slug": "day-16-human-voice-content-vs-ai-slop", "title": "Why Generic AI Content Fails SEO (Hub & Spoke Strategy) #Shorts", "lead": "Stop publishing generic AI slop that never ranks. Learn how human-voice E-E-A-T content and hub-and-spoke internal linking clusters dominate Google Search and AI Overviews in 2026.", "tags": ["SEO content strategy", "beat AI content slop", "hub and spoke SEO", "E-E-A-T content writing", "human voice copywriting", "topic clusters SEO", "Google Helpful Content", "content marketing 2026", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #ContentStrategy #SEOContent #EEAT"}, "17": {"slug": "day-17-ap-press-releases-geo-citations", "title": "Do Press Releases Still Work for SEO & ChatGPT Citations in 2026? #Shorts", "lead": "Discover why properly written AP-style press releases and local news mentions are surging in value for Generative Engine Optimization (GEO), Knowledge Graph trust, and ChatGPT/Perplexity brand citations.", "tags": ["press release SEO", "AI brand citations", "GEO press release strategy", "AP style press release", "Knowledge Graph SEO", "ChatGPT brand mentions", "digital PR 2026", "local news PR", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #PressRelease #GEO #DigitalPR"}, "18": {"slug": "day-18-brand-identity-visual-trust-signals", "title": "Why Cohesive Brand Identity Raises Local Conversion Rates #Shorts", "lead": "See why cohesive corporate brand identity and visual trust signals directly improve local conversion rates, ad CTR, and pricing power—turning branding into measurable ROI.", "tags": ["corporate brand identity design", "brand identity ROI", "visual trust signals", "small business branding", "logo and brand style guide", "increase conversion rates", "brand positioning", "local business branding", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #BrandIdentity #CorporateBranding #ConversionOptimization"}, "19": {"slug": "day-19-website-redesign-seo-301-checklist", "title": "Website Redesign SEO Checklist: Rebrand Without Losing Traffic #Shorts", "lead": "Planning a website redesign or company rebrand? Follow this proven technical SEO migration checklist—301 redirect mapping, Schema alternateName, NAP sync, and GSC/Bing verification—to grow traffic instead of losing it.", "tags": ["website redesign SEO checklist", "rebrand without losing SEO", "301 redirect migration guide", "SEO website migration", "protect Google rankings redesign", "alternateName schema rebrand", "local SEO migration", "technical SEO checklist", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #WebsiteRedesign #SEOMigration #TechnicalSEO"}, "20": {"slug": "day-20-custom-web-app-vs-saas-roi", "title": "Custom Web App vs Off-the-Shelf SaaS: Real 3-Year ROI Math #Shorts", "lead": "Should your business buy another SaaS subscription or invest in a custom Next.js web application? Use this practical 3-year ROI framework covering seat-fee creep, workflow friction, and 100% IP ownership.", "tags": ["custom web application vs SaaS", "build vs buy software ROI", "Next.js client portal", "custom AI workflows", "SaaS subscription bloat", "small business custom software", "CRM API integration", "web app development agency", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #CustomSoftware #NextJS #SaaS"}, "21": {"slug": "day-21-first-5-minute-cx-close-rate", "title": "Fix Your Lead Conversion Rate in the First 5 Minutes (CRO + CX) #Shorts", "lead": "Discover how tracking lead drop-off metrics exposes hidden customer experience leaks—and how fixing response speed, mobile friction, and confirmation workflows lifts close rates by 30-60%.", "tags": ["improve lead conversion rate", "customer experience CRO", "increase sales close rate", "lead follow up system", "local business CRO", "speed to lead CX", "fix bad lead quality", "marketing funnel leaks", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #CustomerExperience #CRO #LeadConversion"}, "22": {"slug": "day-22-2027-free-ai-seo-visibility-audit-16x9", "isWidescreen": true, "chapters": ["0:00 Start 2027 With Live Crawl Data", "0:18 Live Telemetry Scan on lionheartadvertising.com", "0:30 Check 1: Speed, Sitemap & Text-to-HTML Ratio", "0:44 Check 2: Connected Schema.org JSON-LD Graph", "0:55 Check 3: /llms.txt AI Search Directory", "1:05 Check 4: After-Hours 24/7 AI Call Readiness", "1:18 Run Your Free Domain Audit"], "title": "2027 Local Business SEO & AI Visibility Audit (Free Live Tool)", "lead": "Heading into 2027? Walk through our exact 4-point SEO, AEO, GEO, and Core Web Vitals readiness audit and run your own domain through our free live AI Visibility Scanner in 60 seconds.", "tags": ["free AI SEO visibility audit", "2027 SEO checklist", "ChatGPT visibility test", "local SEO audit tool", "Core Web Vitals checker", "llms.txt checker", "small business marketing 2027", "AEO GEO audit", "website SEO audit", "Lion Heart Advertising"], "hashtags": "#SEOAudit #AISearch #2027Marketing #AEO #LionHeartAdvertising"}, "23": {"slug": "day-23-roofing-seo-24-7-storm-ai", "title": "Roofing SEO & 24/7 Storm Call AI Receptionist (+300% Rank Lift) #Shorts", "lead": "Built for roofing and storm restoration contractors in NJ, FL, and nationwide: combine proven 20-mile Google Map Pack SEO and ChatGPT GEO with 24/7 bilingual AI storm-surge call capture starting at $499/mo.", "tags": ["roofing SEO lead generation", "roofing marketing agency", "AI receptionist for roofers", "storm restoration leads", "contractor Google Map Pack", "roofing company SEO", "missed call text back roofers", "NJ roofing marketing", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #RoofingSEO #RoofingMarketing #AIVoice"}, "24": {"slug": "day-24-hvac-seo-emergency-ai-dispatch", "title": "HVAC SEO & 24/7 Emergency AI Dispatch: Win Every 2 AM Call #Shorts", "lead": "Stop missing high-ticket emergency no-heat and AC calls! Learn how HVAC companies pair 20-mile Google Map Pack SEO and ChatGPT GEO with 24/7 bilingual AI emergency triage and shoulder-season CRM reactivation.", "tags": ["HVAC SEO AI receptionist", "HVAC marketing agency", "HVAC lead generation 2027", "24/7 HVAC AI answering", "emergency HVAC dispatch AI", "air conditioning SEO", "heating repair leads", "contractor AI automation", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #HVACSEO #HVACMarketing #AIDispatch"}, "25": {"slug": "day-25-dental-medspa-ai-receptionist", "title": "Dental & Med-Spa AI Receptionist: Stop Missing $6K Implant Calls #Shorts", "lead": "Eliminate missed new-patient calls and front-desk overload! See how dental, orthodontic, and med-spa practices capture high-value implant, veneer, and Invisalign consults 24/7 with bilingual AI reception and local GEO.", "tags": ["dental marketing AI receptionist", "dental SEO agency", "Invisalign implant leads", "med spa AI receptionist", "healthcare local SEO", "dental front desk overflow AI", "patient booking automation", "bilingual dental intake", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #DentalMarketing #MedSpaMarketing #HealthcareAI"}, "26": {"slug": "day-26-law-firm-seo-bilingual-ai-intake", "title": "Law Firm SEO & 24/7 Bilingual AI Legal Intake: Slash $150+ CPCs #Shorts", "lead": "How NJ, FL, and nationwide law firms escape $120-$250+ Google Ads CPCs by combining authoritative Legal SEO, Digital PR, ChatGPT GEO, and 24/7 bilingual English and Spanish AI legal intake.", "tags": ["law firm SEO legal intake AI", "law firm marketing agency", "24/7 bilingual legal intake", "personal injury SEO", "slash legal PPC costs", "AI receptionist for law firms", "legal GEO ChatGPT SEO", "NJ law firm SEO", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #LawFirmMarketing #LegalSEO #LegalIntake"}, "27": {"slug": "day-27-monmouth-county-nj-seo-ai-agency", "location": "Atlantic Highlands, NJ", "title": "Monmouth County NJ SEO & AI Agency: Dominate a 20-Mile Radius #Shorts", "lead": "Headquartered at 66 West Washington Ave in Atlantic Highlands, NJ 07716 since 2009—discover how Lion Heart Advertising helps Monmouth County businesses dominate Google Maps, ChatGPT, and 24/7 call capture starting at $499/mo.", "tags": ["Monmouth County NJ SEO agency", "Atlantic Highlands NJ marketing", "Red Bank NJ SEO", "Middletown NJ digital marketing", "Rumson NJ local SEO", "New Jersey AI marketing agency", "Google Map Pack Monmouth County", "Jersey Shore small business", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #MonmouthCountyNJ #AtlanticHighlandsNJ #NJLocalSEO"}, "28": {"slug": "day-28-delray-beach-boca-raton-fl-seo", "location": "Delray Beach, FL", "title": "Delray Beach & Boca Raton SEO Agency: Bilingual AI + Map Pack #Shorts", "lead": "Operating from 2235 Spring Harbor Drive in Delray Beach, FL 33445—see how Lion Heart Advertising helps Palm Beach and North Broward County businesses win Google Maps, ChatGPT Search, and 24/7 bilingual call capture.", "tags": ["Delray Beach Boca Raton SEO agency", "Delray Beach digital marketing", "Boca Raton local SEO", "Palm Beach County SEO", "South Florida AI marketing", "bilingual AI receptionist Florida", "Boynton Beach SEO", "West Palm Beach marketing", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #DelrayBeachFL #BocaRatonFL #SouthFloridaSEO"}, "29": {"slug": "day-29-remove-spam-likely-phone-number-free", "title": "How to Remove 'Spam Likely' From Your Business Phone Number (Free) #Shorts", "lead": "Stop getting ignored by warm leads! Follow this free step-by-step DIY SOP to remove 'Spam Likely' carrier flags from your business phone number using Free Caller Registry, SHAKEN/STIR, CNAM, and A2P 10DLC.", "tags": ["remove spam likely business phone number", "fix spam likely caller ID", "Free Caller Registry", "SHAKEN STIR small business", "Twilio spam likely fix", "CNAM caller ID registration", "A2P 10DLC guide", "increase call answer rate", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #CallerID #SpamLikely #SmallBusinessTips"}, "30": {"slug": "day-30-local-seo-case-studies-300-rank-lift", "title": "Local SEO & AI Marketing Case Studies: +300% Rank Lift & ROI #Shorts", "lead": "Explore verified Lion Heart Advertising client case studies—including +300% organic rank lifts, $50+ CPA reductions, and local lead-funnel turnarounds across NJ, FL, and nationwide—then book your free 15-minute 2027 ROI audit.", "tags": ["local SEO case studies ROI", "digital marketing case studies", "SEO agency results proof", "300 percent rank lift", "reduce CPA marketing", "NJ SEO agency reviews", "Delray Beach SEO case study", "small business growth proof", "Shorts", "Lion Heart Advertising"], "hashtags": "#Shorts #LionHeartAdvertising #CaseStudies #MarketingROI #LocalSEO"}};

const AI_INSTRUCTIONS = `You are the senior direct-response copywriter for Lion Heart Advertising (Est. July 18, 2009).
Verified Brand Facts (use accurately, never invent fake awards or stats):
- NJ HQ: 66 West Washington Ave, Atlantic Highlands, NJ 07716 (serving 20-mile Monmouth County: Red Bank, Middletown, Rumson, Holmdel, Colts Neck, Asbury Park, Long Branch)
- FL Hub: 2235 Spring Harbor Drive, Delray Beach, FL 33445 (serving 20-mile Palm Beach/Broward: Boca Raton, Boynton Beach, Deerfield Beach, West Palm Beach)
- Phone: (732) 757-4841 | Website: lionheartadvertising.com
- Core transparent month-to-month offers (zero lock-in, 100% client ownership):
  * $499/mo AI Voice & Local Map Pack Rescue (24/7 bilingual English/Spanish AI voice receptionist, <60s missed-call SMS text-back, GBP optimization, review velocity)
  * $995/mo Autonomous SEO + AEO + GEO Engine (100/100 Core Web Vitals Next.js build, connected Schema.org JSON-LD + llms.txt for ChatGPT/Perplexity/Gemini, plus full 24/7 AI Voice)
  * Verified client proof: +300% organic rank lift, >$50 CPA reductions.
- Style: Straight-talking, concrete numbers, zero generic AI fluff (never write "In today's fast-paced digital landscape").

Given today's locked topic, keyword, and headlines, write 5 DISTINCT, platform-native post bodies (do NOT copy-paste the same text across platforms):
1. gbpSummary: 400-650 chars. Local Monmouth County NJ & Delray Beach FL angle, crisp value prop, phone (732) 757-4841, plain text only (no hashtags, no raw URLs).
2. linkedinBody: 700-1200 chars. Sharp B2B ROI breakdown with 3-4 scannable bullet points (using •) and an engaging question at the end. Do NOT repeat the headline, URL, or hashtags (added automatically).
3. facebookBody: 320-580 chars. Conversational NJ & FL business owner hook, punchy takeaway, include (732) 757-4841. Do NOT repeat the headline or URL (added automatically).
4. tumblrHtml: Two concise editorial HTML paragraphs (<p>...</p><p>...</p>, total 300-550 chars) explaining the core insight clearly. Do NOT include an <a> link (added automatically).
5. pinterestDescription: 260-430 chars. High-search-volume SEO Pin description naturally weaving in the target keyword and ending with "By Lion Heart Advertising." Plain text only, strictly under 450 characters.`;

function resolveDateKey(input: z.infer<typeof InputSchema>): string {
  const y = input.date_year;
  const m = input.date_month;
  const d = input.date_day;
  if (y != null && m != null && d != null) {
    return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  const idStr = input.id ?? "";
  return idStr.length >= 10 ? idStr.slice(0, 10) : "";
}

function buildUtmUrl(path: string, platform: string, medium: string, day: number): string {
  const tag = `30day_day${String(day).padStart(2, "0")}`;
  if (path.includes("#")) {
    const [p, frag] = path.split("#", 2);
    const cleanP = p || "/";
    return `${SITE_URL}${cleanP}?utm_source=${platform}&utm_medium=${medium}&utm_campaign=${tag}#${frag}`;
  }
  return `${SITE_URL}${path}?utm_source=${platform}&utm_medium=${medium}&utm_campaign=${tag}`;
}

const workflow = defineDurable({
  name: "lion-heart-30-day-social-autopilot",
  inputSchema: InputSchema,
  run: async (ctx, rawInput) => {
    const input = InputSchema.parse(rawInput ?? {});
    const dateKey = resolveDateKey(input);
    const row = ROWS.find((r) => r[0] === dateKey);

    if (!row) {
      return {
        skipped: true,
        reason: "no-scheduled-post-for-date",
        dateKey,
      };
    }

    const [
      ,
      day,
      wkndFlag,
      service,
      keyword,
      path,
      image,
      boardIdx,
      gbpCta,
      liHeadline,
      liTags,
      fbHeadline,
      fbCta,
      pinTitle,
      tumblrTitle,
      tumblrTags,
      bskyPost,
    ] = row;

    const isWeekend = wkndFlag === 1;
    const imageUrl = `${SITE_URL}${image}`;
    const pinImageUrl = `${SITE_URL}/images/pinterest/pin-day-${String(day).padStart(2, "0")}.jpg`;
    const boardId = BOARDS[boardIdx] ?? BOARDS[1];

    const gbpUrl = buildUtmUrl(path, "gbp", "local", day);
    const bskyUrl = buildUtmUrl(path, "bluesky", "social", day);
    const liUrl = buildUtmUrl(path, "linkedin", "social", day);
    const fbUrl = buildUtmUrl(path, "facebook", "social", day);
    const tmUrl = buildUtmUrl(path, "tumblr", "social", day);
    const pinUrl = buildUtmUrl(path, "pinterest", "social", day);
    const ytEntry = YT_SHORTS[String(day)] ?? null;
    const ytMedium = ytEntry?.isWidescreen ? "video" : "shorts";
    const ytLocation = ytEntry?.location ?? "Atlantic Highlands, NJ";
    const ytUrl = buildUtmUrl(path, "youtube", ytMedium, day);
    const ytVideoUrl = ytEntry ? `${SITE_URL}/videos/${ytEntry.videoFile ?? `${ytEntry.slug}.mp4`}` : null;
    const ytThumbUrl = ytEntry ? `${SITE_URL}/images/youtube/${ytEntry.thumbFile ?? `${ytEntry.slug}-thumb.jpg`}` : null;
    const ytChaptersBlock =
      ytEntry?.chapters && ytEntry.chapters.length > 0
        ? `\n\nChapters:\n${ytEntry.chapters.join("\n")}`
        : "";
    const ytDescription = ytEntry
      ? `${ytEntry.lead}${ytChaptersBlock}\n\nRead the full breakdown & run your free live AI Visibility Audit:\n${ytUrl}\n\nCall or test our 24/7 AI line: (732) 757-4841\nWebsite: ${SITE_URL}\n\nLion Heart Advertising (Est. 2009)\nNJ HQ: 66 West Washington Ave, Atlantic Highlands, NJ 07716\nFL Hub: 2235 Spring Harbor Drive, Delray Beach, FL 33445\n\n${ytEntry.hashtags}`
      : null;

    const aiRes = await ctx.step("generate-platform-copy", async () =>
      sdk.runAction({
        appKey: AI_APP_KEY,
        actionType: "write",
        actionKey: "get_completion",
        inputs: {
          model_id: "standard/auto",
          authentication_id: "0",
          instructions: AI_INSTRUCTIONS,
          includeWorkflowData: false,
          inputFields: {
            date: dateKey,
            dayNumber: String(day),
            servicePillar: service,
            highVolumeKeyword: keyword,
            linkedinHeadline: liHeadline,
            facebookHeadline: fbHeadline,
            pinterestTitle: pinTitle,
            tumblrTitle: tumblrTitle,
            canonicalUrl: `${SITE_URL}${path}`,
          },
          outputFields: [
            { name: "gbpSummary", type: "text", isRequired: true },
            { name: "linkedinBody", type: "text", isRequired: true },
            { name: "facebookBody", type: "text", isRequired: true },
            { name: "tumblrHtml", type: "text", isRequired: true },
            { name: "pinterestDescription", type: "text", isRequired: true },
          ],
        },
      }),
    );

    const copy = (aiRes.data[0] ?? {}) as Record<string, unknown>;
    const gbpSummary = String(copy.gbpSummary ?? `${liHeadline}. Call Lion Heart Advertising at (732) 757-4841.`).slice(0, 1450);
    const liBody = String(copy.linkedinBody ?? `${liHeadline} — explore our complete 2026 breakdown below.`);
    const fbBody = String(copy.facebookBody ?? `${fbHeadline} — read our practical NJ & FL guide or call (732) 757-4841.`);
    const tmBody = String(copy.tumblrHtml ?? `<p>${tumblrTitle}</p>`);
    const pinDesc = String(copy.pinterestDescription ?? `${pinTitle} — practical guide by Lion Heart Advertising.`).slice(0, 490);

    const liComment = `${liHeadline}\n\n${liBody}\n\nRead more: ${liUrl}\n\n${liTags}`.slice(0, 2950);
    const fbMessage = `${fbHeadline}\n\n${fbBody}\n\n👉 ${fbCta}: ${fbUrl}`;
    const tmDescription = `${tmBody}<p><a href="${tmUrl}">Read the full guide on Lion Heart Advertising →</a></p>`;

    if (input.dryRun === true) {
      return {
        dryRun: true,
        dateKey,
        day,
        isWeekend,
        service,
        keyword,
        boardId,
        pinImageUrl,
        gbpCta,
        youtube: ytEntry
          ? {
              title: ytEntry.title,
              videoUrl: ytVideoUrl,
              thumbUrl: ytThumbUrl,
              utmMedium: ytMedium,
              location: ytLocation,
              chaptersCount: ytEntry.chapters?.length ?? 0,
              tagsCount: ytEntry.tags.length,
              peakWindowEST: isWeekend ? "1:30 PM EST" : "2:30 PM EST",
            }
          : null,
        lengths: {
          gbpSummary: gbpSummary.length,
          bluesky: bskyPost.length,
          linkedin: liComment.length,
          facebook: fbMessage.length,
          pinterestTitle: pinTitle.length,
          pinterestDescription: pinDesc.length,
        },
      };
    }

    if (isWeekend) {
      await ctx.wait("wait-for-weekend-gbp-peak", 2700);
    }

    const gbpInputs: Record<string, unknown> = {
      location: GBP_LOCATION,
      topic_type: "STANDARD",
      post_summary: gbpSummary,
      call_to_action_type: gbpCta,
      photo_source_url: imageUrl,
    };
    if (gbpCta !== "CALL") {
      gbpInputs.call_to_action_url = gbpUrl;
    }

    const gbpResult = await ctx.step("post-google-business-profile", async () =>
      sdk.runAction({
        appKey: GBP_APP_KEY,
        actionType: "write",
        actionKey: "create_post",
        connection: GBP_CONNECTION,
        inputs: gbpInputs,
      }),
    );

    await ctx.wait("wait-for-bluesky-peak", 1800);

    const blueskyResult = await ctx.step("post-bluesky", async () =>
      sdk.runAction({
        appKey: BLUESKY_APP_KEY,
        actionType: "write",
        actionKey: "post",
        connection: BLUESKY_CONNECTION,
        inputs: {
          text: bskyPost.slice(0, 298),
          reply: false,
          embedType: "external",
          uri: bskyUrl,
          title: tumblrTitle.slice(0, 120),
          description: pinDesc.slice(0, 200),
          thumb: imageUrl,
        },
      }),
    );

    await ctx.wait("wait-for-linkedin-peak", isWeekend ? 1800 : 4500);

    const linkedinResult = await ctx.step("post-linkedin-company", async () =>
      sdk.runAction({
        appKey: LINKEDIN_APP_KEY,
        actionType: "write",
        actionKey: "create_company_update",
        connection: LINKEDIN_CONNECTION,
        inputs: {
          company_id: LINKEDIN_COMPANY_ID,
          comment: liComment,
          submitted_url: liUrl,
          title: liHeadline.slice(0, 200),
          description: pinDesc.slice(0, 240),
          image: imageUrl,
          image_type: "preview_thumbnail",
        },
      }),
    );

    await ctx.wait("wait-for-facebook-peak", isWeekend ? 5400 : 7200);

    const facebookResult = await ctx.step("post-facebook-page", async () =>
      sdk.runAction({
        appKey: FACEBOOK_APP_KEY,
        actionType: "write",
        actionKey: "page_stream",
        connection: FACEBOOK_CONNECTION,
        inputs: {
          page: FACEBOOK_PAGE_ID,
          message: fbMessage,
          link_url: fbUrl,
          save_as_draft: false,
        },
      }),
    );

    // Wave 5: YouTube Shorts + Custom 1280x720 Thumbnail (2:30 PM EST weekday / 1:30 PM EST weekend)
    await ctx.wait("wait-for-youtube-peak", isWeekend ? 3600 : 5400);

    let youtubeResultData: unknown = null;
    if (ytEntry && ytVideoUrl && ytThumbUrl && ytDescription) {
      const youtubeResult = await ctx.step("post-youtube-short", async () =>
        sdk.runAction({
          appKey: YOUTUBE_APP_KEY,
          actionType: "write",
          actionKey: "upload_video",
          connection: YOUTUBE_CONNECTION,
          inputs: {
            video: ytVideoUrl,
            thumbnail: ytThumbUrl,
            title: ytEntry.title.slice(0, 100),
            description: ytDescription,
            tags: ytEntry.tags,
            category_id: "28",
            privacy_status: "public",
            made_for_kids: false,
            notify_subscribers: true,
            embeddable: true,
            default_language: "en",
            default_audio_language: "en",
            recording_location: ytLocation,
          },
        }),
      );
      youtubeResultData = youtubeResult.data[0] ?? null;
    }

    // Wave 6: Tumblr (5:30 PM EST weekday / 6:30 PM EST weekend)
    await ctx.wait("wait-for-tumblr-peak", isWeekend ? 18000 : 10800);

    const tumblrResult = await ctx.step("post-tumblr", async () =>
      sdk.runAction({
        appKey: TUMBLR_APP_KEY,
        actionType: "write",
        actionKey: "create_link_post",
        connection: TUMBLR_CONNECTION,
        inputs: {
          blog_id: TUMBLR_BLOG_ID,
          url: tmUrl,
          title: tumblrTitle,
          description: tmDescription,
          thumbnail: imageUrl,
          tags: tumblrTags,
          state: "published",
        },
      }),
    );

    await ctx.wait("wait-for-pinterest-peak", isWeekend ? 9000 : 10800);

    const pinterestResult = await ctx.step("post-pinterest", async () =>
      sdk.runAction({
        appKey: PINTEREST_APP_KEY,
        actionType: "write",
        actionKey: "create_pin",
        connection: PINTEREST_CONNECTION,
        inputs: {
          board_id: boardId,
          title: pinTitle.slice(0, 100),
          description: pinDesc,
          image_url: pinImageUrl,
          source_url: pinUrl,
        },
      }),
    );

    return {
      published: true,
      dateKey,
      day,
      service,
      results: {
        gbp: gbpResult.data[0] ?? null,
        bluesky: blueskyResult.data[0] ?? null,
        linkedin: linkedinResult.data[0] ?? null,
        facebook: facebookResult.data[0] ?? null,
        youtube: youtubeResultData,
        tumblr: tumblrResult.data[0] ?? null,
        pinterest: pinterestResult.data[0] ?? null,
      },
    };
  },
});

export default workflow;
