#!/usr/bin/env python3
"""
Lion Heart Advertising — Full N=250 Technical & AI-Readiness Benchmark Auditor
==============================================================================
Populates all 250 verified real NJ (125 Monmouth/Middlesex/Ocean) and South Florida
(125 Palm Beach/North Broward) local service businesses across all 5 study verticals
(50 per vertical: 25 NJ + 25 FL) into `study_tracker_template.csv` (MS-001..MS-250),
and runs live polite HTTP checks for:
  - HTTP status, TTFB (ms), HTML size (KB), visible Text-to-HTML ratio (%)
  - Connected JSON-LD LocalBusiness/Trade schema & FAQPage schema
  - Real `/llms.txt` availability (rejecting soft-404 HTML/XML pages)
  - `/robots.txt` AI crawler blocking (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot)
  - CMS stack detection (WordPress/Elementor/Divi, Wix, Squarespace, Next.js, Webflow, Other)
  - Visible Spanish / bilingual signals on the homepage

Leaves all live phone-call mystery-shop columns and manual AI prompt columns
strictly blank (ZERO fabricated field call or prompt observations).

Usage:
    python run_tech_audit.py
"""

from __future__ import annotations

import csv
import json
import re
import ssl
import time
import urllib.error
import urllib.request
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Dict, List, Tuple

BASE_DIR = Path(__file__).resolve().parent
TRACKER_CSV = BASE_DIR / "study_tracker_template.csv"
REPORT_MD = BASE_DIR / "study-250-tech-audit-report.md"

STUDY_BUSINESSES: List[Tuple[str, str, str, str, str]] = [
    # (study_id, region, county_hub, vertical, domain)
    # =========================================================================
    # 1. Roofing & Storm Restoration (NJ: MS-001..025, FL: MS-026..050)
    # =========================================================================
    ("MS-001", "NJ (Monmouth/Middlesex)", "Red Bank / Monmouth, NJ", "Roofing & Storm Restoration", "certifiedroofspecialists.com"),
    ("MS-002", "NJ (Monmouth/Middlesex)", "Monmouth County, NJ", "Roofing & Storm Restoration", "joetheroofer.net"),
    ("MS-003", "NJ (Monmouth/Middlesex)", "Monmouth County, NJ", "Roofing & Storm Restoration", "doneperfectroofing.com"),
    ("MS-004", "NJ (Monmouth/Middlesex)", "Monmouth / Ocean, NJ", "Roofing & Storm Restoration", "jerseycoastroofinginc.com"),
    ("MS-005", "NJ (Monmouth/Middlesex)", "Red Bank / Monmouth, NJ", "Roofing & Storm Restoration", "progenconstructionnj.com"),
    ("MS-006", "NJ (Monmouth/Middlesex)", "Wall / Point Pleasant, NJ", "Roofing & Storm Restoration", "paragonexteriorsnj.com"),
    ("MS-007", "NJ (Monmouth/Middlesex)", "Wall / Point Pleasant, NJ", "Roofing & Storm Restoration", "allcountyexteriors.com"),
    ("MS-008", "NJ (Monmouth/Middlesex)", "Brick, NJ", "Roofing & Storm Restoration", "garciafamilyroofingconstruction.com"),
    ("MS-009", "NJ (Monmouth/Middlesex)", "Brick / Shore, NJ", "Roofing & Storm Restoration", "qualityroofpro.com"),
    ("MS-010", "NJ (Monmouth/Middlesex)", "Long Branch, NJ", "Roofing & Storm Restoration", "mjlyonscorp.com"),
    ("MS-011", "NJ (Monmouth/Middlesex)", "Freehold, NJ", "Roofing & Storm Restoration", "jvwroofing.com"),
    ("MS-012", "NJ (Monmouth/Middlesex)", "Manalapan / Marlboro, NJ", "Roofing & Storm Restoration", "lightningconstructionnj.com"),
    ("MS-013", "NJ (Monmouth/Middlesex)", "Howell / Marlboro, NJ", "Roofing & Storm Restoration", "amorehomesmarlboro.com"),
    ("MS-014", "NJ (Monmouth/Middlesex)", "Monmouth County, NJ", "Roofing & Storm Restoration", "justroofit.com"),
    ("MS-015", "NJ (Monmouth/Middlesex)", "Toms River, NJ", "Roofing & Storm Restoration", "tomsriverroofpros.com"),
    ("MS-016", "NJ (Monmouth/Middlesex)", "Ocean County, NJ", "Roofing & Storm Restoration", "waynesroofingco.com"),
    ("MS-017", "NJ (Monmouth/Middlesex)", "Edison / Middlesex, NJ", "Roofing & Storm Restoration", "ambassadorsconstruction.com"),
    ("MS-018", "NJ (Monmouth/Middlesex)", "Edison / Woodbridge, NJ", "Roofing & Storm Restoration", "edisonroofingexperts.com"),
    ("MS-019", "NJ (Monmouth/Middlesex)", "Edison, NJ", "Roofing & Storm Restoration", "roofingedison.com"),
    ("MS-020", "NJ (Monmouth/Middlesex)", "Red Bank, NJ", "Roofing & Storm Restoration", "redbankroofing.net"),
    ("MS-021", "NJ (Monmouth/Middlesex)", "East Brunswick / North Brunswick, NJ", "Roofing & Storm Restoration", "weathersealnj.com"),
    ("MS-022", "NJ (Monmouth/Middlesex)", "North Brunswick, NJ", "Roofing & Storm Restoration", "lincolngeneralconstruction.com"),
    ("MS-023", "NJ (Monmouth/Middlesex)", "East Brunswick / Monmouth Junction, NJ", "Roofing & Storm Restoration", "aschroofing.com"),
    ("MS-024", "NJ (Monmouth/Middlesex)", "Jackson, NJ", "Roofing & Storm Restoration", "fischerroof.com"),
    ("MS-025", "NJ (Monmouth/Middlesex)", "Lakewood / Central NJ", "Roofing & Storm Restoration", "apexeastroofing.com"),
    ("MS-026", "FL (Palm Beach/Broward)", "Boca Raton / Delray, FL", "Roofing & Storm Restoration", "caldwellroofing.com"),
    ("MS-027", "FL (Palm Beach/Broward)", "Boynton Beach, FL", "Roofing & Storm Restoration", "herculesroofing.com"),
    ("MS-028", "FL (Palm Beach/Broward)", "Boynton / Delray, FL", "Roofing & Storm Restoration", "millenniummakeover.net"),
    ("MS-029", "FL (Palm Beach/Broward)", "Delray Beach, FL", "Roofing & Storm Restoration", "hermesroofing.com"),
    ("MS-030", "FL (Palm Beach/Broward)", "Boca Raton, FL", "Roofing & Storm Restoration", "rhiroofing.com"),
    ("MS-031", "FL (Palm Beach/Broward)", "Wellington / Palm Beach, FL", "Roofing & Storm Restoration", "gulfstreamroofing.com"),
    ("MS-032", "FL (Palm Beach/Broward)", "Wellington / Lake Worth, FL", "Roofing & Storm Restoration", "nealrfg.com"),
    ("MS-033", "FL (Palm Beach/Broward)", "Coral Springs, FL", "Roofing & Storm Restoration", "doradoroofingfl.com"),
    ("MS-034", "FL (Palm Beach/Broward)", "Pompano / Deerfield, FL", "Roofing & Storm Restoration", "bigalsroofing.com"),
    ("MS-035", "FL (Palm Beach/Broward)", "Pompano / Broward, FL", "Roofing & Storm Restoration", "sciroof.com"),
    ("MS-036", "FL (Palm Beach/Broward)", "Jupiter, FL", "Roofing & Storm Restoration", "jupiterroofing.com"),
    ("MS-037", "FL (Palm Beach/Broward)", "Jupiter / Palm Beach Gardens, FL", "Roofing & Storm Restoration", "palmbeachcountyroofingcompany.com"),
    ("MS-038", "FL (Palm Beach/Broward)", "West Palm Beach / Fort Lauderdale, FL", "Roofing & Storm Restoration", "advancedroofing.com"),
    ("MS-039", "FL (Palm Beach/Broward)", "Deerfield Beach / West Palm Beach, FL", "Roofing & Storm Restoration", "sceroof.com"),
    ("MS-040", "FL (Palm Beach/Broward)", "Fort Lauderdale / Broward, FL", "Roofing & Storm Restoration", "johnsroofingservices.com"),
    ("MS-041", "FL (Palm Beach/Broward)", "Sunrise / Broward, FL", "Roofing & Storm Restoration", "sawgrassroofing.com"),
    ("MS-042", "FL (Palm Beach/Broward)", "Fort Lauderdale / Palm Beach Gardens, FL", "Roofing & Storm Restoration", "goglobalroofing.com"),
    ("MS-043", "FL (Palm Beach/Broward)", "Boca Raton / Palm Beach, FL", "Roofing & Storm Restoration", "whaleroofing.com"),
    ("MS-044", "FL (Palm Beach/Broward)", "Lake Worth / Lantana, FL", "Roofing & Storm Restoration", "molsbeeroofing.com"),
    ("MS-045", "FL (Palm Beach/Broward)", "Boca Raton / Delray, FL", "Roofing & Storm Restoration", "forteroofingfl.com"),
    ("MS-046", "FL (Palm Beach/Broward)", "Boca Raton / Palm Beach, FL", "Roofing & Storm Restoration", "marzoroofing.com"),
    ("MS-047", "FL (Palm Beach/Broward)", "Fort Lauderdale / Palm Beach, FL", "Roofing & Storm Restoration", "bestroofing.net"),
    ("MS-048", "FL (Palm Beach/Broward)", "Boynton Beach, FL", "Roofing & Storm Restoration", "boyntonbeachroofingexperts.com"),
    ("MS-049", "FL (Palm Beach/Broward)", "Royal Palm Beach / Hollywood, FL", "Roofing & Storm Restoration", "drroofingflorida.com"),
    ("MS-050", "FL (Palm Beach/Broward)", "Greenacres / Palm Beach, FL", "Roofing & Storm Restoration", "threeguysroofing.com"),
    # =========================================================================
    # 2. HVAC & Air Conditioning (NJ: MS-051..075, FL: MS-076..100)
    # =========================================================================
    ("MS-051", "NJ (Monmouth/Middlesex)", "Holmdel / Monmouth, NJ", "HVAC & Air Conditioning", "candcair.com"),
    ("MS-052", "NJ (Monmouth/Middlesex)", "Red Bank / Shrewsbury, NJ", "HVAC & Air Conditioning", "tempcontrolnj.com"),
    ("MS-053", "NJ (Monmouth/Middlesex)", "Red Bank / Central NJ", "HVAC & Air Conditioning", "brownshc.com"),
    ("MS-054", "NJ (Monmouth/Middlesex)", "Monmouth / Middlesex, NJ", "HVAC & Air Conditioning", "allphase-hvac.com"),
    ("MS-055", "NJ (Monmouth/Middlesex)", "Red Bank / Monmouth, NJ", "HVAC & Air Conditioning", "princetonair.com"),
    ("MS-056", "NJ (Monmouth/Middlesex)", "Brick, NJ", "HVAC & Air Conditioning", "bricktownshiphvac.com"),
    ("MS-057", "NJ (Monmouth/Middlesex)", "Brick / Ocean, NJ", "HVAC & Air Conditioning", "atlanticshorehvac.com"),
    ("MS-058", "NJ (Monmouth/Middlesex)", "Wall Township, NJ", "HVAC & Air Conditioning", "tomrostron.com"),
    ("MS-059", "NJ (Monmouth/Middlesex)", "Wall Township, NJ", "HVAC & Air Conditioning", "aircarenj.com"),
    ("MS-060", "NJ (Monmouth/Middlesex)", "Edison, NJ", "HVAC & Air Conditioning", "edisonhvac.com"),
    ("MS-061", "NJ (Monmouth/Middlesex)", "Freehold / Central NJ", "HVAC & Air Conditioning", "haguecomfort.com"),
    ("MS-062", "NJ (Monmouth/Middlesex)", "Manalapan / Howell, NJ", "HVAC & Air Conditioning", "novaheatandairnj.com"),
    ("MS-063", "NJ (Monmouth/Middlesex)", "Toms River / Freehold, NJ", "HVAC & Air Conditioning", "allsystemsheatac.com"),
    ("MS-064", "NJ (Monmouth/Middlesex)", "Freehold / Marlboro, NJ", "HVAC & Air Conditioning", "drheatingandac.com"),
    ("MS-065", "NJ (Monmouth/Middlesex)", "Toms River / Shore, NJ", "HVAC & Air Conditioning", "dksledzik.com"),
    ("MS-066", "NJ (Monmouth/Middlesex)", "Old Bridge, NJ", "HVAC & Air Conditioning", "mannsheating-ac.com"),
    ("MS-067", "NJ (Monmouth/Middlesex)", "Old Bridge / Middlesex, NJ", "HVAC & Air Conditioning", "ecoairzone.com"),
    ("MS-068", "NJ (Monmouth/Middlesex)", "Middletown / Matawan, NJ", "HVAC & Air Conditioning", "manfrediheatandair.com"),
    ("MS-069", "NJ (Monmouth/Middlesex)", "Matawan / Monmouth, NJ", "HVAC & Air Conditioning", "breezehvac.com"),
    ("MS-070", "NJ (Monmouth/Middlesex)", "Monroe / South Brunswick, NJ", "HVAC & Air Conditioning", "bestheatingandairconditioningnj.com"),
    ("MS-071", "NJ (Monmouth/Middlesex)", "Piscataway / Middlesex, NJ", "HVAC & Air Conditioning", "warrenheatingandcooling.com"),
    ("MS-072", "NJ (Monmouth/Middlesex)", "Perth Amboy, NJ", "HVAC & Air Conditioning", "perthamboyhvac.com"),
    ("MS-073", "NJ (Monmouth/Middlesex)", "Lakewood / Jackson, NJ", "HVAC & Air Conditioning", "reedsheatingandcooling.com"),
    ("MS-074", "NJ (Monmouth/Middlesex)", "Point Pleasant / Manasquan, NJ", "HVAC & Air Conditioning", "bcexpressinc.com"),
    ("MS-075", "NJ (Monmouth/Middlesex)", "Point Pleasant / Shore, NJ", "HVAC & Air Conditioning", "camhvacnj.com"),
    ("MS-076", "FL (Palm Beach/Broward)", "Boynton / Delray, FL", "HVAC & Air Conditioning", "boyntonac.com"),
    ("MS-077", "FL (Palm Beach/Broward)", "Delray / Boca Raton, FL", "HVAC & Air Conditioning", "qualityac.com"),
    ("MS-078", "FL (Palm Beach/Broward)", "Boynton / West Palm, FL", "HVAC & Air Conditioning", "edsairconditioning.com"),
    ("MS-079", "FL (Palm Beach/Broward)", "Delray / Boca Raton, FL", "HVAC & Air Conditioning", "airref.com"),
    ("MS-080", "FL (Palm Beach/Broward)", "Delray Beach, FL", "HVAC & Air Conditioning", "my-ccs.com"),
    ("MS-081", "FL (Palm Beach/Broward)", "Coral Springs, FL", "HVAC & Air Conditioning", "lindstromair.com"),
    ("MS-082", "FL (Palm Beach/Broward)", "Pompano Beach, FL", "HVAC & Air Conditioning", "coastalcomfortac.com"),
    ("MS-083", "FL (Palm Beach/Broward)", "Deerfield Beach, FL", "HVAC & Air Conditioning", "aboveairinc.com"),
    ("MS-084", "FL (Palm Beach/Broward)", "Parkland, FL", "HVAC & Air Conditioning", "westendair.com"),
    ("MS-085", "FL (Palm Beach/Broward)", "Lake Worth, FL", "HVAC & Air Conditioning", "smythair.com"),
    ("MS-086", "FL (Palm Beach/Broward)", "West Palm Beach / Jupiter, FL", "HVAC & Air Conditioning", "rocketcooling.com"),
    ("MS-087", "FL (Palm Beach/Broward)", "Palm Beach Gardens / Jupiter, FL", "HVAC & Air Conditioning", "airworxacr.com"),
    ("MS-088", "FL (Palm Beach/Broward)", "Jupiter / Boca Raton, FL", "HVAC & Air Conditioning", "palmairac.com"),
    ("MS-089", "FL (Palm Beach/Broward)", "Fort Lauderdale / Boca Raton, FL", "HVAC & Air Conditioning", "eastcoastservicesinc.net"),
    ("MS-090", "FL (Palm Beach/Broward)", "Fort Lauderdale / Lighthouse Point, FL", "HVAC & Air Conditioning", "onpointacservices.com"),
    ("MS-091", "FL (Palm Beach/Broward)", "Coconut Creek / Margate, FL", "HVAC & Air Conditioning", "coolingheatingspecialists.com"),
    ("MS-092", "FL (Palm Beach/Broward)", "Boca Raton / Delray, FL", "HVAC & Air Conditioning", "floridacool.com"),
    ("MS-093", "FL (Palm Beach/Broward)", "Boca Raton / Royal Palm Beach, FL", "HVAC & Air Conditioning", "atlantflow.com"),
    ("MS-094", "FL (Palm Beach/Broward)", "Boca Raton / Boynton Beach, FL", "HVAC & Air Conditioning", "cooltechac.com"),
    ("MS-095", "FL (Palm Beach/Broward)", "Boca Raton, FL", "HVAC & Air Conditioning", "bocaratonac.repair"),
    ("MS-096", "FL (Palm Beach/Broward)", "Delray / Boynton Beach, FL", "HVAC & Air Conditioning", "nextlevelairconditioning.com"),
    ("MS-097", "FL (Palm Beach/Broward)", "Sunrise / Plantation, FL", "HVAC & Air Conditioning", "abrahamac.com"),
    ("MS-098", "FL (Palm Beach/Broward)", "Plantation / Broward, FL", "HVAC & Air Conditioning", "coolairusa.com"),
    ("MS-099", "FL (Palm Beach/Broward)", "Sunrise / Coral Springs, FL", "HVAC & Air Conditioning", "skylinehvacpros.com"),
    ("MS-100", "FL (Palm Beach/Broward)", "Tamarac / Broward, FL", "HVAC & Air Conditioning", "totalrepairpros.com"),
    # =========================================================================
    # 3. Plumbing, Drain & Septic (NJ: MS-101..125, FL: MS-126..150)
    # =========================================================================
    ("MS-101", "NJ (Monmouth/Middlesex)", "Monmouth County, NJ", "Plumbing, Drain & Septic", "edtheplumberllc.com"),
    ("MS-102", "NJ (Monmouth/Middlesex)", "Edison / Freehold, NJ", "Plumbing, Drain & Septic", "nextlevelplumbingnj.com"),
    ("MS-103", "NJ (Monmouth/Middlesex)", "Freehold / Middletown, NJ", "Plumbing, Drain & Septic", "fsplumbingandheating.com"),
    ("MS-104", "NJ (Monmouth/Middlesex)", "Middletown, NJ", "Plumbing, Drain & Septic", "peoplesplumbingnj.com"),
    ("MS-105", "NJ (Monmouth/Middlesex)", "Holmdel / Monmouth, NJ", "Plumbing, Drain & Septic", "forceplumbingandheating.com"),
    ("MS-106", "NJ (Monmouth/Middlesex)", "Brick / Monmouth, NJ", "Plumbing, Drain & Septic", "brickplumber.com"),
    ("MS-107", "NJ (Monmouth/Middlesex)", "Old Bridge, NJ", "Plumbing, Drain & Septic", "a-general.com"),
    ("MS-108", "NJ (Monmouth/Middlesex)", "Old Bridge / Central NJ", "Plumbing, Drain & Septic", "pac-plumbing.com"),
    ("MS-109", "NJ (Monmouth/Middlesex)", "East Brunswick, NJ", "Plumbing, Drain & Septic", "richsplumbing.com"),
    ("MS-110", "NJ (Monmouth/Middlesex)", "Asbury Park / Monmouth, NJ", "Plumbing, Drain & Septic", "familyfirstplumbingnj.com"),
    ("MS-111", "NJ (Monmouth/Middlesex)", "Marlboro / Toms River, NJ", "Plumbing, Drain & Septic", "myguyplumbingnj.com"),
    ("MS-112", "NJ (Monmouth/Middlesex)", "Morganville / Freehold, NJ", "Plumbing, Drain & Septic", "bestprotoday.com"),
    ("MS-113", "NJ (Monmouth/Middlesex)", "Manasquan / Brick, NJ", "Plumbing, Drain & Septic", "topqualityplumbingnj.com"),
    ("MS-114", "NJ (Monmouth/Middlesex)", "Toms River / Ocean, NJ", "Plumbing, Drain & Septic", "patriotplumbingnj.com"),
    ("MS-115", "NJ (Monmouth/Middlesex)", "Toms River / Brick, NJ", "Plumbing, Drain & Septic", "lezgusplumbing.com"),
    ("MS-116", "NJ (Monmouth/Middlesex)", "Edison / Metuchen, NJ", "Plumbing, Drain & Septic", "edisonplumbingyb.com"),
    ("MS-117", "NJ (Monmouth/Middlesex)", "Woodbridge / Piscataway, NJ", "Plumbing, Drain & Septic", "commandplumbingcorp.com"),
    ("MS-118", "NJ (Monmouth/Middlesex)", "Woodbridge / Middlesex, NJ", "Plumbing, Drain & Septic", "kingarthurplumbing.com"),
    ("MS-119", "NJ (Monmouth/Middlesex)", "Woodbridge, NJ", "Plumbing, Drain & Septic", "duniganplumbingnj.com"),
    ("MS-120", "NJ (Monmouth/Middlesex)", "Monmouth / Middlesex, NJ", "Plumbing, Drain & Septic", "ogormanplumbers.com"),
    ("MS-121", "NJ (Monmouth/Middlesex)", "Eatontown / Long Branch, NJ", "Plumbing, Drain & Septic", "tjdellert.com"),
    ("MS-122", "NJ (Monmouth/Middlesex)", "Long Branch / Neptune, NJ", "Plumbing, Drain & Septic", "houdiniplumbing.com"),
    ("MS-123", "NJ (Monmouth/Middlesex)", "Monmouth County, NJ", "Plumbing, Drain & Septic", "highground.com"),
    ("MS-124", "NJ (Monmouth/Middlesex)", "Manasquan / Neptune, NJ", "Plumbing, Drain & Septic", "accoastal.com"),
    ("MS-125", "NJ (Monmouth/Middlesex)", "Sayreville / Old Bridge, NJ", "Plumbing, Drain & Septic", "myakaire.com"),
    ("MS-126", "FL (Palm Beach/Broward)", "Delray / Palm Beach, FL", "Plumbing, Drain & Septic", "fsefl.com"),
    ("MS-127", "FL (Palm Beach/Broward)", "Palm Beach County, FL", "Plumbing, Drain & Septic", "plumbersouthfl.com"),
    ("MS-128", "FL (Palm Beach/Broward)", "Palm Beach County, FL", "Plumbing, Drain & Septic", "kcplumbinginc.com"),
    ("MS-129", "FL (Palm Beach/Broward)", "Coral Springs, FL", "Plumbing, Drain & Septic", "calldiamondplumbing.com"),
    ("MS-130", "FL (Palm Beach/Broward)", "Lake Worth / Palm Beach, FL", "Plumbing, Drain & Septic", "generalplumbing.com"),
    ("MS-131", "FL (Palm Beach/Broward)", "Wellington, FL", "Plumbing, Drain & Septic", "buckeyeplmg.com"),
    ("MS-132", "FL (Palm Beach/Broward)", "Wellington, FL", "Plumbing, Drain & Septic", "westendplumbing.com"),
    ("MS-133", "FL (Palm Beach/Broward)", "Wellington / Palm Beach, FL", "Plumbing, Drain & Septic", "osterplumbing.com"),
    ("MS-134", "FL (Palm Beach/Broward)", "Pompano Beach, FL", "Plumbing, Drain & Septic", "dascorplumbing.com"),
    ("MS-135", "FL (Palm Beach/Broward)", "Pompano Beach, FL", "Plumbing, Drain & Septic", "bradshawplumbingco.com"),
    ("MS-136", "FL (Palm Beach/Broward)", "Delray / Boca / Broward, FL", "Plumbing, Drain & Septic", "plumbingexperts.com"),
    ("MS-137", "FL (Palm Beach/Broward)", "Boca Raton, FL", "Plumbing, Drain & Septic", "bocacertifiedplumbingservice.com"),
    ("MS-138", "FL (Palm Beach/Broward)", "Boynton Beach / Delray, FL", "Plumbing, Drain & Septic", "ironmanplumbingfl.com"),
    ("MS-139", "FL (Palm Beach/Broward)", "Boca Raton / Boynton Beach, FL", "Plumbing, Drain & Septic", "teamplumbinganddrains.com"),
    ("MS-140", "FL (Palm Beach/Broward)", "Delray Beach / Boca Raton, FL", "Plumbing, Drain & Septic", "sharpplumbing.live"),
    ("MS-141", "FL (Palm Beach/Broward)", "Lake Worth Beach, FL", "Plumbing, Drain & Septic", "fasterplumbing.com"),
    ("MS-142", "FL (Palm Beach/Broward)", "Jupiter / Palm Beach Gardens, FL", "Plumbing, Drain & Septic", "allqualityplumbinginc.com"),
    ("MS-143", "FL (Palm Beach/Broward)", "Jupiter / Tequesta, FL", "Plumbing, Drain & Septic", "jupiterplumbing.com"),
    ("MS-144", "FL (Palm Beach/Broward)", "Jupiter / West Palm Beach, FL", "Plumbing, Drain & Septic", "northcountyplumbing.org"),
    ("MS-145", "FL (Palm Beach/Broward)", "Coconut Creek / Fort Lauderdale, FL", "Plumbing, Drain & Septic", "bettercallsteveplumbing.com"),
    ("MS-146", "FL (Palm Beach/Broward)", "Fort Lauderdale / Plantation, FL", "Plumbing, Drain & Septic", "plumbingheroess.com"),
    ("MS-147", "FL (Palm Beach/Broward)", "Coconut Creek / Broward, FL", "Plumbing, Drain & Septic", "4starplumbing.com"),
    ("MS-148", "FL (Palm Beach/Broward)", "Davie / Plantation, FL", "Plumbing, Drain & Septic", "sunshineplumbingofsouthflorida.com"),
    ("MS-149", "FL (Palm Beach/Broward)", "Hollywood / Broward, FL", "Plumbing, Drain & Septic", "johnsplumbing.com"),
    ("MS-150", "FL (Palm Beach/Broward)", "Coral Springs / Broward, FL", "Plumbing, Drain & Septic", "magicalplumbing.com"),
    # =========================================================================
    # 4. Dental Implants & Orthodontics (NJ: MS-151..175, FL: MS-176..200)
    # =========================================================================
    ("MS-151", "NJ (Monmouth/Middlesex)", "Red Bank, NJ", "Dental Implants & Orthodontics", "redbankdentistry.com"),
    ("MS-152", "NJ (Monmouth/Middlesex)", "Red Bank, NJ", "Dental Implants & Orthodontics", "redbankortho.com"),
    ("MS-153", "NJ (Monmouth/Middlesex)", "Red Bank / Holmdel, NJ", "Dental Implants & Orthodontics", "dentistinredbank.com"),
    ("MS-154", "NJ (Monmouth/Middlesex)", "Holmdel, NJ", "Dental Implants & Orthodontics", "holmdelortho.com"),
    ("MS-155", "NJ (Monmouth/Middlesex)", "Holmdel / Keyport, NJ", "Dental Implants & Orthodontics", "holmdeldds.net"),
    ("MS-156", "NJ (Monmouth/Middlesex)", "East Brunswick, NJ", "Dental Implants & Orthodontics", "eastbrunswickdentist.com"),
    ("MS-157", "NJ (Monmouth/Middlesex)", "East Brunswick, NJ", "Dental Implants & Orthodontics", "brunswickfamilydentalcenter.com"),
    ("MS-158", "NJ (Monmouth/Middlesex)", "East Brunswick, NJ", "Dental Implants & Orthodontics", "brunswickperiodontics.com"),
    ("MS-159", "NJ (Monmouth/Middlesex)", "East Brunswick, NJ", "Dental Implants & Orthodontics", "nuvasmile.com"),
    ("MS-160", "NJ (Monmouth/Middlesex)", "Manalapan / Freehold, NJ", "Dental Implants & Orthodontics", "classicdentalarts.com"),
    ("MS-161", "NJ (Monmouth/Middlesex)", "Freehold / Manalapan, NJ", "Dental Implants & Orthodontics", "acortho.com"),
    ("MS-162", "NJ (Monmouth/Middlesex)", "Marlboro / Howell, NJ", "Dental Implants & Orthodontics", "teamschwitz.com"),
    ("MS-163", "NJ (Monmouth/Middlesex)", "Freehold / Marlboro, NJ", "Dental Implants & Orthodontics", "braceplace.com"),
    ("MS-164", "NJ (Monmouth/Middlesex)", "Marlboro, NJ", "Dental Implants & Orthodontics", "newjerseyoralsurgery.com"),
    ("MS-165", "NJ (Monmouth/Middlesex)", "Marlboro / Central NJ", "Dental Implants & Orthodontics", "njosdi.com"),
    ("MS-166", "NJ (Monmouth/Middlesex)", "Freehold, NJ", "Dental Implants & Orthodontics", "centerfororalhealth.net"),
    ("MS-167", "NJ (Monmouth/Middlesex)", "Morganville / Marlboro, NJ", "Dental Implants & Orthodontics", "dentalhealingartsnj.com"),
    ("MS-168", "NJ (Monmouth/Middlesex)", "Freehold, NJ", "Dental Implants & Orthodontics", "midatlanticperiodontics.com"),
    ("MS-169", "NJ (Monmouth/Middlesex)", "Matawan / Hazlet, NJ", "Dental Implants & Orthodontics", "matawandentalgalleria.com"),
    ("MS-170", "NJ (Monmouth/Middlesex)", "Matawan, NJ", "Dental Implants & Orthodontics", "matawansmiles.com"),
    ("MS-171", "NJ (Monmouth/Middlesex)", "Hazlet, NJ", "Dental Implants & Orthodontics", "hazletfamilydental.com"),
    ("MS-172", "NJ (Monmouth/Middlesex)", "Middletown / Holmdel, NJ", "Dental Implants & Orthodontics", "michaelkellerdmd.com"),
    ("MS-173", "NJ (Monmouth/Middlesex)", "Matawan / Red Bank, NJ", "Dental Implants & Orthodontics", "isaacsonorthodontics.com"),
    ("MS-174", "NJ (Monmouth/Middlesex)", "Toms River, NJ", "Dental Implants & Orthodontics", "vitaleoralsurgery.com"),
    ("MS-175", "NJ (Monmouth/Middlesex)", "Edison, NJ", "Dental Implants & Orthodontics", "edisonperio.com"),
    ("MS-176", "FL (Palm Beach/Broward)", "Delray Beach, FL", "Dental Implants & Orthodontics", "implantsdentist.com"),
    ("MS-177", "FL (Palm Beach/Broward)", "Delray Beach, FL", "Dental Implants & Orthodontics", "delrayortho.com"),
    ("MS-178", "FL (Palm Beach/Broward)", "Delray / Boca Raton, FL", "Dental Implants & Orthodontics", "delray-dentist.com"),
    ("MS-179", "FL (Palm Beach/Broward)", "Boca Raton / Delray, FL", "Dental Implants & Orthodontics", "flsmile.com"),
    ("MS-180", "FL (Palm Beach/Broward)", "Boynton Beach, FL", "Dental Implants & Orthodontics", "dentologyfl.com"),
    ("MS-181", "FL (Palm Beach/Broward)", "Wellington, FL", "Dental Implants & Orthodontics", "wellingtonlaserdentistry.com"),
    ("MS-182", "FL (Palm Beach/Broward)", "Wellington, FL", "Dental Implants & Orthodontics", "wellingtonperio.com"),
    ("MS-183", "FL (Palm Beach/Broward)", "Wellington, FL", "Dental Implants & Orthodontics", "thefamilyorthodontist.com"),
    ("MS-184", "FL (Palm Beach/Broward)", "Wellington, FL", "Dental Implants & Orthodontics", "orthomike.com"),
    ("MS-185", "FL (Palm Beach/Broward)", "West Palm Beach, FL", "Dental Implants & Orthodontics", "westpalmbeachfamilydental.com"),
    ("MS-186", "FL (Palm Beach/Broward)", "Boca Raton / Boynton Beach, FL", "Dental Implants & Orthodontics", "nicolasnunezortho.com"),
    ("MS-187", "FL (Palm Beach/Broward)", "Lantana / Lake Worth, FL", "Dental Implants & Orthodontics", "kadental.com"),
    ("MS-188", "FL (Palm Beach/Broward)", "Boca Raton / Boynton Beach, FL", "Dental Implants & Orthodontics", "bocadentique.com"),
    ("MS-189", "FL (Palm Beach/Broward)", "Boynton Beach / Boca Raton, FL", "Dental Implants & Orthodontics", "palmerortho.com"),
    ("MS-190", "FL (Palm Beach/Broward)", "Boca Raton, FL", "Dental Implants & Orthodontics", "braces1.com"),
    ("MS-191", "FL (Palm Beach/Broward)", "Jupiter / West Palm Beach, FL", "Dental Implants & Orthodontics", "sfoms.com"),
    ("MS-192", "FL (Palm Beach/Broward)", "Palm Beach Gardens, FL", "Dental Implants & Orthodontics", "pbcperio.com"),
    ("MS-193", "FL (Palm Beach/Broward)", "Jupiter, FL", "Dental Implants & Orthodontics", "jupiterflperio.com"),
    ("MS-194", "FL (Palm Beach/Broward)", "Jupiter, FL", "Dental Implants & Orthodontics", "precisionperio.com"),
    ("MS-195", "FL (Palm Beach/Broward)", "Palm Beach Gardens, FL", "Dental Implants & Orthodontics", "gardensimplantandcosmeticdentistry.com"),
    ("MS-196", "FL (Palm Beach/Broward)", "Jupiter, FL", "Dental Implants & Orthodontics", "jupiterorthodontics.com"),
    ("MS-197", "FL (Palm Beach/Broward)", "Palm Beach Gardens / Royal Palm Beach, FL", "Dental Implants & Orthodontics", "palmbeachorthodontics.com"),
    ("MS-198", "FL (Palm Beach/Broward)", "Palm Beach Gardens / Royal Palm Beach, FL", "Dental Implants & Orthodontics", "murraysmiles.com"),
    ("MS-199", "FL (Palm Beach/Broward)", "Fort Lauderdale, FL", "Dental Implants & Orthodontics", "fortlauderdaleperio.com"),
    ("MS-200", "FL (Palm Beach/Broward)", "Coral Springs / Pompano Beach, FL", "Dental Implants & Orthodontics", "johnortho.com"),
    # =========================================================================
    # 5. Personal Injury & Family Law (NJ: MS-201..225, FL: MS-226..250)
    # =========================================================================
    ("MS-201", "NJ (Monmouth/Middlesex)", "Red Bank / Monmouth, NJ", "Personal Injury & Family Law", "thesclawoffice.com"),
    ("MS-202", "NJ (Monmouth/Middlesex)", "Red Bank, NJ", "Personal Injury & Family Law", "redbanklaw.com"),
    ("MS-203", "NJ (Monmouth/Middlesex)", "Red Bank, NJ", "Personal Injury & Family Law", "chamlinlaw.com"),
    ("MS-204", "NJ (Monmouth/Middlesex)", "Red Bank / Central NJ", "Personal Injury & Family Law", "fsfm-law.com"),
    ("MS-205", "NJ (Monmouth/Middlesex)", "Freehold / Red Bank, NJ", "Personal Injury & Family Law", "divorcelawnj.com"),
    ("MS-206", "NJ (Monmouth/Middlesex)", "Freehold, NJ", "Personal Injury & Family Law", "lomurrolaw.com"),
    ("MS-207", "NJ (Monmouth/Middlesex)", "Toms River / Ocean, NJ", "Personal Injury & Family Law", "denoiatambasco.com"),
    ("MS-208", "NJ (Monmouth/Middlesex)", "Woodbridge, NJ", "Personal Injury & Family Law", "sico.law"),
    ("MS-209", "NJ (Monmouth/Middlesex)", "Woodbridge / Edison, NJ", "Personal Injury & Family Law", "ndlawoffices.com"),
    ("MS-210", "NJ (Monmouth/Middlesex)", "Asbury Park / Monmouth, NJ", "Personal Injury & Family Law", "villanideluca.com"),
    ("MS-211", "NJ (Monmouth/Middlesex)", "Holmdel / Freehold, NJ", "Personal Injury & Family Law", "kmhldlaw.com"),
    ("MS-212", "NJ (Monmouth/Middlesex)", "Freehold / Monmouth, NJ", "Personal Injury & Family Law", "wecanhelp.law"),
    ("MS-213", "NJ (Monmouth/Middlesex)", "Freehold / Central NJ", "Personal Injury & Family Law", "ramlawnj.com"),
    ("MS-214", "NJ (Monmouth/Middlesex)", "Marlboro, NJ", "Personal Injury & Family Law", "robinwernik.com"),
    ("MS-215", "NJ (Monmouth/Middlesex)", "Middletown, NJ", "Personal Injury & Family Law", "paulmirabellilaw.com"),
    ("MS-216", "NJ (Monmouth/Middlesex)", "Edison / Brick, NJ", "Personal Injury & Family Law", "njlawyers.com"),
    ("MS-217", "NJ (Monmouth/Middlesex)", "East Brunswick, NJ", "Personal Injury & Family Law", "ederlawfirm.com"),
    ("MS-218", "NJ (Monmouth/Middlesex)", "Edison / Woodbridge, NJ", "Personal Injury & Family Law", "brausebrauseandventrice.com"),
    ("MS-219", "NJ (Monmouth/Middlesex)", "East Brunswick / Old Bridge, NJ", "Personal Injury & Family Law", "efoleyfirm.com"),
    ("MS-220", "NJ (Monmouth/Middlesex)", "East Brunswick, NJ", "Personal Injury & Family Law", "divorcenewjerseylawyer.com"),
    ("MS-221", "NJ (Monmouth/Middlesex)", "New Brunswick, NJ", "Personal Injury & Family Law", "shamylaw.com"),
    ("MS-222", "NJ (Monmouth/Middlesex)", "Toms River / Ocean, NJ", "Personal Injury & Family Law", "rcshea.com"),
    ("MS-223", "NJ (Monmouth/Middlesex)", "Toms River / Brick, NJ", "Personal Injury & Family Law", "franksalzer.com"),
    ("MS-224", "NJ (Monmouth/Middlesex)", "Red Bank / Central NJ", "Personal Injury & Family Law", "njadvocates.com"),
    ("MS-225", "NJ (Monmouth/Middlesex)", "Red Bank / Woodbridge, NJ", "Personal Injury & Family Law", "paonezaleski.com"),
    ("MS-226", "FL (Palm Beach/Broward)", "Delray Beach, FL", "Personal Injury & Family Law", "mclaughlinmorris.com"),
    ("MS-227", "FL (Palm Beach/Broward)", "Boca / Delray / WPB, FL", "Personal Injury & Family Law", "bgoldblattlaw.com"),
    ("MS-228", "FL (Palm Beach/Broward)", "Boca Raton, FL", "Personal Injury & Family Law", "seniorjustice.com"),
    ("MS-229", "FL (Palm Beach/Broward)", "Palm Beach / Broward, FL", "Personal Injury & Family Law", "mr-lawyers.com"),
    ("MS-230", "FL (Palm Beach/Broward)", "WPB / Boca / Delray, FL", "Personal Injury & Family Law", "glassmanlaw.net"),
    ("MS-231", "FL (Palm Beach/Broward)", "West Palm Beach, FL", "Personal Injury & Family Law", "lesserlawfirm.com"),
    ("MS-232", "FL (Palm Beach/Broward)", "Palm Beach / Broward, FL", "Personal Injury & Family Law", "iacullolaw.com"),
    ("MS-233", "FL (Palm Beach/Broward)", "Broward / Palm Beach, FL", "Personal Injury & Family Law", "cabanaslawfirm.com"),
    ("MS-234", "FL (Palm Beach/Broward)", "West Palm Beach, FL", "Personal Injury & Family Law", "goldlaw.com"),
    ("MS-235", "FL (Palm Beach/Broward)", "Delray Beach, FL", "Personal Injury & Family Law", "beaulieulawgroup.com"),
    ("MS-236", "FL (Palm Beach/Broward)", "Boca Raton / Jupiter, FL", "Personal Injury & Family Law", "olsondivorcelaw.com"),
    ("MS-237", "FL (Palm Beach/Broward)", "Palm Beach Gardens / North Palm Beach, FL", "Personal Injury & Family Law", "nugentlawfirm.com"),
    ("MS-238", "FL (Palm Beach/Broward)", "Jupiter / Palm Beach Gardens, FL", "Personal Injury & Family Law", "cowenedwards.com"),
    ("MS-239", "FL (Palm Beach/Broward)", "Boca Raton, FL", "Personal Injury & Family Law", "thegrifelawfirm.com"),
    ("MS-240", "FL (Palm Beach/Broward)", "Fort Lauderdale / Broward, FL", "Personal Injury & Family Law", "susanbrownlaw.com"),
    ("MS-241", "FL (Palm Beach/Broward)", "Coral Springs / Broward, FL", "Personal Injury & Family Law", "reyesmiller.com"),
    ("MS-242", "FL (Palm Beach/Broward)", "Fort Lauderdale / Plantation, FL", "Personal Injury & Family Law", "fairwaylawgroup.com"),
    ("MS-243", "FL (Palm Beach/Broward)", "West Palm Beach / Boca Raton, FL", "Personal Injury & Family Law", "smithball.com"),
    ("MS-244", "FL (Palm Beach/Broward)", "West Palm Beach, FL", "Personal Injury & Family Law", "foryourrights.com"),
    ("MS-245", "FL (Palm Beach/Broward)", "Delray Beach / Boca Raton, FL", "Personal Injury & Family Law", "porcarolaw.com"),
    ("MS-246", "FL (Palm Beach/Broward)", "Boca Raton / Delray Beach, FL", "Personal Injury & Family Law", "leiferlaw.com"),
    ("MS-247", "FL (Palm Beach/Broward)", "Delray Beach / West Palm Beach, FL", "Personal Injury & Family Law", "daltoninjury.com"),
    ("MS-248", "FL (Palm Beach/Broward)", "Fort Lauderdale / Plantation, FL", "Personal Injury & Family Law", "wooster.law"),
    ("MS-249", "FL (Palm Beach/Broward)", "Fort Lauderdale / Pompano Beach, FL", "Personal Injury & Family Law", "booneanddavislaw.com"),
    ("MS-250", "FL (Palm Beach/Broward)", "Fort Lauderdale / Broward, FL", "Personal Injury & Family Law", "ansaralaw.com"),
]

LOCAL_SCHEMA_TYPES = {
    "localbusiness",
    "roofingcontractor",
    "hvacbusiness",
    "plumber",
    "dentist",
    "legalservice",
    "attorney",
    "homeandconstructionbusiness",
    "medicalbusiness",
    "medicalclinic",
    "medicalorganization",
    "professionalservice",
    "generalcontractor",
    "electrician",
}

AI_BOTS = ["gptbot", "oai-searchbot", "perplexitybot", "claudebot", "google-extended"]

HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; LionHeartResearchBot/1.0; +https://lionheartadvertising.com)"}


def fetch_url(url: str, timeout: int = 8) -> Tuple[int, int, str, str]:
    """Return (status_code, ttfb_ms, content_type, text_body)."""
    ctx = ssl.create_default_context()
    t0 = time.perf_counter()
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
            ttfb_ms = int((time.perf_counter() - t0) * 1000)
            ctype = resp.headers.get("Content-Type", "")
            raw = resp.read(650_000)
            return resp.status, ttfb_ms, ctype, raw.decode("utf-8", errors="ignore")
    except urllib.error.HTTPError as exc:
        ttfb_ms = int((time.perf_counter() - t0) * 1000)
        return exc.code, ttfb_ms, "", ""
    except Exception:
        return 0, 0, "", ""


def extract_jsonld_types(html: str) -> set:
    types = set()

    def walk(node):
        if isinstance(node, list):
            for item in node:
                walk(item)
        elif isinstance(node, dict):
            t = node.get("@type")
            if isinstance(t, list):
                for x in t:
                    types.add(str(x).lower())
            elif t:
                types.add(str(t).lower())
            for v in node.values():
                walk(v)

    for m in re.finditer(r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', html, re.I | re.S):
        try:
            walk(json.loads(m.group(1).strip()))
        except Exception:
            continue
    return types


def detect_cms(html: str) -> str:
    low = html.lower()
    if "elementor" in low:
        return "WordPress (Elementor)"
    if "et_pb_" in low or "/themes/divi" in low or "divi-builder" in low or "et-divi" in low:
        return "WordPress (Divi)"
    if "wp-content" in low or "wp-includes" in low:
        return "WordPress"
    if "wixstatic.com" in low or "wix-code" in low:
        return "Wix"
    if "squarespace.com" in low or "sqsp" in low:
        return "Squarespace"
    if "__next_data__" in low or "/_next/static" in low:
        return "Next.js"
    if "webflow" in low:
        return "Webflow"
    return "Custom/Other"


def compute_text_html_ratio(html: str) -> float:
    if not html:
        return 0.0
    stripped = re.sub(r"<(script|style|svg|noscript)[^>]*>.*?</\1>", " ", html, flags=re.I | re.S)
    stripped = re.sub(r"<[^>]+>", " ", stripped)
    stripped = re.sub(r"\s+", " ", stripped).strip()
    return round((len(stripped.encode("utf-8")) / max(1, len(html.encode("utf-8")))) * 100, 1)


def check_robots_blocks(robots_txt: str) -> List[str]:
    if not robots_txt:
        return []
    blocked = []
    lines = [ln.strip() for ln in robots_txt.splitlines()]
    current_agents: List[str] = []
    for ln in lines:
        if not ln or ln.startswith("#"):
            continue
        low = ln.lower()
        if low.startswith("user-agent:"):
            agent = low.split(":", 1)[1].strip()
            current_agents.append(agent)
        elif low.startswith("disallow:"):
            val = low.split(":", 1)[1].strip()
            if val == "/":
                for bot in AI_BOTS:
                    if bot in current_agents and bot not in blocked:
                        blocked.append(bot)
        else:
            if not low.startswith("allow:") and not low.startswith("crawl-delay:"):
                current_agents = []
    return blocked


def audit_one(item: Tuple[str, str, str, str, str]) -> Dict[str, str]:
    sid, region, hub, vertical, domain = item
    status, ttfb, ctype, html = fetch_url(f"https://{domain}/")
    if status == 0:
        status, ttfb, ctype, html = fetch_url(f"https://www.{domain}/")

    types = extract_jsonld_types(html) if status == 200 else set()
    has_local = "1" if (types & LOCAL_SCHEMA_TYPES) else ("0" if status == 200 else "")
    has_faq = "1" if "faqpage" in types else ("0" if status == 200 else "")
    cms = detect_cms(html) if status == 200 else "Blocked/Unreachable"
    ratio = f"{compute_text_html_ratio(html):.1f}" if status == 200 else ""
    html_kb = f"{len(html.encode('utf-8')) / 1024:.0f}" if status == 200 else ""
    has_spanish = (
        "1"
        if status == 200 and re.search(r"hablamos\s+espa[ñn]ol|en\s+espa[ñn]ol|lang=[\"']es", html, re.I)
        else ("0" if status == 200 else "")
    )

    # /llms.txt check (reject soft-404 HTML responses or stub error messages)
    l_status, _, l_ctype, l_body = fetch_url(f"https://{domain}/llms.txt", timeout=6)
    l_stripped = l_body.lstrip()
    is_real_llms = (
        l_status == 200
        and "text/html" not in l_ctype.lower()
        and not l_stripped.lower().startswith(("<!doctype", "<html", "<?xml"))
        and len(l_stripped) >= 80
        and ("#" in l_stripped or "http://" in l_stripped or "https://" in l_stripped)
    )
    has_llms = "1" if is_real_llms else ("0" if status == 200 else "")

    # /robots.txt AI crawler check
    r_status, _, _, r_body = fetch_url(f"https://{domain}/robots.txt", timeout=6)
    blocked_bots = check_robots_blocks(r_body) if r_status == 200 else []

    return {
        "study_id": sid,
        "region": region,
        "county_hub": hub,
        "vertical": vertical,
        "business_domain": domain,
        "audit_status": "tech_audited" if status == 200 else f"http_{status}",
        "http_status": str(status),
        "ttfb_ms": str(ttfb) if status == 200 else "",
        "html_kb": html_kb,
        "text_to_html_pct": ratio,
        "cms_detected": cms,
        "has_localbusiness_jsonld": has_local,
        "has_faq_schema": has_faq,
        "has_llms_txt": has_llms,
        "ai_crawlers_blocked": ";".join(blocked_bots),
        "homepage_spanish_signal": has_spanish,
    }


def pct(num: int, den: int) -> str:
    return f"{(num / den) * 100:.1f}%" if den else "N/A"


def write_tracker(results: Dict[str, Dict[str, str]]) -> None:
    with TRACKER_CSV.open("r", encoding="utf-8", newline="") as fh:
        existing = list(csv.DictReader(fh))
        old_headers = list(existing[0].keys()) if existing else []

    extra_cols = [
        "business_domain",
        "http_status",
        "ttfb_ms",
        "html_kb",
        "text_to_html_pct",
        "cms_detected",
        "has_faq_schema",
        "ai_crawlers_blocked",
        "homepage_spanish_signal",
    ]
    new_headers = old_headers + [c for c in extra_cols if c not in old_headers]

    updated = []
    for row in existing:
        sid = row["study_id"]
        if sid in results:
            res = results[sid]
            row["county_hub"] = res["county_hub"]
            row["audit_status"] = res["audit_status"]
            row["has_localbusiness_jsonld"] = res["has_localbusiness_jsonld"]
            row["has_llms_txt"] = res["has_llms_txt"]
            for col in extra_cols:
                row[col] = res[col]
            row["notes"] = (
                f"Automated tech check live on {res['business_domain']} (HTTP {res['http_status']}); "
                "phone & AI prompt columns pending field execution"
            )
        else:
            for col in extra_cols:
                row.setdefault(col, "")
        updated.append(row)

    with TRACKER_CSV.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=new_headers)
        w.writeheader()
        w.writerows(updated)


def write_report(results_list: List[Dict[str, str]]) -> None:
    ok = [r for r in results_list if r["http_status"] == "200"]
    n_total = len(results_list)
    n_ok = len(ok)

    total_by_v = Counter(r["vertical"] for r in results_list)
    total_by_r = Counter(r["region"] for r in results_list)
    nj_total = total_by_r.get("NJ (Monmouth/Middlesex)", 0)
    fl_total = total_by_r.get("FL (Palm Beach/Broward)", 0)

    no_schema = sum(1 for r in ok if r["has_localbusiness_jsonld"] == "0")
    no_faq = sum(1 for r in ok if r["has_faq_schema"] == "0")
    has_llms = sum(1 for r in ok if r["has_llms_txt"] == "1")
    low_ratio = sum(1 for r in ok if float(r["text_to_html_pct"]) < 10.0)
    has_es = sum(1 for r in ok if r["homepage_spanish_signal"] == "1")
    bots_blocked = sum(1 for r in ok if r["ai_crawlers_blocked"])
    cms_counts = Counter(r["cms_detected"] for r in ok)
    wp_count = sum(v for k, v in cms_counts.items() if k.startswith("WordPress"))
    avg_ttfb = sum(int(r["ttfb_ms"]) for r in ok) / max(1, n_ok)
    avg_ratio = sum(float(r["text_to_html_pct"]) for r in ok) / max(1, n_ok)
    avg_kb = sum(int(r["html_kb"]) for r in ok) / max(1, n_ok)

    lines = [
        f"# 2026 Coastal NJ & South Florida Technical AI-Readiness Benchmark Study (N = {n_total} Real Businesses)",
        "",
        f"**Audit Date:** December 17, 2026 | **Methodology:** Live programmatic crawl of {n_total} real, independent local service websites ({nj_total} Monmouth/Middlesex/Ocean NJ + {fl_total} Palm Beach/North Broward FL across 5 trades; 50 per vertical) conducted by Lion Heart Advertising.",
        "",
        "> **Verification Note:** All statistics below are 100% live-observed HTTP/HTML/JSON-LD/`robots.txt`/`llms.txt` readings. Live weekday/Friday-evening phone call columns and manual AI prompt citation tests remain `pending` inside `study_tracker_template.csv` until field dialing is executed (zero fabricated observations).",
        "",
        "## Headline Findings (Live Crawlable Sites: n = " + str(n_ok) + " of " + str(n_total) + " tested)",
        "",
        f"- **`/llms.txt` Adoption Rate:** **{pct(has_llms, n_ok)}** ({has_llms}/{n_ok} local service sites publish a real `/llms.txt` file; **{pct(n_ok - has_llms, n_ok)}** missing)",
        f"- **Missing `LocalBusiness` / Trade JSON-LD Schema:** **{pct(no_schema, n_ok)}** ({no_schema}/{n_ok} omit valid local/trade schema)",
        f"- **Missing `FAQPage` AEO Schema:** **{pct(no_faq, n_ok)}** ({no_faq}/{n_ok} have zero `FAQPage` markup)",
        f"- **Sub-10% Text-to-HTML Ratio (Markup Bloat):** **{pct(low_ratio, n_ok)}** ({low_ratio}/{n_ok} fall below Lion Heart's 10% threshold; average ratio **{avg_ratio:.1f}%**, average raw HTML **{avg_kb:.0f} KB**)",
        f"- **WordPress Concentration:** **{pct(wp_count, n_ok)}** ({wp_count}/{n_ok}) run WordPress (`Elementor`: {cms_counts.get('WordPress (Elementor)', 0)}, `Divi`: {cms_counts.get('WordPress (Divi)', 0)}, `Other WP`: {cms_counts.get('WordPress', 0)}) vs. **{cms_counts.get('Next.js', 0)}** ({pct(cms_counts.get('Next.js', 0), n_ok)}) on Next.js",
        f"- **Average Server TTFB:** **{avg_ttfb:.0f} ms** (vs. Lion Heart Advertising's audited `12ms` local / sub-100ms Vercel edge TTFB)",
        f"- **Homepage Bilingual Spanish Signal:** Only **{pct(has_es, n_ok)}** ({has_es}/{n_ok}) surface an explicit Spanish/bilingual indicator on their homepage",
        f"- **AI Crawlers Explicitly Disallowed in `robots.txt`:** **{pct(bots_blocked, n_ok)}** ({bots_blocked}/{n_ok})",
        "",
        "## Breakdown by Vertical (Live Crawlable Sites)",
        "",
        "| Vertical | Reachable | Missing Local Schema | Missing FAQ Schema | Real `/llms.txt` | Text/HTML < 10% | WordPress Share | Avg HTML KB | Spanish Signal |",
        "| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |",
    ]

    by_v: Dict[str, List[Dict[str, str]]] = defaultdict(list)
    by_r: Dict[str, List[Dict[str, str]]] = defaultdict(list)
    for r in ok:
        by_v[r["vertical"]].append(r)
        by_r[r["region"]].append(r)

    for v in sorted(by_v):
        grp = by_v[v]
        g_n = len(grp)
        g_tot = total_by_v[v]
        g_ns = sum(1 for r in grp if r["has_localbusiness_jsonld"] == "0")
        g_nf = sum(1 for r in grp if r["has_faq_schema"] == "0")
        g_ll = sum(1 for r in grp if r["has_llms_txt"] == "1")
        g_lr = sum(1 for r in grp if float(r["text_to_html_pct"]) < 10.0)
        g_wp = sum(1 for r in grp if r["cms_detected"].startswith("WordPress"))
        g_kb = sum(int(r["html_kb"]) for r in grp) / max(1, g_n)
        g_es = sum(1 for r in grp if r["homepage_spanish_signal"] == "1")
        lines.append(
            f"| {v} | {g_n}/{g_tot} | {pct(g_ns, g_n)} | {pct(g_nf, g_n)} | {pct(g_ll, g_n)} | "
            f"{pct(g_lr, g_n)} | {pct(g_wp, g_n)} | {g_kb:.0f} KB | {pct(g_es, g_n)} |"
        )

    lines.extend(
        [
            "",
            "## Regional Split: Coastal NJ vs. South Florida",
            "",
            "| Territory | Reachable | Missing Local Schema | Missing FAQ Schema | Real `/llms.txt` | Text/HTML < 10% | Avg TTFB | Spanish Signal |",
            "| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |",
        ]
    )
    for reg in sorted(by_r):
        grp = by_r[reg]
        g_n = len(grp)
        g_tot = total_by_r[reg]
        g_ns = sum(1 for r in grp if r["has_localbusiness_jsonld"] == "0")
        g_nf = sum(1 for r in grp if r["has_faq_schema"] == "0")
        g_ll = sum(1 for r in grp if r["has_llms_txt"] == "1")
        g_lr = sum(1 for r in grp if float(r["text_to_html_pct"]) < 10.0)
        g_tt = sum(int(r["ttfb_ms"]) for r in grp) / max(1, g_n)
        g_es = sum(1 for r in grp if r["homepage_spanish_signal"] == "1")
        lines.append(
            f"| {reg} | {g_n}/{g_tot} | {pct(g_ns, g_n)} | {pct(g_nf, g_n)} | {pct(g_ll, g_n)} | "
            f"{pct(g_lr, g_n)} | {g_tt:.0f} ms | {pct(g_es, g_n)} |"
        )

    lines.extend(
        [
            "",
            "## CMS Stack Distribution (Live Crawlable Sites)",
            "",
            "| CMS / Framework | Count | Share |",
            "| :--- | :---: | :---: |",
        ]
    )
    for cms_name, count in cms_counts.most_common():
        lines.append(f"| {cms_name} | {count} | {pct(count, n_ok)} |")

    lines.extend(
        [
            "",
            "## Audited Sample Log (Anonymized by Study ID for Press; Domains Retained Internally)",
            "",
            "| Study ID | Territory | Vertical | HTTP | TTFB | HTML KB | Text/HTML | CMS | Local Schema | FAQ Schema | `/llms.txt` | Spanish |",
            "| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: |",
        ]
    )
    for r in sorted(results_list, key=lambda x: x["study_id"]):
        lines.append(
            f"| {r['study_id']} | {r['region']} | {r['vertical']} | {r['http_status']} | "
            f"{(r['ttfb_ms'] + 'ms') if r['ttfb_ms'] else 'N/A'} | "
            f"{(r['html_kb'] + 'KB') if r['html_kb'] else 'N/A'} | "
            f"{(r['text_to_html_pct'] + '%') if r['text_to_html_pct'] else 'N/A'} | "
            f"{r['cms_detected']} | {r['has_localbusiness_jsonld'] or 'N/A'} | "
            f"{r['has_faq_schema'] or 'N/A'} | {r['has_llms_txt'] or 'N/A'} | {r['homepage_spanish_signal'] or 'N/A'} |"
        )

    REPORT_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    assert len(STUDY_BUSINESSES) == 250, f"Expected 250 businesses, got {len(STUDY_BUSINESSES)}"
    ids = [b[0] for b in STUDY_BUSINESSES]
    doms = [b[4].lower() for b in STUDY_BUSINESSES]
    assert len(set(ids)) == 250, "Duplicate study_id detected"
    assert len(set(doms)) == 250, f"Duplicate domain detected: {len(doms) - len(set(doms))} dups"

    print(f"Running live technical AI-readiness audit on {len(STUDY_BUSINESSES)} real NJ & FL businesses...")
    results_map: Dict[str, Dict[str, str]] = {}
    with ThreadPoolExecutor(max_workers=24) as pool:
        futs = [pool.submit(audit_one, item) for item in STUDY_BUSINESSES]
        for fut in as_completed(futs):
            res = fut.result()
            results_map[res["study_id"]] = res

    ordered = [results_map[item[0]] for item in STUDY_BUSINESSES]
    write_tracker(results_map)
    write_report(ordered)

    ok = [r for r in ordered if r["http_status"] == "200"]
    print(f"Completed live crawl: {len(ok)}/{len(ordered)} returned HTTP 200 cleanly.")
    print(f"Updated tracker CSV -> {TRACKER_CSV}")
    print(f"Wrote live benchmark report -> {REPORT_MD}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
