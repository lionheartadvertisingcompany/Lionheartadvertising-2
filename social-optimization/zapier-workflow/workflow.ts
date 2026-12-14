import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

const sdk = createZapierSdk();

const SITE_URL = "https://lionheartadvertising.com";

const BOARDS = ["1053631344013198533", "1053631344013198532", "1053631344013198534", "1053631344013198535", "1053631344013198536", "1053631344013198537", "1053631344013198538", "1053631344012809392", "1053631344012809380"] as const;
type CalendarRow = [string,number,number,string,string,string,string,number,string,string,string,string,string,string,string,string,string];
// Days 1-5 (Dec 10-14, 2026) already published live; active schedule covers Days 6-60 (Dec 15, 2026 - Feb 7, 2027)
type M2Row = [string,number,number,string,string,string,number,string,string,string,string,string,string,string];
const M1_ROWS: CalendarRow[] = [["2026-12-15",6,0,"AEO, GEO & AI Search","llms.txt schema markup SEO","/blog/llms-txt-schema-markup-guide-for-local-businesses","/images/blog/llms-txt-json-ld-schema-markup-local-business-nj.jpg",1,"LEARN_MORE","95% of Local Business Websites Have Disconnected Schema—And Zero llms.txt File","#llmsTxt #SchemaMarkup #JSONLD #TechnicalSEO","What Is llms.txt—And Why Are Smart Local Businesses Adding It in 2026?","Read the llms.txt & Schema Blueprint","llms.txt & Connected JSON-LD Schema Markup: Technical AIO Guide for Local SEO","llms.txt & Connected JSON-LD Schema: The Technical AIO Blueprint for Local Brands","technical seo, schema markup, llms txt, ai search, web development, json ld, aeo, geo, local seo","robots.txt controls crawlers. sitemap.xml lists URLs.\n\nIn 2026, /llms.txt + connected JSON-LD @graph (LocalBusiness, GeoCircle, sameAs) tell ChatGPT & Perplexity exactly why to cite you.\n\nBlueprint: https://lionheartadvertising.com/blog/llms-txt-schema-markup-guide-for-local-businesses #SEO #AIO"],["2026-12-16",7,0,"Agency Economics & Trust","affordable local SEO agency","/about","/images/heroes/about-lion-heart-advertising-atlantic-highlands-hq-hero.jpg",3,"LEARN_MORE","Why We Tore Up the $5,000/Month Retainer Model After 17+ Years in Business","#MarketingAgency #TransparentPricing #LocalSEO #SmallBusinessROI","Stop Paying $5,000/Month Retainers With 12-Month Lock-Ins","Meet Lion Heart Advertising","Affordable Local SEO & AI Marketing Agency: $499-$995/Mo Month-to-Month vs $5K Retainers","17+ Years of Direct-Response Discipline Meets Autonomous AI — Zero Lock-In","digital marketing, marketing agency, small business, local seo, entrepreneur, nj business, south florida business, month to month seo, marketing roi","Legacy agencies charge $5,000/mo on 12-month lock-ins for slow WordPress maintenance and vanity PDFs.\n\nFounded 2009 (NJ & FL): we automate the technical stack so SEO+AEO+GEO+AI Voice starts at $499-$995/mo, month-to-month, 100% ownership.\n\nhttps://lionheartadvertising.com/about #LocalSEO"],["2026-12-17",8,0,"Digital Marketing & Lead Generation","what is lead generation","/blog/what-is-lead-generation-comprehensive-guide","/images/blog/what-is-lead-generation-comprehensive-guide-nj.jpg",1,"LEARN_MORE","The 2026 Local & B2B Lead Generation Stack: Stop Buying Shared Leads","#LeadGeneration #B2BMarketing #LocalSEO #DigitalMarketing","What Actually Works for Local Lead Generation in 2026?","Read the 2026 Lead Gen Guide","What Is Lead Generation? Complete 2026 Local & B2B Marketing Channel Blueprint","What Is Lead Generation? A Practical 2026 Guide for Local & B2B Businesses","lead generation, digital marketing, small business, b2b marketing, seo, local marketing, inbound marketing, sales funnel, ai marketing","Buying shared directory leads puts you in a race to the bottom against 5 competitors.\n\nBuild an owned 2026 pipeline: Map Pack + ChatGPT AEO + targeted search + 60s AI call rescue.\n\nFull guide: https://lionheartadvertising.com/blog/what-is-lead-generation-comprehensive-guide #LeadGen #SEO"],["2026-12-18",9,0,"Paid Search (Microsoft Advertising)","Bing Ads vs Google Ads","/blog/benefits-of-bing-ads-microsoft-advertising-guide","/images/blog/benefits-of-bing-ads-microsoft-advertising-chatgpt-nj.jpg",1,"LEARN_MORE","Why Smart B2B & Local Advertisers Are Shifting 20% of PPC Budget to Bing Ads in 2026","#MicrosoftAdvertising #BingAds #PPC #B2BMarketing","Pay 30%–45% Less Per Click? Don't Sleep on Bing Ads in 2026","See the 2026 Bing Ads Advantage","Bing Ads vs Google Ads (2026): 30-45% Lower CPCs, LinkedIn Targeting & ChatGPT Synergy","The Benefits of Bing Ads (Microsoft Advertising) in the Era of ChatGPT & Copilot","bing ads, ppc marketing, google ads, digital marketing, b2b marketing, microsoft advertising, chatgpt search, paid search, lead generation","Google Ads CPCs keep climbing, while Microsoft Advertising delivers 30–45% cheaper clicks, native LinkedIn job-title targeting & Copilot/ChatGPT synergy.\n\nFull 2026 Bing Ads guide: https://lionheartadvertising.com/blog/benefits-of-bing-ads-microsoft-advertising-guide #PPC #B2B"],["2026-12-19",10,1,"Next.js Web Development & CRO","local service landing page design","/blog/high-converting-local-service-landing-page-ux-checklist","/images/blog/high-converting-local-service-landing-page-mobile-ux.jpg",2,"LEARN_MORE","Doubling Your Leads Often Has Nothing to Do With Traffic—Fix Your Mobile Above-the-Fold UX","#CRO #LandingPageDesign #MobileUX #WebDesign","Open Your Website on Your Phone Right Now—Would YOU Call?","Get the Mobile UX Checklist","Mobile-First Local Service Landing Page UX Checklist That Doubles Inquiries","The Mobile-First Local Service Landing Page UX Checklist That Doubles Inquiries","web design, ux design, conversion optimization, landing page, digital marketing, mobile ux, cro, small business website, lead generation","Lifting mobile conversion from 2.5% to 5% = doubling your ad budget for $0.\n\nFix above-the-fold clarity, sticky tap-to-call, real proof & <2s speed.\n\nhttps://lionheartadvertising.com/blog/high-converting-local-service-landing-page-ux-checklist #UX #CRO"],["2026-12-20",11,1,"Public Relations & Digital PR","digital PR link building","/blog/earned-backlinks-digital-pr-vs-spammy-link-building","/images/blog/earned-backlinks-digital-pr-vs-spammy-link-building.jpg",6,"LEARN_MORE","500 Cheap Backlinks Will Tank Your Domain—5 Earned Digital PR Links Will Carry It for Years","#DigitalPR #LinkBuilding #SEO #EarnedMedia","Never Buy Cheap '$199 Backlink Packages'—Here's What Actually Ranks in 2026","Read the Digital PR & Backlinks Guide","Digital PR Link Building vs Spammy Backlinks: White-Hat SEO Authority Guide","Earned Backlinks & Digital PR vs. Spammy Link Packages: What Passes Ahrefs & Google","digital pr, link building, seo tips, backlinks, content marketing, white hat seo, earned media, domain authority, public relations","5 earned editorial links from real local news & trade publications beat 500 '$199 high-DA' spam links every single time—in both Google and ChatGPT.\n\nWhite-hat Digital PR guide: https://lionheartadvertising.com/blog/earned-backlinks-digital-pr-vs-spammy-link-building #DigitalPR #SEO"],["2026-12-21",12,0,"Commercial Video Production & Video SEO","YouTube Video SEO","/blog/video-seo-youtube-schema-local-business-lead-generation","/images/blog/video-seo-youtube-videoobject-schema-lead-generation.jpg",6,"LEARN_MORE","Stop Uploading $4,000 Brand Videos Titled 'IMG_4821_Final.mp4' to Die at 37 Views","#VideoSEO #YouTubeSEO #VideoObjectSchema #VideoMarketing","Why Great Business Videos Sit at 40 Views—And the 5-Step Video SEO Fix","Read the Video SEO Playbook","YouTube Video SEO & VideoObject Schema Checklist: Rank Local Videos on Google","Video SEO & VideoObject Schema: Ranking Local Commercial Videos on Google & YouTube","video seo, youtube marketing, video marketing, seo tips, digital marketing, schema markup, youtube tips, small business video, content strategy","Great videos die at 40 views without Video SEO.\n\n5 fixes: buyer-question title, chapters, captions, VideoObject JSON-LD & lazy facade embeds.\n\nhttps://lionheartadvertising.com/blog/video-seo-youtube-schema-local-business-lead-generation #VideoSEO"],["2026-12-22",13,0,"Strategy & Closed-Loop Analytics","cost per lead marketing metrics","/blog/measuring-lead-generation-effectiveness-metrics-guide","/images/blog/measuring-lead-generation-effectiveness-cpl-cac-roi-nj.jpg",5,"LEARN_MORE","Impressions Don't Make Payroll: The Only 4 Marketing Metrics That Actually Matter","#MarketingAnalytics #MarketingROI #CPL #GrowthStrategy","Stop Paying for Vanity Reports—Track CPL, CAC & Real Booked Calls","Read the CPL & CAC ROI Guide","Marketing ROI Metrics Guide: How to Track CPL, CAC & Closed-Loop Lead Attribution","Measuring the Effectiveness of Lead Generation: CPL, CAC & Closed-Loop Attribution","marketing analytics, marketing roi, lead generation, small business, digital marketing, cpl, cac, ga4, growth strategy","Impressions don't make payroll.\n\nDemand 4 real numbers from marketing every 30 days:\n• Cost Per Qualified Lead\n• Call Answer / 60s Rescue Rate\n• Customer Acquisition Cost\n• LTV:CAC\n\nGuide: https://lionheartadvertising.com/blog/measuring-lead-generation-effectiveness-metrics-guide #MarketingROI"],["2026-12-23",14,0,"Commercial Video Production","short form video ads","/blog/short-form-commercial-video-ads-that-actually-convert","/images/blog/short-form-commercial-video-ads-that-actually-convert.jpg",6,"LEARN_MORE","Never Open a Short-Form Commercial Video With a Spinning 3D Logo","#VideoAds #ShortFormVideo #DirectResponse #VideoMarketing","The 4-Beat Short-Form Video Ad Formula That Stops the Scroll in 3 Seconds","Read the Short-Form Video Ad Formula","Short-Form Video Ads That Convert: 4-Beat Direct-Response Script & 3-Second Hook Formula","Short-Form Commercial Video Ads That Actually Convert: 3-Second Hooks, Proof & CTAs","video ads, video marketing, short form video, advertising, digital marketing, youtube shorts, direct response, commercial video, marketing tips","Opening a video ad with a 4-second spinning logo loses 80% of viewers instantly.\n\n4-beat winner: 3s local pain hook -> visual proof -> crush top objection -> single CTA + burned captions.\n\nGuide: https://lionheartadvertising.com/blog/short-form-commercial-video-ads-that-actually-convert #VideoAds"],["2026-12-24",15,0,"Custom Apps & AI Employees","AI CRM automation small business","/blog/custom-ai-employees-crm-automation-small-business-roi","/images/blog/custom-ai-employees-crm-database-reactivation-roi.jpg",0,"LEARN_MORE","The Highest-ROI Campaign You Can Run Before 2027 Costs $0 in Ad Spend: CRM Reactivation","#AIAutomation #CRMReactivation #AIEmployees #SmallBusinessROI","Turn Sleeping Old Quotes Into Booked Revenue Without Buying More Ads","Read the AI CRM Reactivation Blueprint","AI CRM Database Reactivation: Turn Unclosed Quotes Into Booked Revenue ($0 Ad Spend)","Autonomous 'AI Employees' & CRM Database Reactivation: Turning Old Quotes Into Cash","ai automation, crm, small business, lead conversion, digital marketing, ai employees, sales automation, business growth, roi","The fastest Q1 revenue boost costs $0 in ads: reviving the 500–5,000 unclosed quotes collecting dust in your CRM.\n\nTwo-way AI Employees re-engage & book warm leads cleanly.\n\nROI guide: https://lionheartadvertising.com/blog/custom-ai-employees-crm-automation-small-business-roi #AIAutomation"],["2026-12-25",16,0,"Human-Voice Content Creation","SEO content strategy AI content","/blog/human-voice-content-clusters-beating-generic-ai-slop","/images/blog/human-voice-content-clusters-beating-generic-ai-slop.jpg",1,"LEARN_MORE","Generic AI Blog Slop Doesn't Rank in Google OR ChatGPT—Here's What Beats It Every Time","#ContentStrategy #SEOContent #EEAT #Copywriting","Why Copy-Paste AI Blog Posts Get Ignored—And How Human-Voice Clusters Win","Read the Human-Voice Content Guide","SEO Content Strategy 2026: Human-Voice Hub-and-Spoke Clusters That Beat Generic AI Slop","Human-Voice Content & Hub-and-Spoke Clusters: How to Beat Generic AI Slop in 2026","content marketing, seo strategy, copywriting, blogging, digital marketing, topic clusters, eeat, ai content, seo writing","'In today's fast-paced digital landscape...' = instant back button from buyers and Google.\n\nReal pricing + local specifics + hub-and-spoke topic clusters beat generic AI slop every time.\n\nGuide: https://lionheartadvertising.com/blog/human-voice-content-clusters-beating-generic-ai-slop #SEO #Content"],["2026-12-26",17,1,"Public Relations & Digital PR","press release SEO AI citations","/blog/how-ap-style-press-releases-boost-geo-brand-citations","/images/blog/ap-style-press-releases-boost-geo-ai-brand-citations.jpg",6,"LEARN_MORE","Why AP-Style Press Releases Made a Massive Comeback in the AI Search (GEO) Era","#PressRelease #GEO #DigitalPR #BrandCitations","How AP-Style Press Releases Help ChatGPT & Google Trust Your Local Brand","Read the Press Release & GEO Guide","Press Release SEO in 2026: How AP-Style Releases Boost GEO & ChatGPT Brand Citations","How AP-Style Press Releases & Local News Mentions Fuel GEO & AI Brand Citations","public relations, press release, digital pr, seo, brand authority, geo, ai citations, knowledge graph, local marketing","Old SEO dismissed press releases because of nofollow links. In 2026, ChatGPT & Perplexity verify brands through corroborated news mentions matching your Schema & NAP.\n\nAP-style GEO guide: https://lionheartadvertising.com/blog/how-ap-style-press-releases-boost-geo-brand-citations #DigitalPR #GEO"],["2026-12-27",18,1,"Branding & Creative Design","corporate brand identity design","/blog/corporate-brand-identity-trust-signals-higher-conversion","/images/blog/corporate-brand-identity-trust-signals-higher-conversion.jpg",6,"LEARN_MORE","Prospects Judge Your Pricing Authority in 0.05 Seconds—Before Reading a Single Word","#BrandIdentity #CorporateBranding #ConversionOptimization #VisualDesign","Why Sharp Branding Lets You Charge Full Price Instead of Competing on Discounts","Read the Brand Identity ROI Guide","Corporate Brand Identity & Visual Trust Signals: How Cohesive Design Raises Conversions","Why Cohesive Brand Identity & Visual Trust Signals Raise Local Conversion Rates","brand identity, branding, graphic design, web design, small business, logo design, visual identity, conversion rate, marketing strategy","Prospects judge your credibility in 50ms. Blurry logos force discount wars.\n\nCohesive brand identity + real local photography lifts conversion & margins.\n\nhttps://lionheartadvertising.com/blog/corporate-brand-identity-trust-signals-higher-conversion #Branding"],["2026-12-28",19,0,"Branding & SEO Migration","website redesign SEO checklist","/blog/rebranding-without-losing-google-rankings-or-local-equity","/images/blog/rebranding-without-losing-google-rankings-seo-migration.jpg",2,"LEARN_MORE","Planning a 2027 Website Redesign or Rebrand? One Missing Redirect Map Can Wipe Out 50% of Your Traffic","#WebsiteRedesign #SEOMigration #Rebranding #TechnicalSEO","Redesigning Your Website for 2027? Don't Accidentally Tank Your Google Rankings!","Get the SEO-Safe Redesign Checklist","Website Redesign & Rebranding SEO Checklist: Protect 100% of Your Google Rankings","How to Rebrand or Redesign Your Website Without Losing Google Rankings or Local Equity","website redesign, seo checklist, rebranding, technical seo, web design, 301 redirects, seo migration, local seo, digital marketing","Redesigning your site for 2027? Skipping a 1-to-1 301 redirect map & Schema alternateName sync can erase 50%+ of organic traffic in 14 days.\n\nFull SEO-safe redesign checklist: https://lionheartadvertising.com/blog/rebranding-without-losing-google-rankings-or-local-equity #TechnicalSEO"],["2026-12-29",20,0,"Custom App Development","custom web application vs SaaS","/blog/when-to-build-custom-web-app-vs-off-the-shelf-saas","/images/blog/custom-web-application-vs-off-the-shelf-saas-roi.jpg",2,"LEARN_MORE","When Off-the-Shelf SaaS Subscriptions Quietly Cost MORE Than Owning a Custom Web App","#CustomSoftware #NextJS #SaaS #WebAppDevelopment","Paying $2,000+/Month in Duct-Taped SaaS Subscriptions? Run This Build vs. Buy Check","Compare Custom Web App vs. SaaS","Custom Web App vs Off-the-Shelf SaaS: 3-Year Business ROI & Build-vs-Buy Framework","Custom Web App vs. Off-the-Shelf SaaS: A Practical ROI Framework for Growing Companies","web development, saas, custom software, nextjs, business automation, web app, tech roi, startup tools, crm integration","Buy SaaS for commodities (payroll, email). Build custom Next.js apps when per-seat fee creep & manual copy-paste between 7 tools bleed margin.\n\n3-yr Build vs. Buy ROI guide: https://lionheartadvertising.com/blog/when-to-build-custom-web-app-vs-off-the-shelf-saas #NextJS #SaaS"],["2026-12-30",21,0,"Strategy & CRO / Customer Experience","improve lead conversion rate","/blog/lead-generation-metrics-customer-experience","/images/blog/lead-generation-metrics-customer-experience-cro-nj.jpg",5,"LEARN_MORE","Most 'Bad Lead Quality' Complaints Are Actually Friction Inside the First 5 Minutes of Customer Experience","#CustomerExperience #CRO #LeadConversion #SalesOptimization","Are Your Leads Really 'Bad'—Or Is Slow Follow-Up Killing Your Close Rate?","Read the CX & Close-Rate Guide","How to Improve Lead Conversion Rates Using Customer Experience & CRO Metrics","Using Lead Generation Metrics to Improve Customer Experience & Close Rates","conversion optimization, customer experience, lead generation, sales tips, small business, cro, close rate, marketing metrics, speed to lead","Mystery-shop your own website at 6 PM. If it says 'we'll reply in 24–48 hours,' you don't have a lead quality problem—you have a first-5-minute CX leak.\n\nFull CRO guide: https://lionheartadvertising.com/blog/lead-generation-metrics-customer-experience #CRO #LeadGen"],["2026-12-31",22,0,"Live AI Visibility Audit","free AI SEO visibility audit","/#ai-audit","/images/heroes/atlantic-highlands-nj-ai-seo-aeo-geo-agency-hero.jpg",1,"LEARN_MORE","Before Locking Your 2027 Marketing Budget, Run This 60-Second Live AI & SEO Visibility Scan","#SEOAudit #AISearch #2027Marketing #AEO","FREE 2027 Readiness Check: See How Google & ChatGPT Grade Your Website Live!","Run Your Free Live AI Audit","Free 2027 AI & SEO Visibility Audit Tool: Check Google, ChatGPT & Core Web Vitals","2027 Local Business Readiness: Run a Free Live AI & SEO Visibility Audit","seo audit, ai seo, 2027 marketing, small business, digital marketing, free seo tool, chatgpt seo, core web vitals, local seo","Before locking your 2027 marketing budget, see what Google & ChatGPT actually crawl on your site.\n\nFree 60s live scan (Core Web Vitals, JSON-LD, llms.txt & text-to-HTML): https://lionheartadvertising.com/#ai-audit #SEOAudit #AEO"],["2027-01-01",23,0,"Industry: Roofing & Storm Restoration","roofing SEO lead generation","/industries/roofing-storm-restoration","/images/heroes/industry-roofing-storm-restoration-seo-ai-hero.jpg",0,"LEARN_MORE","Roofing Contractors: Every Missed Storm Call Costs $12,000–$25,000 in Replacement Revenue","#RoofingMarketing #RoofingSEO #ContractorLeads #AIVoice","Roofers in NJ & FL: Stop Losing $15,000 Roof Jobs When You're Up on a Ladder!","See the Roofing AI & SEO Blueprint","Roofing SEO & 24/7 Storm Call AI Dispatch Blueprint for Roofing Contractors","Roofing & Storm Restoration AI SEO & 24/7 Storm-Surge Call Dispatch","roofing marketing, contractor seo, local seo, ai receptionist, lead generation, roofing contractor, storm restoration, google maps, home services","One missed storm call while on a ladder costs a roofing company $15K–$25K.\n\n20-mile Map Pack + ChatGPT GEO (+300% verified lift) + unlimited 24/7 bilingual AI storm dispatch from $499/mo.\n\nBlueprint: https://lionheartadvertising.com/industries/roofing-storm-restoration #RoofingSEO"],["2027-01-02",24,1,"Industry: HVAC & Air Conditioning","HVAC SEO AI receptionist","/industries/hvac-air-conditioning","/images/heroes/industry-hvac-air-conditioning-seo-ai-hero.jpg",0,"LEARN_MORE","HVAC Operators: When a Furnace Dies at 11 PM in January, Voicemail Means Zero Revenue","#HVACMarketing #HVACSEO #HomeServices #AIDispatch","HVAC Owners: Capture Every 2 AM No-Heat Call & Fill Slow Shoulder Seasons Automatically","Explore the HVAC AI & SEO Blueprint","HVAC SEO & 24/7 Emergency AI Dispatch: Capture After-Hours Calls & Fill Slow Seasons","HVAC & Air Conditioning SEO + 24/7 AI Emergency Dispatch & CRM Reactivation","hvac marketing, hvac seo, home services, ai receptionist, local seo, contractor marketing, ai dispatch, lead generation, small business","Nobody waits until Monday 9 AM when the furnace dies at 11 PM.\n\nHVAC growth stack: 20-mile Map Pack + ChatGPT GEO + 24/7 bilingual AI triage + shoulder-season CRM tune-up reactivation.\n\nBlueprint: https://lionheartadvertising.com/industries/hvac-air-conditioning #HVAC"],["2027-01-03",25,1,"Industry: Dental, Orthodontics & Med-Spa","dental marketing AI receptionist","/industries/dental-orthodontics","/images/heroes/industry-dental-orthodontics-seo-ai-hero.jpg",0,"LEARN_MORE","Dental & Med-Spa Practices Miss 30%+ of New-Patient Calls Right at the Front Desk","#DentalMarketing #MedSpaMarketing #HealthcareAI #PatientAcquisition","Dental Practices & Med-Spas: Stop Losing $5,000+ Consults to Front-Desk Hold Queues","View the Dental AI & SEO Blueprint","Dental & Med-Spa Marketing: 24/7 Bilingual AI Concierge & Local SEO Blueprint","Dental Practices, Implants & Orthodontics: Zero Hold-Queue Bilingual AI Scheduling","dental marketing, healthcare marketing, medspa marketing, ai receptionist, local seo, dentist seo, orthodontics, patient acquisition, practice growth","Busy dental & med-spa front desks miss 30%+ of high-value implant, Invisalign & aesthetic calls.\n\nZero hold-queue 24/7 bilingual AI concierge + <60s SMS booking + local GEO from $499/mo.\n\nBlueprint: https://lionheartadvertising.com/industries/dental-orthodontics #DentalSEO"],["2027-01-04",26,0,"Industry: Law Firms & Legal Intake","law firm SEO legal intake AI","/industries/law-firms-legal-intake","/images/heroes/industry-law-firms-legal-intake-seo-ai-hero.jpg",1,"LEARN_MORE","Law Firms: Paying $120–$250 Per Click on Google Ads Only to Miss Calls After 5 PM?","#LawFirmMarketing #LegalSEO #LegalIntake #LawFirmGrowth","NJ & FL Law Firms: Escape $150+ Legal PPC Clicks & Never Miss an Urgent Case Call","See the Law Firm GEO & Intake Blueprint","Law Firm SEO, ChatGPT GEO & 24/7 Bilingual AI Legal Intake Blueprint","Law Firms & 24/7 Bilingual Legal Intake: Slash $120+ PPC CPCs With GEO & Digital PR","law firm marketing, legal seo, legal tech, digital pr, ai intake, attorney marketing, personal injury seo, bilingual intake, geo","Paying $150/click for legal PPC and sending weekend calls to voicemail burns retainers.\n\nLaw Firm stack: Practice-Area SEO + Digital PR + ChatGPT GEO + 24/7 bilingual AI legal intake.\n\nBlueprint: https://lionheartadvertising.com/industries/law-firms-legal-intake #LegalSEO"],["2027-01-05",27,0,"NJ Geo Hub: Atlantic Highlands & Monmouth County","Monmouth County NJ SEO agency","/locations/atlantic-highlands-nj","/images/heroes/location-atlantic-highlands-nj-07716-seo-hero.jpg",3,"CALL","Monmouth County, NJ Business Owners: Why Pay $5,000+ Red Bank Agency Retainers in 2027?","#MonmouthCountyNJ #AtlanticHighlandsNJ #RedBankNJ #NJLocalSEO","Atlantic Highlands, Red Bank, Middletown & Rumson Business Owners — Meet Your Local AI & SEO Team!","Explore Our Monmouth County NJ Hub","Monmouth County NJ SEO, AEO & AI Voice Agency | Atlantic Highlands HQ (07716)","Atlantic Highlands & Monmouth County, NJ 20-Mile Local SEO, AEO & AI Voice Hub","monmouth county nj, new jersey business, local seo, digital marketing, jersey shore, atlantic highlands nj, red bank nj, middletown nj, seo agency","Monmouth County NJ business owners: headquartered in Atlantic Highlands (07716) since 2009, we power 20-mile Map Pack, ChatGPT GEO & 24/7 AI Voice from $499-$995/mo (zero lock-in).\n\nNJ Hub: https://lionheartadvertising.com/locations/atlantic-highlands-nj #MonmouthCountyNJ"],["2027-01-06",28,0,"FL Geo Hub: Delray Beach, Boca Raton & Palm Beach","Delray Beach Boca Raton SEO agency","/locations/delray-beach-fl","/images/heroes/location-delray-beach-fl-33445-seo-hero.jpg",4,"LEARN_MORE","South Florida Service Companies: Own Delray Beach, Boca Raton & Palm Beach Without $6K Boca Retainers","#DelrayBeachFL #BocaRatonFL #PalmBeachCounty #SouthFloridaSEO","Delray Beach, Boca Raton & Boynton Beach Businesses: Dominate Palm Beach County in 2027!","Explore Our Delray Beach FL Hub","Delray Beach & Boca Raton FL Local SEO, ChatGPT GEO & Bilingual AI Voice Hub","Delray Beach, Boca Raton & Palm Beach County FL — 20-Mile SEO, GEO & Bilingual AI Hub","delray beach, boca raton, palm beach, south florida, local seo, florida business, bilingual ai, seo agency, digital marketing","South Florida business owners: from our Delray Beach FL hub we power 20-mile Map Pack, ChatGPT GEO & 24/7 bilingual English/Spanish AI Voice across Boca Raton & Palm Beach from $499/mo.\n\nFL Hub: https://lionheartadvertising.com/locations/delray-beach-fl #DelrayBeach #BocaRaton"],["2027-01-07",29,0,"Free DIY Outsourcing SOPs & Phone Reputation","remove spam likely business phone number","/diy/clean-phone-number","/images/heroes/diy-clean-spam-likely-phone-number-twilio-hero.jpg",5,"LEARN_MORE","Calling Warm Leads Back From a 'Spam Likely' Number? Fix It Free in 20 Minutes","#CallerID #SpamLikely #SmallBusinessTips #LeadConversion","FREE SOP: Is Your Business Phone Showing Up as 'Spam Likely' on Customer Cell Phones?","Get the Free 'Spam Likely' Fix SOP","How to Remove 'Spam Likely' From Your Business Phone Number (Free Step-by-Step SOP)","Free DIY SOP: How to Remove 'Spam Likely' From Your Business Phone Number","small business tips, caller id, sales tips, diy marketing, lead generation, spam likely fix, twilio, business phone, sop","Calling warm leads back from a line flashing 'Spam Likely' destroys close rates.\n\nFix it free: Free Caller Registry + CNAM + SHAKEN/STIR + A2P 10DLC.\n\nFree step-by-step SOP (no gate): https://lionheartadvertising.com/diy/clean-phone-number #SmallBusiness"],["2027-01-08",30,0,"Verified Client Proof & 2027 ROI Roadmap","local SEO case studies ROI","/showcase","/images/heroes/client-case-studies-roi-results-nj-fl-hero.jpg",3,"BOOK","Proof Beats Promises: +300% Organic Rank Lifts, >$50 CPA Cuts & Funnel Rescues","#CaseStudies #MarketingROI #LocalSEO #LionHeartAdvertising","See Real Results: +300% Rank Lifts & >$50 CPA Reductions — Ready for Your 2027 Roadmap?","Inspect Verified Client Results","Local SEO & AI Marketing Case Studies: +300% Organic Rank Lift & >$50 CPA Reductions","Verified Client Case Studies: +300% Organic Rank Lifts, >$50 CPA Drops & Funnel Rescues","case studies, marketing roi, local seo, digital marketing, small business, seo results, lead generation, nj business, south florida","Proof > promises.\n\n+300% organic rank lifts, >$50 CPA reductions & full NJ/FL funnel rescues—all month-to-month with 100% ownership from $499-$995/mo.\n\nInspect our verified showcase & book a 15-min 2027 audit: https://lionheartadvertising.com/showcase #MarketingROI"]];
const M2_ROWS: M2Row[] = [["2027-01-09",31,1,"Industry: Roofing & Storm Restoration","Roofing SEO","roofing-seo-storm-call-ai-stop-buying-shared-leads",4,"Roofing Contractors: Paying $90 Per Shared Lead While Storm Calls Hit Voicemail?","#RoofingSEO #RoofingMarketing #ContractorLeads #AIVoice","Roofers in NJ & FL: Own Every Storm Inspection Call Directly (Zero Shared Leads)","Read the Roofing SEO & Storm AI Blueprint","Roofing SEO & Storm-Call AI: Stop Buying $90 Shared Leads","roofing seo, roofing marketing, storm call ai, contractor leads, local seo, google map pack, ai receptionist, home services, small business","Shared $90 roofing leads sold to 5 contractors kill margin while storm calls hit voicemail.\n\nTown hubs + geo-EXIF roof photos + 24/7 bilingual AI booking let roofers own every caller.\n\n{U} #RoofingSEO"],["2027-01-10",32,1,"Industry: Roofing Conversion & Calculators","Roofing Cost Calculator","roofing-cost-calculators-double-qualified-estimates",4,"Why Interactive Roof Cost Calculators Double Qualified Estimates Over 10-Field Forms","#RoofingMarketing #CRO #NextJS #LeadGeneration","Roofers: Give Homeowners a 60-Second Roof Ballpark & Double Your Booked Inspections","See the Roof Calculator Conversion Guide","How Interactive Roof Cost Calculators Double Qualified Estimates","roofing cost calculator, roofing cro, contractor web design, lead generation, nextjs, roofing marketing, local seo, home services, conversion optimization","Homeowners checking roof replacement prices bounce off 10-field contact walls.\n\nInteractive roof cost calculators collect roof type, size & timeline before routing straight into your CRM.\n\n{U} #RoofingSEO"],["2027-01-11",33,0,"Industry: HVAC Emergency Dispatch AI","HVAC After Hours AI","hvac-after-hours-dispatch-ai-capture-emergency-calls",3,"HVAC Operators: 78% of 2 AM No-Cool Callers Never Leave Voicemail","#HVACMarketing #HVACSEO #AIDispatch #HomeServices","HVAC Owners: Capture Every 2 AM No-Heat & No-Cool Call Without Waking Your Crew","Read the HVAC After-Hours AI Guide","HVAC After-Hours Dispatch AI: Capture Every 2 AM No-Cool Call","hvac marketing, hvac seo, emergency ac dispatch, ai answering service, contractor ai, local seo, service titan, home services, small business","When a furnace or AC dies at 2 AM, 78% of callers hang up on voicemail and dial the next Google Maps listing.\n\n24/7 AI triage separates true emergencies from morning slots automatically.\n\n{U} #HVACSEO"],["2027-01-12",34,0,"Industry: HVAC CRM Reactivation","HVAC CRM Reactivation","hvac-shoulder-season-tune-ups-crm-reactivation",0,"How HVAC Companies Fill April & October Tune-Up Schedules at $0 Ad Spend","#HVACMarketing #CRMReactivation #AIAutomation #LocalSEO","Slow Spring or Fall Weeks? Fill HVAC Tune-Up Trucks From Your Existing Customer List","Get the HVAC Shoulder-Season Playbook","How HVAC Companies Fill Shoulder-Season Tune-Ups Using CRM AI","hvac crm reactivation, hvac maintenance plans, sms automation, hvac marketing, contractor retention, ai automation, local business, home services, small business","Buying pricey PPC clicks in April and October while 2,000 past HVAC repairs sit quiet in your CRM wastes cash.\n\nPolite A2P-compliant SMS tune-up reminders fill slow weeks at $0 ad spend.\n\n{U} #HVAC"],["2027-01-13",35,0,"Industry: Plumbing Map Pack & Call Rescue","Plumbing Local SEO","plumbing-map-pack-seo-ring-two-emergency-rescue",0,"Burst-Pipe & Water Heater Callers Pick From the First 3 Google Map Pack Listings","#PlumbingSEO #LocalSEO #GoogleMaps #AIVoice","Plumbers: Win Top-3 Map Pack Rankings & Rescue Every Emergency Call by Ring Two","Read the Plumbing Map Pack Playbook","Plumbing Map Pack SEO & Ring-Two Burst-Pipe Call Rescue","plumbing seo, plumber map pack, emergency plumbing ai, water heater seo, local seo, google business profile, contractor leads, monmouth county nj, home services","Homeowners standing next to a leaking water heater pick from the first 3 Google Map results.\n\nTown-mapped drain/sewer pages + geo-EXIF photos + ring-two AI rescue win those calls.\n\n{U} #PlumbingSEO"],["2027-01-14",36,0,"Industry: Electrical High-Ticket SEO","Electrician SEO","electrician-seo-200a-panels-generators-ev-chargers",1,"Stop Competing on Generic Electrician Keywords: Rank for 200A Panels, Generators & EVs","#ElectricianSEO #LocalSEO #ContractorMarketing #AEO","Electricians: Attract $4K-$15K Panel, Generator & EV Charger Projects Instead of Small Repairs","Read the High-Ticket Electrician SEO Guide","Electrician SEO for 200A Panels, Standby Generators & EV Chargers","electrician seo, 200 amp panel upgrade, standby generator marketing, ev charger installer seo, contractor local seo, monmouth county nj, home trades, aeo, small business","Generic 'electrician near me' pages bring low-margin outlet calls.\n\nDedicated 200A panel, Generac/Kohler generator & Level-2 EV charger pages attract $4K-$15K homeowner projects.\n\n{U} #LocalSEO"],["2027-01-15",37,0,"Industry: Water Damage & Restoration SEO","Water Damage Restoration SEO","water-damage-restoration-seo-escape-tpa-splits",0,"Water Damage Restorers: Escape $150 Emergency Clicks & Carrier TPA Fee Splits","#RestorationMarketing #WaterDamageSEO #LocalSEO #AIVoice","Restoration Contractors: Win Direct Homeowner Flood & Mold Calls Without TPA Cuts","See the Restoration SEO & Dispatch Guide","Water Damage Restoration SEO: Escape $150 Clicks & TPA Fee Splits","water damage restoration seo, escape tpa splits, mold remediation marketing, emergency mitigation leads, local seo, contractor marketing, ai voice, flood cleanup, small business","Paying $150/click for flood PPC or handing margin to TPA carrier programs squeezes restoration crews.\n\nIICRC town pages, fast Map Pack speed & ring-two dispatch capture direct calls.\n\n{U} #LocalSEO"],["2027-01-16",38,1,"Industry: Luxury Remodeling & Pool Builders","Luxury Remodeling SEO","luxury-remodeling-pool-builder-seo-coastal-projects",3,"Why Slow Photo Galleries Cost Luxury Remodelers & Pool Builders $50K+ Coastal Projects","#RemodelingSEO #PoolBuilderMarketing #NextJS #LuxuryHome","Kitchen, Bath & Custom Pool Builders: Rank Across Rumson, Boca & Delray Estate ZIPs","Read the Coastal Remodeling SEO Guide","Luxury Remodeling & Pool Builder SEO: Win $50K+ Coastal Projects","luxury remodeling seo, custom pool builder seo, coastal design build, nextjs web design, core web vitals, local seo, rumson nj, boca raton fl, home remodeling","Heavy 25MB WordPress project galleries crawl slowly and bury luxury remodelers on mobile.\n\nFast WebP portfolio hubs + affluent town pages + instant consult SMS win $50K+ coastal jobs.\n\n{U} #WebDesign"],["2027-01-17",39,1,"Industry: Pest Control & Wildlife Removal","Pest Control SEO","pest-control-route-density-seo-wildlife-dispatch",7,"Pest Control Operators: 45-Minute Drives Between Stops Destroy Technician Profit Per Hour","#PestControlMarketing #LocalSEO #RouteDensity #HomeServices","Pest & Wildlife Pros: Stack Quarterly Recurring Stops Inside Your Best 10-Mile ZIPs","Read the Route-Density Pest SEO Guide","Pest Control Route-Density SEO & 24/7 Wildlife Dispatch Playbook","pest control seo, route density marketing, wildlife removal leads, quarterly pest retention, local seo, google maps, contractor marketing, small business, service area seo","45-minute windshield time between pest stops eats tech profit.\n\nHyper-local termite, rodent & wildlife town pages paired with quarterly SMS renewals tighten route density inside 10 miles.\n\n{U} #LocalSEO"],["2027-01-18",40,0,"Industry: Tree Service & Estate Landscaping","Tree Service SEO","tree-service-estate-landscaping-seo-sms-photo-quotes",3,"Tree & Landscaping Companies: Stop Burning Fuel Driving Out to Unqualified Quotes","#TreeServiceMarketing #LandscapingSEO #SMSQuotes #LocalSEO","Arborists & Estate Landscapers: Turn 30-Second SMS Yard Photos Into Pre-Qualified Estimates","See the SMS Photo Quote Funnel Guide","Tree Service & Estate Landscaping SEO With Instant SMS Photo Quotes","tree service seo, estate landscaping marketing, sms photo quotes, arborist local seo, hardscape leads, contractor automation, colts neck nj, local marketing, small business","Tree and landscaping estimators waste hours driving to tiny trim jobs while crews miss calls.\n\nLet homeowners text yard photos in 30 seconds straight from Google Maps to pre-qualify jobs.\n\n{U} #LocalSEO"],["2027-01-19",41,0,"Industry: Garage Door & Google LSA Defense","Garage Door SEO","garage-door-repair-seo-google-lsa-spam-defense",4,"Garage Door Pros: Stop Paying for Wrong-Number LSA Clicks & Missed-Call Rank Drops","#GarageDoorSEO #GoogleLSA #LocalSEO #ContractorMarketing","Garage Door Companies: Hold Top Google Guaranteed Placement & Recover Junk LSA Credits","Read the Garage Door SEO & LSA Guide","Garage Door Repair SEO & Google Guaranteed LSA Spam Defense","garage door seo, google lsa spam defense, broken spring leads, google guaranteed contractors, hurricane garage doors, south florida seo, local marketing, home services, ppc","Paying for wrong-number LSA calls while unanswered rings drop your Google Guaranteed rank bleeds budget.\n\nAutomated call grading, weekly credit disputes & hurricane-door SEO keep #1 placement.\n\n{U} #GoogleLSA"],["2027-01-20",42,0,"Industry: Concrete, Pavers & Epoxy Floors","Epoxy Garage Floor SEO","concrete-pavers-epoxy-garage-seo-photo-quoting",3,"Paver & Epoxy Contractors: Your Finished Job Photos Are Sitting Unindexed on Crew Phones","#EpoxyFlooring #PaverDriveways #LocalSEO #GeoEXIF","Concrete, Paver & Epoxy Crews: Turn GPS-Tagged Before/After Galleries Into $15K Bookings","See the Geo-Photo Quoting Playbook","Concrete, Pavers & Epoxy Garage SEO: Turn Photos Into $15K Jobs","epoxy garage floor seo, paver driveway marketing, concrete contractor seo, geo exif photos, local seo, google images seo, sms quoting, home services, contractor marketing","Hundreds of finished paver and epoxy garage photos sit buried on crew phones.\n\nGPS-tagged before/after showcases + instant SMS sq-ft quoting turn Google Images searches into $15K bookings.\n\n{U} #LocalSEO"],["2027-01-21",43,0,"Industry: Fencing, Pool Screens & Gutters","Pool Screen Enclosure SEO","fencing-pool-screen-enclosure-seo-hoa-follow-up",5,"Fence & Pool Screen Contractors Lose Signed Jobs in Week 4 Waiting on HOA Approvals","#PoolScreenEnclosure #FenceContractor #SouthFloridaSEO #CRMAutomation","South Florida Fence, Lanai & Gutter Pros: Automated HOA Follow-Up Closes More Estimates","Read the Exterior Trade SEO & HOA Guide","Fencing, Pool Screen Enclosure & Gutter SEO + HOA Follow-Up AI","pool screen enclosure seo, fence contractor marketing, hoa follow up automation, seamless gutter seo, south florida marketing, wellington fl, local seo, crm sms, home services","Sales reps stop following up after week 2, right before the HOA finally approves the fence or pool screen.\n\nDedicated exterior trade pages + polite automated SMS check-ins capture those signed jobs.\n\n{U} #LocalSEO"],["2027-01-22",44,0,"Industry: Luxury Appliance & Locksmith SEO","Sub-Zero Appliance Repair SEO","luxury-appliance-repair-locksmith-seo-ring-two",0,"Sub-Zero Repair & Emergency Locksmith Callers Book the Very First Live Voice","#ApplianceRepairSEO #LocksmithSEO #LocalSEO #AIVoice","Luxury Appliance & 24/7 Locksmith Pros: Clean GBP Compliance + Ring-Two Call Capture","Read the Appliance & Locksmith SEO Guide","Luxury Appliance Repair & 24/7 Locksmith SEO: Sub-Zero to Ring-Two","sub-zero appliance repair seo, locksmith local seo, ring two ai voice, gbp verification, viking miele repair, boca raton fl, emergency dispatch, local seo, small business","Sub-Zero repair callers and 11 PM lockout customers book the first live voice that answers.\n\nBrand-specific repair hubs, clean GBP verification & ring-two AI dispatch win without suspension risk.\n\n{U} #LocalSEO"],["2027-01-23",45,1,"Industry: Google LSA Responsiveness & AI Voice","Google LSA Missed Calls","missed-calls-destroy-google-lsa-rankings-contractors",0,"Why Unanswered Calls Quietly Tank Your Google Local Services Ads (LSA) Placement","#GoogleLSA #ContractorMarketing #AIVoice #LeadCapture","Paying for Google Guaranteed Ads? Missed Calls Silently Push You Off the Top Row","See How to Protect Your LSA Ranking","Why Missed Calls Destroy Google Local Services Ads (LSA) Rankings","google lsa missed calls, lsa responsiveness score, google guaranteed ads, contractor call rescue, ai receptionist, local services ads, lead conversion, home services, small business","Google's LSA algorithm tracks how fast and consistently you answer calls.\n\nKeep answer rates near 100% 24/7 with ring-two AI reception and dispute invalid clicks every Friday.\n\n{U} #GoogleLSA"],["2027-01-24",46,1,"Industry: Dental Implants & Invisalign Growth","Dental Implant SEO","dental-implant-invisalign-seo-bilingual-ai-booking",0,"Dental Practices: Front-Desk Check-Ins Push $5,000+ Implant & Invisalign Callers to Voicemail","#DentalMarketing #DentalSEO #Invisalign #BilingualAI","Dentists & Orthodontists: Capture High-Margin Implant & Veneer Consults 24/7 in EN & ES","Read the Dental SEO & Bilingual AI Guide","Dental Implant & Invisalign SEO: Book High-Value Patients 24/7","dental implant seo, invisalign local seo, bilingual dental ai, dental practice marketing, healthcare seo, patient booking, red bank nj, delray beach fl, local seo","Busy dental front desks checking insurance push $5,000+ implant and Invisalign callers straight to voicemail.\n\nDedicated procedure pages + warm EN/ES evening & lunch AI booking close the gap.\n\n{U} #DentalSEO"],["2027-01-25",47,0,"Industry: Dental & Clinic No-Show Reduction","Cut Dental No Shows","ai-appointment-confirmations-cut-clinic-no-shows",5,"How One-Tap AI Confirmations & Waitlist Backfill Recover Lost Clinic Chair Hours","#DentalPractice #ClinicOperations #HealthcareAI #PatientExperience","Dental & Medical Clinics: Fill Last-Minute Cancellations Automatically From Your Waitlist","Read the Clinic No-Show Reduction Guide","How AI Appointment Confirmations Cut Dental & Clinic No-Shows","cut dental no shows, ai appointment confirmation, waitlist backfill automation, clinic scheduling ai, dental marketing, healthcare operations, sms reminders, patient retention, small business","Manual reminder phone calls go unanswered while sudden cancellations leave empty clinic chairs.\n\nOne-tap SMS confirm/reschedule automatically texts waitlisted patients to backfill open slots.\n\n{U} #HealthcareAI"],["2027-01-26",48,0,"Industry: Med-Spa SEO & 90-Day Rebooking","Med Spa SEO","med-spa-seo-90-day-automated-rebooking-concierge",6,"Med-Spas: Nighttime Instagram DMs Go Cold & Botox Patients Forget 90-Day Touchups","#MedSpaMarketing #AestheticsSEO #CRMAutomation #BocaRatonFL","Med-Spa Owners: Turn 10 PM DMs & One-Time Promos Into Predictable 90-Day Members","Read the Med-Spa SEO & Concierge Guide","Med-Spa SEO & 90-Day Automated Rebooking for Botox & Lasers","med spa seo, botox rebooking automation, instagram dm concierge, aesthetic clinic marketing, boca raton fl, delray beach fl, local seo, patient retention, small business","Nighttime Instagram DMs go cold by morning, and Botox patients forget their 90-day touchups.\n\nInstant DM/SMS concierge + automated quarterly check-ins turn one-time promos into recurring members.\n\n{U} #MedSpa"],["2027-01-27",49,0,"Industry: Medical, Chiropractic & PT Practices","Medical Practice Local SEO","medical-chiropractic-pt-local-seo-no-phone-trees",0,"Patients in Pain Hang Up on Robotic Phone Trees & Book the Next Local Clinic","#HealthcareSEO #ChiropracticMarketing #PhysicalTherapy #PatientIntake","Medical, Chiro & PT Clinics: Plain-English Symptom SEO + Calm Ring-Two Patient Intake","Read the Clinic SEO & Intake Guide","Medical, Chiropractic & PT Local SEO Without Frustrating Phone Trees","medical practice local seo, chiropractic marketing, physical therapy seo, healthcare intake ai, patient experience, local seo, monmouth county nj, clinic growth, small business","New patients in pain hang up on robotic 'press 1 for scheduling' phone trees and dial the next clinic.\n\nPlain-English symptom guides + warm ring-two intake lift booked evaluations immediately.\n\n{U} #HealthcareSEO"],["2027-01-28",50,0,"Industry: Law Firm SEO & Bilingual Intake","Law Firm Local SEO","law-firm-seo-bilingual-legal-intake-beat-high-ppc",0,"Law Firms: Escape $120+ Google Ads Clicks With Compounding Legal SEO & 24/7 EN/ES Intake","#LawFirmMarketing #LegalSEO #LegalIntake #BilingualAI","NJ & FL Law Firms: Capture Night & Weekend Inquiries in English & Spanish Without $150 CPCs","Read the Law Firm SEO & Intake Playbook","Law Firm SEO & 24/7 Bilingual Legal Intake: Beat $120 PPC Clicks","law firm local seo, bilingual legal intake ai, personal injury seo, attorney call scoring, legal marketing, nj law firms, florida attorneys, ppc savings, local seo","Paying $120+ per legal PPC click while evening and weekend callers hit voicemail wastes retainer budget.\n\nLocal statute guides + 24/7 EN/ES legal screening capture viable cases around the clock.\n\n{U} #LegalSEO"],["2027-01-29",51,0,"Industry: Attorney AEO & ChatGPT Citations","Law Firm AEO GEO","how-attorneys-earn-chatgpt-google-ai-overview-citations",6,"Why ChatGPT & Google AI Overviews Skip Generic Law Firm Websites (And Who They Cite Instead)","#LegalAEO #ChatGPTSEO #LawFirmSEO #GEO","Attorneys: Get Named by ChatGPT, Perplexity & Google AI Overviews for Local Case Queries","Read the Attorney AI Citation Blueprint","How Attorneys Earn Named Citations in ChatGPT & Google AI Overviews","law firm aeo geo, chatgpt attorney citations, legal person schema, google ai overviews lawyers, llms txt, digital pr legal, attorney seo, west palm beach fl, ai search","ChatGPT skips generic law firm templates lacking verifiable credentials.\n\nConnect Bar admissions, Person schema, /llms.txt, Speakable FAQs & earned press for AI citations.\n\n{U} #LegalSEO"],["2027-01-30",52,1,"Industry: Marine, Seawall & Exotic Auto SEO","Marine Mechanic SEO","marine-mechanic-seawall-luxury-auto-local-seo",4,"Marine Mechanics, Seawall Builders & Exotic Auto Shops: Win Affluent Coastal Searches in NJ & FL","#MarineMarketing #ExoticAutoDetailing #CoastalSEO #LocalSEO","Jersey Shore & Palm Beach Marine, Seawall & PPF Shops: Own High-Net-Worth Map Searches","Read the Coastal Marine & Auto SEO Guide","Marine Mechanic, Seawall & Luxury Auto SEO Across NJ & FL Waters","marine mechanic seo, seawall contractor marketing, luxury auto detailing ppf seo, waterfront local seo, atlantic highlands nj, palm beach fl, google maps, coastal business, small business","Boat owners and exotic car collectors search Google Maps the moment they arrive on the coast.\n\nMarina/dock town hubs, PPF galleries & fast SMS quote intake win affluent NJ & FL accounts.\n\n{U} #LocalSEO"],["2027-01-31",53,1,"Industry: Luxury Real Estate & Custom CRMs","Luxury Real Estate SEO","luxury-real-estate-seo-custom-brokerage-crm-platforms",8,"Luxury Brokerages: Why Duplicate IDX Templates Never Rank (And Custom Platforms Compound)","#LuxuryRealEstate #RealEstateSEO #CustomCRM #NextJS","Real Estate Brokerages: Pair Editorial Subdivision SEO With a Custom Client Portal & CRM","Read the Luxury Real Estate Platform Guide","Luxury Real Estate SEO & Custom Brokerage CRMs: Beyond IDX Templates","luxury real estate seo, custom brokerage crm, nextjs real estate website, south florida realty, idx seo, client portal, web development, palm beach real estate, custom software","Duplicate IDX templates rarely rank while fragmented CRMs drop luxury buyers.\n\nEditorial subdivision hubs + Outlook showing sync + private portals build owned equity.\n\n{U} #RealEstateSEO"],["2027-02-01",54,0,"Industry: Bilingual Local Shops & Venues","Bilingual Local SEO","bilingual-local-seo-gbp-funnels-local-shops-venues",8,"Unmonitored Web Forms & English-Only Pages Cost Local Shops Daily Walk-In Revenue","#BilingualSEO #GoogleBusinessProfile #LocalMarketing #SmallBusiness","Barbershops, Salons & Local Venues: Turn 'Near Me' Searches Into Packed Chairs & Tables","See the Bilingual GBP Funnel Blueprint","How Bilingual Local SEO & GBP Funnels Pack Local Shops & Venues","bilingual local seo, google business profile funnel, barbershop local seo, spanish local search, walk in traffic, palm beach county, small business marketing, local seo, gbp","Unmonitored web forms and English-only menus lose walk-ins ready to visit today.\n\nBilingual EN/ES pages, clear pricing & direct GBP call/directions buttons pack chairs.\n\n{U} #LocalSEO"],["2027-02-02",55,0,"Industry: In-Home Senior Care Agencies","In Home Senior Care SEO","in-home-senior-care-seo-direct-private-pay-families",3,"Senior Care Agencies: Win Direct Private-Pay Families Without 6-Way Referral Broker Splits","#SeniorCareMarketing #HomeCareSEO #LocalSEO #HealthcareMarketing","In-Home Senior Care Owners: Earn Organic Family Calls Directly With Zero Placement Fees","Read the Direct Senior Care SEO Guide","In-Home Senior Care SEO: Win Direct Private-Pay Families Without Brokers","in home senior care seo, private pay home care leads, direct family inquiries, senior care marketing, dementia care seo, local seo, monmouth county nj, healthcare seo, small business","National senior referral brokers sell one worried family to 6 agencies.\n\nLocal dementia/respite hubs, hospital-corridor SEO & warm voice answering win direct calls.\n\n{U} #LocalSEO"],["2027-02-03",56,0,"Industry: Moving & Junk Removal SEO","Moving Company SEO","moving-company-junk-removal-seo-outrank-brokers",8,"Moving & Junk Removal Companies: How Independent Carriers Outrank Brokers & National Chains","#MovingCompanySEO #JunkRemovalMarketing #LocalSEO #25MileSEO","Movers & Junk Haulers: Beat National Franchises Across Every Suburb Within 25 Miles","Read the Moving & Junk Removal SEO Guide","Moving Company & Junk Removal SEO: Outrank Brokers & National Chains","moving company seo, junk removal local seo, outrank moving brokers, 25 mile city seo pages, geo exif truck photos, local seo, palm beach fl, carrier marketing, small business","Thin 5-page sites cannot outrank brokers or chains across 30+ suburbs.\n\nUnique 25-mile city pages, geo-EXIF truck photos & clean service silos win direct jobs.\n\n{U} #MovingSEO"],["2027-02-04",57,0,"Industry: Moving Calculators & Anti-Fraud CRM","Moving Cost Calculator","volume-calculators-anti-fraud-crm-routing-moving-cpl",2,"Bot Submissions & Missing Inventory Details Inflate Moving & Junk Removal Ad CPL","#MovingMarketing #JunkRemoval #GranotCRM #CRO","Movers & Haulers: Cut Fake Leads & Quote Faster With Volume Calculators + Direct CRM Sync","See the Anti-Fraud CRM & Calculator Guide","How Volume Calculators & Anti-Fraud CRM Routing Lower Moving CPL","moving cost calculator, junk volume estimator, granot crm lead routing, stop fake moving leads, ppc cpl, anti fraud forms, moving company marketing, cro, web development","Spam bots and vague forms inflate moving PPC cost per booked job.\n\nVolume estimators + honeypot & domain blocking straight into Granot/GHL cut wasted CPL fast.\n\n{U} #CRO"],["2027-02-05",58,0,"Industry: Financial, CPA & Insurance YMYL SEO","YMYL Financial SEO","insurance-cpa-wealth-advisor-ymyl-seo-geo-guide",6,"CPAs, Insurance Agencies & Wealth Advisors: Why Anonymous Blogs Fail YMYL & AI Search","#FinancialSEO #YMYL #CPAMarketing #GEO","Independent Insurance, Tax & Wealth Firms: Win Google & ChatGPT Trust With Named E-E-A-T","Read the Financial YMYL SEO & GEO Guide","Independent Insurance, CPA & Wealth Advisor YMYL SEO & GEO Guide","ymyl financial seo, cpa local seo, independent insurance agency seo, wealth advisor geo, person schema, llms txt, chatgpt citations, rumson nj, b2b marketing","Anonymous financial blogs rarely win Google YMYL or ChatGPT citations.\n\nNamed Person schema, coastal policy/tax guides & /llms.txt earn high-value retainers.\n\n{U} #FinancialSEO"],["2027-02-06",59,1,"Industry: Independent Funeral Home SEO","Funeral Home Local SEO","funeral-home-cremation-seo-calm-first-call-intake",3,"Independent Funeral Homes: Protect Community Trust With Transparent Local SEO & Calm 24/7 Care","#FuneralHomeMarketing #LocalSEO #FirstCallSupport #SmallBusiness","Family-Owned Funeral Homes: Answer 2 AM Family Questions Clearly & Beat Corporate Chains","Read the Independent Funeral Home SEO Guide","Independent Funeral Home & Cremation SEO With Calm 24/7 First-Call","funeral home local seo, direct cremation seo, first call support, independent funeral marketing, transparent pricing faq, local seo, monmouth county nj, community trust, small business","Families comparing local cremation options at 2 AM need clear answers fast.\n\nTransparent pricing FAQs, accurate GBP hours & calm 24/7 call support protect community trust.\n\n{U} #LocalSEO"],["2027-02-07",60,1,"Industry: Commercial B2B & Field Dispatch","Commercial Refrigeration SEO","commercial-refrigeration-fire-it-dispatch-b2b-seo",8,"Commercial Refrigeration, Fire Safety & Field IT: Turn Emergency Calls Into Annual B2B SLAs","#B2BSEO #CommercialHVAC #FieldDispatch #CustomSoftware","Commercial Trades & Field IT Teams: Win Recurring Facility Contracts Across NJ & South FL","Read the Commercial B2B SEO & Dispatch Guide","Commercial Refrigeration, Fire & IT Dispatch SEO: Win B2B Contracts","commercial refrigeration seo, fire safety b2b marketing, it field dispatch software, commercial sla contracts, b2b local seo, custom dispatch portal, boynton beach fl, commercial trades, small business","Walk-in cooler failures and NFPA deadlines won't wait for callbacks.\n\nCommercial SLA pages, 24/7 intake & dispatch portals turn emergencies into annual B2B contracts.\n\n{U} #B2BSEO"]];
const ROWS: CalendarRow[] = [
  ...M1_ROWS,
  ...M2_ROWS.map(([dt, d, w, svc, kw, slug, b, liH, liT, fbH, fbC, pT, tT, bs]): CalendarRow => [
    dt, d, w, svc, kw, `/blog/${slug}`, `/images/blog/${slug}.jpg`, b, "LEARN_MORE",
    liH, liT, fbH, fbC, pT, pT, tT, bs.replace("{U}", `${SITE_URL}/blog/${slug}`),
  ]),
];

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

const YT_SHORTS: Record<string, YtShortEntry> = {"6":{"slug":"day-06-llms-txt-json-ld-schema-blueprint","title":"llms.txt & JSON-LD Schema: Get Cited by ChatGPT & AI Search #Shorts","lead":"Step-by-step technical AIO guide showing how /llms.txt and connected Schema.org JSON-LD @graph markup help local brands earn trusted citations in ChatGPT, Perplexity, Gemini, and Google AI Overviews.","tags":["llms.txt SEO","JSON-LD schema markup","LocalBusiness schema","AIO AI optimization","GeoCircle schema","ChatGPT search optimization","technical SEO 2026","FAQPage schema","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #llmsTxt #SchemaMarkup #JSONLD"},"7":{"slug":"day-07-why-5000-agency-retainers-are-dead","title":"Why $5,000/Mo Marketing Agency Retainers Are Dying in 2026 #Shorts","lead":"Why traditional $5,000+/month lock-in agency retainers no longer make sense in 2026—and how Lion Heart Advertising delivers autonomous SEO, AEO, GEO, Next.js web builds, and 24/7 AI Voice month-to-month starting at $499/mo.","tags":["affordable local SEO agency","marketing agency pricing 2026","month to month SEO agency","small business marketing retainer","NJ digital marketing agency","Delray Beach marketing agency","SEO agency without contracts","Lion Heart Advertising","Shorts","marketing ROI"],"hashtags":"#Shorts #LionHeartAdvertising #MarketingAgency #TransparentPricing #LocalSEO"},"8":{"slug":"day-08-2026-lead-generation-stack","videoFile":"day-08-2026-lead-generation-stack-16x9-promo.mp4","thumbFile":"day-08-2026-lead-generation-stack-thumb.jpg","title":"What Is Lead Generation? Complete 2026 Local & B2B Blueprint","lead":"What is lead generation in 2026? Get the practical, zero-fluff blueprint comparing Local SEO, ChatGPT/AEO, Google LSA, Bing Ads, outbound B2B, and 24/7 AI voice capture so you build an owned pipeline that compounds.","tags":["what is lead generation","lead generation strategies 2026","local business lead generation","B2B lead generation guide","how to get local leads","SEO lead generation","AI lead capture","small business marketing","digital marketing agency","Lion Heart Advertising"],"hashtags":"#LeadGeneration #B2BMarketing #LocalSEO #DigitalMarketing #LionHeartAdvertising","isWidescreen":true},"9":{"slug":"day-09-bing-ads-vs-google-ads-2026","title":"Bing Ads vs Google Ads in 2026: 40% Cheaper Clicks + ChatGPT? #Shorts","lead":"Bing Ads vs. Google Ads in 2026: learn why Microsoft Advertising delivers 30-45% lower CPCs, native LinkedIn profile targeting, and direct synergy with Microsoft Copilot and ChatGPT Search.","tags":["Bing Ads vs Google Ads","Microsoft Advertising 2026","lower CPC PPC","B2B PPC LinkedIn targeting","ChatGPT Search ads","Copilot advertising","local PPC strategy","paid search ROI","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #MicrosoftAdvertising #BingAds #PPC"},"10":{"slug":"day-10-mobile-landing-page-ux-checklist","title":"Local Service Landing Page UX Checklist That Doubles Leads #Shorts","lead":"Turn existing website visitors into phone calls! Follow this mobile-first local service landing page UX checklist covering above-the-fold clarity, sticky call docks, trust proof, and conversion rate optimization.","tags":["local service landing page design","landing page UX checklist","mobile CRO tips","increase website conversions","small business web design","conversion rate optimization","above the fold design","lead generation landing page","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #CRO #LandingPageDesign #MobileUX"},"11":{"slug":"day-11-digital-pr-vs-spammy-backlinks","title":"Digital PR Backlinks vs Spammy Link Packages (What Passes Google) #Shorts","lead":"Stop risking Google penalties with spammy link packages. Learn how white-hat Digital PR and earned editorial backlinks build permanent domain authority and AI brand citations.","tags":["digital PR link building","earned backlinks SEO","white hat link building 2026","spammy backlinks penalty","Ahrefs SEO audit","local PR SEO","brand authority links","Google link spam","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #DigitalPR #LinkBuilding #SEO"},"12":{"slug":"day-12-youtube-video-seo-videoobject-schema","title":"YouTube Video SEO & VideoObject Schema: Rank Videos on Google #Shorts","lead":"Turn commercial and explainer videos into permanent Google & YouTube search assets using buyer-intent titles, chapter timestamps, transcripts, VideoObject JSON-LD schema, and Core Web Vitals-safe facade embeds.","tags":["YouTube Video SEO","VideoObject schema","rank YouTube videos on Google","local video marketing","YouTube chapters SEO","video embed Core Web Vitals","commercial video production","YouTube lead generation","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #VideoSEO #YouTubeSEO #VideoObjectSchema"},"13":{"slug":"day-13-cost-per-lead-cac-marketing-metrics","title":"Cost Per Lead & CAC: The Only 4 Marketing Metrics That Matter #Shorts","lead":"Cut through vanity marketing reports! Learn how to measure Cost Per Qualified Lead (CPQL), Customer Acquisition Cost (CAC), call answer rates, and closed-loop marketing ROI cleanly in GA4.","tags":["cost per lead marketing metrics","customer acquisition cost CAC","marketing ROI tracking","closed loop attribution","GA4 lead tracking","small business marketing KPIs","lead generation metrics","marketing analytics","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #MarketingAnalytics #MarketingROI #CPL"},"14":{"slug":"day-14-short-form-video-ads-3-second-hook","title":"Short-Form Video Ads That Convert: The 3-Second Hook Formula #Shorts","lead":"Stop wasting ad spend on swiped-past videos! Learn the exact 4-beat direct-response framework (3-second hook, visual proof, objection handling, burned-in CTA) for high-converting YouTube Shorts, Reels, and Facebook video ads.","tags":["short form video ads","3 second video hooks","direct response video ads","YouTube Shorts ads","local commercial video","video ad script template","high converting video ads","small business video marketing","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #VideoAds #ShortFormVideo #DirectResponse"},"15":{"slug":"day-15-ai-crm-database-reactivation-16x9","title":"AI CRM Database Reactivation: Turn Old Quotes Into Cash (2026)","lead":"Stop paying top dollar for cold clicks while thousands of warm past quotes sit untouched. Learn how custom autonomous AI Employees and CRM database reactivation turn old estimates into booked revenue cleanly and compliantly.","tags":["AI CRM automation small business","CRM database reactivation","AI employees for business","automated lead follow up","SMS reactivation campaign","small business AI workflows","convert old quotes","A2P 10DLC SMS automation","local business ROI","Lion Heart Advertising"],"hashtags":"#AIAutomation #CRMReactivation #AIEmployees #SmallBusinessROI #LionHeartAdvertising","isWidescreen":true,"chapters":["0:00 The $0 Ad-Spend Campaign Inside Your CRM","0:20 Why 80% of Local Deals Close After Touch 4","0:38 How Conversational AI Employees Book Old Quotes","0:56 A2P 10DLC Compliance & Opt-Out Guardrails","1:08 Real HVAC, Dental & Remodeling Recovery Rates","1:26 Free Site & AI Readiness Audit"]},"16":{"slug":"day-16-human-voice-content-vs-ai-slop","title":"Why Generic AI Content Fails SEO (Hub & Spoke Strategy) #Shorts","lead":"Stop publishing generic AI slop that never ranks. Learn how human-voice E-E-A-T content and hub-and-spoke internal linking clusters dominate Google Search and AI Overviews in 2026.","tags":["SEO content strategy","beat AI content slop","hub and spoke SEO","E-E-A-T content writing","human voice copywriting","topic clusters SEO","Google Helpful Content","content marketing 2026","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #ContentStrategy #SEOContent #EEAT"},"17":{"slug":"day-17-ap-press-releases-geo-citations","title":"Do Press Releases Still Work for SEO & ChatGPT Citations in 2026? #Shorts","lead":"Discover why properly written AP-style press releases and local news mentions are surging in value for Generative Engine Optimization (GEO), Knowledge Graph trust, and ChatGPT/Perplexity brand citations.","tags":["press release SEO","AI brand citations","GEO press release strategy","AP style press release","Knowledge Graph SEO","ChatGPT brand mentions","digital PR 2026","local news PR","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #PressRelease #GEO #DigitalPR"},"18":{"slug":"day-18-brand-identity-visual-trust-signals","title":"Why Cohesive Brand Identity Raises Local Conversion Rates #Shorts","lead":"See why cohesive corporate brand identity and visual trust signals directly improve local conversion rates, ad CTR, and pricing power—turning branding into measurable ROI.","tags":["corporate brand identity design","brand identity ROI","visual trust signals","small business branding","logo and brand style guide","increase conversion rates","brand positioning","local business branding","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #BrandIdentity #CorporateBranding #ConversionOptimization"},"19":{"slug":"day-19-website-redesign-seo-301-checklist","title":"Website Redesign SEO Checklist: Rebrand Without Losing Traffic #Shorts","lead":"Planning a website redesign or company rebrand? Follow this proven technical SEO migration checklist—301 redirect mapping, Schema alternateName, NAP sync, and GSC/Bing verification—to grow traffic instead of losing it.","tags":["website redesign SEO checklist","rebrand without losing SEO","301 redirect migration guide","SEO website migration","protect Google rankings redesign","alternateName schema rebrand","local SEO migration","technical SEO checklist","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #WebsiteRedesign #SEOMigration #TechnicalSEO"},"20":{"slug":"day-20-custom-web-app-vs-saas-roi","title":"Custom Web App vs Off-the-Shelf SaaS: Real 3-Year ROI Math #Shorts","lead":"Should your business buy another SaaS subscription or invest in a custom Next.js web application? Use this practical 3-year ROI framework covering seat-fee creep, workflow friction, and 100% IP ownership.","tags":["custom web application vs SaaS","build vs buy software ROI","Next.js client portal","custom AI workflows","SaaS subscription bloat","small business custom software","CRM API integration","web app development agency","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #CustomSoftware #NextJS #SaaS"},"21":{"slug":"day-21-first-5-minute-cx-close-rate","title":"Fix Your Lead Conversion Rate in the First 5 Minutes (CRO + CX) #Shorts","lead":"Discover how tracking lead drop-off metrics exposes hidden customer experience leaks—and how fixing response speed, mobile friction, and confirmation workflows lifts close rates by 30-60%.","tags":["improve lead conversion rate","customer experience CRO","increase sales close rate","lead follow up system","local business CRO","speed to lead CX","fix bad lead quality","marketing funnel leaks","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #CustomerExperience #CRO #LeadConversion"},"22":{"slug":"day-22-2027-free-ai-seo-visibility-audit-16x9","isWidescreen":true,"chapters":["0:00 Start 2027 With Live Crawl Data","0:18 Live Telemetry Scan on lionheartadvertising.com","0:30 Check 1: Speed, Sitemap & Text-to-HTML Ratio","0:44 Check 2: Connected Schema.org JSON-LD Graph","0:55 Check 3: /llms.txt AI Search Directory","1:05 Check 4: After-Hours 24/7 AI Call Readiness","1:18 Run Your Free Domain Audit"],"title":"2027 Local Business SEO & AI Visibility Audit (Free Live Tool)","lead":"Heading into 2027? Walk through our exact 4-point SEO, AEO, GEO, and Core Web Vitals readiness audit and run your own domain through our free live AI Visibility Scanner in 60 seconds.","tags":["free AI SEO visibility audit","2027 SEO checklist","ChatGPT visibility test","local SEO audit tool","Core Web Vitals checker","llms.txt checker","small business marketing 2027","AEO GEO audit","website SEO audit","Lion Heart Advertising"],"hashtags":"#SEOAudit #AISearch #2027Marketing #AEO #LionHeartAdvertising"},"23":{"slug":"day-23-roofing-seo-24-7-storm-ai","title":"Roofing SEO & 24/7 Storm Call AI Receptionist (+300% Rank Lift) #Shorts","lead":"Built for roofing and storm restoration contractors in NJ, FL, and nationwide: combine proven 20-mile Google Map Pack SEO and ChatGPT GEO with 24/7 bilingual AI storm-surge call capture starting at $499/mo.","tags":["roofing SEO lead generation","roofing marketing agency","AI receptionist for roofers","storm restoration leads","contractor Google Map Pack","roofing company SEO","missed call text back roofers","NJ roofing marketing","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #RoofingSEO #RoofingMarketing #AIVoice"},"24":{"slug":"day-24-hvac-seo-emergency-ai-dispatch","title":"HVAC SEO & 24/7 Emergency AI Dispatch: Win Every 2 AM Call #Shorts","lead":"Stop missing high-ticket emergency no-heat and AC calls! Learn how HVAC companies pair 20-mile Google Map Pack SEO and ChatGPT GEO with 24/7 bilingual AI emergency triage and shoulder-season CRM reactivation.","tags":["HVAC SEO AI receptionist","HVAC marketing agency","HVAC lead generation 2027","24/7 HVAC AI answering","emergency HVAC dispatch AI","air conditioning SEO","heating repair leads","contractor AI automation","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #HVACSEO #HVACMarketing #AIDispatch"},"25":{"slug":"day-25-dental-medspa-ai-receptionist","title":"Dental & Med-Spa AI Receptionist: Stop Missing $6K Implant Calls #Shorts","lead":"Eliminate missed new-patient calls and front-desk overload! See how dental, orthodontic, and med-spa practices capture high-value implant, veneer, and Invisalign consults 24/7 with bilingual AI reception and local GEO.","tags":["dental marketing AI receptionist","dental SEO agency","Invisalign implant leads","med spa AI receptionist","healthcare local SEO","dental front desk overflow AI","patient booking automation","bilingual dental intake","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #DentalMarketing #MedSpaMarketing #HealthcareAI"},"26":{"slug":"day-26-law-firm-seo-bilingual-ai-intake","title":"Law Firm SEO & 24/7 Bilingual AI Legal Intake: Slash $150+ CPCs #Shorts","lead":"How NJ, FL, and nationwide law firms escape $120-$250+ Google Ads CPCs by combining authoritative Legal SEO, Digital PR, ChatGPT GEO, and 24/7 bilingual English and Spanish AI legal intake.","tags":["law firm SEO legal intake AI","law firm marketing agency","24/7 bilingual legal intake","personal injury SEO","slash legal PPC costs","AI receptionist for law firms","legal GEO ChatGPT SEO","NJ law firm SEO","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #LawFirmMarketing #LegalSEO #LegalIntake"},"27":{"slug":"day-27-monmouth-county-nj-seo-ai-agency","location":"Atlantic Highlands, NJ","title":"Monmouth County NJ SEO & AI Agency: Dominate a 20-Mile Radius #Shorts","lead":"Headquartered at 66 West Washington Ave in Atlantic Highlands, NJ 07716 since 2009—discover how Lion Heart Advertising helps Monmouth County businesses dominate Google Maps, ChatGPT, and 24/7 call capture starting at $499/mo.","tags":["Monmouth County NJ SEO agency","Atlantic Highlands NJ marketing","Red Bank NJ SEO","Middletown NJ digital marketing","Rumson NJ local SEO","New Jersey AI marketing agency","Google Map Pack Monmouth County","Jersey Shore small business","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #MonmouthCountyNJ #AtlanticHighlandsNJ #NJLocalSEO"},"28":{"slug":"day-28-delray-beach-boca-raton-fl-seo","location":"Delray Beach, FL","title":"Delray Beach & Boca Raton SEO Agency: Bilingual AI + Map Pack #Shorts","lead":"Operating from 2235 Spring Harbor Drive in Delray Beach, FL 33445—see how Lion Heart Advertising helps Palm Beach and North Broward County businesses win Google Maps, ChatGPT Search, and 24/7 bilingual call capture.","tags":["Delray Beach Boca Raton SEO agency","Delray Beach digital marketing","Boca Raton local SEO","Palm Beach County SEO","South Florida AI marketing","bilingual AI receptionist Florida","Boynton Beach SEO","West Palm Beach marketing","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #DelrayBeachFL #BocaRatonFL #SouthFloridaSEO"},"29":{"slug":"day-29-remove-spam-likely-phone-number-free","title":"How to Remove 'Spam Likely' From Your Business Phone Number (Free) #Shorts","lead":"Stop getting ignored by warm leads! Follow this free step-by-step DIY SOP to remove 'Spam Likely' carrier flags from your business phone number using Free Caller Registry, SHAKEN/STIR, CNAM, and A2P 10DLC.","tags":["remove spam likely business phone number","fix spam likely caller ID","Free Caller Registry","SHAKEN STIR small business","Twilio spam likely fix","CNAM caller ID registration","A2P 10DLC guide","increase call answer rate","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #CallerID #SpamLikely #SmallBusinessTips"},"30":{"slug":"day-30-local-seo-case-studies-300-rank-lift","title":"Local SEO & AI Marketing Case Studies: +300% Rank Lift & ROI #Shorts","lead":"Explore verified Lion Heart Advertising client case studies—including +300% organic rank lifts, $50+ CPA reductions, and local lead-funnel turnarounds across NJ, FL, and nationwide—then book your free 15-minute 2027 ROI audit.","tags":["local SEO case studies ROI","digital marketing case studies","SEO agency results proof","300 percent rank lift","reduce CPA marketing","NJ SEO agency reviews","Delray Beach SEO case study","small business growth proof","Shorts","Lion Heart Advertising"],"hashtags":"#Shorts #LionHeartAdvertising #CaseStudies #MarketingROI #LocalSEO"}};

const AI_INSTRUCTIONS = `You are the senior direct-response copywriter for Lion Heart Advertising (Est. July 18, 2009).
Verified Brand Facts (use accurately, never invent fake awards or stats):
- NJ HQ: 66 West Washington Ave, Atlantic Highlands, NJ 07716 (serving 25-mile Monmouth, Middlesex, Ocean & Staten Island: Red Bank, Middletown, Rumson, Holmdel, Colts Neck, Asbury Park, Long Branch)
- FL Hub: 2235 Spring Harbor Drive, Delray Beach, FL 33445 (serving 20-mile Palm Beach/Broward: Boca Raton, Boynton Beach, Deerfield Beach, West Palm Beach)
- Phone: (732) 757-4841 | Website: lionheartadvertising.com
- Core transparent month-to-month offers (zero lock-in, 100% client ownership):
  * $499/mo AI Voice & Local Map Pack Rescue (24/7 bilingual English/Spanish AI voice receptionist, <60s missed-call SMS text-back, GBP optimization, review velocity)
  * $995/mo Autonomous SEO + AEO + GEO Engine (100/100 Core Web Vitals Next.js build, connected Schema.org JSON-LD + llms.txt for ChatGPT/Perplexity/Gemini, plus full 24/7 AI Voice)
  * Verified client proof: +300% organic rank lift, >$50 CPA reductions.
- Style: Straight-talking, concrete numbers, zero em-dashes, zero generic AI fluff (never use "seamless", "effortless", "leverage", "streamline", "landscape", "synergy", "unlock", "supercharge", or "delve").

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
  const tag = day >= 31 ? `month2_day${String(day).padStart(2, "0")}` : `30day_day${String(day).padStart(2, "0")}`;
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
    const blogSlug = path.startsWith("/blog/") ? path.slice(6) : "";
    const pinImageUrl =
      day >= 31 && blogSlug
        ? `${SITE_URL}/images/pins/${blogSlug}-pin.jpg`
        : `${SITE_URL}/images/pinterest/pin-day-${String(day).padStart(2, "0")}.jpg`;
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
    const liBody = String(copy.linkedinBody ?? `${liHeadline}. Explore our complete breakdown below.`);
    const fbBody = String(copy.facebookBody ?? `${fbHeadline}. Read our practical NJ & FL guide or call (732) 757-4841.`);
    const tmBody = String(copy.tumblrHtml ?? `<p>${tumblrTitle}</p>`);
    const pinDesc = String(copy.pinterestDescription ?? `${pinTitle}. Practical guide by Lion Heart Advertising.`).slice(0, 490);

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
        canonicalUrl: \\,
        imageUrl,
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
