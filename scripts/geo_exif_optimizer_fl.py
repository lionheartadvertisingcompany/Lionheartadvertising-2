#!/usr/bin/env python3
"""
Lion Heart Advertising — Delray Beach, FL 20-Mile Geo-Circumference EXIF & XMP Image Optimizer
----------------------------------------------------------------------------------------------
Generates 31 GBP-ready sRGB JPEGs with full EXIF 2.32 (IFD0, ExifIFD, GPSInfo, Windows XP tags,
5-star Rating) and Adobe XMP / IPTC Core location metadata distributed across all 12 Palm Beach
& North Broward South Florida hubs around 2235 Spring Harbor Drive, Delray Beach, FL 33445.

Also generates:
  - gbp-optimization-fl/image-exif-manifest-fl.csv & .json
  - gbp-optimization-fl/delray-beach-fl-geo-circumference.kml (4 concentric rings + 12 FL hub pins)
"""

from __future__ import annotations

import csv
import datetime
import io
import json
import math
import struct
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Tuple
from xml.sax.saxutils import escape as xml_escape

from PIL import Image, ImageOps
from PIL.ExifTags import Base, GPS, IFD
from PIL.TiffImagePlugin import IFDRational

BRAND_NAME = "Lion Heart Advertising"
FL_STREET = "2235 Spring Harbor Drive"
FL_CITY = "Delray Beach"
FL_STATE = "FL"
FL_STATE_FULL = "Florida"
FL_ZIP = "33445"
FL_COUNTRY = "United States"
FL_COUNTRY_CODE = "US"
FL_PHONE = "(732) 757-4841"
FL_WEBSITE = "https://lionheartadvertising.com"
FL_LAT = 26.4465
FL_LNG = -80.0956
FL_ELEVATION_M = 6.0
COPYRIGHT_NOTICE = (
    f"Copyright 2026 {BRAND_NAME} | {FL_STREET}, {FL_CITY}, {FL_STATE} {FL_ZIP} | {FL_PHONE}"
)
SOFTWARE_TAG = "Lion Heart Advertising GEO EXIF Optimizer (FL)"
TIMESTAMP_EXIF = datetime.datetime.now().strftime("%Y:%m:%d %H:%M:%S")
TIMESTAMP_ISO = datetime.datetime.now().strftime("%Y-%m-%dT%H:%M:%S-05:00")


@dataclass(frozen=True)
class GeoHubFL:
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


# Verified South Florida land coordinates across the 20-mile Delray Beach circumference
# (Exact matches to lib/locations-fl-ring-1.ts & lib/locations-fl-ring-2.ts)
FL_GEO_HUBS: Dict[str, GeoHubFL] = {
    "delray-beach-fl": GeoHubFL(
        slug="delray-beach-fl",
        name="Delray Beach, FL (FL Hub)",
        city="Delray Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33445", "33483", "33444", "33446", "33484"),
        ring="FL Hub (0 Miles)",
        distance_miles=0.0,
        lat=26.4465,
        lng=-80.0956,
        elevation_m=6.0,
        corridor="2235 Spring Harbor Drive, Atlantic Avenue & I-95 Corridor",
        page_url=f"{FL_WEBSITE}/locations/delray-beach-fl",
        keywords=(
            "Delray Beach FL SEO Agency",
            "Lion Heart Advertising Delray Beach",
            "2235 Spring Harbor Drive Delray Beach 33445",
            "Palm Beach County GEO AEO Agency",
            "Google Business Profile Optimization Delray Beach",
            "24/7 Bilingual AI Voice Receptionist FL",
        ),
    ),
    "delray-atlantic-ave-fl": GeoHubFL(
        slug="delray-atlantic-ave-fl",
        name="Downtown Delray Beach & Atlantic Ave, FL",
        city="Delray Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33483", "33444"),
        ring="Inner Ring (0–7 Miles)",
        distance_miles=1.7,
        lat=26.4615,
        lng=-80.0728,
        elevation_m=5.0,
        corridor="East Atlantic Avenue, Pineapple Grove & Federal Highway (US-1)",
        page_url=f"{FL_WEBSITE}/locations/delray-beach-fl",
        keywords=(
            "Atlantic Avenue Delray Beach Digital Marketing",
            "Delray Beach 33483 Local SEO",
            "Autonomous SEO AEO GEO Engine South Florida",
            "Palm Beach County AI Marketing Agency",
        ),
    ),
    "highland-beach-gulf-stream-fl": GeoHubFL(
        slug="highland-beach-gulf-stream-fl",
        name="Highland Beach & Gulf Stream, FL",
        city="Highland Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33487", "33483"),
        ring="Inner Ring (0–7 Miles)",
        distance_miles=3.8,
        lat=26.3998,
        lng=-80.0664,
        elevation_m=4.0,
        corridor="South Ocean Boulevard (A1A) & Intracoastal Coastal Corridor",
        page_url=f"{FL_WEBSITE}/locations/highland-beach-gulf-stream-fl",
        keywords=(
            "Highland Beach FL SEO Agency",
            "Gulf Stream 33483 Luxury Digital Marketing",
            "A1A Coastal Real Estate GEO AEO FL",
            "Next.js Web Design Highland Beach FL",
        ),
    ),
    "west-delray-kings-point-fl": GeoHubFL(
        slug="west-delray-kings-point-fl",
        name="West Delray Beach & Delray Marketplace, FL",
        city="Delray Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33446", "33484"),
        ring="Inner Ring (0–7 Miles)",
        distance_miles=4.2,
        lat=26.4618,
        lng=-80.1619,
        elevation_m=6.0,
        corridor="West Atlantic Avenue, Jog Road, Lyons Road & Delray Marketplace",
        page_url=f"{FL_WEBSITE}/locations/west-delray-kings-point-fl",
        keywords=(
            "West Delray Beach SEO 33446",
            "Delray Marketplace Local SEO & GBP",
            "33484 Medical Dental Contractor Marketing FL",
            "Free AI AEO Visibility Audit Delray Beach",
        ),
    ),
    "boynton-beach-fl": GeoHubFL(
        slug="boynton-beach-fl",
        name="Boynton Beach, FL",
        city="Boynton Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33435", "33436", "33426", "33437", "33472"),
        ring="Inner Ring (0–7 Miles)",
        distance_miles=5.8,
        lat=26.5254,
        lng=-80.0664,
        elevation_m=6.0,
        corridor="Boynton Beach Blvd, Congress Ave, Federal Hwy & I-95",
        page_url=f"{FL_WEBSITE}/locations/boynton-beach-fl",
        keywords=(
            "Boynton Beach FL Local SEO Agency",
            "33435 Google Map Pack Optimization",
            "20-Mile Geo-Circumference SEO Palm Beach",
            "Bilingual AI Voice Receptionist Boynton Beach FL",
        ),
    ),
    "boca-raton-fl": GeoHubFL(
        slug="boca-raton-fl",
        name="Boca Raton, FL",
        city="Boca Raton",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33431", "33432", "33433", "33434", "33486", "33487", "33496"),
        ring="Inner Ring (0–7 Miles)",
        distance_miles=6.2,
        lat=26.3683,
        lng=-80.1289,
        elevation_m=5.0,
        corridor="Mizner Park, Glades Road, Palmetto Park Road & Town Center",
        page_url=f"{FL_WEBSITE}/locations/boca-raton-fl",
        keywords=(
            "Boca Raton FL SEO AEO GEO Agency",
            "Affordable Alternative to Boca Raton Retainers",
            "33432 Enterprise Territory Dominance FL",
            "ChatGPT Search Optimization Boca Raton",
        ),
    ),
    "ocean-ridge-briny-breezes-manalapan-fl": GeoHubFL(
        slug="ocean-ridge-briny-breezes-manalapan-fl",
        name="Ocean Ridge, Lantana & Manalapan, FL",
        city="Lantana",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33435", "33462"),
        ring="Inner Ring (0–7 Miles)",
        distance_miles=9.5,
        lat=26.5867,
        lng=-80.0520,
        elevation_m=4.0,
        corridor="Ocean Blvd (A1A), Lantana Road & Hypoluxo Coastal Corridor",
        page_url=f"{FL_WEBSITE}/locations/ocean-ridge-briny-breezes-manalapan-fl",
        keywords=(
            "Lantana FL Local SEO 33462",
            "Ocean Ridge Manalapan Coastal Marketing",
            "Palm Beach Marine Hospitality SEO FL",
            "Google Business Profile Optimization Lantana FL",
        ),
    ),
    "deerfield-beach-lighthouse-point-fl": GeoHubFL(
        slug="deerfield-beach-lighthouse-point-fl",
        name="Deerfield Beach & Lighthouse Point, FL",
        city="Deerfield Beach",
        county="Broward County",
        state="FL",
        zip_codes=("33441", "33442", "33064"),
        ring="Outer Ring (8–20 Miles)",
        distance_miles=9.0,
        lat=26.3184,
        lng=-80.0998,
        elevation_m=4.0,
        corridor="Hillsboro Blvd, Federal Hwy (US-1), Powerline Rd & I-95",
        page_url=f"{FL_WEBSITE}/locations/deerfield-beach-lighthouse-point-fl",
        keywords=(
            "Deerfield Beach FL SEO Agency 33441",
            "Lighthouse Point Digital Marketing FL",
            "Custom AI Voice & CRM Apps Deerfield Beach",
            "North Broward Local Map Pack SEO",
        ),
    ),
    "lake-worth-beach-greenacres-fl": GeoHubFL(
        slug="lake-worth-beach-greenacres-fl",
        name="Lake Worth Beach & Greenacres, FL",
        city="Lake Worth Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33460", "33461", "33463", "33467"),
        ring="Outer Ring (8–20 Miles)",
        distance_miles=12.0,
        lat=26.6168,
        lng=-80.0570,
        elevation_m=6.0,
        corridor="Lake Avenue, Lucerne Ave, Jog Road & Lake Worth Road",
        page_url=f"{FL_WEBSITE}/locations/lake-worth-beach-greenacres-fl",
        keywords=(
            "Lake Worth Beach FL Local SEO 33460",
            "Greenacres 33463 Bilingual AI Voice Marketing",
            "Digital PR Earned Backlinks Palm Beach FL",
            "English Spanish AI Receptionist Lake Worth FL",
        ),
    ),
    "coral-springs-parkland-fl": GeoHubFL(
        slug="coral-springs-parkland-fl",
        name="Parkland & Coral Springs, FL",
        city="Coral Springs",
        county="Broward County",
        state="FL",
        zip_codes=("33067", "33076", "33065", "33071"),
        ring="Outer Ring (8–20 Miles)",
        distance_miles=13.5,
        lat=26.3101,
        lng=-80.2373,
        elevation_m=4.0,
        corridor="University Drive, Sample Road, Holmberg Rd & Sawgrass Expy",
        page_url=f"{FL_WEBSITE}/locations/coral-springs-parkland-fl",
        keywords=(
            "Parkland FL SEO Agency 33076",
            "Coral Springs 33065 Digital Marketing",
            "AEO GEO Authority Content Coral Springs FL",
            "Broward County Contractor & Medical SEO",
        ),
    ),
    "wellington-royal-palm-beach-fl": GeoHubFL(
        slug="wellington-royal-palm-beach-fl",
        name="Wellington & Royal Palm Beach, FL",
        city="Wellington",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33414", "33411", "33449"),
        ring="Outer Ring (8–20 Miles)",
        distance_miles=17.5,
        lat=26.6618,
        lng=-80.2414,
        elevation_m=5.0,
        corridor="Forest Hill Blvd, Southern Blvd, State Road 7 & Equestrian Corridor",
        page_url=f"{FL_WEBSITE}/locations/wellington-royal-palm-beach-fl",
        keywords=(
            "Wellington FL SEO & Branding Agency 33414",
            "Royal Palm Beach 33411 Digital Marketing",
            "Corporate Branding Visual Identity Wellington FL",
            "High-Ticket Estate Contractor SEO Palm Beach",
        ),
    ),
    "pompano-beach-coconut-creek-fl": GeoHubFL(
        slug="pompano-beach-coconut-creek-fl",
        name="Pompano Beach & Coconut Creek, FL",
        city="Pompano Beach",
        county="Broward County",
        state="FL",
        zip_codes=("33060", "33062", "33066", "33073"),
        ring="Outer Ring (8–20 Miles)",
        distance_miles=15.0,
        lat=26.2379,
        lng=-80.1248,
        elevation_m=4.0,
        corridor="Atlantic Blvd, Lyons Road, Federal Hwy & Coconut Creek Promenade",
        page_url=f"{FL_WEBSITE}/locations/pompano-beach-coconut-creek-fl",
        keywords=(
            "Pompano Beach FL Local SEO 33060",
            "Coconut Creek 33073 Digital Marketing Agency",
            "Broward County Google Map Pack SEO",
            "24/7 AI Voice Lead Capture Pompano Beach FL",
        ),
    ),
    "west-palm-beach-palm-beach-fl": GeoHubFL(
        slug="west-palm-beach-palm-beach-fl",
        name="West Palm Beach & Palm Beach, FL",
        city="West Palm Beach",
        county="Palm Beach County",
        state="FL",
        zip_codes=("33401", "33480", "33405", "33407", "33409"),
        ring="Outer Ring (8–20 Miles)",
        distance_miles=18.5,
        lat=26.7153,
        lng=-80.0534,
        elevation_m=6.0,
        corridor="Clematis Street, Flagler Drive, Worth Avenue & Okeechobee Blvd",
        page_url=f"{FL_WEBSITE}/locations/west-palm-beach-palm-beach-fl",
        keywords=(
            "West Palm Beach FL SEO AEO GEO Agency 33401",
            "Palm Beach Island 33480 Luxury Marketing",
            "Flagler Drive B2B Law & Medical SEO FL",
            "West Palm Beach AI Marketing Agency",
        ),
    ),
}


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


def build_exif_bytes(hub: GeoHubFL, title: str, subject: str, description: str, keywords: List[str]) -> bytes:
    exif = Image.Exif()
    ascii_desc = description.encode("ascii", "ignore").decode("ascii")
    exif[Base.ImageDescription] = ascii_desc
    exif[Base.Make] = BRAND_NAME
    exif[Base.Model] = f"{BRAND_NAME} GEO Studio ({FL_CITY}, {FL_STATE})"
    exif[Base.Software] = SOFTWARE_TAG
    exif[Base.DateTime] = TIMESTAMP_EXIF
    exif[Base.Artist] = BRAND_NAME
    exif[Base.Copyright] = COPYRIGHT_NOTICE
    exif[0x4746] = 5
    exif[0x4749] = 99

    exif[0x9C9B] = title.encode("utf-16le") + b"\x00\x00"
    exif[0x9C9C] = description.encode("utf-16le") + b"\x00\x00"
    exif[0x9C9D] = BRAND_NAME.encode("utf-16le") + b"\x00\x00"
    exif[0x9C9E] = ";".join(keywords).encode("utf-16le") + b"\x00\x00"
    exif[0x9C9F] = subject.encode("utf-16le") + b"\x00\x00"

    exif_ifd = exif.get_ifd(IFD.Exif)
    exif_ifd[0x9003] = TIMESTAMP_EXIF
    exif_ifd[0x9004] = TIMESTAMP_EXIF
    exif_ifd[0x9286] = b"ASCII\x00\x00\x00" + ascii_desc.encode("ascii")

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
    hub: GeoHubFL, title: str, description: str, keywords: List[str], target_url: str
) -> bytes:
    kw_items = "\n".join(f"          <rdf:li>{xml_escape(k)}</rdf:li>" for k in keywords)
    xmp_lat = decimal_to_xmp_gps(hub.lat, is_lat=True)
    xmp_lng = decimal_to_xmp_gps(hub.lng, is_lat=False)
    xmp_xml = f'''<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="Lion Heart Advertising GEO EXIF Optimizer (FL)">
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
        photoshop:State="{xml_escape(FL_STATE_FULL)}"
        photoshop:Country="{xml_escape(FL_COUNTRY)}"
        photoshop:Credit="{xml_escape(BRAND_NAME)}"
        photoshop:Source="{xml_escape(target_url)}"
        Iptc4xmpCore:Location="{xml_escape(hub.corridor)}"
        Iptc4xmpCore:CountryCode="{FL_COUNTRY_CODE}"
        exif:GPSLatitude="{xmp_lat}"
        exif:GPSLongitude="{xmp_lng}"
        exif:GPSMapDatum="WGS-84">
      <dc:title><rdf:Alt><rdf:li xml:lang="x-default">{xml_escape(title)}</rdf:li></rdf:Alt></dc:title>
      <dc:description><rdf:Alt><rdf:li xml:lang="x-default">{xml_escape(description)}</rdf:li></rdf:Alt></dc:description>
      <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">{xml_escape(COPYRIGHT_NOTICE)}</rdf:li></rdf:Alt></dc:rights>
      <dc:creator><rdf:Seq><rdf:li>{xml_escape(BRAND_NAME)}</rdf:li></rdf:Seq></dc:creator>
      <dc:subject><rdf:Bag>
{kw_items}
      </rdf:Bag></dc:subject>
      <Iptc4xmpCore:CreatorContactInfo
          Iptc4xmpCore:CiAdrExtadr="{xml_escape(FL_STREET)}"
          Iptc4xmpCore:CiAdrCity="{xml_escape(FL_CITY)}"
          Iptc4xmpCore:CiAdrRegion="{xml_escape(FL_STATE)}"
          Iptc4xmpCore:CiAdrPcode="{xml_escape(FL_ZIP)}"
          Iptc4xmpCore:CiAdrCtry="{xml_escape(FL_COUNTRY)}"
          Iptc4xmpCore:CiTelWork="{xml_escape(FL_PHONE)}"
          Iptc4xmpCore:CiUrlWork="{xml_escape(target_url)}"/>
      <Iptc4xmpExt:LocationShown>
        <rdf:Bag>
          <rdf:li rdf:parseType="Resource">
            <Iptc4xmpExt:Sublocation>{xml_escape(hub.corridor)}</Iptc4xmpExt:Sublocation>
            <Iptc4xmpExt:City>{xml_escape(hub.city)}</Iptc4xmpExt:City>
            <Iptc4xmpExt:ProvinceState>{xml_escape(FL_STATE_FULL)}</Iptc4xmpExt:ProvinceState>
            <Iptc4xmpExt:CountryName>{xml_escape(FL_COUNTRY)}</Iptc4xmpExt:CountryName>
            <Iptc4xmpExt:CountryCode>{FL_COUNTRY_CODE}</Iptc4xmpExt:CountryCode>
          </rdf:li>
        </rdf:Bag>
      </Iptc4xmpExt:LocationShown>
      <Iptc4xmpExt:LocationCreated>
        <rdf:Bag>
          <rdf:li rdf:parseType="Resource">
            <Iptc4xmpExt:Sublocation>{xml_escape(FL_STREET)}</Iptc4xmpExt:Sublocation>
            <Iptc4xmpExt:City>{xml_escape(FL_CITY)}</Iptc4xmpExt:City>
            <Iptc4xmpExt:ProvinceState>{xml_escape(FL_STATE_FULL)}</Iptc4xmpExt:ProvinceState>
            <Iptc4xmpExt:CountryName>{xml_escape(FL_COUNTRY)}</Iptc4xmpExt:CountryName>
            <Iptc4xmpExt:CountryCode>{FL_COUNTRY_CODE}</Iptc4xmpExt:CountryCode>
          </rdf:li>
        </rdf:Bag>
      </Iptc4xmpExt:LocationCreated>
    </rdf:Description>
  </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>'''
    return xmp_xml.encode("utf-8")


def inject_exif_and_xmp_into_jpeg_bytes(jpeg_bytes: bytes, exif_bytes: bytes, xmp_bytes: bytes) -> bytes:
    if not jpeg_bytes.startswith(b"\xff\xd8"):
        raise ValueError("Input is not a valid JPEG")
    exif_payload = exif_bytes if exif_bytes.startswith(b"Exif\x00\x00") else b"Exif\x00\x00" + exif_bytes
    exif_seg = b"\xff\xe1" + struct.pack(">H", len(exif_payload) + 2) + exif_payload
    xmp_payload = b"http://ns.adobe.com/xap/1.0/\x00" + xmp_bytes
    xmp_seg = b"\xff\xe1" + struct.pack(">H", len(xmp_payload) + 2) + xmp_payload

    out = bytearray(b"\xff\xd8")
    pos = 2
    inserted = False
    n = len(jpeg_bytes)
    while pos < n:
        if jpeg_bytes[pos] != 0xFF:
            if not inserted:
                out.extend(exif_seg + xmp_seg)
                inserted = True
            out.extend(jpeg_bytes[pos:])
            break
        while pos < n and jpeg_bytes[pos] == 0xFF:
            pos += 1
        if pos >= n:
            break
        marker = jpeg_bytes[pos]
        pos += 1
        if marker == 0xDA:
            if not inserted:
                out.extend(exif_seg + xmp_seg)
                inserted = True
            out.extend(b"\xff\xda" + jpeg_bytes[pos:])
            break
        if marker in (0x01, 0xD0, 0xD1, 0xD2, 0xD3, 0xD4, 0xD5, 0xD6, 0xD7, 0xD8, 0xD9):
            out.extend(bytes([0xFF, marker]))
            continue
        if pos + 2 > n:
            break
        seg_len = struct.unpack(">H", jpeg_bytes[pos : pos + 2])[0]
        seg_body = jpeg_bytes[pos + 2 : pos + seg_len]
        pos += seg_len
        if marker == 0xE0:
            out.extend(b"\xff\xe0" + struct.pack(">H", seg_len) + seg_body)
            if not inserted:
                out.extend(exif_seg + xmp_seg)
                inserted = True
            continue
        if marker == 0xE1 and (
            seg_body.startswith(b"Exif\x00\x00")
            or seg_body.startswith(b"http://ns.adobe.com/xap/1.0/\x00")
        ):
            continue
        if not inserted:
            out.extend(exif_seg + xmp_seg)
            inserted = True
        out.extend(bytes([0xFF, marker]) + struct.pack(">H", seg_len) + seg_body)
    return bytes(out)


def render_gbp_jpeg(
    src_path: Path,
    dest_path: Path,
    size: Tuple[int, int],
    hub: GeoHubFL,
    title: str,
    subject: str,
    description: str,
    keywords: List[str],
    target_url: str,
    mode: str = "cover",
    bg_color: Tuple[int, int, int] = (11, 54, 85),
    padding_ratio: float = 0.06,
    quality: int = 90,
) -> Dict[str, object]:
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if mode == "contain":
            canvas = Image.new("RGB", size, bg_color)
            inner_w = int(size[0] * (1.0 - padding_ratio * 2))
            inner_h = int(size[1] * (1.0 - padding_ratio * 2))
            if im.mode in ("RGBA", "LA", "P"):
                im_rgba = im.convert("RGBA")
                im_rgba.thumbnail((inner_w, inner_h), Image.Resampling.LANCZOS)
                canvas.paste(im_rgba, ((size[0] - im_rgba.width) // 2, (size[1] - im_rgba.height) // 2), im_rgba)
            else:
                im_rgb = im.convert("RGB")
                im_rgb.thumbnail((inner_w, inner_h), Image.Resampling.LANCZOS)
                canvas.paste(im_rgb, ((size[0] - im_rgb.width) // 2, (size[1] - im_rgb.height) // 2))
            final_im = canvas
        else:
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
    xmp_bytes = build_xmp_packet(hub, title, description, keywords, target_url)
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


def generate_fl_kml(dest_kml: Path) -> None:
    ring_specs = [
        ("5-Mile Inner Circumference Ring (Delray Beach / Highland Beach / Gulf Stream / West Delray)", 5.0, "ff3478ec"),
        ("10-Mile Core Circumference Ring (Boca Raton / Boynton Beach / Ocean Ridge / Deerfield Beach)", 10.0, "ff3399dd"),
        ("15-Mile Palm Beach & North Broward Ring (Lake Worth Beach / Parkland / Coral Springs / Pompano)", 15.0, "ffaa0405"),
        ("20-Mile Full South Florida Circumference (Wellington / Royal Palm Beach / West Palm Beach)", 20.0, "ff55360b"),
    ]
    ring_placemarks = []
    for r_name, miles, color_aabbggrr in ring_specs:
        ring_placemarks.append(f"""    <Placemark>
      <name>{xml_escape(r_name)}</name>
      <description>{xml_escape(f"{BRAND_NAME} {int(miles)}-mile local SEO, AEO, GEO & 24/7 AI Voice service circumference radiating from {FL_STREET}, {FL_CITY}, {FL_STATE} {FL_ZIP}. Call {FL_PHONE}.")}</description>
      <Style>
        <LineStyle><color>{color_aabbggrr}</color><width>2.5</width></LineStyle>
        <PolyStyle><color>1a{color_aabbggrr[2:]}</color></PolyStyle>
      </Style>
      <Polygon>
        <outerBoundaryIs>
          <LinearRing>
            <coordinates>{circle_coords(FL_LAT, FL_LNG, miles)}</coordinates>
          </LinearRing>
        </outerBoundaryIs>
      </Polygon>
    </Placemark>""")

    pin_placemarks = []
    for slug, hub in FL_GEO_HUBS.items():
        if slug == "delray-atlantic-ave-fl":
            continue
        desc_html = (
            f"<b>{BRAND_NAME} — {hub.name}</b><br/>"
            f"Ring: {hub.ring} ({hub.distance_miles} mi from FL Hub)<br/>"
            f"ZIP Codes: {', '.join(hub.zip_codes)}<br/>"
            f"Key Corridors: {hub.corridor}<br/>"
            f"Services: Local SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), "
            f"Next.js Web Development &amp; 24/7 Bilingual AI Voice Reception (from $499/mo)<br/>"
            f"FL Hub: {FL_STREET}, {FL_CITY}, {FL_STATE} {FL_ZIP} | {FL_PHONE}<br/>"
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
    <name>{xml_escape(BRAND_NAME)} — Delray Beach, FL 20-Mile Geo-Circumference Map</name>
    <description>{xml_escape(f"20-mile Palm Beach & North Broward, FL service circumference centered on {FL_STREET}, {FL_CITY}, {FL_STATE} {FL_ZIP}. Local SEO, AEO, GEO, Next.js Web Architecture & 24/7 Bilingual AI Voice Reception. {FL_PHONE} | {FL_WEBSITE}/locations/delray-beach-fl")}</description>
    <Folder>
      <name>Concentric Geo-Circumference Rings (5 / 10 / 15 / 20 Miles)</name>
{chr(10).join(ring_placemarks)}
    </Folder>
    <Folder>
      <name>South Florida Service Area Hubs (12 Towns)</name>
{chr(10).join(pin_placemarks)}
    </Folder>
  </Document>
</kml>
"""
    dest_kml.parent.mkdir(parents=True, exist_ok=True)
    dest_kml.write_text(kml, encoding="utf-8")


def build_fl_pack(workspace_root: Path) -> None:
    assets_dir = workspace_root / "public" / "assets"
    heroes_dir = workspace_root / "public" / "images" / "heroes"
    gbp_root = workspace_root / "gbp-optimization-fl"
    img_root = gbp_root / "images"
    manifest_rows: List[Dict[str, object]] = []

    # 1. Profile Branding & Office Photos (5 files — Delray Beach FL 33445)
    branding_specs = [
        (
            assets_dir / "logo-dark-bg.png",
            img_root / "01-profile-branding" / "lion-heart-advertising-logo-delray-beach-fl-33445.jpg",
            (720, 720),
            "contain",
            "delray-beach-fl",
            "GBP Logo (1:1)",
            "Lion Heart Advertising Logo — Delray Beach, FL",
            "Official Agency Brand Identity",
            "Lion Heart Advertising official logo. Florida hub at 2235 Spring Harbor Drive, Delray Beach, FL 33445 serving Palm Beach & North Broward County with SEO, AEO, GEO, Next.js web design, and 24/7 bilingual AI Voice reception. Call (732) 757-4841.",
            ["Lion Heart Advertising Delray Beach", "Delray Beach FL Marketing Agency", "Palm Beach County SEO AEO GEO", "33445 Advertising Agency"],
            f"{FL_WEBSITE}/locations/delray-beach-fl?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_logo",
        ),
        (
            heroes_dir / "location-delray-beach-fl-33445-seo-hero.jpg",
            img_root / "01-profile-branding" / "lion-heart-advertising-cover-delray-beach-fl-33445.jpg",
            (1024, 576),
            "cover",
            "delray-beach-fl",
            "GBP Cover Photo (16:9)",
            "Lion Heart Advertising — Delray Beach, FL AI SEO, AEO & GEO Agency",
            "GBP Cover Banner",
            "Lion Heart Advertising in Delray Beach, FL (33445). AI-first SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), Next.js web builds, and 24/7 bilingual AI Voice call capture across a 20-mile Palm Beach & Broward County circumference.",
            ["Lion Heart Advertising", "Delray Beach FL SEO", "Boca Raton GEO Agency", "Palm Beach County AI Voice Receptionist"],
            f"{FL_WEBSITE}/locations/delray-beach-fl?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_cover",
        ),
        (
            assets_dir / "agency-office-1.jpg",
            img_root / "01-profile-branding" / "lion-heart-advertising-studio-workspace-delray-beach-fl.jpg",
            (1200, 900),
            "cover",
            "delray-beach-fl",
            "GBP Workspace Photo",
            "Lion Heart Advertising Digital Strategy Studio — Delray Beach, FL",
            "South Florida SEO & AI Search Engineering",
            "Lion Heart Advertising digital strategy and search engineering workspace serving Delray Beach (33445), Boca Raton, Boynton Beach, Deerfield Beach, and West Palm Beach, FL.",
            ["Delray Beach Advertising Agency", "Palm Beach County SEO Studio", "South Florida Digital Marketing Agency"],
            f"{FL_WEBSITE}/locations/delray-beach-fl?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_photos",
        ),
        (
            assets_dir / "agency-office-2.jpg",
            img_root / "01-profile-branding" / "lion-heart-advertising-campaign-planning-palm-beach-county-fl.jpg",
            (1200, 900),
            "cover",
            "delray-atlantic-ave-fl",
            "GBP Team at Work Photo",
            "Lion Heart Advertising Campaign Planning Team — Palm Beach County, FL",
            "SEO, AEO & GEO Strategy Team",
            "Lion Heart Advertising strategists planning local SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) growth campaigns for Delray Beach, Boca Raton, and Palm Beach County businesses.",
            ["Palm Beach County Marketing Team", "SEO Strategists Delray Beach FL", "Boca Raton AEO GEO Planning"],
            f"{FL_WEBSITE}/locations/delray-beach-fl?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_photos",
        ),
        (
            assets_dir / "agency-office-3.jpg",
            img_root / "01-profile-branding" / "lion-heart-advertising-client-strategy-team-delray-beach-fl.jpg",
            (1200, 900),
            "cover",
            "boca-raton-fl",
            "GBP Team Collaboration Photo",
            "Lion Heart Advertising Client ROI Review — Delray Beach & Boca Raton, FL",
            "Client Strategy & Attribution",
            "Lion Heart Advertising account strategists reviewing closed-loop GA4 attribution, Google Map Pack velocity, and 24/7 bilingual AI Voice lead capture results for South Florida clients.",
            ["ROI Marketing Agency FL", "Client Strategy Boca Raton Delray Beach", "Zero Lock-In Marketing Agency FL"],
            f"{FL_WEBSITE}/locations/boca-raton-fl?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_photos",
        ),
    ]
    for src, dst, sz, mode, hub_slug, slot, title, subj, desc, extra_kw, url in branding_specs:
        hub = FL_GEO_HUBS[hub_slug]
        kws = list(dict.fromkeys(extra_kw + list(hub.keywords)))
        row = render_gbp_jpeg(src, dst, sz, hub, title, subj, desc, kws, url, mode=mode, padding_ratio=0.06 if mode == "contain" else 0.0)
        row["gbp_section"] = slot
        manifest_rows.append(row)

    # 2. GBP Product Catalog Images (10 Products across 3 Categories — 1200x900 4:3)
    product_specs = [
        (
            heroes_dir / "24-7-bilingual-ai-voice-receptionist-missed-call-rescue-nj.jpg",
            img_root / "02-gbp-products" / "01-ai-voice-local-map-pack-rescue-delray-beach-fl.jpg",
            "delray-beach-fl",
            "GBP Product 01 — AI Voice & Local Map Pack Rescue ($499/mo)",
            "AI Voice & Local Map Pack Rescue Plan — Delray Beach, FL ($499/mo)",
            "24/7 Bilingual English & Spanish AI Receptionist",
            "Stop losing high-value inbound calls after hours and climb the Google Map Pack across Delray Beach (33445), Boca Raton, Boynton Beach, and Palm Beach County, FL. 24/7 bilingual English & Spanish AI Voice Receptionist, <60s missed-call SMS rescue, GBP optimization & automated 5-star review velocity. $499/mo month-to-month.",
            ["AI Voice Receptionist Delray Beach FL", "Bilingual English Spanish Receptionist Palm Beach", "Missed Call Text Back South Florida", "Local Map Pack Rescue $499"],
            f"{FL_WEBSITE}/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_ai_voice_rescue",
        ),
        (
            heroes_dir / "aeo-geo-chatgpt-perplexity-citation-engine-nj.jpg",
            img_root / "02-gbp-products" / "02-autonomous-seo-aeo-geo-engine-palm-beach-county-fl.jpg",
            "delray-atlantic-ave-fl",
            "GBP Product 02 — Autonomous SEO + AEO + GEO Engine ($995/mo)",
            "Autonomous SEO + AEO + GEO Growth Engine — Palm Beach County, FL ($995/mo)",
            "Full AI Search, ChatGPT & Google Overview Citation Stack",
            "Complete search dominance across Google, ChatGPT, Perplexity, Gemini, and AI Overviews for Delray Beach, Boca Raton, and Palm Beach County businesses. Includes 100/100 Core Web Vitals Next.js build, named AI citation JSON-LD schema, llms.txt, automated on-page SEO/AEO/GEO, plus 24/7 bilingual AI Voice rescue. $995/mo month-to-month.",
            ["Autonomous SEO AEO GEO Engine FL", "ChatGPT Search Optimization Delray Beach", "Perplexity Citation Schema Boca Raton", "Generative Engine Optimization Palm Beach"],
            f"{FL_WEBSITE}/services/aeo-geo-ai-search?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_autonomous_engine",
        ),
        (
            heroes_dir / "digital-marketing-seo-sem-lead-generation-monmouth-nj.jpg",
            img_root / "02-gbp-products" / "03-enterprise-territory-dominance-boca-raton-palm-beach-fl.jpg",
            "boca-raton-fl",
            "GBP Product 03 — Enterprise Territory Dominance Plan (Custom ROI)",
            "Enterprise Territory Dominance Plan — Boca Raton & Palm Beach County, FL",
            "Multi-Location SEO, Digital PR & Paid Acquisition",
            "Full-scale territory expansion across Boca Raton (33432), Delray Beach, West Palm Beach, Deerfield Beach, and multi-market FL/NJ hubs. Combines the Autonomous SEO/AEO/GEO stack with high-authority Digital PR, earned backlinks, Google LSA/PPC, and custom CRM AI employees.",
            ["Enterprise SEO Boca Raton FL", "Multi-Location GEO Marketing South Florida", "Palm Beach County Digital PR", "Google LSA Management FL"],
            f"{FL_WEBSITE}/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_enterprise_dominance",
        ),
        (
            heroes_dir / "marketing-strategy-ga4-analytics-roi-attribution-nj.jpg",
            img_root / "02-gbp-products" / "04-free-ai-aeo-visibility-audit-west-delray-fl.jpg",
            "west-delray-kings-point-fl",
            "GBP Product 04 — Free Instant AI & AEO Visibility Audit ($0)",
            "Free Instant AI, SEO & AEO Visibility Audit — Delray Beach & Boca Raton, FL",
            "Complimentary AI Search & Map Pack Diagnostic",
            "Skip $1,500 standalone agency audit fees. Run a free instant AI and Answer Engine Optimization visibility audit for your Delray Beach (33445/33446), Boca Raton, or Palm Beach County business. Benchmark your Google Map Pack radius, ChatGPT citations, Core Web Vitals, and missed-call leakage.",
            ["Free SEO Audit Delray Beach FL", "AI Visibility Scanner Palm Beach County", "AEO GEO Audit Boca Raton FL", "Google Business Profile Audit FL"],
            f"{FL_WEBSITE}/?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_free_ai_audit#ai-audit",
        ),
        (
            heroes_dir / "location-delray-beach-fl-33445-seo-hero.jpg",
            img_root / "02-gbp-products" / "05-20-mile-geo-circumference-local-seo-boynton-beach-fl.jpg",
            "boynton-beach-fl",
            "GBP Product 05 — 20-Mile Geo-Circumference Local SEO Build",
            "20-Mile Geo-Circumference Local SEO Build — Delray Beach & Boynton Beach, FL",
            "Hyper-Local Radius Expansion & Entity Engineering",
            "Break out of a 2-mile address trap and dominate a full 20-mile Palm Beach & North Broward radius across Delray Beach, Boynton Beach, Boca Raton, Deerfield Beach, Lake Worth Beach, Parkland, Wellington, and West Palm Beach with GeoCircle schema, local hubs, and +300% proven organic rank growth.",
            ["Local SEO Boynton Beach FL", "20-Mile Geo-Circumference SEO South Florida", "Google Map Pack Radius Expansion Delray Beach", "Palm Beach County GBP Optimization"],
            f"{FL_WEBSITE}/locations/delray-beach-fl?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_geo_local_seo",
        ),
        (
            heroes_dir / "nextjs-web-development-core-web-vitals-cro-nj.jpg",
            img_root / "02-gbp-products" / "06-nextjs-100-core-web-vitals-web-design-highland-beach-fl.jpg",
            "highland-beach-gulf-stream-fl",
            "GBP Product 06 — Next.js 100/100 Core Web Vitals Website",
            "Next.js 100/100 Core Web Vitals Website & CRO — Highland Beach & Delray Beach, FL",
            "Sub-Second Conversion Web Architecture",
            "Replace bloated WordPress templates with custom, sub-second Next.js web architecture engineered for 100/100 Core Web Vitals, clean semantic JSON-LD entity graphs, and high-trust local conversion across Delray Beach, Highland Beach, Gulf Stream, and Boca Raton, FL.",
            ["Next.js Web Design Delray Beach FL", "Core Web Vitals Optimization Boca Raton", "Conversion Rate Optimization Palm Beach", "Fast Mobile Website Agency FL"],
            f"{FL_WEBSITE}/services/web-development?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_nextjs_web",
        ),
        (
            heroes_dir / "custom-app-development-ai-workflows-saas-nj.jpg",
            img_root / "02-gbp-products" / "07-custom-ai-voice-crm-app-development-deerfield-beach-fl.jpg",
            "deerfield-beach-lighthouse-point-fl",
            "GBP Product 07 — Custom AI Receptionist & CRM App Dev",
            "Custom AI Voice Agents, SaaS & CRM API Integrations — Deerfield Beach & Boca Raton, FL",
            "Custom AI Automation & Software Engineering",
            "Custom bilingual English & Spanish AI voice receptionists, database-connected lead qualification chatbots, CRM API pipelines, and lightweight SaaS applications built for Deerfield Beach, Boca Raton, Delray Beach, and Broward/Palm Beach service companies.",
            ["Custom AI App Development South Florida", "AI Voice Agent Deerfield Beach FL", "CRM API Integration Boca Raton FL", "AI Lead Qualification Chatbot Palm Beach"],
            f"{FL_WEBSITE}/services/custom-app-development?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_custom_ai_app",
        ),
        (
            heroes_dir / "digital-pr-earned-media-authority-backlinks-nj.jpg",
            img_root / "02-gbp-products" / "08-digital-pr-earned-media-backlinks-lake-worth-beach-fl.jpg",
            "lake-worth-beach-greenacres-fl",
            "GBP Product 08 — Digital PR & Earned Authority Backlinks",
            "Digital PR & High-Authority Backlink Outreach — Lake Worth Beach & West Palm Beach, FL",
            "Earned Media & LLM Consensus Signals",
            "Earn authoritative press coverage, South Florida news placements, and high-domain editorial backlinks that build domain trust and convince ChatGPT, Perplexity, and Google Gemini to cite your brand across Lake Worth Beach, Delray Beach, and West Palm Beach, FL.",
            ["Digital PR Agency Palm Beach County", "Earned Backlink Building West Palm Beach FL", "Press Release Distribution Delray Beach FL", "GEO Citation Authority FL"],
            f"{FL_WEBSITE}/services/public-relations?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_digital_pr",
        ),
        (
            heroes_dir / "human-voice-content-creation-seo-copywriting-nj.jpg",
            img_root / "02-gbp-products" / "09-aeo-geo-authority-content-clusters-coral-springs-parkland-fl.jpg",
            "coral-springs-parkland-fl",
            "GBP Product 09 — AEO & GEO Authority Content Clusters",
            "AEO & GEO Authority Content Clusters — Parkland, Coral Springs & Boca Raton, FL",
            "Human-Authored Topic Clusters & Answer Blocks",
            "Human-crafted, long-form local authority guides, FAQPage answer blocks, and semantic topic clusters engineered to earn Google AI Overviews, ChatGPT Search citations, and organic rankings across Parkland, Coral Springs, Boca Raton, and Delray Beach, FL.",
            ["AEO Copywriting Coral Springs FL", "GEO Topic Clusters Parkland Boca Raton", "SEO Content Creation South Florida", "AI Overview Optimization FL"],
            f"{FL_WEBSITE}/services/content-creation?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_aeo_content",
        ),
        (
            heroes_dir / "corporate-branding-visual-identity-design-monmouth-nj.jpg",
            img_root / "02-gbp-products" / "10-corporate-branding-visual-identity-wellington-palm-beach-fl.jpg",
            "wellington-royal-palm-beach-fl",
            "GBP Product 10 — Corporate Branding & Visual Identity",
            "Corporate Branding, Logo & Style Guidelines — Wellington & Palm Beach, FL",
            "High-Trust Brand Positioning & Creative Design",
            "Executive brand identity, original logo lockups, HEX/RGB/Pantone style rulebooks, and high-trust sales collateral built for Wellington (33414), Palm Beach, Boca Raton, and Delray Beach luxury contractors, medical clinics, and advisory firms.",
            ["Corporate Branding Wellington FL", "Logo Design Palm Beach County FL", "Brand Style Guide Boca Raton Delray", "Creative Design Agency South Florida"],
            f"{FL_WEBSITE}/services/branding-design?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_product_branding",
        ),
    ]
    for src, dst, hub_slug, slot, title, subj, desc, extra_kw, url in product_specs:
        hub = FL_GEO_HUBS[hub_slug]
        kws = list(dict.fromkeys(extra_kw + list(hub.keywords)))
        row = render_gbp_jpeg(src, dst, (1200, 900), hub, title, subj, desc, kws, url, mode="cover")
        row["gbp_section"] = slot
        manifest_rows.append(row)

    # 3. 12-Town South Florida Geo-Circumference GBP Updates (1200x900 — bespoke FL town hero photos!)
    geo_update_sources = [
        ("01", "delray-beach-fl", heroes_dir / "location-delray-beach-fl-33445-seo-hero.jpg"),
        ("02", "highland-beach-gulf-stream-fl", heroes_dir / "location-highland-beach-gulf-stream-fl-33487-seo-hero.jpg"),
        ("03", "west-delray-kings-point-fl", heroes_dir / "location-west-delray-kings-point-fl-33446-seo-hero.jpg"),
        ("04", "boynton-beach-fl", heroes_dir / "location-boynton-beach-fl-33435-seo-hero.jpg"),
        ("05", "boca-raton-fl", heroes_dir / "location-boca-raton-fl-33432-seo-hero.jpg"),
        ("06", "ocean-ridge-briny-breezes-manalapan-fl", heroes_dir / "location-ocean-ridge-manalapan-fl-33462-seo-hero.jpg"),
        ("07", "deerfield-beach-lighthouse-point-fl", heroes_dir / "location-deerfield-beach-lighthouse-point-fl-33441-seo-hero.jpg"),
        ("08", "lake-worth-beach-greenacres-fl", heroes_dir / "location-lake-worth-beach-greenacres-fl-33460-seo-hero.jpg"),
        ("09", "coral-springs-parkland-fl", heroes_dir / "location-coral-springs-parkland-fl-33076-seo-hero.jpg"),
        ("10", "wellington-royal-palm-beach-fl", heroes_dir / "location-wellington-royal-palm-beach-fl-33414-seo-hero.jpg"),
        ("11", "pompano-beach-coconut-creek-fl", heroes_dir / "location-pompano-beach-coconut-creek-fl-33062-seo-hero.jpg"),
        ("12", "west-palm-beach-palm-beach-fl", heroes_dir / "location-west-palm-beach-palm-beach-fl-33401-seo-hero.jpg"),
    ]
    for idx_str, hub_slug, src_img in geo_update_sources:
        hub = FL_GEO_HUBS[hub_slug]
        primary_zip = hub.zip_codes[0]
        dst = img_root / "03-geo-circumference-updates" / f"{idx_str}-seo-aeo-geo-{hub.slug}-{primary_zip}.jpg"
        title = f"{BRAND_NAME} — Local SEO, AEO & GEO in {hub.name} ({primary_zip})"
        subj = f"{hub.ring} — {hub.corridor}"
        desc = (
            f"Lion Heart Advertising serves {hub.name} (ZIP {', '.join(hub.zip_codes)}) along {hub.corridor} "
            f"from our Delray Beach, FL hub ({hub.distance_miles} mi away). Local SEO, Answer Engine Optimization (AEO), "
            f"Generative Engine Optimization (GEO), Next.js web builds, and 24/7 bilingual AI Voice reception starting at $499/mo. Call {FL_PHONE}."
        )
        url = f"{hub.page_url}?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_geo_wk{idx_str}"
        kws = list(dict.fromkeys([f"GBP Update {hub.name}", f"ZIP {primary_zip} Local SEO FL"] + list(hub.keywords)))
        row = render_gbp_jpeg(src_img, dst, (1200, 900), hub, title, subj, desc, kws, url, mode="cover")
        row["gbp_section"] = f"GBP FL Weekly Geo Update #{idx_str} ({hub.name})"
        manifest_rows.append(row)

    # 4. South Florida Case Studies & Proof Portfolio Photos (1200x900)
    case_specs = [
        (
            assets_dir / "case-aastro.png",
            img_root / "04-case-studies" / "case-study-aastro-roofing-20-mile-rank-radius-delray-boca-fl.jpg",
            "contain",
            "boca-raton-fl",
            "GBP FL Case Study 01 — AASTRO Roofing Boca/Delray (+300% Organic)",
            "AASTRO Roofing Boca Raton & Delray Beach FL — 20-Mile Rank Radius Proof (+300% Organic)",
            "South Florida Roofing Local SEO Case Study",
            "Verified South Florida client proof: Lion Heart Advertising lifted AASTRO Roofing organic rankings by +300% across a 20-mile Boca Raton & Delray Beach radius while cutting paid advertising CPA by more than $50 per conversion.",
            ["AASTRO Roofing Case Study FL", "Boca Raton Delray Beach 20-Mile Rank Radius", "300% Organic Ranking Growth FL", "South Florida Contractor Local SEO"],
            f"{FL_WEBSITE}/showcase?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_case_aastro",
        ),
        (
            assets_dir / "case-bigapple.png",
            img_root / "04-case-studies" / "case-study-big-apple-shopping-bazaar-delray-beach-fl.jpg",
            "contain",
            "delray-beach-fl",
            "GBP FL Case Study 02 — Big Apple Shopping Bazaar Delray Beach",
            "The Big Apple Shopping Bazaar Delray Beach FL — Local Ads & Directory Growth",
            "Delray Beach Regional Venue Marketing Proof",
            "High-CTR Google & Bing localized ads, directory optimization, and promotional campaigns engineered by Lion Heart Advertising to scale regional foot traffic and merchant leads in Delray Beach, FL.",
            ["Big Apple Shopping Bazaar Delray Beach", "Delray Beach Paid Search Case Study", "Palm Beach County Local Ads Proof"],
            f"{FL_WEBSITE}/showcase?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_case_bigapple",
        ),
        (
            assets_dir / "case-diversified.jpg",
            img_root / "04-case-studies" / "case-study-diversified-roofing-lead-funnel-palm-beach-fl.jpg",
            "contain",
            "west-palm-beach-palm-beach-fl",
            "GBP FL Case Study 03 — Diversified Roofing Lead Funnel Rescue",
            "Diversified Roofing Florida — Lead Funnel Audit & Local SEO Case Study",
            "South Florida Contractor Conversion Rescue",
            "Lion Heart Advertising audited broken web routing leaking warm homeowner inquiries to third-party competitors, reclaimed direct lead forms, and launched local organic SEO across Palm Beach County, FL.",
            ["Diversified Roofing Florida Case Study", "Contractor Lead Funnel Audit Palm Beach", "South Florida Roofing SEO"],
            f"{FL_WEBSITE}/showcase?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_case_diversified",
        ),
        (
            assets_dir / "case-dragon.jpg",
            img_root / "04-case-studies" / "case-study-brand-identity-packaging-south-florida-fl.jpg",
            "cover",
            "delray-atlantic-ave-fl",
            "GBP FL Case Study 04 — Corporate Branding & Package Design",
            "Dragon Drops Coffee — Corporate Branding & Packaging Portfolio — Lion Heart Advertising",
            "Brand Positioning & Visual Design Proof",
            "Original logo identity, packaging mockups, and commercial brand positioning created by Lion Heart Advertising—bringing 17+ years of direct-response creative authority to Delray Beach, Boca Raton, and Palm Beach businesses.",
            ["Brand Identity Case Study South Florida", "Packaging Design Delray Beach FL", "Lion Heart Creative Portfolio"],
            f"{FL_WEBSITE}/showcase?utm_source=google&utm_medium=organic&utm_campaign=gbp_delray_case_branding",
        ),
    ]
    for src, dst, mode, hub_slug, slot, title, subj, desc, extra_kw, url in case_specs:
        hub = FL_GEO_HUBS[hub_slug]
        kws = list(dict.fromkeys(extra_kw + list(hub.keywords)))
        row = render_gbp_jpeg(src, dst, (1200, 900), hub, title, subj, desc, kws, url, mode=mode, bg_color=(246, 247, 249), padding_ratio=0.04 if mode == "contain" else 0.0)
        row["gbp_section"] = slot
        manifest_rows.append(row)

    # Write Manifests & KML
    csv_path = gbp_root / "image-exif-manifest-fl.csv"
    json_path = gbp_root / "image-exif-manifest-fl.json"
    kml_path = gbp_root / "delray-beach-fl-geo-circumference.kml"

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
    generate_fl_kml(kml_path)

    # Verify all generated JPEGs immediately
    ok = 0
    for r in manifest_rows:
        p = Path(str(r["file"]))
        raw = p.read_bytes()
        has_xmp = b"http://ns.adobe.com/xap/1.0/\x00" in raw
        with Image.open(io.BytesIO(raw)) as im:
            ex = im.getexif()
            gps = ex.get_ifd(IFD.GPSInfo)
            if gps.get(GPS.GPSLatitude) and gps.get(GPS.GPSLongitude) and has_xmp and len(ex) >= 8:
                ok += 1
    print(f"SUCCESS: Generated and verified {ok}/{len(manifest_rows)} Delray Beach FL geo-EXIF/XMP JPEGs.")
    print(f"  Images Folder : {img_root}")
    print(f"  Manifest CSV  : {csv_path}")
    print(f"  FL KML Map    : {kml_path}")


if __name__ == "__main__":
    build_fl_pack(Path(__file__).resolve().parent.parent)
