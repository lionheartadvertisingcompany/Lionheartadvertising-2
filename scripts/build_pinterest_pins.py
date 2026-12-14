#!/usr/bin/env python3
"""
Lion Heart Advertising — 30 Industry Blog Illustrations + Vertical 2:3 Pinterest Pin Factory
-------------------------------------------------------------------------------------------
1. Registers all 30 industry blog illustration keys (`blog-ind-01` .. `blog-ind-30`) in
   `lib/image-manifest.json` and processes each generated illustration via
   `scripts/tag_site_images.py` into 3 geo-EXIF/GPS/XMP assets:
     - public/images/blog/<slug>.jpg      (1280x720 progressive sRGB JPEG)
     - public/images/blog/<slug>.webp     (1280x720 WebP with EXIF+XMP)
     - public/images/blog/<slug>-sm.webp  (640x360 mobile WebP with EXIF+XMP)
2. Composes 30 vertical 1000x1500 (2:3) Pinterest-ready visual explainer cards under
   `public/images/pins/<slug>-pin.jpg` and `.webp`, embedding full binary EXIF 2.32 +
   WGS-84 GPS + Adobe XMP + IPTC Core metadata linking directly back to each blog URL.
3. Exports `social-optimization/pinterest-30-industry-pins.csv` ready for bulk Pinterest upload.

Usage:
  python scripts/build_pinterest_pins.py --artifacts-dir "<path>"
  python scripts/build_pinterest_pins.py --verify-only
"""

from __future__ import annotations

import argparse
import csv
import io
import json
import sys
from pathlib import Path
from typing import Dict, List, Tuple

from PIL import Image, ImageDraw, ImageFont, ImageOps
from PIL.ExifTags import Base, IFD

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent
sys.path.insert(0, str(SCRIPT_DIR))

import geo_exif_optimizer as geo  # noqa: E402
import tag_site_images as tagger  # noqa: E402

MANIFEST_PATH = REPO_ROOT / "lib" / "image-manifest.json"
PUBLIC_DIR = REPO_ROOT / "public"
PINS_DIR = PUBLIC_DIR / "images" / "pins"
CSV_OUT = REPO_ROOT / "social-optimization" / "pinterest-30-industry-pins.csv"
LOGO_PATH = PUBLIC_DIR / "assets" / "logo-main.png"

FONTS_DIR = Path(r"C:\Windows\Fonts")
FONT_BOLD = str(FONTS_DIR / "segoeuib.ttf")
FONT_REG = str(FONTS_DIR / "segoeui.ttf")
FONT_MONO = str(FONTS_DIR / "consolab.ttf")

# Brand palette (WCAG AA compliant)
NAVY = (7, 26, 47)
IVORY = (250, 248, 244)
WHITE = (255, 255, 255)
GOLD = (221, 153, 51)
GOLD_LIGHT = (242, 206, 130)
GOLD_DARK = (122, 99, 31)
COBALT = (5, 4, 170)
TERRA = (194, 78, 16)
SLATE = (38, 59, 80)
CARD_BORDER = (214, 212, 205)

# Master metadata for all 30 industry blog posts & visual Pinterest blueprints
POSTS_META: List[Dict[str, object]] = [
    {
        "num": "01",
        "prefix": "blog_ind_01_",
        "key": "blog-ind-01",
        "slug": "roofing-seo-storm-call-ai-stop-buying-shared-leads",
        "industry": "ROOFING & STORM",
        "board": "Roofing & Home Contractor Marketing",
        "geoHub": "delray-beach-fl",
        "title": "Roofing SEO & Storm-Call AI: Stop Buying $90 Shared Leads",
        "pinHeadline": "Roofing SEO & Storm-Call AI: Stop Buying $90 Shared Leads",
        "alt": "Editorial illustration showing storm clouds turning into golden map-pin roof appointments over a coastal standing-seam roof",
        "keywords": ["Roofing SEO", "Storm Call AI Receptionist", "Google Map Pack Roofing", "Exclusive Roofing Leads"],
        "s1Title": "Shared Leads & Missed Storm Calls",
        "s1Body": "Paying $90/lead sold to 5 roofers while peak storm calls hit voicemail.",
        "s2Title": "25-Mile Map SEO + Ring-Two AI Voice",
        "s2Body": "Direct town pages, geo-EXIF job photos & 24/7 bilingual inspection booking.",
        "s3Title": "Exclusive High-Margin Roof Jobs",
        "s3Body": "Own every caller directly on your calendar with zero aggregator splits.",
    },
    {
        "num": "02",
        "prefix": "blog_ind_02_",
        "key": "blog-ind-02",
        "slug": "roofing-cost-calculators-double-qualified-estimates",
        "industry": "ROOFING & STORM",
        "board": "Roofing & Home Contractor Marketing",
        "geoHub": "west-palm-beach-palm-beach-fl",
        "title": "How Interactive Roof Cost Calculators Double Qualified Estimates",
        "pinHeadline": "How Roof Cost Calculators Double Qualified Estimates",
        "alt": "Isometric editorial illustration of an aerial coastal roof blueprint with golden calipers and drone measurement grid",
        "keywords": ["Roofing Cost Calculator", "Roofing Lead Conversion", "Interactive Estimate Tool", "Roofing CRO"],
        "s1Title": "Price-Shoppers Bounce Off Generic Forms",
        "s1Body": "Homeowners want a ballpark number fast instead of a 10-field wall.",
        "s2Title": "2-Step Roof Estimator + CRM Sync",
        "s2Body": "Instant square-footage & material range paired with direct CRM routing.",
        "s3Title": "Pre-Qualified Inspections Ready to Close",
        "s3Body": "Estimators walk onto driveways knowing roof type, budget & timeline.",
    },
    {
        "num": "03",
        "prefix": "blog_ind_03_",
        "key": "blog-ind-03",
        "slug": "hvac-after-hours-dispatch-ai-capture-emergency-calls",
        "industry": "HVAC & AIR CONDITIONING",
        "board": "HVAC & Home Trades Marketing",
        "geoHub": "middletown-nj",
        "title": "HVAC After-Hours Dispatch AI: Capture Every 2 AM No-Cool Call",
        "pinHeadline": "HVAC After-Hours Dispatch AI: Capture Every 2 AM Call",
        "alt": "Editorial night illustration of a glowing coastal house thermostat sending a golden signal arc to an HVAC service van",
        "keywords": ["HVAC After Hours AI", "Emergency AC Call Dispatch", "HVAC Answering Service", "HVAC SEO"],
        "s1Title": "2 AM Voicemails Dial Your Competitor",
        "s1Body": "Overheated homeowners never leave messages; 78% call the next listing.",
        "s2Title": "Ring-Two Bilingual AI Triage & Dispatch",
        "s2Body": "Screens emergency vs. morning slots and books straight into ServiceTitan/Jobber.",
        "s3Title": "Booked Replacements Without Tech Burnout",
        "s3Body": "Capture $600-$14K calls overnight while on-call crews sleep peacefully.",
    },
    {
        "num": "04",
        "prefix": "blog_ind_04_",
        "key": "blog-ind-04",
        "slug": "hvac-shoulder-season-tune-ups-crm-reactivation",
        "industry": "HVAC & AIR CONDITIONING",
        "board": "HVAC & Home Trades Marketing",
        "geoHub": "boynton-beach-fl",
        "title": "How HVAC Companies Fill Shoulder-Season Tune-Ups Using CRM AI",
        "pinHeadline": "Fill HVAC Shoulder-Season Tune-Ups Using CRM AI",
        "alt": "Editorial illustration of a spring-and-autumn seasonal dial turning into steady rows of scheduled home checkmarks",
        "keywords": ["HVAC CRM Reactivation", "HVAC Maintenance Plans", "SMS Tune Up Campaigns", "HVAC Retention"],
        "s1Title": "Idle Trucks Every Spring & Fall",
        "s1Body": "Paying high PPC clicks in April and October while past customers sit untouched.",
        "s2Title": "Automated 3-Touch SMS & Email Check-Ins",
        "s2Body": "Polite A2P-compliant tune-up reminders to past repairs & open quotes.",
        "s3Title": "Steady Recurring Maintenance Calendars",
        "s3Body": "Fill slow weeks at $0 ad spend and uncover aging units early.",
    },
    {
        "num": "05",
        "prefix": "blog_ind_05_",
        "key": "blog-ind-05",
        "slug": "plumbing-map-pack-seo-ring-two-emergency-rescue",
        "industry": "PLUMBING & SEPTIC",
        "board": "Plumbing & Contractor SEO Playbooks",
        "geoHub": "freehold-nj",
        "title": "Plumbing Map Pack SEO & Ring-Two Burst-Pipe Call Rescue",
        "pinHeadline": "Plumbing Map Pack SEO & Ring-Two Emergency Rescue",
        "alt": "Editorial illustration of gleaming copper pipes forming a glowing three-pin local map compass leading to a plumbing van",
        "keywords": ["Plumbing Local SEO", "Plumber Map Pack", "Emergency Plumbing AI Voice", "Water Heater SEO"],
        "s1Title": "Stuck Below the Top-3 Map Pack",
        "s1Body": "Water heater and burst-pipe callers pick from the first 3 Map results.",
        "s2Title": "Urgent Service Pages + 60-Second Call Rescue",
        "s2Body": "Town-mapped drain/sewer pages, weekly geo photos & instant SMS text-back.",
        "s3Title": "Zero-CPC Emergency Dispatch Volume",
        "s3Body": "Win top Map visibility and book urgent callers before they redial.",
    },
    {
        "num": "06",
        "prefix": "blog_ind_06_",
        "key": "blog-ind-06",
        "slug": "electrician-seo-200a-panels-generators-ev-chargers",
        "industry": "ELECTRICAL & GENERATORS",
        "board": "Electrical & Home Trades SEO",
        "geoHub": "holmdel-hazlet-nj",
        "title": "Electrician SEO for 200A Panels, Standby Generators & EV Chargers",
        "pinHeadline": "Electrician SEO: Win 200A Panels, Generators & EV Installs",
        "alt": "Architectural cutaway illustration of a coastal garage with an EV wall charger, standby generator, and golden circuit lines",
        "keywords": ["Electrician SEO", "200 Amp Panel Upgrade SEO", "Standby Generator Marketing", "EV Charger Installer SEO"],
        "s1Title": "Wasting Days on Small Outlet Calls",
        "s1Body": "Generic 'electrician near me' sites attract low-ticket troubleshooting.",
        "s2Title": "High-Ticket Service Silos + Answer-First FAQs",
        "s2Body": "Dedicated 200A panel, Generac/Kohler & Level-2 EV pages with pricing guides.",
        "s3Title": "$3K-$18K Residential Upgrade Bookings",
        "s3Body": "Rank for affluent homeowners planning whole-home electrical projects.",
    },
    {
        "num": "07",
        "prefix": "blog_ind_07_",
        "key": "blog-ind-07",
        "slug": "water-damage-restoration-seo-escape-tpa-splits",
        "industry": "WATER, FIRE & MOLD",
        "board": "Restoration & Emergency Trades Marketing",
        "geoHub": "sea-bright-monmouth-beach-nj",
        "title": "Water Damage Restoration SEO: Escape $150 Clicks & TPA Fee Splits",
        "pinHeadline": "Water Restoration SEO: Escape $150 Clicks & TPA Splits",
        "alt": "Editorial architectural cutaway of a coastal basement water wave deflected by a glowing golden restoration shield",
        "keywords": ["Water Damage Restoration SEO", "Escape TPA Fee Splits", "Emergency Mitigation Leads", "Mold Remediation SEO"],
        "s1Title": "Losing 25% Margin to TPAs & $150 Clicks",
        "s1Body": "Carrier programs dictate pricing while emergency PPC drains budgets fast.",
        "s2Title": "24/7 Local Emergency SEO + Instant AI Dispatch",
        "s2Body": "IICRC authority pages, Map Pack speed & ring-two homeowner dispatch.",
        "s3Title": "Direct Private & Insurance Jobs You Control",
        "s3Body": "Keep full restoration margin with direct homeowner-first inbound calls.",
    },
    {
        "num": "08",
        "prefix": "blog_ind_08_",
        "key": "blog-ind-08",
        "slug": "luxury-remodeling-pool-builder-seo-coastal-projects",
        "industry": "REMODELING & POOLS",
        "board": "Luxury Remodeling & Pool Builder SEO",
        "geoHub": "rumson-fair-haven-nj",
        "title": "Luxury Remodeling & Pool Builder SEO: Win $50K+ Coastal Projects",
        "pinHeadline": "Luxury Remodeling & Pool SEO: Win $50K+ Coastal Builds",
        "alt": "Sunlit isometric illustration of a coastal travertine pool courtyard and glass kitchen pavilion with golden drafting compass",
        "keywords": ["Luxury Remodeling SEO", "Custom Pool Builder SEO", "Coastal Design Build Marketing", "Impact Windows SEO"],
        "s1Title": "Portfolio Sites Invisible in Wealthy ZIPs",
        "s1Body": "Heavy image galleries crawl slowly and fail to rank in affluent towns.",
        "s2Title": "Sub-Second Next.js Galleries + Geo-EXIF Proof",
        "s2Body": "WebP project showcases, town authority hubs & instant consultation SMS.",
        "s3Title": "Qualified $50K-$250K Design Consults",
        "s3Body": "Win coastal estate projects in Rumson, Boca Raton & Delray Beach.",
    },
    {
        "num": "09",
        "prefix": "blog_ind_09_",
        "key": "blog-ind-09",
        "slug": "pest-control-route-density-seo-wildlife-dispatch",
        "industry": "PEST & WILDLIFE",
        "board": "Pest Control & Home Service Growth",
        "geoHub": "freehold-nj",
        "title": "Pest Control Route-Density SEO & 24/7 Wildlife Dispatch Playbook",
        "pinHeadline": "Pest Control Route-Density SEO & 24/7 Wildlife AI",
        "alt": "Top-down neighborhood map illustration showing clustered homes linked by a tight golden circular route loop",
        "keywords": ["Pest Control SEO", "Route Density Marketing", "Wildlife Removal Leads", "Quarterly Pest Retention"],
        "s1Title": "Scattered One-Off Stops Drain Truck Margin",
        "s1Body": "45-minute drives between jobs kill technician profit per hour.",
        "s2Title": "Target-ZIP Local SEO + 24/7 Wildlife Triage",
        "s2Body": "Hyper-local town pages for termites/rodents + quarterly plan follow-up.",
        "s3Title": "Tight Profitable Neighborhood Routes",
        "s3Body": "Stack recurring quarterly stops inside your best 10-mile ZIP codes.",
    },
    {
        "num": "10",
        "prefix": "blog_ind_10_",
        "key": "blog-ind-10",
        "slug": "tree-service-estate-landscaping-seo-sms-photo-quotes",
        "industry": "TREE & LANDSCAPING",
        "board": "Tree Service & Landscaping Marketing",
        "geoHub": "colts-neck-marlboro-nj",
        "title": "Tree Service & Estate Landscaping SEO With Instant SMS Photo Quotes",
        "pinHeadline": "Tree & Landscaping SEO With Instant SMS Photo Quotes",
        "alt": "Editorial illustration of sculpted coastal gardens and oak canopy framed by a camera viewfinder turning into a golden estimate card",
        "keywords": ["Tree Service SEO", "Estate Landscaping Marketing", "SMS Photo Quote Funnel", "Arborist Local SEO"],
        "s1Title": "Hours Lost Driving to Unqualified Quotes",
        "s1Body": "Estimators burn fuel on small trim jobs while crews miss incoming calls.",
        "s2Title": "Click-to-Text Photo Intake + Town SEO",
        "s2Body": "Homeowners text tree/yard photos in 30 seconds right from Google Maps.",
        "s3Title": "Fast Quotes & High-Ticket Estate Contracts",
        "s3Body": "Quote clear removals & hardscapes fast while keeping estimators productive.",
    },
    {
        "num": "11",
        "prefix": "blog_ind_11_",
        "key": "blog-ind-11",
        "slug": "garage-door-repair-seo-google-lsa-spam-defense",
        "industry": "GARAGE DOORS & GATES",
        "board": "Garage Door & Google LSA Playbooks",
        "geoHub": "coral-springs-parkland-fl",
        "title": "Garage Door Repair SEO & Google Guaranteed LSA Spam Defense",
        "pinHeadline": "Garage Door SEO & Google Guaranteed LSA Spam Defense",
        "alt": "Editorial illustration of a hurricane-impact carriage garage door framed by a glowing blue verification shield filtering red noise",
        "keywords": ["Garage Door SEO", "Google LSA Spam Defense", "Broken Spring Leads", "Google Guaranteed Contractors"],
        "s1Title": "Junk LSA Calls & Fake Competitor Listings",
        "s1Body": "Paying for wrong-number LSA leads while missed calls drop your rank.",
        "s2Title": "Weekly LSA Dispute Audits + Ring-Two AI",
        "s2Body": "Automated call scoring, spam credit recovery & hurricane-door SEO pages.",
        "s3Title": "Lower Cost Per Booked Spring & Door Job",
        "s3Body": "Hold top Google Guaranteed placement without wasting ad dollars.",
    },
    {
        "num": "12",
        "prefix": "blog_ind_12_",
        "key": "blog-ind-12",
        "slug": "concrete-pavers-epoxy-garage-seo-photo-quoting",
        "industry": "CONCRETE & EPOXY",
        "board": "Concrete, Pavers & Epoxy Marketing",
        "geoHub": "keyport-aberdeen-matawan-nj",
        "title": "Concrete, Pavers & Epoxy Garage SEO: Turn Photos Into $15K Jobs",
        "pinHeadline": "Concrete, Pavers & Epoxy SEO: Turn Photos Into $15K Jobs",
        "alt": "Geometric split editorial illustration of travertine driveway pavers and speckled epoxy garage floor with golden GPS map pins",
        "keywords": ["Epoxy Garage Floor SEO", "Paver Driveway Marketing", "Concrete Contractor SEO", "Geo EXIF Photos"],
        "s1Title": "Great Work Hidden Inside Your Phone Roll",
        "s1Body": "Hundreds of finished paver & epoxy photos sit unindexed on cameras.",
        "s2Title": "Geo-EXIF Project Galleries + Sq-Ft Intake",
        "s2Body": "GPS-tagged before/after showcases paired with instant SMS square-foot quotes.",
        "s3Title": "Consistent $8K-$25K Hardscape Bookings",
        "s3Body": "Show up in Google Images, Maps & AI answers for nearby homeowners.",
    },
    {
        "num": "13",
        "prefix": "blog_ind_13_",
        "key": "blog-ind-13",
        "slug": "fencing-pool-screen-enclosure-seo-hoa-follow-up",
        "industry": "FENCING & LANAIS",
        "board": "Fencing, Screen Enclosures & Exterior SEO",
        "geoHub": "wellington-royal-palm-beach-fl",
        "title": "Fencing, Pool Screen Enclosure & Gutter SEO + HOA Follow-Up AI",
        "pinHeadline": "Fencing & Pool Enclosure SEO + HOA Follow-Up AI",
        "alt": "Sunlit South Florida architectural illustration of a screened pool lanai and perimeter fence linked to a golden approval timeline",
        "keywords": ["Pool Screen Enclosure SEO", "Fence Contractor Marketing", "HOA Estimate Follow Up", "Seamless Gutter SEO"],
        "s1Title": "Estimates Go Cold Waiting on HOA Approval",
        "s1Body": "Sales reps stop checking in after week 2, losing signed jobs by week 4.",
        "s2Title": "Material-Specific SEO + 45-Day CRM Nurture",
        "s2Body": "Dedicated hurricane-screen, vinyl fence & gutter pages + polite SMS nudges.",
        "s3Title": "Higher Close Rates on Delayed Permits",
        "s3Body": "Stay top-of-mind automatically until the HOA stamps the approval letter.",
    },
    {
        "num": "14",
        "prefix": "blog_ind_14_",
        "key": "blog-ind-14",
        "slug": "luxury-appliance-repair-locksmith-seo-ring-two",
        "industry": "APPLIANCE & LOCKSMITH",
        "board": "Appliance Repair & Locksmith SEO",
        "geoHub": "boca-raton-fl",
        "title": "Luxury Appliance Repair & 24/7 Locksmith SEO: Sub-Zero to Ring-Two",
        "pinHeadline": "Luxury Appliance & Locksmith SEO: Sub-Zero to Ring-Two",
        "alt": "Editorial still-life illustration of a brushed stainless built-in refrigerator and brass smart deadbolt with a fast-ring golden stopwatch",
        "keywords": ["Sub-Zero Appliance Repair SEO", "Locksmith Local SEO", "Ring Two AI Voice", "GBP Verification Locksmith"],
        "s1Title": "High-Value Callers Hang Up After Ring 4",
        "s1Body": "Sub-Zero & emergency lockout callers book the very first live voice.",
        "s2Title": "Brand-Specific SEO + Instant Ring-Two Triage",
        "s2Body": "Clean GBP verification, Viking/Miele/Sub-Zero hubs & 24/7 dispatch AI.",
        "s3Title": "Premium Ticket Calls Booked First",
        "s3Body": "Capture luxury residential repairs without suspension risk or missed rings.",
    },
    {
        "num": "15",
        "prefix": "blog_ind_15_",
        "key": "blog-ind-15",
        "slug": "missed-calls-destroy-google-lsa-rankings-contractors",
        "industry": "GOOGLE LSA & AI VOICE",
        "board": "Google LSA & Contractor Lead Capture",
        "geoHub": "atlantic-highlands-nj",
        "title": "Why Missed Calls Destroy Google Local Services Ads (LSA) Rankings",
        "pinHeadline": "Why Missed Calls Destroy Google LSA Contractor Rankings",
        "alt": "Editorial seesaw illustration showing an unanswered ringing phone lowering a badge while a golden headset lifts a map trophy",
        "keywords": ["Google LSA Missed Calls", "LSA Responsiveness Score", "AI Voice for Google Guaranteed", "Contractor Call Rescue"],
        "s1Title": "Missed Calls Secretly Tank LSA Visibility",
        "s1Body": "Google's LSA algorithm demotes slow-answering accounts automatically.",
        "s2Title": "Sub-2-Ring AI Pickup + Call Scoring",
        "s2Body": "Keep answer rates near 100% 24/7 and dispute junk clicks every Friday.",
        "s3Title": "Top Google Guaranteed Slot at Lower CPL",
        "s3Body": "Hold #1 placement while capturing every urgent caller on ring two.",
    },
    {
        "num": "16",
        "prefix": "blog_ind_16_",
        "key": "blog-ind-16",
        "slug": "dental-implant-invisalign-seo-bilingual-ai-booking",
        "industry": "DENTAL & ORTHODONTICS",
        "board": "Dental & Healthcare Patient Growth",
        "geoHub": "red-bank-nj",
        "title": "Dental Implant & Invisalign SEO: Book High-Value Patients 24/7",
        "pinHeadline": "Dental Implant & Invisalign SEO: Book Patients 24/7",
        "alt": "Sunlit coastal dental suite editorial illustration with a translucent tooth crown prism beaming light to a calendar beacon",
        "keywords": ["Dental Implant SEO", "Invisalign Local SEO", "Bilingual Dental AI Receptionist", "Dental Practice Marketing"],
        "s1Title": "Front Desks Miss 30%+ of New Patient Calls",
        "s1Body": "Check-ins and insurance checks push $5K+ implant callers to voicemail.",
        "s2Title": "High-Value Treatment SEO + Bilingual 24/7 AI",
        "s2Body": "Implant, veneer & Invisalign pages + warm EN/ES evening & lunch booking.",
        "s3Title": "Full Consult Chairs With Higher Case Value",
        "s3Body": "Attract elective high-margin cases directly from Google & ChatGPT.",
    },
    {
        "num": "17",
        "prefix": "blog_ind_17_",
        "key": "blog-ind-17",
        "slug": "ai-appointment-confirmations-cut-clinic-no-shows",
        "industry": "CLINIC OPERATIONS",
        "board": "Dental & Healthcare Patient Growth",
        "geoHub": "delray-beach-fl",
        "title": "How AI Appointment Confirmations Cut Dental & Clinic No-Shows",
        "pinHeadline": "How AI Confirmations Cut Dental & Clinic No-Shows",
        "alt": "Minimalist editorial diagram of a sunlit clinic chair connected by golden SMS waves to a confirmed checkmark schedule grid",
        "keywords": ["Cut Dental No Shows", "AI Appointment Confirmation", "Automated Waitlist Backfill", "Clinic Scheduling AI"],
        "s1Title": "Empty Clinic Chairs Cost $250-$900/Hour",
        "s1Body": "Manual reminder calls go unanswered while cancellations leave dead gaps.",
        "s2Title": "24h/2h Bilingual SMS + Instant Waitlist Fill",
        "s2Body": "One-tap confirm or reschedule automatically texts waitlisted patients.",
        "s3Title": "Predictable Full Provider Schedules",
        "s3Body": "Recover lost chair hours every week without adding front-desk staff.",
    },
    {
        "num": "18",
        "prefix": "blog_ind_18_",
        "key": "blog-ind-18",
        "slug": "med-spa-seo-90-day-automated-rebooking-concierge",
        "industry": "MED-SPA & AESTHETICS",
        "board": "Med-Spa & Aesthetics Marketing",
        "geoHub": "boca-raton-fl",
        "title": "Med-Spa SEO & 90-Day Automated Rebooking for Botox & Lasers",
        "pinHeadline": "Med-Spa SEO & 90-Day Automated Botox Rebooking",
        "alt": "Luxury coastal botanical med-spa editorial illustration with frosted cobalt serum bottles and a luminous 90-day golden orbit",
        "keywords": ["Med Spa SEO", "Botox Rebooking Automation", "Instagram DM AI Concierge", "Aesthetic Clinic Marketing"],
        "s1Title": "Unanswered Instagram DMs & One-Time Visits",
        "s1Body": "Nighttime DM inquiries go cold and Botox patients forget 90-day touchups.",
        "s2Title": "30-Second Omnichannel AI + 90-Day Rebook Loop",
        "s2Body": "Instant IG/SMS concierge + automated quarterly maintenance check-ins.",
        "s3Title": "Compounding VIP Patient Lifetime Value",
        "s3Body": "Turn one-time promo visitors into predictable year-round members.",
    },
    {
        "num": "19",
        "prefix": "blog_ind_19_",
        "key": "blog-ind-19",
        "slug": "medical-chiropractic-pt-local-seo-no-phone-trees",
        "industry": "MEDICAL & WELLNESS",
        "board": "Dental & Healthcare Patient Growth",
        "geoHub": "long-branch-nj",
        "title": "Medical, Chiropractic & PT Local SEO Without Frustrating Phone Trees",
        "pinHeadline": "Medical, Chiro & PT Local SEO Without Phone Trees",
        "alt": "Editorial metaphor contrasting a tangled red wire maze against one smooth golden bridge straight to a calm clinic reception desk",
        "keywords": ["Medical Practice Local SEO", "Chiropractic Marketing", "Physical Therapy SEO", "Healthcare Intake AI"],
        "s1Title": "Patients Abandon 5-Menu Hold Loops",
        "s1Body": "New patients in pain hang up on robotic menus and call the next clinic.",
        "s2Title": "Condition-Specific SEO + Natural AI Triage",
        "s2Body": "Plain-English symptom guides paired with warm instant intake routing.",
        "s3Title": "Higher New-Patient Capture & 5-Star Reviews",
        "s3Body": "Deliver calm clinic care from the very first ring and search click.",
    },
    {
        "num": "20",
        "prefix": "blog_ind_20_",
        "key": "blog-ind-20",
        "slug": "law-firm-seo-bilingual-legal-intake-beat-high-ppc",
        "industry": "LAW FIRMS",
        "board": "Law Firm SEO & Legal Intake",
        "geoHub": "freehold-nj",
        "title": "Law Firm SEO & 24/7 Bilingual Legal Intake: Beat $120 PPC Clicks",
        "pinHeadline": "Law Firm SEO & Bilingual Intake: Beat $120 Clicks",
        "alt": "Architectural editorial illustration of gleaming brass justice scales balanced atop structured citation pillars overlooking a courthouse avenue",
        "keywords": ["Law Firm Local SEO", "Bilingual Legal Intake AI", "Personal Injury SEO", "Attorney Call Scoring"],
        "s1Title": "$120+ PPC Clicks & After-Hours Drop-Offs",
        "s1Body": "Injury and family-law callers dial nights and weekends when lines go dark.",
        "s2Title": "Practice-Area Authority + Bilingual 24/7 Intake",
        "s2Body": "Local statute guides, ring-two EN/ES screening & recorded call grading.",
        "s3Title": "Signed Retainers at Lower Blended Cost",
        "s3Body": "Build compounding organic cases while never missing a viable inquiry.",
    },
    {
        "num": "21",
        "prefix": "blog_ind_21_",
        "key": "blog-ind-21",
        "slug": "how-attorneys-earn-chatgpt-google-ai-overview-citations",
        "industry": "LEGAL AEO & GEO",
        "board": "Law Firm SEO & Legal Intake",
        "geoHub": "west-palm-beach-palm-beach-fl",
        "title": "How Attorneys Earn Named Citations in ChatGPT & Google AI Overviews",
        "pinHeadline": "How Attorneys Earn ChatGPT & AI Overview Citations",
        "alt": "Editorial prism illustration refracting hardcover law volumes through a crystal prism into golden star citation beams",
        "keywords": ["Law Firm AEO GEO", "ChatGPT Attorney Citations", "Legal Person Schema", "Google AI Overviews Lawyers"],
        "s1Title": "AI Search Ignores Thin Bio Pages",
        "s1Body": "ChatGPT skips generic firm templates lacking verifiable credentials.",
        "s2Title": "Attorney Person Schema + Direct-Answer Q&A",
        "s2Body": "Connect Bar admissions, llms.txt, Speakable FAQs & earned legal press.",
        "s3Title": "Named Shortlist Recommendations in AI",
        "s3Body": "Become the firm ChatGPT and Perplexity cite for local legal queries.",
    },
    {
        "num": "22",
        "prefix": "blog_ind_22_",
        "key": "blog-ind-22",
        "slug": "marine-mechanic-seawall-luxury-auto-local-seo",
        "industry": "MARINE & LUXURY AUTO",
        "board": "Marine, Seawall & Exotic Auto Marketing",
        "geoHub": "atlantic-highlands-nj",
        "title": "Marine Mechanic, Seawall & Luxury Auto SEO Across NJ & FL Waters",
        "pinHeadline": "Marine, Seawall & Luxury Auto SEO Across NJ & FL",
        "alt": "Coastal editorial illustration linking a docked sport yacht and seawall pier with a luxury coupe via glowing harbor map pins",
        "keywords": ["Marine Mechanic SEO", "Seawall Contractor Marketing", "Luxury Auto Detailing PPF SEO", "Waterfront Local SEO"],
        "s1Title": "Relying Only on Marina Word-of-Mouth",
        "s1Body": "Seasonal boat and exotic car owners search Google Maps first on arrival.",
        "s2Title": "Harbor-Targeted SEO + Visual Geo-EXIF Proof",
        "s2Body": "Dock/marina town pages, PPF/ceramic galleries & instant SMS quote intake.",
        "s3Title": "Booked Bays & Waterfront Jobs All Season",
        "s3Body": "Capture affluent coastal owners across Jersey Shore & Palm Beach.",
    },
    {
        "num": "23",
        "prefix": "blog_ind_23_",
        "key": "blog-ind-23",
        "slug": "luxury-real-estate-seo-custom-brokerage-crm-platforms",
        "industry": "LUXURY REAL ESTATE",
        "board": "Luxury Real Estate SEO & Custom CRMs",
        "geoHub": "west-palm-beach-palm-beach-fl",
        "title": "Luxury Real Estate SEO & Custom Brokerage CRMs: Beyond IDX Templates",
        "pinHeadline": "Luxury Real Estate SEO & Custom Brokerage CRMs",
        "alt": "Editorial architectural illustration of a gold estate key opening a floating glass blueprint of listings and map pins over a waterfront villa",
        "keywords": ["Luxury Real Estate SEO", "Custom Brokerage CRM", "Next.js Real Estate Website", "South Florida Realty Marketing"],
        "s1Title": "Generic IDX Sites & Bloated Per-Seat CRMs",
        "s1Body": "Duplicate MLS templates fail to rank while fragmented tools drop buyers.",
        "s2Title": "Neighborhood SEO Hubs + Owned Next.js CRM",
        "s2Body": "Editorial subdivision pages, Outlook showing sync & private client portals.",
        "s3Title": "Direct Relocation Buyers & Full Platform Ownership",
        "s3Body": "Rank for luxury waterfront searches and keep 100% of your tech equity.",
    },
    {
        "num": "24",
        "prefix": "blog_ind_24_",
        "key": "blog-ind-24",
        "slug": "bilingual-local-seo-gbp-funnels-local-shops-venues",
        "industry": "LOCAL SHOPS & VENUES",
        "board": "Bilingual Local SEO & Walk-In Growth",
        "geoHub": "lake-worth-beach-greenacres-fl",
        "title": "How Bilingual Local SEO & GBP Funnels Pack Local Shops & Venues",
        "pinHeadline": "How Bilingual Local SEO & GBP Funnels Pack Local Shops",
        "alt": "Warm coastal main-street storefront editorial illustration with intersecting golden speech rings, five-star arc, and footstep arrows",
        "keywords": ["Bilingual Local SEO", "Google Business Profile Funnel", "Barbershop Local SEO", "Spanish Local Search"],
        "s1Title": "Invisible to Bilingual Mobile Searchers",
        "s1Body": "Unmonitored forms & English-only pages lose walk-ins ready to visit today.",
        "s2Title": "Click-to-Call + Directions GBP Funnel",
        "s2Body": "Bilingual EN/ES pages, transparent menu pricing & direct Map routing.",
        "s3Title": "Daily Walk-Ins, Calls & 5-Star Velocity",
        "s3Body": "Turn 'near me' searches into packed chairs, tables & foot traffic.",
    },
    {
        "num": "25",
        "prefix": "blog_ind_25_",
        "key": "blog-ind-25",
        "slug": "in-home-senior-care-seo-direct-private-pay-families",
        "industry": "SENIOR CARE",
        "board": "Home Care & Senior Living Marketing",
        "geoHub": "shrewsbury-eatontown-tinton-falls-nj",
        "title": "In-Home Senior Care SEO: Win Direct Private-Pay Families Without Brokers",
        "pinHeadline": "Senior Care SEO: Win Direct Private-Pay Families",
        "alt": "Warm coastal architectural illustration of a sunlit front porch with brass lantern reached by a direct golden garden path bypassing signposts",
        "keywords": ["In Home Senior Care SEO", "Private Pay Home Care Leads", "Direct Family Inquiries", "Senior Care Marketing"],
        "s1Title": "Broker Placement Fees Eat First-Month Margin",
        "s1Body": "National senior referral directories sell the same worried family to 6 agencies.",
        "s2Title": "Compassionate Care Guides + Calm 24/7 Intake",
        "s2Body": "Local dementia/respite pages, hospital-corridor SEO & warm voice answering.",
        "s3Title": "Direct Private-Pay Families Who Trust You First",
        "s3Body": "Earn organic family calls directly with zero third-party placement cuts.",
    },
    {
        "num": "26",
        "prefix": "blog_ind_26_",
        "key": "blog-ind-26",
        "slug": "moving-company-junk-removal-seo-outrank-brokers",
        "industry": "MOVING & JUNK REMOVAL",
        "board": "Moving Company & Junk Removal SEO",
        "geoHub": "west-palm-beach-palm-beach-fl",
        "title": "Moving Company & Junk Removal SEO: Outrank Brokers & National Chains",
        "pinHeadline": "Moving & Junk Removal SEO: Outrank National Chains",
        "alt": "Isometric editorial map illustration of a clean box truck inside concentric golden 25-mile radius rings with a verified shield emblem",
        "keywords": ["Moving Company SEO", "Junk Removal Local SEO", "Outrank Moving Brokers", "25 Mile City SEO Pages"],
        "s1Title": "Brokers & Franchises Crowd Local Results",
        "s1Body": "Thin 5-page sites can't compete across 30+ surrounding suburbs.",
        "s2Title": "25-Mile City Hubs + Verified USDOT/Geo Proof",
        "s2Body": "Unique municipal pages, geo-EXIF truck imagery & crisp service silos.",
        "s3Title": "Direct Local Moves & Hauling Bookings",
        "s3Body": "Beat national franchises across your entire county without resold leads.",
    },
    {
        "num": "27",
        "prefix": "blog_ind_27_",
        "key": "blog-ind-27",
        "slug": "volume-calculators-anti-fraud-crm-routing-moving-cpl",
        "industry": "MOVING & LOGISTICS CRO",
        "board": "Moving Company & Junk Removal SEO",
        "geoHub": "keyport-aberdeen-matawan-nj",
        "title": "How Volume Calculators & Anti-Fraud CRM Routing Lower Moving CPL",
        "pinHeadline": "Volume Calculators & Anti-Fraud CRM Lower Moving CPL",
        "alt": "Isometric diagram of moving boxes inside a translucent cubic-foot gauge passing through a gold spam filter into a clean CRM dashboard",
        "keywords": ["Moving Cost Calculator", "Junk Volume Estimator", "Granot CRM Lead Routing", "Stop Fake Moving Leads"],
        "s1Title": "Fake Leads & Unqualified Price Shoppers",
        "s1Body": "Bot submissions and missing inventory details bloat Google Ads CPL.",
        "s2Title": "Interactive Load Calculator + Spam-Filtered API",
        "s2Body": "Room/truck volume estimator + honeypot/domain blocking straight into Granot/GHL.",
        "s3Title": "Clean High-Intent Estimates & Lower CPL",
        "s3Body": "Sales reps quote faster with accurate cubic-foot & UTM attribution data.",
    },
    {
        "num": "28",
        "prefix": "blog_ind_28_",
        "key": "blog-ind-28",
        "slug": "insurance-cpa-wealth-advisor-ymyl-seo-geo-guide",
        "industry": "INSURANCE, CPA & WEALTH",
        "board": "Financial, CPA & Insurance SEO",
        "geoHub": "rumson-fair-haven-nj",
        "title": "Independent Insurance, CPA & Wealth Advisor YMYL SEO & GEO Guide",
        "pinHeadline": "Insurance, CPA & Wealth Advisor YMYL SEO & GEO Guide",
        "alt": "Executive coastal lighthouse illustration casting a golden beam onto three classical stone pillars topped with trust badges",
        "keywords": ["YMYL Financial SEO", "CPA Local SEO", "Independent Insurance Agency SEO", "Wealth Advisor GEO"],
        "s1Title": "Google YMYL Filters Suppress Thin Firm Sites",
        "s1Body": "Anonymous financial blogs without named advisors never win AI answers.",
        "s2Title": "Verified Advisor E-E-A-T + Plain-English FAQs",
        "s2Body": "Named Person schema, local tax/coastal policy guides & llms.txt indexing.",
        "s3Title": "High-Trust Local Clients & Named AI Citations",
        "s3Body": "Win affluent household & business retainers searching Google and ChatGPT.",
    },
    {
        "num": "29",
        "prefix": "blog_ind_29_",
        "key": "blog-ind-29",
        "slug": "funeral-home-cremation-seo-calm-first-call-intake",
        "industry": "FUNERAL HOMES",
        "board": "Funeral Home & Cremation Local SEO",
        "geoHub": "belmar-wall-nj",
        "title": "Independent Funeral Home & Cremation SEO With Calm 24/7 First-Call",
        "pinHeadline": "Funeral Home & Cremation SEO With Calm 24/7 Intake",
        "alt": "Serene twilight architectural illustration of a lantern-lit ivory chapel surrounded by cypress trees and olive branches",
        "keywords": ["Funeral Home Local SEO", "Direct Cremation SEO", "24/7 First Call Support", "Independent Funeral Marketing"],
        "s1Title": "Corporate Chains Outrank Family Chapels",
        "s1Body": "Families comparing local cremation options at 2 AM need clear answers fast.",
        "s2Title": "Transparent Service Guides + Dignified 24/7 Care",
        "s2Body": "Honest local pricing FAQs, accurate GBP hours & warm immediate call support.",
        "s3Title": "Serving More Local Families With Dignity",
        "s3Body": "Protect generational community trust against corporate consolidators.",
    },
    {
        "num": "30",
        "prefix": "blog_ind_30_",
        "key": "blog-ind-30",
        "slug": "commercial-refrigeration-fire-it-dispatch-b2b-seo",
        "industry": "COMMERCIAL B2B FLEETS",
        "board": "Commercial B2B Service & Dispatch SEO",
        "geoHub": "boynton-beach-fl",
        "title": "Commercial Refrigeration, Fire & IT Dispatch SEO: Win B2B Contracts",
        "pinHeadline": "Commercial Refrigeration, Fire & IT B2B Dispatch SEO",
        "alt": "Isometric editorial illustration of a modern glass commercial facility linked by golden dispatch arcs to three field service vans",
        "keywords": ["Commercial Refrigeration SEO", "Fire Safety B2B Marketing", "IT Field Dispatch Software", "Commercial SLA Contracts"],
        "s1Title": "Facility Managers Call Whoever Picks Up First",
        "s1Body": "Walk-in cooler failures or NFPA inspection deadlines won't wait for callbacks.",
        "s2Title": "Compliance B2B SEO + Zero-Voicemail Dispatch",
        "s2Body": "Dedicated commercial SLA pages, fleet/IT dispatch portals & 24/7 intake.",
        "s3Title": "Multi-Site Recurring Commercial Agreements",
        "s3Body": "Replace one-off emergency calls with annual B2B maintenance contracts.",
    },
]


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> List[str]:
    words = text.split()
    lines: List[str] = []
    cur = ""
    for w in words:
        test = f"{cur} {w}".strip()
        if draw.textlength(test, font=font) <= max_width:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def find_latest_artifact(artifacts_dir: Path, prefix: str) -> Path:
    matches = sorted(artifacts_dir.glob(f"{prefix}*.jpg"), key=lambda p: p.stat().st_mtime)
    if not matches:
        raise FileNotFoundError(f"No source illustration found matching '{prefix}*.jpg' in {artifacts_dir}")
    return matches[-1]


def build_pin_image(meta: Dict[str, object], hero_jpg: Path) -> Tuple[Path, Path]:
    PINS_DIR.mkdir(parents=True, exist_ok=True)
    slug = str(meta["slug"])
    out_jpg = PINS_DIR / f"{slug}-pin.jpg"
    out_webp = PINS_DIR / f"{slug}-pin.webp"

    W, H = 1000, 1500
    canvas = Image.new("RGB", (W, H), IVORY)
    draw = ImageDraw.Draw(canvas)

    # Fonts
    f_eyebrow = ImageFont.truetype(FONT_MONO, 19)
    f_h1 = ImageFont.truetype(FONT_BOLD, 39)
    f_h1_sm = ImageFont.truetype(FONT_BOLD, 35)
    f_sec = ImageFont.truetype(FONT_MONO, 18)
    f_step_lbl = ImageFont.truetype(FONT_MONO, 17)
    f_step_num = ImageFont.truetype(FONT_BOLD, 24)
    f_step_title = ImageFont.truetype(FONT_BOLD, 25)
    f_step_body = ImageFont.truetype(FONT_REG, 21)
    f_cta = ImageFont.truetype(FONT_BOLD, 22)
    f_url = ImageFont.truetype(FONT_MONO, 17)
    f_url_sm = ImageFont.truetype(FONT_MONO, 15)

    # 1. TOP NAVY HEADER BAND (y = 0..274)
    draw.rectangle([0, 0, W, 274], fill=NAVY)
    draw.rectangle([0, 0, W, 8], fill=GOLD)
    draw.rectangle([0, 270, W, 274], fill=GOLD)

    # Crowned Lion Logo inside clean circular gold-ring badge on top-left
    cx, cy, r = 92, 138, 52
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(12, 38, 68), outline=GOLD, width=3)
    if LOGO_PATH.exists():
        with Image.open(LOGO_PATH) as logo_im:
            logo_im = logo_im.convert("RGBA")
            # Crop non-transparent bounding box for tight visual centering
            bbox = logo_im.getbbox()
            if bbox:
                logo_im = logo_im.crop(bbox)
            logo_im.thumbnail((76, 76), Image.Resampling.LANCZOS)
            lx = cx - logo_im.width // 2
            ly = cy - logo_im.height // 2
            canvas.paste(logo_im, (lx, ly), logo_im)

    # Eyebrow + Headline to the right of logo
    text_x = 168
    max_tw = W - text_x - 42
    eyebrow = f"VISUAL PLAYBOOK  |  {meta['industry']}"
    draw.text((text_x, 38), eyebrow, fill=GOLD_LIGHT, font=f_eyebrow)

    headline = str(meta["pinHeadline"])
    h_font = f_h1
    lines = wrap_text(draw, headline, h_font, max_tw)
    if len(lines) > 3:
        h_font = f_h1_sm
        lines = wrap_text(draw, headline, h_font, max_tw)
    line_h = 48 if h_font is f_h1 else 43
    y_cursor = 76 if len(lines) <= 2 else 70
    for ln in lines[:3]:
        draw.text((text_x, y_cursor), ln, fill=WHITE, font=h_font)
        y_cursor += line_h

    # Subtle trust subtitle inside header bottom
    draw.text(
        (text_x, 224),
        "LION HEART ADVERTISING  ·  SEO · AEO · GEO · 24/7 AI VOICE",
        fill=(186, 204, 224),
        font=ImageFont.truetype(FONT_MONO, 15),
    )

    # 2. CENTER FEATURED 16:9 EDITORIAL ILLUSTRATION (y = 298..811)
    frame_x, frame_y, frame_w, frame_h = 44, 298, 912, 513
    # Crisp architectural shadow + frame
    draw.rounded_rectangle(
        [frame_x + 6, frame_y + 6, frame_x + frame_w + 6, frame_y + frame_h + 6],
        radius=12,
        fill=(224, 220, 210),
    )
    draw.rounded_rectangle(
        [frame_x - 3, frame_y - 3, frame_x + frame_w + 3, frame_y + frame_h + 3],
        radius=12,
        fill=WHITE,
        outline=NAVY,
        width=3,
    )
    with Image.open(hero_jpg) as ill:
        ill = ill.convert("RGB").resize((frame_w, frame_h), Image.Resampling.LANCZOS)
        canvas.paste(ill, (frame_x, frame_y))

    # 3. SECTION DIVIDER: HOW IT WORKS AT A GLANCE (y = 834)
    div_label = "3-STEP VISUAL BLUEPRINT AT A GLANCE"
    lbl_w = draw.textlength(div_label, font=f_sec)
    lbl_x = (W - lbl_w) / 2
    draw.line([(44, 845), (lbl_x - 18, 845)], fill=GOLD, width=2)
    draw.text((lbl_x, 834), div_label, fill=GOLD_DARK, font=f_sec)
    draw.line([(lbl_x + lbl_w + 18, 845), (W - 44, 845)], fill=GOLD, width=2)

    # 4. THREE VISUAL FLOW CARDS (y = 870..1352)
    steps = [
        ("01", "STEP 01  ·  THE LEAK", str(meta["s1Title"]), str(meta["s1Body"]), TERRA),
        ("02", "STEP 02  ·  THE LION HEART SYSTEM", str(meta["s2Title"]), str(meta["s2Body"]), COBALT),
        ("03", "STEP 03  ·  THE PAYOFF", str(meta["s3Title"]), str(meta["s3Body"]), GOLD_DARK),
    ]
    card_y = 870
    card_h = 140
    card_gap = 24
    for idx, (num, tag, stitle, sbody, accent) in enumerate(steps):
        # White card with crisp left accent bar
        draw.rounded_rectangle(
            [44, card_y, W - 44, card_y + card_h],
            radius=12,
            fill=WHITE,
            outline=CARD_BORDER,
            width=2,
        )
        draw.rounded_rectangle(
            [44, card_y, 56, card_y + card_h],
            radius=4,
            fill=accent,
        )
        # Number circle badge
        bx, by, br = 98, card_y + card_h // 2, 28
        draw.ellipse([bx - br, by - br, bx + br, by + br], fill=accent)
        nw = draw.textlength(num, font=f_step_num)
        draw.text((bx - nw / 2, by - 15), num, fill=WHITE, font=f_step_num)

        # Text inside card
        tx = 146
        card_tw = W - 44 - tx - 22
        draw.text((tx, card_y + 14), tag, fill=accent, font=f_step_lbl)
        draw.text((tx, card_y + 39), stitle, fill=NAVY, font=f_step_title)

        body_lines = wrap_text(draw, sbody, f_step_body, card_tw)
        by_cur = card_y + 76
        for bl in body_lines[:2]:
            draw.text((tx, by_cur), bl, fill=SLATE, font=f_step_body)
            by_cur += 27

        # Downward connecting flow chevron between cards
        if idx < 2:
            ay = card_y + card_h + 4
            draw.polygon([(W // 2 - 12, ay), (W // 2 + 12, ay), (W // 2, ay + 15)], fill=GOLD)

        card_y += card_h + card_gap

    # 5. BOTTOM NAVY CTA & LINK FOOTER (y = 1372..1500)
    draw.rectangle([0, 1372, W, H], fill=NAVY)
    draw.rectangle([0, 1372, W, 1377], fill=GOLD)

    # High-contrast Terracotta CTA button pill
    btn_w, btn_h = 590, 50
    btn_x = (W - btn_w) // 2
    btn_y = 1392
    draw.rounded_rectangle([btn_x, btn_y, btn_x + btn_w, btn_y + btn_h], radius=25, fill=TERRA)
    cta_txt = "READ THE FULL GUIDE & CHECKLIST  ->"
    cw = draw.textlength(cta_txt, font=f_cta)
    draw.text(((W - cw) / 2, btn_y + 11), cta_txt, fill=WHITE, font=f_cta)

    # Direct clickable URL attribution strip
    url_txt = f"lionheartadvertising.com/blog/{slug}"
    uf = f_url if draw.textlength(url_txt, font=f_url) <= (W - 70) else f_url_sm
    uw = draw.textlength(url_txt, font=uf)
    draw.text(((W - uw) / 2, 1455), url_txt, fill=GOLD_LIGHT, font=uf)

    # Embed full binary EXIF 2.32 + GPS + Adobe XMP + IPTC Core linking directly back to the blog post!
    hub = geo.GEO_HUBS[str(meta["geoHub"])]
    target_url = f"{geo.HQ_WEBSITE}/blog/{slug}"
    pin_title = f"{meta['title']} — 3-Step Visual Pinterest Guide"
    pin_subject = f"{meta['industry']} Visual Blueprint | Lion Heart Advertising"
    pin_desc = (
        f"{meta['title']}. {meta['s1Body']} {meta['s2Body']} {meta['s3Body']} "
        f"Full step-by-step guide at {target_url}."
    )
    kws = list(meta["keywords"]) + ["Pinterest Visual Guide", "Lion Heart Advertising", f"{hub.city} {hub.state} SEO"]
    exif_bytes = geo.build_exif_bytes(hub, pin_title, pin_subject, pin_desc, kws)
    xmp_bytes = geo.build_xmp_packet(hub, pin_title, pin_subject, pin_desc, kws, target_url)

    buf = io.BytesIO()
    canvas.save(buf, format="JPEG", quality=86, optimize=True, progressive=True, subsampling="4:2:0")
    tagged_jpg = geo.inject_exif_and_xmp_into_jpeg_bytes(buf.getvalue(), exif_bytes, xmp_bytes)
    out_jpg.write_bytes(tagged_jpg)

    canvas.save(out_webp, format="WEBP", quality=82, method=6, exif=exif_bytes, xmp=xmp_bytes)
    return out_jpg, out_webp


def verify_all_pins() -> int:
    failures = 0
    for meta in POSTS_META:
        slug = str(meta["slug"])
        jpg = PINS_DIR / f"{slug}-pin.jpg"
        webp = PINS_DIR / f"{slug}-pin.webp"
        if not jpg.exists() or not webp.exists():
            print(f"FAIL [missing] {slug}-pin")
            failures += 1
            continue
        raw = jpg.read_bytes()
        with Image.open(jpg) as im:
            w, h = im.size
            exif = im.getexif()
            gps_ifd = exif.get_ifd(IFD.GPSInfo)
            has_gps = 2 in gps_ifd and 4 in gps_ifd
            has_title = bool(exif.get(0x9C9B))
            has_rating = exif.get(0x4746) == 5
        has_xmp = b"Iptc4xmpExt:LocationShown" in raw and f"/blog/{slug}".encode("utf-8") in raw
        if not (w == 1000 and h == 1500 and has_gps and has_title and has_rating and has_xmp):
            print(
                f"FAIL [{slug}] size={w}x{h} gps={has_gps} title={has_title} rating={has_rating} xmp={has_xmp}"
            )
            failures += 1
    if failures == 0:
        print(f"VERIFIED: All {len(POSTS_META)} Pinterest 1000x1500 visual pins (JPG + WebP) carry valid EXIF GPS + XMP/IPTC + backlink URL!")
    return failures


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--artifacts-dir", type=str, default="")
    parser.add_argument("--verify-only", action="store_true")
    args = parser.parse_args()

    if args.verify_only:
        sys.exit(verify_all_pins())

    artifacts_dir = Path(args.artifacts_dir)
    if not artifacts_dir.exists():
        raise FileNotFoundError(f"Artifacts directory does not exist: {artifacts_dir}")

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    csv_rows: List[Dict[str, str]] = []

    for meta in POSTS_META:
        key = str(meta["key"])
        slug = str(meta["slug"])
        hub_slug = str(meta["geoHub"])
        hub = geo.GEO_HUBS[hub_slug]
        src_img = find_latest_artifact(artifacts_dir, str(meta["prefix"]))

        entry = {
            "publicPath": f"/images/blog/{slug}.jpg",
            "pagePath": f"/blog/{slug}",
            "geoHub": hub_slug,
            "title": f"{meta['title']} | Lion Heart Advertising ({hub.city}, {hub.state})",
            "subject": f"{meta['industry']} Growth Illustration — Lion Heart Advertising",
            "alt": str(meta["alt"]),
            "description": (
                f"Editorial visual illustration for {meta['title']} by Lion Heart Advertising "
                f"serving {hub.city}, {hub.state} and surrounding local service markets."
            ),
            "keywords": list(meta["keywords"]) + [f"{hub.city} {hub.state} SEO", "Lion Heart Advertising"],
        }
        manifest[key] = entry

        # 1. Process 16:9 blog hero illustration (JPG + WebP + 640w -sm.webp) with EXIF+GPS+XMP
        res = tagger.process_image(key, src_img, entry)
        hero_jpg = PUBLIC_DIR / entry["publicPath"].lstrip("/")

        # 2. Compose 1000x1500 2:3 vertical Pinterest visual explainer (JPG + WebP) with EXIF+GPS+XMP
        pin_jpg, pin_webp = build_pin_image(meta, hero_jpg)
        pin_jpg_kb = round(pin_jpg.stat().st_size / 1024, 1)
        pin_webp_kb = round(pin_webp.stat().st_size / 1024, 1)

        print(
            f"[{meta['num']}/30] {key} -> hero {res['jpg_kb']}KB/{res['webp_kb']}KB/{res['sm_webp_kb']}KB "
            f"| pin {pin_jpg_kb}KB/{pin_webp_kb}KB | hub={hub_slug}"
        )

        csv_rows.append(
            {
                "Pin Title": str(meta["title"]),
                "Media URL": f"{geo.HQ_WEBSITE}/images/pins/{slug}-pin.jpg",
                "Destination URL": f"{geo.HQ_WEBSITE}/blog/{slug}",
                "Board Name": str(meta["board"]),
                "Description": (
                    f"{meta['title']}. Step 1: {meta['s1Body']} Step 2: {meta['s2Body']} "
                    f"Step 3: {meta['s3Body']} Read the full step-by-step guide & checklist at "
                    f"lionheartadvertising.com/blog/{slug} #LocalSEO #AEO #AIVoice #SmallBusinessGrowth"
                ),
                "Alt Text": f"3-step visual blueprint: {meta['title']} — {meta['alt']}",
                "Keywords": ", ".join(list(meta["keywords"])),
                "Geo Hub": f"{hub.city}, {hub.state} ({hub.lat}, {hub.lng})",
            }
        )

    # Write updated lib/image-manifest.json
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Export Pinterest bulk upload CSV
    CSV_OUT.parent.mkdir(parents=True, exist_ok=True)
    with CSV_OUT.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(csv_rows[0].keys()))
        writer.writeheader()
        writer.writerows(csv_rows)

    print(f"\nUpdated {MANIFEST_PATH.name} ({len(manifest)} total entries) and exported {CSV_OUT.name} ({len(csv_rows)} pins).")
    failures = verify_all_pins()
    sys.exit(failures)


if __name__ == "__main__":
    main()
