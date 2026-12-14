import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

const sdk = createZapierSdk();

const PINTEREST_APP_KEY = "PinterestCLIAPI";
const PINTEREST_CONNECTION = "lionheart_pinterest";

interface PinScheduleRow {
  date: string;
  pinNumber: number;
  slug: string;
  boardId: string;
  title: string;
  description: string;
  imageUrl: string;
  sourceUrl: string;
}

const PIN_CALENDAR: PinScheduleRow[] = [
  {
    "date": "2026-12-15",
    "pinNumber": 4,
    "slug": "roofing-cost-calculators-double-qualified-estimates",
    "boardId": "1053631344013198534",
    "title": "How Interactive Roof Cost Calculators Double Qualified Estimates",
    "description": "How Interactive Roof Cost Calculators Double Qualified Estimates. Step 1: Homeowners want a ballpark number fast instead of a 10-field wall. Step 2: Instant square-footage & material range paired with direct CRM routing. Step 3: Estimators walk onto driveways knowing roof type, budget & timeline. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/roofing-cost-calculators-double-qualified-estimates-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/roofing-cost-calculators-double-qualified-estimates?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-16",
    "pinNumber": 5,
    "slug": "hvac-after-hours-dispatch-ai-capture-emergency-calls",
    "boardId": "1053631344013198533",
    "title": "HVAC After-Hours Dispatch AI: Capture Every 2 AM No-Cool Call",
    "description": "HVAC After-Hours Dispatch AI: Capture Every 2 AM No-Cool Call. Step 1: Overheated homeowners never leave messages; 78% call the next listing. Step 2: Screens emergency vs. morning slots and books straight into ServiceTitan/Jobber. Step 3: Capture $600-$14K calls overnight while on-call crews sleep peacefully. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/hvac-after-hours-dispatch-ai-capture-emergency-calls-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/hvac-after-hours-dispatch-ai-capture-emergency-calls?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-17",
    "pinNumber": 6,
    "slug": "hvac-shoulder-season-tune-ups-crm-reactivation",
    "boardId": "1053631344013198537",
    "title": "How HVAC Companies Fill Shoulder-Season Tune-Ups Using CRM AI",
    "description": "How HVAC Companies Fill Shoulder-Season Tune-Ups Using CRM AI. Step 1: Paying high PPC clicks in April and October while past customers sit untouched. Step 2: Polite A2P-compliant tune-up reminders to past repairs & open quotes. Step 3: Fill slow weeks at $0 ad spend and uncover aging units early. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/hvac-shoulder-season-tune-ups-crm-reactivation-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/hvac-shoulder-season-tune-ups-crm-reactivation?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-18",
    "pinNumber": 7,
    "slug": "plumbing-map-pack-seo-ring-two-emergency-rescue",
    "boardId": "1053631344013198535",
    "title": "Plumbing Map Pack SEO & Ring-Two Burst-Pipe Call Rescue",
    "description": "Plumbing Map Pack SEO & Ring-Two Burst-Pipe Call Rescue. Step 1: Water heater and burst-pipe callers pick from the first 3 Map results. Step 2: Town-mapped drain/sewer pages, weekly geo photos & instant SMS text-back. Step 3: Win top Map visibility and book urgent callers before they redial. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/plumbing-map-pack-seo-ring-two-emergency-rescue-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/plumbing-map-pack-seo-ring-two-emergency-rescue?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-19",
    "pinNumber": 8,
    "slug": "electrician-seo-200a-panels-generators-ev-chargers",
    "boardId": "1053631344013198535",
    "title": "Electrician SEO for 200A Panels, Standby Generators & EV Chargers",
    "description": "Electrician SEO for 200A Panels, Standby Generators & EV Chargers. Step 1: Generic 'electrician near me' sites attract low-ticket troubleshooting. Step 2: Dedicated 200A panel, Generac/Kohler & Level-2 EV pages with pricing guides. Step 3: Rank for affluent homeowners planning whole-home electrical projects. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/electrician-seo-200a-panels-generators-ev-chargers-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/electrician-seo-200a-panels-generators-ev-chargers?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-20",
    "pinNumber": 9,
    "slug": "water-damage-restoration-seo-escape-tpa-splits",
    "boardId": "1053631344013198532",
    "title": "Water Damage Restoration SEO: Escape $150 Clicks & TPA Fee Splits",
    "description": "Water Damage Restoration SEO: Escape $150 Clicks & TPA Fee Splits. Step 1: Carrier programs dictate pricing while emergency PPC drains budgets fast. Step 2: IICRC authority pages, Map Pack speed & ring-two homeowner dispatch. Step 3: Keep full restoration margin with direct homeowner-first inbound calls. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/water-damage-restoration-seo-escape-tpa-splits-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/water-damage-restoration-seo-escape-tpa-splits?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-21",
    "pinNumber": 10,
    "slug": "luxury-remodeling-pool-builder-seo-coastal-projects",
    "boardId": "1053631344013198534",
    "title": "Luxury Remodeling & Pool Builder SEO: Win $50K+ Coastal Projects",
    "description": "Luxury Remodeling & Pool Builder SEO: Win $50K+ Coastal Projects. Step 1: Heavy image galleries crawl slowly and fail to rank in affluent towns. Step 2: WebP project showcases, town authority hubs & instant consultation SMS. Step 3: Win coastal estate projects in Rumson, Boca Raton & Delray Beach. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/luxury-remodeling-pool-builder-seo-coastal-projects-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/luxury-remodeling-pool-builder-seo-coastal-projects?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-22",
    "pinNumber": 11,
    "slug": "pest-control-route-density-seo-wildlife-dispatch",
    "boardId": "1053631344013198535",
    "title": "Pest Control Route-Density SEO & 24/7 Wildlife Dispatch Playbook",
    "description": "Pest Control Route-Density SEO & 24/7 Wildlife Dispatch Playbook. Step 1: 45-minute drives between jobs kill technician profit per hour. Step 2: Hyper-local town pages for termites/rodents + quarterly plan follow-up. Step 3: Stack recurring quarterly stops inside your best 10-mile ZIP codes. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/pest-control-route-density-seo-wildlife-dispatch-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/pest-control-route-density-seo-wildlife-dispatch?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-23",
    "pinNumber": 12,
    "slug": "tree-service-estate-landscaping-seo-sms-photo-quotes",
    "boardId": "1053631344013198533",
    "title": "Tree Service & Estate Landscaping SEO With Instant SMS Photo Quotes",
    "description": "Tree Service & Estate Landscaping SEO With Instant SMS Photo Quotes. Step 1: Estimators burn fuel on small trim jobs while crews miss incoming calls. Step 2: Homeowners text tree/yard photos in 30 seconds right from Google Maps. Step 3: Quote clear removals & hardscapes fast while keeping estimators productive. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/tree-service-estate-landscaping-seo-sms-photo-quotes-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/tree-service-estate-landscaping-seo-sms-photo-quotes?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-24",
    "pinNumber": 13,
    "slug": "garage-door-repair-seo-google-lsa-spam-defense",
    "boardId": "1053631344013198537",
    "title": "Garage Door Repair SEO & Google Guaranteed LSA Spam Defense",
    "description": "Garage Door Repair SEO & Google Guaranteed LSA Spam Defense. Step 1: Paying for wrong-number LSA leads while missed calls drop your rank. Step 2: Automated call scoring, spam credit recovery & hurricane-door SEO pages. Step 3: Hold top Google Guaranteed placement without wasting ad dollars. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/garage-door-repair-seo-google-lsa-spam-defense-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/garage-door-repair-seo-google-lsa-spam-defense?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-25",
    "pinNumber": 14,
    "slug": "concrete-pavers-epoxy-garage-seo-photo-quoting",
    "boardId": "1053631344013198538",
    "title": "Concrete, Pavers & Epoxy Garage SEO: Turn Photos Into $15K Jobs",
    "description": "Concrete, Pavers & Epoxy Garage SEO: Turn Photos Into $15K Jobs. Step 1: Hundreds of finished paver & epoxy photos sit unindexed on cameras. Step 2: GPS-tagged before/after showcases paired with instant SMS square-foot quotes. Step 3: Show up in Google Images, Maps & AI answers for nearby homeowners. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/concrete-pavers-epoxy-garage-seo-photo-quoting-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/concrete-pavers-epoxy-garage-seo-photo-quoting?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-26",
    "pinNumber": 15,
    "slug": "fencing-pool-screen-enclosure-seo-hoa-follow-up",
    "boardId": "1053631344013198536",
    "title": "Fencing, Pool Screen Enclosure & Gutter SEO + HOA Follow-Up AI",
    "description": "Fencing, Pool Screen Enclosure & Gutter SEO + HOA Follow-Up AI. Step 1: Sales reps stop checking in after week 2, losing signed jobs by week 4. Step 2: Dedicated hurricane-screen, vinyl fence & gutter pages + polite SMS nudges. Step 3: Stay top-of-mind automatically until the HOA stamps the approval letter. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/fencing-pool-screen-enclosure-seo-hoa-follow-up-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/fencing-pool-screen-enclosure-seo-hoa-follow-up?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-27",
    "pinNumber": 16,
    "slug": "luxury-appliance-repair-locksmith-seo-ring-two",
    "boardId": "1053631344013198536",
    "title": "Luxury Appliance Repair & 24/7 Locksmith SEO: Sub-Zero to Ring-Two",
    "description": "Luxury Appliance Repair & 24/7 Locksmith SEO: Sub-Zero to Ring-Two. Step 1: Sub-Zero & emergency lockout callers book the very first live voice. Step 2: Clean GBP verification, Viking/Miele/Sub-Zero hubs & 24/7 dispatch AI. Step 3: Capture luxury residential repairs without suspension risk or missed rings. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/luxury-appliance-repair-locksmith-seo-ring-two-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/luxury-appliance-repair-locksmith-seo-ring-two?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-28",
    "pinNumber": 17,
    "slug": "missed-calls-destroy-google-lsa-rankings-contractors",
    "boardId": "1053631344013198537",
    "title": "Why Missed Calls Destroy Google Local Services Ads (LSA) Rankings",
    "description": "Why Missed Calls Destroy Google Local Services Ads (LSA) Rankings. Step 1: Google's LSA algorithm demotes slow-answering accounts automatically. Step 2: Keep answer rates near 100% 24/7 and dispute junk clicks every Friday. Step 3: Hold #1 placement while capturing every urgent caller on ring two. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/missed-calls-destroy-google-lsa-rankings-contractors-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/missed-calls-destroy-google-lsa-rankings-contractors?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-29",
    "pinNumber": 18,
    "slug": "ai-appointment-confirmations-cut-clinic-no-shows",
    "boardId": "1053631344013198533",
    "title": "How AI Appointment Confirmations Cut Dental & Clinic No-Shows",
    "description": "How AI Appointment Confirmations Cut Dental & Clinic No-Shows. Step 1: Manual reminder calls go unanswered while cancellations leave dead gaps. Step 2: One-tap confirm or reschedule automatically texts waitlisted patients. Step 3: Recover lost chair hours every week without adding front-desk staff. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/ai-appointment-confirmations-cut-clinic-no-shows-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/ai-appointment-confirmations-cut-clinic-no-shows?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-30",
    "pinNumber": 19,
    "slug": "med-spa-seo-90-day-automated-rebooking-concierge",
    "boardId": "1053631344013198536",
    "title": "Med-Spa SEO & 90-Day Automated Rebooking for Botox & Lasers",
    "description": "Med-Spa SEO & 90-Day Automated Rebooking for Botox & Lasers. Step 1: Nighttime DM inquiries go cold and Botox patients forget 90-day touchups. Step 2: Instant IG/SMS concierge + automated quarterly maintenance check-ins. Step 3: Turn one-time promo visitors into predictable year-round members. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/med-spa-seo-90-day-automated-rebooking-concierge-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/med-spa-seo-90-day-automated-rebooking-concierge?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2026-12-31",
    "pinNumber": 20,
    "slug": "medical-chiropractic-pt-local-seo-no-phone-trees",
    "boardId": "1053631344013198535",
    "title": "Medical, Chiropractic & PT Local SEO Without Frustrating Phone Trees",
    "description": "Medical, Chiropractic & PT Local SEO Without Frustrating Phone Trees. Step 1: New patients in pain hang up on robotic menus and call the next clinic. Step 2: Plain-English symptom guides paired with warm instant intake routing. Step 3: Deliver calm clinic care from the very first ring and search click. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/medical-chiropractic-pt-local-seo-no-phone-trees-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/medical-chiropractic-pt-local-seo-no-phone-trees?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-01",
    "pinNumber": 21,
    "slug": "law-firm-seo-bilingual-legal-intake-beat-high-ppc",
    "boardId": "1053631344013198532",
    "title": "Law Firm SEO & 24/7 Bilingual Legal Intake: Beat $120 PPC Clicks",
    "description": "Law Firm SEO & 24/7 Bilingual Legal Intake: Beat $120 PPC Clicks. Step 1: Injury and family-law callers dial nights and weekends when lines go dark. Step 2: Local statute guides, ring-two EN/ES screening & recorded call grading. Step 3: Build compounding organic cases while never missing a viable inquiry. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/law-firm-seo-bilingual-legal-intake-beat-high-ppc-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/law-firm-seo-bilingual-legal-intake-beat-high-ppc?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-02",
    "pinNumber": 22,
    "slug": "how-attorneys-earn-chatgpt-google-ai-overview-citations",
    "boardId": "1053631344013198532",
    "title": "How Attorneys Earn Named Citations in ChatGPT & Google AI Overviews",
    "description": "How Attorneys Earn Named Citations in ChatGPT & Google AI Overviews. Step 1: ChatGPT skips generic firm templates lacking verifiable credentials. Step 2: Connect Bar admissions, llms.txt, Speakable FAQs & earned legal press. Step 3: Become the firm ChatGPT and Perplexity cite for local legal queries. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/how-attorneys-earn-chatgpt-google-ai-overview-citations-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/how-attorneys-earn-chatgpt-google-ai-overview-citations?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-03",
    "pinNumber": 23,
    "slug": "marine-mechanic-seawall-luxury-auto-local-seo",
    "boardId": "1053631344013198535",
    "title": "Marine Mechanic, Seawall & Luxury Auto SEO Across NJ & FL Waters",
    "description": "Marine Mechanic, Seawall & Luxury Auto SEO Across NJ & FL Waters. Step 1: Seasonal boat and exotic car owners search Google Maps first on arrival. Step 2: Dock/marina town pages, PPF/ceramic galleries & instant SMS quote intake. Step 3: Capture affluent coastal owners across Jersey Shore & Palm Beach. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/marine-mechanic-seawall-luxury-auto-local-seo-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/marine-mechanic-seawall-luxury-auto-local-seo?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-04",
    "pinNumber": 24,
    "slug": "luxury-real-estate-seo-custom-brokerage-crm-platforms",
    "boardId": "1053631344013198534",
    "title": "Luxury Real Estate SEO & Custom Brokerage CRMs: Beyond IDX Templates",
    "description": "Luxury Real Estate SEO & Custom Brokerage CRMs: Beyond IDX Templates. Step 1: Duplicate MLS templates fail to rank while fragmented tools drop buyers. Step 2: Editorial subdivision pages, Outlook showing sync & private client portals. Step 3: Rank for luxury waterfront searches and keep 100% of your tech equity. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/luxury-real-estate-seo-custom-brokerage-crm-platforms-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/luxury-real-estate-seo-custom-brokerage-crm-platforms?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-05",
    "pinNumber": 25,
    "slug": "bilingual-local-seo-gbp-funnels-local-shops-venues",
    "boardId": "1053631344013198536",
    "title": "How Bilingual Local SEO & GBP Funnels Pack Local Shops & Venues",
    "description": "How Bilingual Local SEO & GBP Funnels Pack Local Shops & Venues. Step 1: Unmonitored forms & English-only pages lose walk-ins ready to visit today. Step 2: Bilingual EN/ES pages, transparent menu pricing & direct Map routing. Step 3: Turn 'near me' searches into packed chairs, tables & foot traffic. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/bilingual-local-seo-gbp-funnels-local-shops-venues-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/bilingual-local-seo-gbp-funnels-local-shops-venues?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-06",
    "pinNumber": 26,
    "slug": "in-home-senior-care-seo-direct-private-pay-families",
    "boardId": "1053631344013198532",
    "title": "In-Home Senior Care SEO: Win Direct Private-Pay Families Without Brokers",
    "description": "In-Home Senior Care SEO: Win Direct Private-Pay Families Without Brokers. Step 1: National senior referral directories sell the same worried family to 6 agencies. Step 2: Local dementia/respite pages, hospital-corridor SEO & warm voice answering. Step 3: Earn organic family calls directly with zero third-party placement cuts. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/in-home-senior-care-seo-direct-private-pay-families-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/in-home-senior-care-seo-direct-private-pay-families?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-07",
    "pinNumber": 27,
    "slug": "moving-company-junk-removal-seo-outrank-brokers",
    "boardId": "1053631344012809392",
    "title": "Moving Company & Junk Removal SEO: Outrank Brokers & National Chains",
    "description": "Moving Company & Junk Removal SEO: Outrank Brokers & National Chains. Step 1: Thin 5-page sites can't compete across 30+ surrounding suburbs. Step 2: Unique municipal pages, geo-EXIF truck imagery & crisp service silos. Step 3: Beat national franchises across your entire county without resold leads. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/moving-company-junk-removal-seo-outrank-brokers-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/moving-company-junk-removal-seo-outrank-brokers?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-08",
    "pinNumber": 28,
    "slug": "insurance-cpa-wealth-advisor-ymyl-seo-geo-guide",
    "boardId": "1053631344013198532",
    "title": "Independent Insurance, CPA & Wealth Advisor YMYL SEO & GEO Guide",
    "description": "Independent Insurance, CPA & Wealth Advisor YMYL SEO & GEO Guide. Step 1: Anonymous financial blogs without named advisors never win AI answers. Step 2: Named Person schema, local tax/coastal policy guides & llms.txt indexing. Step 3: Win affluent household & business retainers searching Google and ChatGPT. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/insurance-cpa-wealth-advisor-ymyl-seo-geo-guide-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/insurance-cpa-wealth-advisor-ymyl-seo-geo-guide?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-09",
    "pinNumber": 29,
    "slug": "funeral-home-cremation-seo-calm-first-call-intake",
    "boardId": "1053631344013198533",
    "title": "Independent Funeral Home & Cremation SEO With Calm 24/7 First-Call",
    "description": "Independent Funeral Home & Cremation SEO With Calm 24/7 First-Call. Step 1: Families comparing local cremation options at 2 AM need clear answers fast. Step 2: Honest local pricing FAQs, accurate GBP hours & warm immediate call support. Step 3: Protect generational community trust against corporate consolidators. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/funeral-home-cremation-seo-calm-first-call-intake-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/funeral-home-cremation-seo-calm-first-call-intake?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  },
  {
    "date": "2027-01-10",
    "pinNumber": 30,
    "slug": "commercial-refrigeration-fire-it-dispatch-b2b-seo",
    "boardId": "1053631344013198534",
    "title": "Commercial Refrigeration, Fire & IT Dispatch SEO: Win B2B Contracts",
    "description": "Commercial Refrigeration, Fire & IT Dispatch SEO: Win B2B Contracts. Step 1: Walk-in cooler failures or NFPA inspection deadlines won't wait for callbacks. Step 2: Dedicated commercial SLA pages, fleet/IT dispatch portals & 24/7 intake. Step 3: Replace one-off emergency calls with annual B2B maintenance contracts. Read the full step-by-step playbook on Lion Heart Advertising. #LocalSEO #AEO #AIVoice #SmallBusiness",
    "imageUrl": "https://lionheartadvertising.com/images/pins/commercial-refrigeration-fire-it-dispatch-b2b-seo-pin.jpg",
    "sourceUrl": "https://lionheartadvertising.com/blog/commercial-refrigeration-fire-it-dispatch-b2b-seo?utm_source=pinterest&utm_medium=social&utm_campaign=industry_pins_30"
  }
];

const InputSchema = z
  .object({
    id: z.string().nullable().optional(),
    pretty_date: z.string().nullable().optional(),
    pretty_time: z.string().nullable().optional(),
    date_year: z.union([z.string(), z.number()]).nullable().optional(),
    date_month: z.union([z.string(), z.number()]).nullable().optional(),
    date_day: z.union([z.string(), z.number()]).nullable().optional(),
    dryRun: z.boolean().nullable().optional(),
  })
  .loose();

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

const workflow = defineDurable({
  name: "lion-heart-27-day-industry-pinterest-autopilot",
  inputSchema: InputSchema,
  run: async (ctx, rawInput) => {
    const input = InputSchema.parse(rawInput ?? {});
    const dateKey = resolveDateKey(input);
    const row = PIN_CALENDAR.find((item) => item.date === dateKey);

    if (!row) {
      return {
        skipped: true,
        reason: "no-scheduled-industry-pin-for-date",
        dateKey,
      };
    }

    if (input.dryRun === true) {
      return {
        dryRun: true,
        dateKey,
        pinNumber: row.pinNumber,
        slug: row.slug,
        boardId: row.boardId,
        title: row.title,
        titleLength: row.title.length,
        descriptionLength: row.description.length,
        imageUrl: row.imageUrl,
        sourceUrl: row.sourceUrl,
      };
    }

    const pinResult = await ctx.step("create-industry-pinterest-pin", async () =>
      sdk.runAction({
        appKey: PINTEREST_APP_KEY,
        actionType: "write",
        actionKey: "create_pin",
        connection: PINTEREST_CONNECTION,
        inputs: {
          board_id: row.boardId,
          title: row.title.slice(0, 100),
          description: row.description.slice(0, 495),
          image_url: row.imageUrl,
          source_url: row.sourceUrl,
        },
      }),
    );

    return {
      published: true,
      dateKey,
      pinNumber: row.pinNumber,
      slug: row.slug,
      boardId: row.boardId,
      sourceUrl: row.sourceUrl,
      pin: pinResult.data[0] ?? null,
    };
  },
});

export default workflow;
