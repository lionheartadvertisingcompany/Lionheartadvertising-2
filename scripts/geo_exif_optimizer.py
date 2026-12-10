#!/usr/bin/env python3
"""
Lion Heart Advertising — Atlantic Highlands, NJ Geo-Circumference EXIF & XMP Image Optimizer
------------------------------------------------------------------------------------------
Embeds standards-compliant EXIF 2.32 (IFD0, ExifIFD, GPSInfo, Windows XP tags, 5-star Rating)
and Adobe XMP / IPTC Core location metadata into JPEGs mapped across the 20-mile Atlantic
Highlands, NJ Monmouth County geo-circumference.

Usage:
  1. Build complete GBP upload pack + losslessly enrich public/assets/*.jpg + KML + manifests:
       python scripts/geo_exif_optimizer.py build-all

  2. Geo-tag any new custom photo to a specific Atlantic Highlands circumference hub:
       python scripts/geo_exif_optimizer.py tag path/to/photo.jpg --location red-bank-nj --title "Red Bank NJ Local SEO & AI Voice" --output out.jpg

  3. List all supported Atlantic Highlands geo-circumference hubs:
       python scripts/geo_exif_optimizer.py list-locations

  4. Audit EXIF/GPS/XMP tags on any JPEG file or folder:
       python scripts/geo_exif_optimizer.py inspect gbp-optimization/images
"""

from __future__ import annotations

import argparse
import csv
import datetime
import glob
import io
import json
import math
import os
import struct
import sys
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import Dict, List, Optional, Tuple
from xml.sax.saxutils import escape as xml_escape

from PIL import Image, ImageOps
from PIL.ExifTags import Base, GPS, IFD
from PIL.TiffImagePlugin import IFDRational

# ---------------------------------------------------------------------------
# Brand NAP & Entity Constants (Must stay 100% identical to GBP + JSON-LD + llms.txt)
# ---------------------------------------------------------------------------
BRAND_NAME = "Lion Heart Advertising"
HQ_STREET = "66 West Washington Ave"
HQ_CITY = "Atlantic Highlands"
HQ_STATE = "NJ"
HQ_STATE_FULL = "New Jersey"
HQ_ZIP = "07716"
HQ_COUNTRY = "United States"
HQ_COUNTRY_CODE = "US"
HQ_PHONE = "(732) 757-4841"
HQ_WEBSITE = "https://lionheartadvertising.com"
HQ_LAT = 40.4079
HQ_LNG = -74.0343
HQ_ELEVATION_M = 45.0
COPYRIGHT_NOTICE = (
    f"Copyright 2026 {BRAND_NAME} | {HQ_STREET}, {HQ_CITY}, {HQ_STATE} {HQ_ZIP} | {HQ_PHONE}"
)
# Verified South Florida Regional Hub (Delray Beach, FL)
FL_STREET = "2235 Spring Harbor Drive"
FL_CITY = "Delray Beach"
FL_STATE = "FL"
FL_STATE_FULL = "Florida"
FL_ZIP = "33445"
FL_LAT = 26.4465
FL_LNG = -80.0956
FL_COPYRIGHT_NOTICE = (
    f"Copyright 2026 {BRAND_NAME} | {FL_STREET}, {FL_CITY}, {FL_STATE} {FL_ZIP} | {HQ_PHONE}"
)
SOFTWARE_TAG = "Lion Heart Advertising GEO EXIF Optimizer"
TIMESTAMP_EXIF = datetime.datetime.now().strftime("%Y:%m:%d %H:%M:%S")
TIMESTAMP_ISO = datetime.datetime.now().strftime("%Y-%m-%dT%H:%M:%S-05:00")


@dataclass(frozen=True)
class GeoHub:
    slug: str
    name: str
    city: str
    county: str
    state: str
    zip_codes: Tuple[str, ...]
    ring: str
    distance_miles: float
    lat: float
    lng: float
    elevation_m: float
    corridor: str
    page_url: str
    keywords: Tuple[str, ...]


# Verified NJ land coordinates across the 20-mile Atlantic Highlands circumference
# (Zero ocean/bay coordinates; exact matches to lib/locations-ring-1.ts & ring-2.ts)
GEO_HUBS: Dict[str, GeoHub] = {
    "atlantic-highlands-nj": GeoHub(
        slug="atlantic-highlands-nj",
        name="Atlantic Highlands, NJ (HQ)",
        city="Atlantic Highlands",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07716",),
        ring="HQ Hub (0 Miles)",
        distance_miles=0.0,
        lat=40.4079,
        lng=-74.0343,
        elevation_m=45.0,
        corridor="66 West Washington Ave, First Avenue & Route 36",
        page_url=f"{HQ_WEBSITE}/locations/atlantic-highlands-nj",
        keywords=(
            "Atlantic Highlands NJ SEO Agency",
            "Lion Heart Advertising",
            "66 West Washington Ave Atlantic Highlands 07716",
            "Monmouth County GEO Agency",
            "Answer Engine Optimization NJ",
            "Google Business Profile Optimization Atlantic Highlands",
            "24/7 AI Voice Receptionist NJ",
        ),
    ),
    "atlantic-highlands-first-ave": GeoHub(
        slug="atlantic-highlands-first-ave",
        name="Atlantic Highlands First Ave & Harbor, NJ",
        city="Atlantic Highlands",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07716",),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=0.4,
        lat=40.4106,
        lng=-74.0349,
        elevation_m=14.0,
        corridor="First Avenue Business District & Atlantic Highlands Harbor",
        page_url=f"{HQ_WEBSITE}/locations/atlantic-highlands-nj",
        keywords=(
            "Atlantic Highlands Digital Marketing",
            "First Avenue Atlantic Highlands NJ SEO",
            "Bayshore Generative Engine Optimization",
            "Autonomous SEO AEO GEO Engine",
            "Monmouth County AI Marketing Agency",
        ),
    ),
    "highlands-nj": GeoHub(
        slug="highlands-nj",
        name="Highlands, NJ",
        city="Highlands",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07732",),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=2.5,
        lat=40.4051,
        lng=-73.9918,
        elevation_m=38.0,
        corridor="Bay Avenue, Route 36 & Sandy Hook Gateway",
        page_url=f"{HQ_WEBSITE}/locations/highlands-nj",
        keywords=(
            "Highlands NJ Local SEO",
            "07732 Digital Marketing Agency",
            "Sandy Hook Corridor Google Business Profile",
            "Bay Avenue Highlands NJ AEO GEO",
            "24/7 AI Voice Lead Capture Highlands NJ",
        ),
    ),
    "middletown-nj": GeoHub(
        slug="middletown-nj",
        name="Middletown, NJ",
        city="Middletown",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07748", "07737", "07718", "07752", "07758", "07738"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=4.0,
        lat=40.3962,
        lng=-74.1157,
        elevation_m=32.0,
        corridor="Route 35, Route 36, Leonardo, Belford, Navesink & Lincroft",
        page_url=f"{HQ_WEBSITE}/locations/middletown-nj",
        keywords=(
            "Middletown NJ SEO Agency",
            "Route 35 Middletown Local SEO",
            "07748 Google Map Pack Optimization",
            "Leonardo Belford Navesink Lincroft GEO",
            "AI Voice Receptionist Middletown NJ",
        ),
    ),
    "rumson-fair-haven-nj": GeoHub(
        slug="rumson-fair-haven-nj",
        name="Rumson & Fair Haven, NJ",
        city="Rumson",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07760", "07704"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=4.5,
        lat=40.3712,
        lng=-74.0001,
        elevation_m=9.0,
        corridor="River Road, Ridge Road & Oceanic Bridge (Two River Peninsula)",
        page_url=f"{HQ_WEBSITE}/locations/rumson-fair-haven-nj",
        keywords=(
            "Rumson NJ SEO Agency",
            "Fair Haven NJ Digital Marketing",
            "Two River Peninsula GEO AEO",
            "07760 Luxury Contractor Web Design",
            "Next.js Web Development Rumson NJ",
        ),
    ),
    "sea-bright-monmouth-beach-nj": GeoHub(
        slug="sea-bright-monmouth-beach-nj",
        name="Sea Bright & Monmouth Beach, NJ",
        city="Sea Bright",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07760", "07750"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=5.5,
        lat=40.3609,
        lng=-73.9735,
        elevation_m=4.0,
        corridor="Ocean Avenue (Route 36) & Shrewsbury River Corridor",
        page_url=f"{HQ_WEBSITE}/locations/sea-bright-monmouth-beach-nj",
        keywords=(
            "Sea Bright NJ Local SEO",
            "Monmouth Beach 07750 Digital Marketing",
            "Ocean Avenue NJ Google Business Profile",
            "Coastal Real Estate SEO NJ",
            "AI Voice Receptionist Sea Bright NJ",
        ),
    ),
    "red-bank-nj": GeoHub(
        slug="red-bank-nj",
        name="Red Bank, NJ",
        city="Red Bank",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07701",),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=6.0,
        lat=40.3471,
        lng=-74.0643,
        elevation_m=15.0,
        corridor="Broad Street, Monmouth Street & Riverview Medical Corridor",
        page_url=f"{HQ_WEBSITE}/locations/red-bank-nj",
        keywords=(
            "Red Bank NJ SEO Agency",
            "07701 Answer Engine Optimization",
            "Broad Street Red Bank Digital Marketing",
            "Red Bank GEO ChatGPT Search Optimization",
            "Affordable Red Bank Marketing Agency",
        ),
    ),
    "holmdel-hazlet-nj": GeoHub(
        slug="holmdel-hazlet-nj",
        name="Holmdel & Hazlet, NJ",
        city="Holmdel",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07733", "07730"),
        ring="Outer Ring (6–15 Miles)",
        distance_miles=8.0,
        lat=40.3712,
        lng=-74.1802,
        elevation_m=48.0,
        corridor="Bell Works Metroburb, Route 35, Route 36 & GSP Exit 114/117",
        page_url=f"{HQ_WEBSITE}/locations/holmdel-hazlet-nj",
        keywords=(
            "Holmdel NJ B2B SEO Agency",
            "Bell Works Digital Marketing Agency",
            "Hazlet NJ 07730 Local SEO",
            "Custom AI App Development Holmdel NJ",
            "Route 35 Hazlet Google Business Profile",
        ),
    ),
    "shrewsbury-eatontown-tinton-falls-nj": GeoHub(
        slug="shrewsbury-eatontown-tinton-falls-nj",
        name="Shrewsbury, Eatontown & Tinton Falls, NJ",
        city="Eatontown",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07702", "07724", "07753"),
        ring="Outer Ring (6–15 Miles)",
        distance_miles=9.0,
        lat=40.3059,
        lng=-74.0604,
        elevation_m=18.0,
        corridor="Route 35, Fort Monmouth & Netflix Studios Corridor, GSP Exit 105",
        page_url=f"{HQ_WEBSITE}/locations/shrewsbury-eatontown-tinton-falls-nj",
        keywords=(
            "Shrewsbury NJ SEO Agency",
            "Eatontown 07724 Digital Marketing",
            "Tinton Falls 07753 Local SEO GEO",
            "Fort Monmouth Corridor Digital PR",
            "Route 35 Monmouth County AI Marketing",
        ),
    ),
    "long-branch-nj": GeoHub(
        slug="long-branch-nj",
        name="Long Branch, NJ",
        city="Long Branch",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07740", "07764"),
        ring="Outer Ring (6–15 Miles)",
        distance_miles=9.5,
        lat=40.3043,
        lng=-73.9924,
        elevation_m=8.0,
        corridor="Pier Village, Broadway, West End & Monmouth Medical Corridor",
        page_url=f"{HQ_WEBSITE}/locations/long-branch-nj",
        keywords=(
            "Long Branch NJ SEO Agency",
            "Pier Village Local SEO & AEO",
            "Bilingual AI Voice Receptionist Long Branch NJ",
            "07740 West Long Branch Digital Marketing",
            "Content Creation & GEO Long Branch NJ",
        ),
    ),
    "keyport-aberdeen-matawan-nj": GeoHub(
        slug="keyport-aberdeen-matawan-nj",
        name="Keyport, Aberdeen & Matawan, NJ",
        city="Keyport",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07735", "07747", "07734"),
        ring="Outer Ring (6–15 Miles)",
        distance_miles=10.5,
        lat=40.4328,
        lng=-74.2054,
        elevation_m=12.0,
        corridor="Route 35, Route 36, Route 34 & GSP Exit 117 Bayshore Gateway",
        page_url=f"{HQ_WEBSITE}/locations/keyport-aberdeen-matawan-nj",
        keywords=(
            "Keyport NJ Local SEO Agency",
            "Aberdeen Matawan 07747 Digital Marketing",
            "Bayshore NJ Google Map Pack SEO",
            "Keansburg Union Beach Lead Generation",
            "24/7 Missed Call Text Back Keyport NJ",
        ),
    ),
    "colts-neck-marlboro-nj": GeoHub(
        slug="colts-neck-marlboro-nj",
        name="Colts Neck & Marlboro, NJ",
        city="Colts Neck",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07722", "07746", "07751"),
        ring="Outer Ring (6–15 Miles)",
        distance_miles=12.0,
        lat=40.2923,
        lng=-74.1835,
        elevation_m=28.0,
        corridor="Route 34, Route 18, Route 9 & County Route 537",
        page_url=f"{HQ_WEBSITE}/locations/colts-neck-marlboro-nj",
        keywords=(
            "Colts Neck NJ SEO Agency",
            "Marlboro Morganville Digital Marketing",
            "07722 High-Ticket Contractor Branding",
            "Route 9 Monmouth County GEO AEO",
            "AI Voice Concierge Marlboro NJ",
        ),
    ),
    "asbury-park-ocean-township-nj": GeoHub(
        slug="asbury-park-ocean-township-nj",
        name="Asbury Park & Ocean Township, NJ",
        city="Asbury Park",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07712", "07755", "07753"),
        ring="Outer Ring (6–15 Miles)",
        distance_miles=14.0,
        lat=40.2204,
        lng=-74.0121,
        elevation_m=7.0,
        corridor="Cookman Avenue, Boardwalk, Route 35 & Route 66 Oakhurst",
        page_url=f"{HQ_WEBSITE}/locations/asbury-park-ocean-township-nj",
        keywords=(
            "Asbury Park NJ SEO Agency",
            "Ocean Township 07712 Local SEO",
            "Cookman Avenue Hospitality GEO AEO",
            "Oakhurst Wanamassa Google Business Profile",
            "24/7 AI Voice Receptionist Asbury Park NJ",
        ),
    ),
    # Extended 15-20 Mile Circumference Anchors (Monmouth County NJ land)
    "leonardo-belford-nj": GeoHub(
        slug="leonardo-belford-nj",
        name="Leonardo & Belford, NJ",
        city="Leonardo",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07737", "07718"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=1.6,
        lat=40.4159,
        lng=-74.0601,
        elevation_m=6.0,
        corridor="Route 36 Bayshore & Belford Ferry Terminal",
        page_url=f"{HQ_WEBSITE}/locations/middletown-nj",
        keywords=(
            "Leonardo NJ Local SEO",
            "Belford 07718 Digital Marketing",
            "Route 36 Bayshore SEO Agency",
            "Atlantic Highlands Neighbor Marketing",
        ),
    ),
    "little-silver-oceanport-nj": GeoHub(
        slug="little-silver-oceanport-nj",
        name="Little Silver & Oceanport, NJ",
        city="Little Silver",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07739", "07757"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=5.2,
        lat=40.3359,
        lng=-74.0396,
        elevation_m=7.0,
        corridor="Branch Avenue, Markham Place & Fort Monmouth East",
        page_url=f"{HQ_WEBSITE}/locations/red-bank-nj",
        keywords=(
            "Little Silver NJ SEO",
            "Oceanport 07757 Digital Marketing",
            "Two River Local Search Agency",
            "Monmouth Park Corridor SEO GEO",
        ),
    ),
    "freehold-nj": GeoHub(
        slug="freehold-nj",
        name="Freehold, NJ",
        city="Freehold",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07728",),
        ring="Extended Ring (15–20 Miles)",
        distance_miles=16.5,
        lat=40.2601,
        lng=-74.2738,
        elevation_m=52.0,
        corridor="Main Street Freehold, Route 9 & Route 33",
        page_url=f"{HQ_WEBSITE}/locations",
        keywords=(
            "Freehold NJ SEO Agency",
            "07728 Monmouth County Digital Marketing",
            "Route 9 Freehold Local SEO GEO",
            "24/7 AI Voice Receptionist Freehold NJ",
        ),
    ),
    "belmar-wall-nj": GeoHub(
        slug="belmar-wall-nj",
        name="Belmar & Wall Township, NJ",
        city="Belmar",
        county="Monmouth County",
        state="NJ",
        zip_codes=("07719", "07762"),
        ring="Extended Ring (15–20 Miles)",
        distance_miles=17.0,
        lat=40.1784,
        lng=-74.0218,
        elevation_m=6.0,
        corridor="Main Street Belmar, Route 35, Route 138 & Wall Township",
        page_url=f"{HQ_WEBSITE}/locations",
        keywords=(
            "Belmar NJ Local SEO",
            "Wall Township 07719 Digital Marketing",
            "Jersey Shore GEO AEO Agency",
            "Monmouth County Google Business Profile",
        ),
    ),
    # -----------------------------------------------------------------------
    # South Florida 20-Mile Delray Beach Circumference Hubs (Verified FL Land)
    # -----------------------------------------------------------------------
    "delray-beach-fl": GeoHub(
        slug="delray-beach-fl",
        name="Delray Beach, FL (Regional Hub)",
        city="Delray Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33445", "33483", "33444", "33446", "33484"),
        ring="FL Hub (0 Miles)",
        distance_miles=0.0,
        lat=26.4465,
        lng=-80.0956,
        elevation_m=5.0,
        corridor="2235 Spring Harbor Drive, Atlantic Avenue, Linton Blvd & Pineapple Grove",
        page_url=f"{HQ_WEBSITE}/locations/delray-beach-fl",
        keywords=(
            "Delray Beach FL SEO Agency",
            "Lion Heart Advertising Delray Beach",
            "2235 Spring Harbor Drive Delray Beach 33445",
            "Palm Beach County GEO AEO Agency",
            "Atlantic Avenue Delray Beach Digital Marketing",
            "Bilingual AI Voice Receptionist Delray Beach FL",
        ),
    ),
    "highland-beach-gulf-stream-fl": GeoHub(
        slug="highland-beach-gulf-stream-fl",
        name="Highland Beach & Gulf Stream, FL",
        city="Highland Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33487", "33483"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=3.5,
        lat=26.3998,
        lng=-80.0664,
        elevation_m=4.0,
        corridor="South Ocean Blvd (A1A), Gulf Stream & Intracoastal Barrier Island",
        page_url=f"{HQ_WEBSITE}/locations/highland-beach-gulf-stream-fl",
        keywords=(
            "Highland Beach FL SEO Agency",
            "Gulf Stream FL Digital Marketing",
            "A1A Barrier Island Luxury Contractor SEO",
            "33487 Real Estate & Marine GEO AEO",
            "AI Voice Concierge Highland Beach FL",
        ),
    ),
    "west-delray-kings-point-fl": GeoHub(
        slug="west-delray-kings-point-fl",
        name="West Delray Beach & Delray Marketplace, FL",
        city="Delray Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33446", "33484"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=4.0,
        lat=26.4618,
        lng=-80.1619,
        elevation_m=6.0,
        corridor="West Atlantic Avenue, Jog Road, Lyons Road, Delray Marketplace & Turnpike Exit 81",
        page_url=f"{HQ_WEBSITE}/locations/west-delray-kings-point-fl",
        keywords=(
            "West Delray Beach FL SEO Agency",
            "33446 Delray Marketplace Local SEO",
            "Kings Point & Jog Road Digital Marketing",
            "West Atlantic Ave Medical & Home Services GEO",
            "24/7 AI Voice Receptionist West Delray FL",
        ),
    ),
    "boynton-beach-fl": GeoHub(
        slug="boynton-beach-fl",
        name="Boynton Beach, FL",
        city="Boynton Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33435", "33436", "33426", "33437", "33472"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=4.5,
        lat=26.5254,
        lng=-80.0664,
        elevation_m=6.0,
        corridor="Boynton Beach Blvd, Federal Highway (US-1), Congress Ave, Boynton Harbor & I-95 Exit 57",
        page_url=f"{HQ_WEBSITE}/locations/boynton-beach-fl",
        keywords=(
            "Boynton Beach FL SEO Agency",
            "33435 Boynton Harbor Local SEO",
            "Congress Ave & Federal Hwy Google Maps SEO",
            "Boynton Beach Roofing & HVAC Lead Generation",
            "Bilingual AI Voice Receptionist Boynton Beach FL",
        ),
    ),
    "boca-raton-fl": GeoHub(
        slug="boca-raton-fl",
        name="Boca Raton, FL",
        city="Boca Raton",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33431", "33432", "33433", "33434", "33486", "33487", "33496"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=5.5,
        lat=26.3683,
        lng=-80.1289,
        elevation_m=5.0,
        corridor="Mizner Park, Glades Road, Palmetto Park Road, Town Center, BRiC & Federal Highway",
        page_url=f"{HQ_WEBSITE}/locations/boca-raton-fl",
        keywords=(
            "Boca Raton FL SEO Agency",
            "Mizner Park & Glades Rd AEO GEO Agency",
            "33432 B2B Medical & Legal SEO Boca Raton",
            "Next.js Web Development Boca Raton FL",
            "AI Voice Receptionist Boca Raton FL",
        ),
    ),
    "ocean-ridge-briny-breezes-manalapan-fl": GeoHub(
        slug="ocean-ridge-briny-breezes-manalapan-fl",
        name="Ocean Ridge, Lantana & Manalapan, FL",
        city="Ocean Ridge",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33435", "33462"),
        ring="Inner Ring (0–6 Miles)",
        distance_miles=6.0,
        lat=26.5867,
        lng=-80.0520,
        elevation_m=4.0,
        corridor="Ocean Avenue (A1A), Lantana Road, Plaza del Mar & Intracoastal Corridor",
        page_url=f"{HQ_WEBSITE}/locations/ocean-ridge-briny-breezes-manalapan-fl",
        keywords=(
            "Ocean Ridge FL Local SEO Agency",
            "Manalapan & Lantana 33462 Digital Marketing",
            "Plaza del Mar Luxury Estate & Marine SEO",
            "Briny Breezes Coastal Hospitality GEO AEO",
            "24/7 AI Concierge Ocean Ridge FL",
        ),
    ),
    "deerfield-beach-lighthouse-point-fl": GeoHub(
        slug="deerfield-beach-lighthouse-point-fl",
        name="Deerfield Beach & Lighthouse Point, FL",
        city="Deerfield Beach",
        county="Broward County",
        state="FL",
        zip_codes=("33441", "33442", "33064"),
        ring="Outer Ring (6–18 Miles)",
        distance_miles=11.0,
        lat=26.3184,
        lng=-80.0998,
        elevation_m=4.0,
        corridor="Hillsboro Blvd, Federal Highway (US-1), I-95 Exit 42 & Deerfield Pier Corridor",
        page_url=f"{HQ_WEBSITE}/locations/deerfield-beach-lighthouse-point-fl",
        keywords=(
            "Deerfield Beach FL SEO Agency",
            "Lighthouse Point 33064 Digital Marketing",
            "Hillsboro Blvd & US-1 Google Map Pack SEO",
            "North Broward Marine & Home Service GEO",
            "Bilingual AI Voice Receptionist Deerfield Beach FL",
        ),
    ),
    "lake-worth-beach-greenacres-fl": GeoHub(
        slug="lake-worth-beach-greenacres-fl",
        name="Lake Worth Beach & Greenacres, FL",
        city="Lake Worth Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33460", "33461", "33463", "33467"),
        ring="Outer Ring (6–18 Miles)",
        distance_miles=11.5,
        lat=26.6168,
        lng=-80.0570,
        elevation_m=5.0,
        corridor="Lake Avenue, Lucerne Avenue, Dixie Highway, Jog Road & Lake Worth Pier",
        page_url=f"{HQ_WEBSITE}/locations/lake-worth-beach-greenacres-fl",
        keywords=(
            "Lake Worth Beach FL SEO Agency",
            "Greenacres 33463 Local SEO & Google Maps",
            "Lake Avenue Downtown Hospitality GEO AEO",
            "Bilingual English Spanish AI Voice Lake Worth FL",
            "Palm Beach County Small Business Marketing",
        ),
    ),
    "coral-springs-parkland-fl": GeoHub(
        slug="coral-springs-parkland-fl",
        name="Parkland & Coral Springs, FL",
        city="Coral Springs",
        county="Broward County",
        state="FL",
        zip_codes=("33067", "33076", "33065", "33071"),
        ring="Outer Ring (6–18 Miles)",
        distance_miles=14.0,
        lat=26.3101,
        lng=-80.2373,
        elevation_m=4.0,
        corridor="University Drive, Sample Road, Sawgrass Expressway & Holmberg Road",
        page_url=f"{HQ_WEBSITE}/locations/coral-springs-parkland-fl",
        keywords=(
            "Parkland FL SEO Agency",
            "Coral Springs 33076 Digital Marketing",
            "University Drive & Sample Rd Local SEO GEO",
            "Parkland Luxury Remodeling & Roofing SEO",
            "AI Voice Receptionist Coral Springs FL",
        ),
    ),
    "wellington-royal-palm-beach-fl": GeoHub(
        slug="wellington-royal-palm-beach-fl",
        name="Wellington & Royal Palm Beach, FL",
        city="Wellington",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33414", "33411", "33449"),
        ring="Outer Ring (6–18 Miles)",
        distance_miles=15.0,
        lat=26.6618,
        lng=-80.2414,
        elevation_m=6.0,
        corridor="Forest Hill Blvd, Southern Blvd, State Road 7 (US-441) & Equestrian Corridor",
        page_url=f"{HQ_WEBSITE}/locations/wellington-royal-palm-beach-fl",
        keywords=(
            "Wellington FL SEO Agency",
            "Royal Palm Beach 33414 Digital Marketing",
            "Winter Equestrian Festival Luxury Brand SEO",
            "Forest Hill Blvd & US-441 Local Map Pack",
            "24/7 AI Concierge Wellington FL",
        ),
    ),
    "pompano-beach-coconut-creek-fl": GeoHub(
        slug="pompano-beach-coconut-creek-fl",
        name="Pompano Beach & Coconut Creek, FL",
        city="Pompano Beach",
        county="Broward County",
        state="FL",
        zip_codes=("33060", "33062", "33066", "33073"),
        ring="Outer Ring (6–18 Miles)",
        distance_miles=15.5,
        lat=26.2379,
        lng=-80.1248,
        elevation_m=4.0,
        corridor="Atlantic Blvd, Promenade at Coconut Creek, Lyons Road, Fishing Village & I-95",
        page_url=f"{HQ_WEBSITE}/locations/pompano-beach-coconut-creek-fl",
        keywords=(
            "Pompano Beach FL SEO Agency",
            "Coconut Creek 33073 Digital Marketing",
            "Atlantic Blvd & I-95 Commercial Trades SEO",
            "Pompano Beach Fishing Village Hospitality GEO",
            "Bilingual AI Voice Receptionist Pompano Beach FL",
        ),
    ),
    "west-palm-beach-palm-beach-fl": GeoHub(
        slug="west-palm-beach-palm-beach-fl",
        name="West Palm Beach & Palm Beach, FL",
        city="West Palm Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33401", "33480", "33405", "33407", "33409"),
        ring="Outer Ring (6–18 Miles)",
        distance_miles=18.0,
        lat=26.7153,
        lng=-80.0534,
        elevation_m=6.0,
        corridor="Clematis Street, CityPlace, Worth Avenue, Okeechobee Blvd & Wall Street South",
        page_url=f"{HQ_WEBSITE}/locations/west-palm-beach-palm-beach-fl",
        keywords=(
            "West Palm Beach FL SEO Agency",
            "Palm Beach 33480 Worth Ave Digital Marketing",
            "Wall Street South B2B Financial & Legal GEO",
            "Clematis St & CityPlace AEO Agency",
            "Enterprise AI Voice Receptionist West Palm Beach FL",
        ),
    ),
}


# ---------------------------------------------------------------------------
# EXIF 2.32 + XMP/IPTC Builders & Lossless JPEG APP1 Injector
# ---------------------------------------------------------------------------
def decimal_to_dms_rational(decimal_deg: float) -> Tuple[IFDRational, IFDRational, IFDRational]:
    d = abs(decimal_deg)
    deg = int(d)
    min_f = (d - deg) * 60.0
    minute = int(min_f)
    sec = round((min_f - minute) * 60.0, 4)
    return (
        IFDRational(deg, 1),
        IFDRational(minute, 1),
        IFDRational(int(round(sec * 10000)), 10000),
    )


def decimal_to_xmp_gps(decimal_deg: float, is_lat: bool) -> str:
    ref = ("N" if decimal_deg >= 0 else "S") if is_lat else ("E" if decimal_deg >= 0 else "W")
    d = abs(decimal_deg)
    deg = int(d)
    minutes = (d - deg) * 60.0
    return f"{deg},{minutes:.4f}{ref}"


def decimal_to_dms_str(decimal_deg: float, is_lat: bool) -> str:
    ref = ("N" if decimal_deg >= 0 else "S") if is_lat else ("E" if decimal_deg >= 0 else "W")
    d = abs(decimal_deg)
    deg = int(d)
    min_f = (d - deg) * 60.0
    minute = int(min_f)
    sec = (min_f - minute) * 60.0
    return f"{deg}°{minute}'{sec:.2f}\"{ref}"


def _hub_office_meta(hub: GeoHub) -> Tuple[str, str, str, str, str, str]:
    """Return (state_full, office_street, office_city, office_state, office_zip, copyright_notice)."""
    if hub.state.upper() == "FL":
        return (
            FL_STATE_FULL,
            FL_STREET,
            FL_CITY,
            FL_STATE,
            FL_ZIP,
            FL_COPYRIGHT_NOTICE,
        )
    return (
        HQ_STATE_FULL,
        HQ_STREET,
        HQ_CITY,
        HQ_STATE,
        HQ_ZIP,
        COPYRIGHT_NOTICE,
    )


def build_exif_bytes(
    hub: GeoHub,
    title: str,
    subject: str,
    description: str,
    keywords: List[str],
) -> bytes:
    exif = Image.Exif()
    _, _, office_city, office_state, _, copyright_notice = _hub_office_meta(hub)
    # Clean ASCII for standard EXIF 2.32 IFD0 strings
    ascii_desc = description.encode("ascii", "ignore").decode("ascii")
    ascii_title = title.encode("ascii", "ignore").decode("ascii")
    exif[Base.ImageDescription] = ascii_desc
    exif[Base.Make] = BRAND_NAME
    exif[Base.Model] = f"{BRAND_NAME} GEO Studio ({office_city}, {office_state})"
    exif[Base.Software] = SOFTWARE_TAG
    exif[Base.DateTime] = TIMESTAMP_EXIF
    exif[Base.Artist] = BRAND_NAME
    exif[Base.Copyright] = copyright_notice
    # 5-Star Rating (Windows / Adobe standard tags)
    exif[0x4746] = 5   # Rating
    exif[0x4749] = 99  # RatingPercent

    # Windows Explorer Properties -> Details (UTF-16LE null-terminated)
    exif[0x9C9B] = title.encode("utf-16le") + b"\x00\x00"                     # XPTitle
    exif[0x9C9C] = description.encode("utf-16le") + b"\x00\x00"               # XPComment
    exif[0x9C9D] = BRAND_NAME.encode("utf-16le") + b"\x00\x00"                # XPAuthor
    exif[0x9C9E] = ";".join(keywords).encode("utf-16le") + b"\x00\x00"        # XPKeywords
    exif[0x9C9F] = subject.encode("utf-16le") + b"\x00\x00"                   # XPSubject

    # ExifIFD
    exif_ifd = exif.get_ifd(IFD.Exif)
    exif_ifd[0x9003] = TIMESTAMP_EXIF  # DateTimeOriginal
    exif_ifd[0x9004] = TIMESTAMP_EXIF  # DateTimeDigitized
    exif_ifd[0x9286] = b"ASCII\x00\x00\x00" + ascii_desc.encode("ascii")  # UserComment

    # GPSInfo IFD
    gps_ifd = exif.get_ifd(IFD.GPSInfo)
    gps_ifd[GPS.GPSVersionID] = b"\x02\x03\x00\x00"
    gps_ifd[GPS.GPSLatitudeRef] = "N" if hub.lat >= 0 else "S"
    gps_ifd[GPS.GPSLatitude] = decimal_to_dms_rational(hub.lat)
    gps_ifd[GPS.GPSLongitudeRef] = "E" if hub.lng >= 0 else "W"
    gps_ifd[GPS.GPSLongitude] = decimal_to_dms_rational(hub.lng)
    gps_ifd[GPS.GPSAltitudeRef] = 0
    gps_ifd[GPS.GPSAltitude] = IFDRational(int(round(hub.elevation_m * 10)), 10)
    gps_ifd[GPS.GPSMapDatum] = "WGS-84"
    gps_ifd[0x001C] = b"ASCII\x00\x00\x00" + f"{hub.name} - {hub.corridor}".encode("ascii", "ignore")

    return exif.tobytes()


def build_xmp_packet(
    hub: GeoHub,
    title: str,
    subject: str,
    description: str,
    keywords: List[str],
    target_url: str,
) -> bytes:
    state_full, office_street, office_city, office_state, office_zip, copyright_notice = _hub_office_meta(hub)
    kw_items = "\n".join(f"          <rdf:li>{xml_escape(k)}</rdf:li>" for k in keywords)
    xmp_lat = decimal_to_xmp_gps(hub.lat, is_lat=True)
    xmp_lng = decimal_to_xmp_gps(hub.lng, is_lat=False)
    xmp_xml = f'''<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="Lion Heart Advertising GEO EXIF Optimizer">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
        xmlns:dc="http://purl.org/dc/elements/1.1/"
        xmlns:xmp="http://ns.adobe.com/xap/1.0/"
        xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
        xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"
        xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
        xmlns:exif="http://ns.adobe.com/exif/1.0/"
        xmp:CreatorTool="{xml_escape(SOFTWARE_TAG)}"
        xmp:CreateDate="{TIMESTAMP_ISO}"
        xmp:ModifyDate="{TIMESTAMP_ISO}"
        xmp:Rating="5"
        photoshop:Headline="{xml_escape(title)}"
        photoshop:City="{xml_escape(hub.city)}"
        photoshop:State="{xml_escape(state_full)}"
        photoshop:Country="{xml_escape(HQ_COUNTRY)}"
        photoshop:Credit="{xml_escape(BRAND_NAME)}"
        photoshop:Source="{xml_escape(target_url)}"
        Iptc4xmpCore:Location="{xml_escape(hub.corridor)}"
        Iptc4xmpCore:CountryCode="{HQ_COUNTRY_CODE}"
        exif:GPSLatitude="{xmp_lat}"
        exif:GPSLongitude="{xmp_lng}"
        exif:GPSMapDatum="WGS-84">
      <dc:title>
        <rdf:Alt>
          <rdf:li xml:lang="x-default">{xml_escape(title)}</rdf:li>
        </rdf:Alt>
      </dc:title>
      <dc:description>
        <rdf:Alt>
          <rdf:li xml:lang="x-default">{xml_escape(description)}</rdf:li>
        </rdf:Alt>
      </dc:description>
      <dc:rights>
        <rdf:Alt>
          <rdf:li xml:lang="x-default">{xml_escape(copyright_notice)}</rdf:li>
        </rdf:Alt>
      </dc:rights>
      <dc:creator>
        <rdf:Seq>
          <rdf:li>{xml_escape(BRAND_NAME)}</rdf:li>
        </rdf:Seq>
      </dc:creator>
      <dc:subject>
        <rdf:Bag>
{kw_items}
        </rdf:Bag>
      </dc:subject>
      <Iptc4xmpCore:CreatorContactInfo
          Iptc4xmpCore:CiAdrExtadr="{xml_escape(office_street)}"
          Iptc4xmpCore:CiAdrCity="{xml_escape(office_city)}"
          Iptc4xmpCore:CiAdrRegion="{xml_escape(office_state)}"
          Iptc4xmpCore:CiAdrPcode="{xml_escape(office_zip)}"
          Iptc4xmpCore:CiAdrCtry="{xml_escape(HQ_COUNTRY)}"
          Iptc4xmpCore:CiTelWork="{xml_escape(HQ_PHONE)}"
          Iptc4xmpCore:CiUrlWork="{xml_escape(target_url)}"/>
      <Iptc4xmpExt:LocationShown>
        <rdf:Bag>
          <rdf:li rdf:parseType="Resource">
            <Iptc4xmpExt:Sublocation>{xml_escape(hub.corridor)}</Iptc4xmpExt:Sublocation>
            <Iptc4xmpExt:City>{xml_escape(hub.city)}</Iptc4xmpExt:City>
            <Iptc4xmpExt:ProvinceState>{xml_escape(state_full)}</Iptc4xmpExt:ProvinceState>
            <Iptc4xmpExt:CountryName>{xml_escape(HQ_COUNTRY)}</Iptc4xmpExt:CountryName>
            <Iptc4xmpExt:CountryCode>{HQ_COUNTRY_CODE}</Iptc4xmpExt:CountryCode>
          </rdf:li>
        </rdf:Bag>
      </Iptc4xmpExt:LocationShown>
      <Iptc4xmpExt:LocationCreated>
        <rdf:Bag>
          <rdf:li rdf:parseType="Resource">
            <Iptc4xmpExt:Sublocation>{xml_escape(office_street)}</Iptc4xmpExt:Sublocation>
            <Iptc4xmpExt:City>{xml_escape(office_city)}</Iptc4xmpExt:City>
            <Iptc4xmpExt:ProvinceState>{xml_escape(state_full)}</Iptc4xmpExt:ProvinceState>
            <Iptc4xmpExt:CountryName>{xml_escape(HQ_COUNTRY)}</Iptc4xmpExt:CountryName>
            <Iptc4xmpExt:CountryCode>{HQ_COUNTRY_CODE}</Iptc4xmpExt:CountryCode>
          </rdf:li>
        </rdf:Bag>
      </Iptc4xmpExt:LocationCreated>
    </rdf:Description>
  </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>'''
    return xmp_xml.encode("utf-8")


def inject_exif_and_xmp_into_jpeg_bytes(jpeg_bytes: bytes, exif_bytes: bytes, xmp_bytes: bytes) -> bytes:
    """
    Losslessly injects EXIF APP1 and XMP APP1 segments into JPEG binary data
    without re-compressing image DCT blocks. Replaces any existing EXIF/XMP APP1 segments.
    """
    if not jpeg_bytes.startswith(b"\xff\xd8"):
        raise ValueError("Input data is not a valid JPEG (missing SOI marker)")

    # Build new APP1 EXIF segment (exif_bytes from Pillow already starts with b'Exif\x00\x00')
    if not exif_bytes.startswith(b"Exif\x00\x00"):
        exif_payload = b"Exif\x00\x00" + exif_bytes
    else:
        exif_payload = exif_bytes
    exif_seg = b"\xff\xe1" + struct.pack(">H", len(exif_payload) + 2) + exif_payload

    # Build new APP1 XMP segment
    xmp_header = b"http://ns.adobe.com/xap/1.0/\x00"
    xmp_payload = xmp_header + xmp_bytes
    xmp_seg = b"\xff\xe1" + struct.pack(">H", len(xmp_payload) + 2) + xmp_payload

    # Parse existing JPEG segments up to SOS (0xFFDA)
    out = bytearray(b"\xff\xd8")
    pos = 2
    inserted = False
    n = len(jpeg_bytes)

    while pos < n:
        if jpeg_bytes[pos] != 0xFF:
            # Unexpected data; append remainder safely
            if not inserted:
                out.extend(exif_seg)
                out.extend(xmp_seg)
                inserted = True
            out.extend(jpeg_bytes[pos:])
            break

        # Skip any fill 0xFF bytes
        while pos < n and jpeg_bytes[pos] == 0xFF:
            pos += 1
        if pos >= n:
            break
        marker = jpeg_bytes[pos]
        pos += 1

        # SOS (0xDA) -> insert metadata if not yet inserted, then copy scan data verbatim
        if marker == 0xDA:
            if not inserted:
                out.extend(exif_seg)
                out.extend(xmp_seg)
                inserted = True
            out.extend(b"\xff\xda")
            out.extend(jpeg_bytes[pos:])
            break

        # Standalone markers without length
        if marker in (0x01, 0xD0, 0xD1, 0xD2, 0xD3, 0xD4, 0xD5, 0xD6, 0xD7, 0xD8, 0xD9):
            out.extend(bytes([0xFF, marker]))
            continue

        if pos + 2 > n:
            break
        seg_len = struct.unpack(">H", jpeg_bytes[pos : pos + 2])[0]
        seg_body = jpeg_bytes[pos + 2 : pos + seg_len]
        pos += seg_len

        # Keep JFIF APP0 first, then insert EXIF + XMP right after it
        if marker == 0xE0:
            out.extend(b"\xff\xe0" + struct.pack(">H", seg_len) + seg_body)
            if not inserted:
                out.extend(exif_seg)
                out.extend(xmp_seg)
                inserted = True
            continue

        # Strip old EXIF or XMP APP1 segments so there are zero duplicates
        if marker == 0xE1 and (
            seg_body.startswith(b"Exif\x00\x00")
            or seg_body.startswith(b"http://ns.adobe.com/xap/1.0/\x00")
        ):
            continue

        # Insert EXIF + XMP before first non-APP0 segment if no JFIF APP0 was present
        if not inserted:
            out.extend(exif_seg)
            out.extend(xmp_seg)
            inserted = True

        out.extend(bytes([0xFF, marker]) + struct.pack(">H", seg_len) + seg_body)

    return bytes(out)


def render_gbp_jpeg(
    src_path: Path,
    dest_path: Path,
    size: Tuple[int, int],
    hub: GeoHub,
    title: str,
    subject: str,
    description: str,
    keywords: List[str],
    target_url: str,
    mode: str = "cover",
    bg_color: Tuple[int, int, int] = (11, 54, 85),
    padding_ratio: float = 0.10,
    quality: int = 90,
) -> Dict[str, object]:
    """
    Renders a crisp GBP-compliant sRGB JPEG at exact target dimensions and injects
    full EXIF 2.32 + GPS + Windows XP + XMP/IPTC geo-circumference metadata.
    """
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if mode == "contain":
            # Ideal for logos, map screenshots, and case studies so nothing gets cropped
            canvas = Image.new("RGB", size, bg_color)
            inner_w = int(size[0] * (1.0 - padding_ratio * 2))
            inner_h = int(size[1] * (1.0 - padding_ratio * 2))
            if im.mode in ("RGBA", "LA", "P"):
                im_rgba = im.convert("RGBA")
                im_rgba.thumbnail((inner_w, inner_h), Image.Resampling.LANCZOS)
                x = (size[0] - im_rgba.width) // 2
                y = (size[1] - im_rgba.height) // 2
                canvas.paste(im_rgba, (x, y), im_rgba)
            else:
                im_rgb = im.convert("RGB")
                im_rgb.thumbnail((inner_w, inner_h), Image.Resampling.LANCZOS)
                x = (size[0] - im_rgb.width) // 2
                y = (size[1] - im_rgb.height) // 2
                canvas.paste(im_rgb, (x, y))
            final_im = canvas
        else:
            # Smart center-weighted crop to exact GBP ratio (4:3 or 16:9)
            if im.mode in ("RGBA", "LA", "P"):
                bg = Image.new("RGB", im.size, bg_color)
                im_rgba = im.convert("RGBA")
                bg.paste(im_rgba, mask=im_rgba.split()[-1])
                im = bg
            else:
                im = im.convert("RGB")
            final_im = ImageOps.fit(im, size, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))

        buf = io.BytesIO()
        final_im.save(buf, format="JPEG", quality=quality, optimize=True, progressive=False)
        raw_jpeg = buf.getvalue()

    exif_bytes = build_exif_bytes(hub, title, subject, description, keywords)
    xmp_bytes = build_xmp_packet(hub, title, subject, description, keywords, target_url)
    tagged_jpeg = inject_exif_and_xmp_into_jpeg_bytes(raw_jpeg, exif_bytes, xmp_bytes)
    dest_path.write_bytes(tagged_jpeg)

    return {
        "file": str(dest_path),
        "source": str(src_path),
        "width": size[0],
        "height": size[1],
        "bytes": len(tagged_jpeg),
        "hub_slug": hub.slug,
        "hub_name": hub.name,
        "ring": hub.ring,
        "distance_miles": hub.distance_miles,
        "zip_codes": ", ".join(hub.zip_codes),
        "latitude": hub.lat,
        "longitude": hub.lng,
        "dms": f"{decimal_to_dms_str(hub.lat, True)}, {decimal_to_dms_str(hub.lng, False)}",
        "elevation_m": hub.elevation_m,
        "title": title,
        "subject": subject,
        "keywords": "; ".join(keywords),
        "target_url": target_url,
    }


def lossless_tag_existing_jpeg(
    jpeg_path: Path,
    hub: GeoHub,
    title: str,
    subject: str,
    description: str,
    keywords: List[str],
    target_url: str,
) -> Dict[str, object]:
    """Losslessly injects EXIF + GPS + XMP into an existing JPEG without re-compressing pixels."""
    raw_bytes = jpeg_path.read_bytes()
    with Image.open(io.BytesIO(raw_bytes)) as im:
        w, h = im.size
    exif_bytes = build_exif_bytes(hub, title, subject, description, keywords)
    xmp_bytes = build_xmp_packet(hub, title, subject, description, keywords, target_url)
    tagged = inject_exif_and_xmp_into_jpeg_bytes(raw_bytes, exif_bytes, xmp_bytes)
    jpeg_path.write_bytes(tagged)
    return {
        "file": str(jpeg_path),
        "source": str(jpeg_path),
        "width": w,
        "height": h,
        "bytes": len(tagged),
        "hub_slug": hub.slug,
        "hub_name": hub.name,
        "ring": hub.ring,
        "distance_miles": hub.distance_miles,
        "zip_codes": ", ".join(hub.zip_codes),
        "latitude": hub.lat,
        "longitude": hub.lng,
        "dms": f"{decimal_to_dms_str(hub.lat, True)}, {decimal_to_dms_str(hub.lng, False)}",
        "elevation_m": hub.elevation_m,
        "title": title,
        "subject": subject,
        "keywords": "; ".join(keywords),
        "target_url": target_url,
    }


# ---------------------------------------------------------------------------
# Google My Maps KML Generator (Concentric 5/10/15/20-Mile Rings + All Pins)
# ---------------------------------------------------------------------------
def circle_coords(center_lat: float, center_lng: float, radius_miles: float, points: int = 72) -> str:
    earth_radius_miles = 3958.8
    lat_rad = math.radians(center_lat)
    lng_rad = math.radians(center_lng)
    ang_dist = radius_miles / earth_radius_miles
    coords = []
    for i in range(points + 1):
        bearing = math.radians(i * (360.0 / points))
        p_lat = math.asin(
            math.sin(lat_rad) * math.cos(ang_dist)
            + math.cos(lat_rad) * math.sin(ang_dist) * math.cos(bearing)
        )
        p_lng = lng_rad + math.atan2(
            math.sin(bearing) * math.sin(ang_dist) * math.cos(lat_rad),
            math.cos(ang_dist) - math.sin(lat_rad) * math.sin(p_lat),
        )
        coords.append(f"{math.degrees(p_lng):.6f},{math.degrees(p_lat):.6f},0")
    return " ".join(coords)


def generate_kml(dest_kml: Path) -> None:
    ring_specs = [
        ("5-Mile Inner Circumference Ring (Atlantic Highlands / Highlands / Middletown / Rumson)", 5.0, "ff3478ec"),
        ("10-Mile Core Circumference Ring (Red Bank / Sea Bright / Holmdel / Eatontown / Long Branch)", 10.0, "ff3399dd"),
        ("15-Mile Monmouth Circumference Ring (Keyport / Colts Neck / Marlboro / Asbury Park)", 15.0, "ffaa0405"),
        ("20-Mile Full Territory Circumference (Freehold / Belmar / Wall / Bayshore & Jersey Shore)", 20.0, "ff55360b"),
    ]

    ring_placemarks = []
    for idx, (r_name, miles, color_aabbggrr) in enumerate(ring_specs, 1):
        ring_placemarks.append(f"""    <Placemark>
      <name>{xml_escape(r_name)}</name>
      <description>{xml_escape(f"{BRAND_NAME} {int(miles)}-mile local SEO, AEO, GEO & 24/7 AI Voice service circumference radiating from {HQ_STREET}, {HQ_CITY}, {HQ_STATE} {HQ_ZIP}. Call {HQ_PHONE}.")}</description>
      <Style>
        <LineStyle><color>{color_aabbggrr}</color><width>2.5</width></LineStyle>
        <PolyStyle><color>1a{color_aabbggrr[2:]}</color></PolyStyle>
      </Style>
      <Polygon>
        <outerBoundaryIs>
          <LinearRing>
            <coordinates>{circle_coords(HQ_LAT, HQ_LNG, miles)}</coordinates>
          </LinearRing>
        </outerBoundaryIs>
      </Polygon>
    </Placemark>""")

    pin_placemarks = []
    for slug, hub in GEO_HUBS.items():
        if slug == "atlantic-highlands-first-ave":
            continue
        desc_html = (
            f"<b>{BRAND_NAME} — {hub.name}</b><br/>"
            f"Ring: {hub.ring} ({hub.distance_miles} mi from HQ)<br/>"
            f"ZIP Codes: {', '.join(hub.zip_codes)}<br/>"
            f"Key Corridors: {hub.corridor}<br/>"
            f"Services: Local SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), "
            f"Next.js Web Development &amp; 24/7 AI Voice Reception (from $499/mo)<br/>"
            f"HQ: {HQ_STREET}, {HQ_CITY}, {HQ_STATE} {HQ_ZIP} | {HQ_PHONE}<br/>"
            f"Landing Page: {hub.page_url}"
        )
        pin_placemarks.append(f"""    <Placemark>
      <name>{xml_escape(f"{BRAND_NAME} — {hub.name} ({', '.join(hub.zip_codes)})")}</name>
      <description><![CDATA[{desc_html}]]></description>
      <Point>
        <coordinates>{hub.lng:.6f},{hub.lat:.6f},{hub.elevation_m:.1f}</coordinates>
      </Point>
    </Placemark>""")

    kml = f"""<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>{xml_escape(BRAND_NAME)} — Atlantic Highlands, NJ 20-Mile Geo-Circumference Map</name>
    <description>{xml_escape(f"20-mile Monmouth County, NJ service circumference centered on {HQ_STREET}, {HQ_CITY}, {HQ_STATE} {HQ_ZIP}. Local SEO, AEO, GEO, Next.js Web Architecture & 24/7 AI Voice Reception. {HQ_PHONE} | {HQ_WEBSITE}")}</description>
    <Folder>
      <name>Concentric Geo-Circumference Rings (5 / 10 / 15 / 20 Miles)</name>
{chr(10).join(ring_placemarks)}
    </Folder>
    <Folder>
      <name>Monmouth County NJ Service Area Hubs</name>
{chr(10).join(pin_placemarks)}
    </Folder>
  </Document>
</kml>
"""
    dest_kml.parent.mkdir(parents=True, exist_ok=True)
    dest_kml.write_text(kml, encoding="utf-8")


# ---------------------------------------------------------------------------
# Full Build Pipeline (GBP Pack + Lossless public/assets Enrichment + KML + Manifests)
# ---------------------------------------------------------------------------
def build_all(workspace_root: Path) -> None:
    assets_dir = workspace_root / "public" / "assets"
    public_dir = workspace_root / "public"
    gbp_root = workspace_root / "gbp-optimization"
    img_root = gbp_root / "images"
    manifest_rows: List[Dict[str, object]] = []

    # 1. GBP Profile Branding & Office Photos (HQ Atlantic Highlands 07716)
    branding_specs = [
        (
            assets_dir / "logo-dark-bg.png",
            img_root / "01-profile-branding" / "lion-heart-advertising-logo-atlantic-highlands-nj-07716.jpg",
            (720, 720),
            "contain",
            "atlantic-highlands-nj",
            "GBP Logo (1:1)",
            "Lion Heart Advertising Logo — Atlantic Highlands, NJ",
            "Official Agency Brand Identity",
            "Lion Heart Advertising official logo. Headquartered at 66 West Washington Ave, Atlantic Highlands, NJ 07716 serving Monmouth County with SEO, AEO, GEO, Next.js web design, and 24/7 AI Voice reception. Call (732) 757-4841.",
            ["Lion Heart Advertising Logo", "Atlantic Highlands NJ Marketing Agency", "Monmouth County SEO AEO GEO", "07716 Advertising Agency"],
            f"{HQ_WEBSITE}/?utm_source=google&utm_medium=organic&utm_campaign=gbp_logo",
        ),
        (
            assets_dir / "og-share.jpg",
            img_root / "01-profile-branding" / "lion-heart-advertising-cover-atlantic-highlands-nj-07716.jpg",
            (1024, 576),
            "cover",
            "atlantic-highlands-nj",
            "GBP Cover Photo (16:9)",
            "Lion Heart Advertising — Atlantic Highlands, NJ AI SEO, AEO & GEO Agency",
            "GBP Cover Banner",
            "Lion Heart Advertising in Atlantic Highlands, NJ (07716). AI-first SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), Next.js web builds, and 24/7 AI Voice call capture across a 20-mile Monmouth County circumference.",
            ["Lion Heart Advertising", "Atlantic Highlands NJ SEO", "Monmouth County GEO Agency", "Answer Engine Optimization NJ", "24/7 AI Voice Receptionist"],
            f"{HQ_WEBSITE}/?utm_source=google&utm_medium=organic&utm_campaign=gbp_cover",
        ),
        (
            assets_dir / "agency-office-1.jpg",
            img_root / "01-profile-branding" / "lion-heart-advertising-studio-workspace-atlantic-highlands-nj.jpg",
            (1200, 900),
            "cover",
            "atlantic-highlands-nj",
            "GBP Interior / Workspace Photo",
            "Lion Heart Advertising Digital Strategy Studio — Atlantic Highlands, NJ",
            "Agency Workspace & SEO Engineering",
            "Inside the Lion Heart Advertising digital strategy and search engineering workspace serving Atlantic Highlands (07716), Middletown, Red Bank, Rumson, and Monmouth County, NJ.",
            ["Atlantic Highlands Advertising Agency", "Monmouth County SEO Studio", "Digital Marketing Office NJ", "66 West Washington Ave 07716"],
            f"{HQ_WEBSITE}/agency?utm_source=google&utm_medium=organic&utm_campaign=gbp_photos",
        ),
        (
            assets_dir / "agency-office-2.jpg",
            img_root / "01-profile-branding" / "lion-heart-advertising-campaign-planning-monmouth-county-nj.jpg",
            (1200, 900),
            "cover",
            "atlantic-highlands-first-ave",
            "GBP Team at Work Photo",
            "Lion Heart Advertising Campaign Planning Team — Monmouth County, NJ",
            "SEO, AEO & GEO Strategy Team",
            "Lion Heart Advertising strategists planning local SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) growth campaigns for Bayshore and Two River businesses.",
            ["Monmouth County Marketing Team", "SEO Strategists Atlantic Highlands NJ", "AEO GEO Planning", "Bayshore Digital Agency"],
            f"{HQ_WEBSITE}/agency?utm_source=google&utm_medium=organic&utm_campaign=gbp_photos",
        ),
        (
            assets_dir / "agency-office-3.jpg",
            img_root / "01-profile-branding" / "lion-heart-advertising-client-strategy-team-atlantic-highlands-nj.jpg",
            (1200, 900),
            "cover",
            "leonardo-belford-nj",
            "GBP Team Collaboration Photo",
            "Lion Heart Advertising Client ROI Review — Atlantic Highlands & Bayshore NJ",
            "Client Strategy & Attribution",
            "Lion Heart Advertising account strategists reviewing closed-loop GA4 attribution, Google Map Pack velocity, and 24/7 AI Voice lead capture results for NJ and FL clients.",
            ["ROI Marketing Agency NJ", "Client Strategy Atlantic Highlands", "Monmouth County Local SEO", "Zero Lock-In Marketing Agency"],
            f"{HQ_WEBSITE}/agency?utm_source=google&utm_medium=organic&utm_campaign=gbp_photos",
        ),
    ]

    for src, dst, sz, mode, hub_slug, slot, title, subj, desc, extra_kw, url in branding_specs:
        hub = GEO_HUBS[hub_slug]
        kws = list(dict.fromkeys(extra_kw + list(hub.keywords)))
        row = render_gbp_jpeg(src, dst, sz, hub, title, subj, desc, kws, url, mode=mode, padding_ratio=0.06 if mode == "contain" else 0.0)
        row["gbp_section"] = slot
        manifest_rows.append(row)

    # 2. GBP Product Catalog Images (10 Products across 3 Categories — 1200x900 4:3)
    product_specs = [
        (
            assets_dir / "blog-cx.jpg",
            img_root / "02-gbp-products" / "01-ai-voice-local-map-pack-rescue-atlantic-highlands-nj.jpg",
            "atlantic-highlands-nj",
            "GBP Product 01 — AI Voice & Local Map Pack Rescue ($499/mo)",
            "AI Voice & Local Map Pack Rescue Plan — Atlantic Highlands, NJ ($499/mo)",
            "24/7 Bilingual AI Receptionist & GBP Local SEO",
            "Stop losing inbound calls and climb the Google Map Pack across Atlantic Highlands (07716) and Monmouth County, NJ. Includes 24/7 bilingual English/Spanish AI Voice Receptionist, under-60-second missed-call SMS text-back, Google Business Profile optimization, and automated 5-star review velocity. $499/mo month-to-month.",
            ["AI Voice Receptionist NJ", "Missed Call Text Back Monmouth County", "Google Business Profile Optimization Atlantic Highlands", "Local Map Pack Rescue $499"],
            f"{HQ_WEBSITE}/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_ai_voice_rescue",
        ),
        (
            public_dir / "engine-visual.png",
            img_root / "02-gbp-products" / "02-autonomous-seo-aeo-geo-engine-monmouth-county-nj.jpg",
            "atlantic-highlands-first-ave",
            "GBP Product 02 — Autonomous SEO + AEO + GEO Engine ($995/mo)",
            "Autonomous SEO + AEO + GEO Growth Engine — Monmouth County, NJ ($995/mo)",
            "Full AI Search, ChatGPT & Google Overview Citation Stack",
            "Complete search dominance across Google, ChatGPT, Perplexity, Gemini, and AI Overviews for Atlantic Highlands and Monmouth County businesses. Includes 100/100 Core Web Vitals Next.js build, named AI citation JSON-LD schema, llms.txt, automated on-page SEO/AEO/GEO, plus 24/7 AI Voice & SMS rescue. $995/mo month-to-month.",
            ["Autonomous SEO AEO GEO Engine", "ChatGPT Search Optimization NJ", "Perplexity Citation Schema", "Generative Engine Optimization Monmouth County"],
            f"{HQ_WEBSITE}/services/digital-marketing?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_autonomous_engine",
        ),
        (
            assets_dir / "service-seo-ranking.jpg",
            img_root / "02-gbp-products" / "03-enterprise-territory-dominance-red-bank-monmouth-nj.jpg",
            "red-bank-nj",
            "GBP Product 03 — Enterprise Territory Dominance Plan (Custom ROI)",
            "Enterprise Territory Dominance Plan — Red Bank & Monmouth County, NJ",
            "Multi-Location SEO, Digital PR & Paid Acquisition",
            "Full-scale territory expansion across Red Bank (07701), Rumson, Middletown, Holmdel, and multi-market NJ/FL hubs. Combines the Autonomous SEO/AEO/GEO stack with high-authority Digital PR, earned backlinks, Google LSA/PPC, and custom CRM AI employees.",
            ["Enterprise SEO Red Bank NJ", "Multi-Location GEO Marketing", "Monmouth County Digital PR", "Google LSA Management NJ"],
            f"{HQ_WEBSITE}/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_enterprise_dominance",
        ),
        (
            assets_dir / "blog-metrics.jpg",
            img_root / "02-gbp-products" / "04-free-ai-aeo-visibility-audit-middletown-nj.jpg",
            "middletown-nj",
            "GBP Product 04 — Free Instant AI & AEO Visibility Audit ($0)",
            "Free Instant AI, SEO & AEO Visibility Audit — Middletown & Monmouth County",
            "Complimentary AI Search & Map Pack Diagnostic",
            "Run a free instant AI and Answer Engine Optimization visibility audit for your Atlantic Highlands, Middletown (07748), or Monmouth County business. Benchmark your Google Map Pack radius, ChatGPT citation readiness, Core Web Vitals speed, and missed-call leakage.",
            ["Free SEO Audit Monmouth County", "AI Visibility Scanner NJ", "AEO GEO Audit Middletown NJ", "Google Business Profile Audit"],
            f"{HQ_WEBSITE}/#ai-audit?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_free_ai_audit",
        ),
        (
            assets_dir / "service-digital-marketing.jpg",
            img_root / "02-gbp-products" / "05-20-mile-geo-circumference-local-seo-highlands-nj.jpg",
            "highlands-nj",
            "GBP Product 05 — 20-Mile Geo-Circumference Local SEO & GBP Build",
            "20-Mile Geo-Circumference Local SEO & GBP Build — Highlands & Bayshore NJ",
            "Hyper-Local Radius Expansion & Entity Engineering",
            "Break out of a 2-mile address trap and dominate a full 20-mile Monmouth County radius across Atlantic Highlands, Highlands (07732), Middletown, Red Bank, and Sea Bright with GeoCircle schema, localized service hubs, GBP products/services, and review velocity.",
            ["Local SEO Highlands NJ", "20-Mile Geo-Circumference SEO", "Google Map Pack Radius Expansion", "Bayshore NJ GBP Optimization"],
            f"{HQ_WEBSITE}/locations?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_geo_local_seo",
        ),
        (
            assets_dir / "blog-strategy.jpg",
            img_root / "02-gbp-products" / "06-nextjs-100-core-web-vitals-web-design-rumson-fair-haven-nj.jpg",
            "rumson-fair-haven-nj",
            "GBP Product 06 — Next.js 100/100 Core Web Vitals Website & CRO",
            "Next.js 100/100 Core Web Vitals Web Development & CRO — Rumson & Fair Haven NJ",
            "Sub-Second Conversion Web Architecture",
            "Replace bloated WordPress templates with custom, sub-second Next.js web architecture engineered for 100/100 Core Web Vitals, clean semantic JSON-LD entity graphs, and high-trust local conversion across Rumson (07760), Fair Haven (07704), and Monmouth County.",
            ["Next.js Web Design Rumson NJ", "Core Web Vitals Optimization NJ", "Conversion Rate Optimization Fair Haven", "Fast Mobile Website Agency NJ"],
            f"{HQ_WEBSITE}/services/web-development?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_nextjs_web",
        ),
        (
            assets_dir / "service-custom-app.jpg",
            img_root / "02-gbp-products" / "07-custom-ai-voice-crm-app-development-holmdel-hazlet-nj.jpg",
            "holmdel-hazlet-nj",
            "GBP Product 07 — Custom AI Voice Agents, Chatbots & CRM Apps",
            "Custom AI Voice Agents, SaaS & CRM API Integrations — Holmdel & Hazlet NJ",
            "Custom AI Automation & Software Engineering",
            "Custom bilingual AI voice receptionists, database-connected lead qualification chatbots, CRM API pipelines, and lightweight SaaS applications built for Bell Works B2B teams in Holmdel (07733), Hazlet (07730), and Monmouth County.",
            ["Custom AI App Development Holmdel NJ", "Bell Works AI Automation Agency", "CRM API Integration Hazlet NJ", "AI Lead Qualification Chatbot NJ"],
            f"{HQ_WEBSITE}/services/custom-app-development?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_custom_ai_app",
        ),
        (
            assets_dir / "service-public-relations.jpg",
            img_root / "02-gbp-products" / "08-digital-pr-earned-media-backlinks-shrewsbury-eatontown-nj.jpg",
            "shrewsbury-eatontown-tinton-falls-nj",
            "GBP Product 08 — Digital PR, Press Wires & Earned Authority Backlinks",
            "Digital PR & High-Authority Backlink Outreach — Shrewsbury & Eatontown NJ",
            "Earned Media & LLM Consensus Signals",
            "Earn authoritative press coverage, local NJ news placements, and high-domain editorial backlinks that build domain trust and convince ChatGPT, Perplexity, and Google Gemini to cite your brand across Shrewsbury (07702), Eatontown (07724), and Tinton Falls.",
            ["Digital PR Agency Monmouth County", "Earned Backlink Building Eatontown NJ", "Press Release Distribution Shrewsbury NJ", "GEO Citation Authority"],
            f"{HQ_WEBSITE}/services/public-relations?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_digital_pr",
        ),
        (
            assets_dir / "service-content-creation.jpg",
            img_root / "02-gbp-products" / "09-aeo-geo-authority-content-clusters-long-branch-nj.jpg",
            "long-branch-nj",
            "GBP Product 09 — AEO & GEO Authority Content & Topic Clusters",
            "AEO & GEO Authority Content Creation — Long Branch & Monmouth County NJ",
            "Human-Authored Topic Clusters & Answer Blocks",
            "Human-crafted, long-form local authority guides, FAQPage answer blocks, and semantic topic clusters engineered to earn Google AI Overviews, ChatGPT Search citations, and organic rankings across Long Branch (07740), West Long Branch, and coastal NJ.",
            ["AEO Copywriting Long Branch NJ", "GEO Topic Clusters Monmouth County", "SEO Content Creation 07740", "AI Overview Optimization NJ"],
            f"{HQ_WEBSITE}/services/content-creation?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_aeo_content",
        ),
        (
            assets_dir / "branding-logo-design-scaled-1000x700.jpg",
            img_root / "02-gbp-products" / "10-corporate-branding-visual-identity-colts-neck-marlboro-nj.jpg",
            "colts-neck-marlboro-nj",
            "GBP Product 10 — Corporate Branding, Logo & Visual Identity",
            "Corporate Branding, Logo & Style Guidelines — Colts Neck & Marlboro NJ",
            "High-Trust Brand Positioning & Creative Design",
            "Executive brand identity, original logo lockups, HEX/RGB/Pantone style rulebooks, and high-trust sales collateral built for Colts Neck (07722), Marlboro (07746), and Monmouth County contractors, medical offices, and advisory firms.",
            ["Corporate Branding Colts Neck NJ", "Logo Design Marlboro NJ 07746", "Brand Style Guide Monmouth County", "Creative Design Agency NJ"],
            f"{HQ_WEBSITE}/services/branding-design?utm_source=google&utm_medium=organic&utm_campaign=gbp_product_branding",
        ),
    ]

    for src, dst, hub_slug, slot, title, subj, desc, extra_kw, url in product_specs:
        hub = GEO_HUBS[hub_slug]
        kws = list(dict.fromkeys(extra_kw + list(hub.keywords)))
        row = render_gbp_jpeg(src, dst, (1200, 900), hub, title, subj, desc, kws, url, mode="cover")
        row["gbp_section"] = slot
        manifest_rows.append(row)

    # 3. 12-Town Atlantic Highlands Geo-Circumference GBP Updates / Photo Feed (1200x900)
    geo_update_sources = [
        ("01", "atlantic-highlands-nj", assets_dir / "agency-office-1.jpg"),
        ("02", "highlands-nj", assets_dir / "blog-cx.jpg"),
        ("03", "middletown-nj", assets_dir / "service-seo-ranking.jpg"),
        ("04", "rumson-fair-haven-nj", assets_dir / "branding-logo-design-scaled-1000x700.jpg"),
        ("05", "sea-bright-monmouth-beach-nj", assets_dir / "agency-office-2.jpg"),
        ("06", "red-bank-nj", assets_dir / "blog-metrics.jpg"),
        ("07", "holmdel-hazlet-nj", public_dir / "engine-visual.png"),
        ("08", "shrewsbury-eatontown-tinton-falls-nj", assets_dir / "service-public-relations.jpg"),
        ("09", "long-branch-nj", assets_dir / "service-content-creation.jpg"),
        ("10", "keyport-aberdeen-matawan-nj", assets_dir / "service-digital-marketing.jpg"),
        ("11", "colts-neck-marlboro-nj", assets_dir / "blog-strategy.jpg"),
        ("12", "asbury-park-ocean-township-nj", assets_dir / "agency-office-3.jpg"),
    ]

    for idx_str, hub_slug, src_img in geo_update_sources:
        hub = GEO_HUBS[hub_slug]
        primary_zip = hub.zip_codes[0]
        dst = (
            img_root
            / "03-geo-circumference-updates"
            / f"{idx_str}-seo-aeo-geo-{hub.slug}-{primary_zip}.jpg"
        )
        title = f"{BRAND_NAME} — Local SEO, AEO & GEO in {hub.name} ({primary_zip})"
        subj = f"{hub.ring} — {hub.corridor}"
        desc = (
            f"Lion Heart Advertising serves {hub.name} (ZIP {', '.join(hub.zip_codes)}) along {hub.corridor} "
            f"from our Atlantic Highlands, NJ headquarters ({hub.distance_miles} mi away). Local SEO, Answer Engine Optimization (AEO), "
            f"Generative Engine Optimization (GEO), Next.js web builds, and 24/7 AI Voice reception starting at $499/mo. Call {HQ_PHONE}."
        )
        url = f"{hub.page_url}?utm_source=google&utm_medium=organic&utm_campaign=gbp_geo_update_{hub.slug}"
        kws = list(dict.fromkeys([f"GBP Update {hub.name}", f"ZIP {primary_zip} Local SEO"] + list(hub.keywords)))
        row = render_gbp_jpeg(src_img, dst, (1200, 900), hub, title, subj, desc, kws, url, mode="cover")
        row["gbp_section"] = f"GBP Weekly Geo Update #{idx_str} ({hub.name})"
        manifest_rows.append(row)

    # 4. Case Studies & Proof Portfolio Photos (GBP Work / Proof Gallery — 1200x900)
    case_specs = [
        (
            assets_dir / "case-aastro.png",
            img_root / "04-case-studies" / "case-study-20-mile-rank-radius-map-lion-heart-advertising-nj.jpg",
            "contain",
            "atlantic-highlands-nj",
            "GBP Case Study 01 — 20-Mile Local Rank Radius (+300% Organic)",
            "Verified 20-Mile Geo-Circumference Rank Radius Proof (+300% Organic Rankings)",
            "Local SEO & Map Pack Radius Case Study",
            "Verified Lion Heart Advertising client case study: +300% organic keyword ranking growth and >$50 paid CPA reduction using concentric 5, 10, 15, and 20-mile geo-radius SEO engineering—now deployed across Atlantic Highlands and Monmouth County, NJ.",
            ["300% Organic Ranking Growth", "20-Mile Local SEO Radius Map", "Roofing Contractor Local SEO Proof", "Monmouth County Map Pack Case Study"],
            f"{HQ_WEBSITE}/showcase?utm_source=google&utm_medium=organic&utm_campaign=gbp_case_radius",
        ),
        (
            assets_dir / "case-diversified.jpg",
            img_root / "04-case-studies" / "case-study-lead-funnel-rescue-seo-monmouth-county-nj.jpg",
            "contain",
            "keyport-aberdeen-matawan-nj",
            "GBP Case Study 02 — Lead Funnel Leak Rescue & Local SEO",
            "Lead Funnel Audit & Local Keyword Rescue — Lion Heart Advertising",
            "Conversion Funnel & Contractor SEO Case Study",
            "Lion Heart Advertising audited a residential roofing funnel, plugged third-party form leaks, and launched localized organic SEO—same conversion-first framework powering Monmouth County contractors from Keyport to Atlantic Highlands.",
            ["Lead Funnel Audit NJ", "Contractor Conversion Optimization", "Local Organic SEO Case Study"],
            f"{HQ_WEBSITE}/showcase?utm_source=google&utm_medium=organic&utm_campaign=gbp_case_funnel",
        ),
        (
            assets_dir / "case-dragon.jpg",
            img_root / "04-case-studies" / "case-study-brand-identity-packaging-red-bank-nj.jpg",
            "cover",
            "red-bank-nj",
            "GBP Case Study 03 — Visual Brand Identity & Package Design",
            "Dragon Drops Coffee — Corporate Branding & Packaging Case Study",
            "Brand Positioning & Visual Design Proof",
            "Original logo design, packaging mockups, and brand positioning created by Lion Heart Advertising—bringing 15+ years of direct-response creative authority to Red Bank, Rumson, and Atlantic Highlands businesses.",
            ["Brand Identity Case Study NJ", "Packaging Design Monmouth County", "Lion Heart Creative Portfolio"],
            f"{HQ_WEBSITE}/showcase?utm_source=google&utm_medium=organic&utm_campaign=gbp_case_branding",
        ),
        (
            assets_dir / "case-panchos.jpg",
            img_root / "04-case-studies" / "case-study-local-restaurant-seo-maps-launch-asbury-park-nj.jpg",
            "contain",
            "asbury-park-ocean-township-nj",
            "GBP Case Study 04 — Restaurant Local SEO & Map Launch",
            "Local Hospitality Brand Launch, Google Maps & Social SEO — Lion Heart Advertising",
            "Restaurant & Hospitality Local SEO Proof",
            "Custom mascot branding, Google Business Profile launch, local landing page, and social campaign driving a packed opening week—built for Highlands, Sea Bright, Red Bank, and Asbury Park hospitality venues.",
            ["Restaurant Local SEO NJ", "Hospitality Google Maps Marketing", "Asbury Park Highlands Dining SEO"],
            f"{HQ_WEBSITE}/showcase?utm_source=google&utm_medium=organic&utm_campaign=gbp_case_restaurant",
        ),
    ]

    for src, dst, mode, hub_slug, slot, title, subj, desc, extra_kw, url in case_specs:
        hub = GEO_HUBS[hub_slug]
        kws = list(dict.fromkeys(extra_kw + list(hub.keywords)))
        row = render_gbp_jpeg(src, dst, (1200, 900), hub, title, subj, desc, kws, url, mode=mode, bg_color=(246, 247, 249), padding_ratio=0.04 if mode == "contain" else 0.0)
        row["gbp_section"] = slot
        manifest_rows.append(row)

    # 5. Lossless In-Place EXIF + XMP Geo-Enrichment of Website public/assets/*.jpg
    site_asset_hub_map: Dict[str, Tuple[str, str, str]] = {
        "og-share.jpg": ("atlantic-highlands-nj", "Lion Heart Advertising — Atlantic Highlands, NJ AI SEO, AEO & GEO Agency", "Website OpenGraph Hero"),
        "hero-bg.jpg": ("atlantic-highlands-nj", "Lion Heart Advertising — Atlantic Highlands 07716 AI Search Engineering", "Homepage Hero Visual"),
        "agency-office-1.jpg": ("atlantic-highlands-nj", "Lion Heart Advertising Studio — 66 West Washington Ave, Atlantic Highlands, NJ", "Agency HQ Studio"),
        "agency-office-2.jpg": ("atlantic-highlands-first-ave", "Lion Heart Advertising Strategy Hub — Atlantic Highlands & Monmouth County, NJ", "Agency Strategy Team"),
        "agency-office-3.jpg": ("leonardo-belford-nj", "Lion Heart Advertising Client Analytics Team — Bayshore & Monmouth County, NJ", "Agency Client Review"),
        "service-digital-marketing.jpg": ("highlands-nj", "Digital Marketing, Local SEO, AEO & GEO — Highlands & Atlantic Highlands, NJ", "Digital Marketing Service"),
        "service-seo-ranking.jpg": ("middletown-nj", "Organic SEO & Google Map Pack Growth — Middletown & Route 35, NJ", "SEO Ranking Service"),
        "service-web-development.jpg": ("rumson-fair-haven-nj", "Next.js Web Development & 100/100 Core Web Vitals — Rumson & Fair Haven, NJ", "Web Development Service"),
        "branding-logo-design-scaled-1000x700.jpg": ("colts-neck-marlboro-nj", "Corporate Branding, Logo & Visual Identity — Colts Neck & Marlboro, NJ", "Branding Service"),
        "service-public-relations.jpg": ("shrewsbury-eatontown-tinton-falls-nj", "Digital PR, Press Wires & Earned Backlinks — Shrewsbury & Eatontown, NJ", "Public Relations Service"),
        "service-strategy-analytics.jpg": ("red-bank-nj", "Marketing Strategy, Paid Search & Closed-Loop Attribution — Red Bank, NJ", "Strategy & Analytics Service"),
        "service-custom-app.jpg": ("holmdel-hazlet-nj", "Custom AI Voice Agents, Chatbots & SaaS Apps — Holmdel Bell Works & Hazlet, NJ", "Custom App Development"),
        "service-content-creation.jpg": ("long-branch-nj", "AEO & GEO Authority Content Clusters — Long Branch & Monmouth County, NJ", "Content Creation Service"),
        "service-video-social.jpg": ("asbury-park-ocean-township-nj", "Commercial Video Production & Social Growth — Asbury Park & Ocean Township, NJ", "Video & Social Service"),
        "blog-cx.jpg": ("sea-bright-monmouth-beach-nj", "Local Customer Experience & 24/7 AI Call Capture — Sea Bright & Monmouth Beach, NJ", "CX Blog Visual"),
        "blog-metrics.jpg": ("red-bank-nj", "CPL, CAC & ROI Attribution Dashboards — Red Bank & Monmouth County, NJ", "Metrics Blog Visual"),
        "blog-strategy.jpg": ("freehold-nj", "Conversion Wireframing & Direct-Response Strategy — Freehold & Monmouth County, NJ", "Strategy Blog Visual"),
        "blog-default.jpg": ("belmar-wall-nj", "Marketing Performance Analytics — Belmar, Wall & Jersey Shore, NJ", "Analytics Blog Visual"),
        "diy-lead-gen.jpg": ("keyport-aberdeen-matawan-nj", "DIY Lead Generation Landing Page Playbook — Keyport, Aberdeen & Matawan, NJ", "DIY Lead Gen Guide"),
        "diy-local-ads.jpg": ("little-silver-oceanport-nj", "DIY Local Search & Google Guarantee Playbook — Little Silver & Oceanport, NJ", "DIY Local Ads Guide"),
        "case-diversified.jpg": ("middletown-nj", "Diversified Roofing Lead Funnel Rescue Case Study — Lion Heart Advertising NJ", "Case Study: Funnel Rescue"),
        "case-dragon.jpg": ("rumson-fair-haven-nj", "Dragon Drops Coffee Branding Case Study — Lion Heart Advertising NJ", "Case Study: Branding"),
        "case-panchos.jpg": ("highlands-nj", "Local Restaurant Google Maps Launch Case Study — Lion Heart Advertising NJ", "Case Study: Hospitality"),
    }

    for fname, (hub_slug, title, subj) in site_asset_hub_map.items():
        fpath = assets_dir / fname
        if not fpath.exists():
            continue
        hub = GEO_HUBS[hub_slug]
        desc = (
            f"{title}. {BRAND_NAME} headquartered at {HQ_STREET}, {HQ_CITY}, {HQ_STATE} {HQ_ZIP}, "
            f"serving {hub.name} ({', '.join(hub.zip_codes)}) along {hub.corridor}. Call {HQ_PHONE}."
        )
        kws = list(dict.fromkeys([subj, BRAND_NAME, f"{hub.city} NJ SEO"] + list(hub.keywords)))
        row = lossless_tag_existing_jpeg(fpath, hub, title, subj, desc, kws, hub.page_url)
        row["gbp_section"] = "Website Asset (Lossless EXIF/XMP Enriched)"
        manifest_rows.append(row)

    # 6. Write CSV & JSON Manifests + KML Circumference File
    csv_path = gbp_root / "image-exif-manifest.csv"
    json_path = gbp_root / "image-exif-manifest.json"
    kml_path = gbp_root / "atlantic-highlands-nj-geo-circumference.kml"

    fieldnames = [
        "gbp_section", "file", "width", "height", "bytes",
        "hub_slug", "hub_name", "ring", "distance_miles", "zip_codes",
        "latitude", "longitude", "dms", "elevation_m",
        "title", "subject", "keywords", "target_url", "source",
    ]
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(manifest_rows)

    json_path.write_text(json.dumps(manifest_rows, indent=2), encoding="utf-8")
    generate_kml(kml_path)

    print(f"SUCCESS: Processed {len(manifest_rows)} geo-optimized JPEG assets.")
    print(f"  GBP Images Folder : {img_root}")
    print(f"  EXIF Manifest CSV : {csv_path}")
    print(f"  EXIF Manifest JSON: {json_path}")
    print(f"  Google My Maps KML: {kml_path}")


# ---------------------------------------------------------------------------
# Inspection & Single-File Tagging CLI Commands
# ---------------------------------------------------------------------------
def inspect_path(target: Path) -> None:
    files = sorted(target.rglob("*.jpg")) + sorted(target.rglob("*.jpeg")) if target.is_dir() else [target]
    if not files:
        print(f"No JPEG files found at {target}")
        return
    ok_count = 0
    for f in files:
        raw = f.read_bytes()
        has_xmp = b"http://ns.adobe.com/xap/1.0/\x00" in raw
        with Image.open(io.BytesIO(raw)) as im:
            ex = im.getexif()
            gps = ex.get_ifd(IFD.GPSInfo)
            lat = gps.get(GPS.GPSLatitude)
            lon = gps.get(GPS.GPSLongitude)
            lat_ref = gps.get(GPS.GPSLatitudeRef, "")
            lon_ref = gps.get(GPS.GPSLongitudeRef, "")
            has_gps = bool(lat and lon)
            if has_gps and has_xmp and len(ex) >= 8:
                ok_count += 1
            lat_dec = (float(lat[0]) + float(lat[1]) / 60.0 + float(lat[2]) / 3600.0) * (1 if lat_ref == "N" else -1) if lat else None
            lon_dec = (float(lon[0]) + float(lon[1]) / 60.0 + float(lon[2]) / 3600.0) * (1 if lon_ref == "E" else -1) if lon else None
            coord_str = f"{lat_dec:.4f}, {lon_dec:.4f}" if lat_dec is not None else "NONE"
            print(f"[{'OK' if has_gps and has_xmp else 'MISSING'}] {f.name:65s} {im.size[0]:4d}x{im.size[1]:4d} GPS=({coord_str:18s}) EXIF={len(ex):2d} XMP={'YES' if has_xmp else 'NO'}")
    print(f"\nVerified {ok_count}/{len(files)} JPEGs with full EXIF + GPS + XMP metadata.")


def tag_single(args: argparse.Namespace) -> None:
    hub = GEO_HUBS.get(args.location)
    if not hub:
        print(f"Unknown location '{args.location}'. Run 'list-locations' to see valid slugs.", file=sys.stderr)
        sys.exit(1)
    src = Path(args.image)
    dst = Path(args.output) if args.output else src.with_name(f"{src.stem}-{hub.slug}.jpg")
    title = args.title or f"{BRAND_NAME} — {hub.name} Local SEO, AEO & GEO"
    subject = args.subject or f"{hub.ring} — {hub.corridor}"
    desc = args.description or (
        f"{title}. Serving {hub.name} ({', '.join(hub.zip_codes)}) along {hub.corridor} "
        f"from {HQ_STREET}, {HQ_CITY}, {HQ_STATE} {HQ_ZIP}. Call {HQ_PHONE}."
    )
    extra_kws = [k.strip() for k in args.keywords.split(";") if k.strip()] if args.keywords else []
    kws = list(dict.fromkeys(extra_kws + list(hub.keywords)))

    if args.resize:
        w, h = map(int, args.resize.lower().split("x"))
        res = render_gbp_jpeg(src, dst, (w, h), hub, title, subject, desc, kws, hub.page_url, mode=args.mode)
    elif src.suffix.lower() in (".jpg", ".jpeg") and dst.resolve() == src.resolve():
        res = lossless_tag_existing_jpeg(src, hub, title, subject, desc, kws, hub.page_url)
    else:
        with Image.open(src) as im:
            sz = im.size
        res = render_gbp_jpeg(src, dst, sz, hub, title, subject, desc, kws, hub.page_url, mode="cover")

    print(json.dumps(res, indent=2))


def main() -> None:
    parser = argparse.ArgumentParser(description="Lion Heart Advertising Atlantic Highlands GEO EXIF/XMP Optimizer")
    sub = parser.add_subparsers(dest="cmd", required=True)

    sub.add_parser("build-all", help="Build full GBP upload pack, losslessly tag public/assets/*.jpg, and generate KML + manifests")
    sub.add_parser("list-locations", help="List all 17 Atlantic Highlands geo-circumference hubs")

    p_ins = sub.add_parser("inspect", help="Audit EXIF/GPS/XMP tags on a JPEG file or folder")
    p_ins.add_argument("target", help="File or directory path")

    p_tag = sub.add_parser("tag", help="Geo-tag a single photo to an Atlantic Highlands circumference hub")
    p_tag.add_argument("image", help="Input image path (.jpg, .png, .webp)")
    p_tag.add_argument("--location", default="atlantic-highlands-nj", help="Geo hub slug (default: atlantic-highlands-nj)")
    p_tag.add_argument("--output", help="Output JPEG path")
    p_tag.add_argument("--title", help="Custom EXIF/XMP Title")
    p_tag.add_argument("--subject", help="Custom EXIF/XMP Subject")
    p_tag.add_argument("--description", help="Custom EXIF/XMP Description")
    p_tag.add_argument("--keywords", help="Extra semicolon-separated keywords")
    p_tag.add_argument("--resize", help="Optional WxH resize (e.g. 1200x900)")
    p_tag.add_argument("--mode", choices=["cover", "contain"], default="cover", help="Resize crop mode")

    args = parser.parse_args()
    workspace_root = Path(__file__).resolve().parent.parent

    if args.cmd == "build-all":
        build_all(workspace_root)
    elif args.cmd == "list-locations":
        for slug, h in GEO_HUBS.items():
            print(f"{slug:38s} | {h.ring:28s} | {h.distance_miles:4.1f} mi | {h.lat:.4f}, {h.lng:.4f} | {', '.join(h.zip_codes)}")
    elif args.cmd == "inspect":
        inspect_path(Path(args.target))
    elif args.cmd == "tag":
        tag_single(args)


if __name__ == "__main__":
    main()
