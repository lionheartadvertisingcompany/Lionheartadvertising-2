#!/usr/bin/env python3
"""
Lion Heart Advertising — Complete Sitewide Image EXIF 2.32 + GPS + XMP/IPTC Enricher & Verifier
-----------------------------------------------------------------------------------------------
Ensures 100% of JPEG and WebP assets under public/ (including YouTube thumbnails, Pinterest
blueprints, Microsoft certification badges, case-study visuals/logos, and editorial assets
outside lib/image-manifest.json) carry page-specific keyword EXIF + GPS + XMP/IPTC metadata.

Usage:
  python scripts/optimize_all_site_images_exif.py
  python scripts/optimize_all_site_images_exif.py --verify-only
"""

from __future__ import annotations

import argparse
import csv
import io
import re
import sys
from pathlib import Path
from typing import Dict, List, Tuple

from PIL import Image
from PIL.ExifTags import IFD

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent
sys.path.insert(0, str(SCRIPT_DIR))

import geo_exif_optimizer as geo  # noqa: E402

PUBLIC_DIR = REPO_ROOT / "public"
QUEUE_CSV = REPO_ROOT / "social-optimization" / "30-day-plan" / "30-day-content-queue.csv"


def load_30day_day_metadata() -> Dict[int, Dict[str, object]]:
    """Parse 30-day-content-queue.csv for exact per-day title, keyword, description, and canonical URL."""
    days: Dict[int, Dict[str, object]] = {}
    if not QUEUE_CSV.exists():
        return days
    with QUEUE_CSV.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            try:
                day_num = int(row.get("Day") or 0)
            except ValueError:
                continue
            if day_num <= 0:
                continue
            channel = (row.get("Channel") or "").strip().lower()
            raw_url = (row.get("Target_URL") or "").strip().split("?")[0]
            pillar = (row.get("Pillar") or "").strip()
            primary_kw = (row.get("Primary_Keyword") or "").strip()
            title = (row.get("Post_Title_Or_Hook") or "").strip()
            body = (row.get("Post_Body") or "").strip()

            # Prefer Pinterest or YouTube rows since they have full SEO title + clean summary
            existing = days.get(day_num)
            is_preferred = channel in ("pinterest", "youtube")
            if not existing or (is_preferred and not existing.get("_preferred")):
                hub_slug = "delray-beach-fl" if (
                    "delray" in raw_url.lower()
                    or "florida" in raw_url.lower()
                    or "boca" in title.lower()
                    or "delray" in title.lower()
                ) else "atlantic-highlands-nj"
                days[day_num] = {
                    "_preferred": is_preferred,
                    "day": day_num,
                    "title": title or f"Lion Heart Advertising Day {day_num} Growth Guide",
                    "pillar": pillar or "SEO, AEO & AI Marketing",
                    "primary_kw": primary_kw or "AI SEO & Lead Generation",
                    "description": body[:340] if body else f"{title} — Lion Heart Advertising.",
                    "target_url": raw_url or geo.HQ_WEBSITE,
                    "hub_slug": hub_slug,
                }
    return days


def slug_to_keywords(stem: str) -> List[str]:
    clean = re.sub(r"^day-\d+-", "", stem)
    clean = re.sub(r"-(thumb|16x9-thumb|pin|logo|card|preview)$", "", clean)
    phrase = clean.replace("-", " ").strip()
    words = [w for w in phrase.split() if len(w) > 2]
    kws = [phrase]
    if len(words) >= 3:
        kws.append(" ".join(words[:3]))
        kws.append(" ".join(words[-3:]))
    return kws


def build_explicit_asset_specs() -> Dict[str, Dict[str, object]]:
    """Page-specific EXIF/XMP specs for non-manifest badges, case-study visuals, and editorial assets."""
    return {
        "assets/blog-cx.jpg": {
            "hub_slug": "atlantic-highlands-nj",
            "page_url": f"{geo.HQ_WEBSITE}/blog/lead-generation-metrics-customer-experience",
            "title": "Using Lead Generation Metrics to Improve Customer Experience | Lion Heart Advertising",
            "subject": "Lead Generation Metrics & Customer Experience Optimization NJ & FL",
            "description": "How speed-to-lead, response-time SLAs, and conversion analytics improve local customer experience and close rates across Monmouth County NJ and Palm Beach FL.",
            "keywords": [
                "lead generation metrics customer experience",
                "speed to lead response time",
                "conversion rate optimization NJ",
                "local service CX optimization",
                "Lion Heart Advertising blog",
            ],
        },
        "assets/blog-metrics.jpg": {
            "hub_slug": "atlantic-highlands-nj",
            "page_url": f"{geo.HQ_WEBSITE}/blog/measuring-lead-generation-effectiveness-metrics-guide",
            "title": "Measuring Lead Generation Effectiveness & Marketing ROI Metrics | Lion Heart Advertising",
            "subject": "Lead Generation Attribution, CPL, CAC & Closed-Loop ROI Analytics",
            "description": "Step-by-step guide to measuring Cost Per Lead (CPL), Cost Per Acquisition (CAC), call attribution, and pipeline ROI for NJ and FL service companies.",
            "keywords": [
                "measuring lead generation effectiveness",
                "cost per lead CPL CAC metrics",
                "closed loop call attribution",
                "marketing ROI analytics NJ FL",
                "Lion Heart Advertising",
            ],
        },
        "assets/blog-strategy.jpg": {
            "hub_slug": "atlantic-highlands-nj",
            "page_url": f"{geo.HQ_WEBSITE}/blog/what-is-lead-generation-comprehensive-guide",
            "title": "What Is Lead Generation? Complete Local SEO, AEO & AI Intake Guide | Lion Heart",
            "subject": "Local Service Lead Generation Strategy & Conversion Architecture",
            "description": "Plain-English guide to building a predictable local lead generation system combining Google Map Pack SEO, ChatGPT AEO, and 24/7 AI voice intake.",
            "keywords": [
                "what is lead generation guide",
                "local service lead generation strategy",
                "Monmouth County NJ lead generation",
                "AI lead capture system",
                "Lion Heart Advertising",
            ],
        },
        "assets/hero-bg.jpg": {
            "hub_slug": "atlantic-highlands-nj",
            "page_url": geo.HQ_WEBSITE,
            "title": "Lion Heart Advertising — NJ & FL AI SEO, AEO, GEO & 24/7 AI Voice Agency",
            "subject": "Lion Heart Advertising Atlantic Highlands NJ & Delray Beach FL",
            "description": "Hero visual backdrop for Lion Heart Advertising: autonomous SEO, AEO, GEO, Next.js web engineering, and 24/7 bilingual AI voice lead capture.",
            "keywords": [
                "Lion Heart Advertising",
                "Atlantic Highlands NJ SEO agency",
                "Delray Beach FL AI SEO agency",
                "24/7 AI voice receptionist",
                "Next.js web design agency",
            ],
        },
        "engine-visual.webp": {
            "hub_slug": "atlantic-highlands-nj",
            "page_url": geo.HQ_WEBSITE,
            "title": "Lion Heart Autonomous SEO, AEO, GEO & 24/7 AI Voice Growth Engine",
            "subject": "AI-First Local Search, AEO & 24/7 Call Capture Architecture",
            "description": "Architecture visual showing how Lion Heart Advertising pairs human brand strategy with autonomous SEO, AEO/GEO entity graphs, and 24/7 AI lead capture.",
            "keywords": [
                "autonomous SEO AEO GEO engine",
                "AI marketing systems architecture",
                "24/7 bilingual AI voice intake",
                "Lion Heart Advertising NJ FL",
                "Next.js 100 Core Web Vitals",
            ],
        },
        "images/badges/microsoft-advertising-certified-expert.webp": {
            "hub_slug": "delray-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/founder",
            "title": "Peter DiMaira — Microsoft Advertising Certified Expert Credential Badge",
            "subject": "Microsoft Advertising Certified Expert — Peter DiMaira, Lion Heart Advertising",
            "description": "Verified Microsoft Advertising Certified Expert badge earned by Peter DiMaira, Founder & Chief Growth Architect at Lion Heart Advertising (Search, Display, Native & Retail).",
            "keywords": [
                "Peter DiMaira Microsoft Advertising Certified Expert",
                "Bing Ads certified agency NJ FL",
                "Microsoft Advertising specialist",
                "Lion Heart Advertising founder credentials",
                "paid search PPC management",
            ],
        },
        "images/badges/microsoft-advertising-search-certification.webp": {
            "hub_slug": "delray-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/founder",
            "title": "Peter DiMaira — Microsoft Advertising Search Certification Badge",
            "subject": "Microsoft Advertising Search Certified — Bing & Copilot Paid Search",
            "description": "Verified Microsoft Advertising Search Certification held by Peter DiMaira covering Bing Search Ads, Copilot ad placements, UET conversion tracking, and CPA optimization.",
            "keywords": [
                "Microsoft Advertising Search Certification",
                "Bing Search Ads expert Peter DiMaira",
                "Microsoft Copilot advertising",
                "Lion Heart Advertising PPC credentials",
            ],
        },
        "images/badges/microsoft-advertising-display-video-certification.webp": {
            "hub_slug": "delray-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/founder",
            "title": "Peter DiMaira — Microsoft Advertising Native, Display & Video Certification Badge",
            "subject": "Microsoft Advertising Display & Video Certification — Peter DiMaira",
            "description": "Verified Microsoft Advertising Native, Display & Video Certification earned by Peter DiMaira for omnichannel audience targeting, CTV, and remarketing.",
            "keywords": [
                "Microsoft Advertising Display Video Certification",
                "Microsoft Audience Network specialist",
                "Peter DiMaira paid media credentials",
                "Lion Heart Advertising",
            ],
        },
        "images/badges/microsoft-advertising-retail-certification.webp": {
            "hub_slug": "delray-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/founder",
            "title": "Peter DiMaira — Microsoft Advertising Retail & Shopping Certification Badge",
            "subject": "Microsoft Advertising Retail Certification — Product Feeds & Shopping Ads",
            "description": "Verified Microsoft Advertising Retail Certification earned by Peter DiMaira for Shopping Campaigns, Merchant Center product feeds, and ROAS optimization.",
            "keywords": [
                "Microsoft Advertising Retail Certification",
                "Bing Shopping Ads specialist",
                "Peter DiMaira ecommerce PPC",
                "Lion Heart Advertising",
            ],
        },
        "assets/case-best-american-van-lines-logo.webp": {
            "hub_slug": "delray-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/showcase/best-american-van-lines",
            "title": "Best American Van Lines Case Study — Next.js 16 Interstate Moving Funnel | Lion Heart",
            "subject": "Best American Van Lines Next.js Lead Generation & Haversine Calculator Case Study",
            "description": "Verified Lion Heart Advertising client build: 34-page Next.js 16 interstate moving funnel with 50-item Haversine cost calculator, 60+ UTM variants, and anti-fraud CRM routing.",
            "keywords": [
                "Best American Van Lines case study",
                "moving company web design Next.js",
                "interstate moving lead generation",
                "moving cost calculator CRO",
                "Lion Heart Advertising portfolio",
            ],
        },
        "assets/case-dragon.jpg": {
            "hub_slug": "atlantic-highlands-nj",
            "page_url": f"{geo.HQ_WEBSITE}/showcase",
            "title": "Dragons Hoard Case Study — Branding, Ecommerce & Local SEO | Lion Heart Advertising",
            "subject": "Dragons Hoard Branding & Digital Growth Portfolio Case Study",
            "description": "Lion Heart Advertising portfolio case study featuring custom visual identity, conversion-engineered web storefront, and organic search growth.",
            "keywords": [
                "Lion Heart Advertising portfolio case study",
                "branding and web design NJ",
                "local ecommerce SEO agency",
                "Atlantic Highlands NJ marketing portfolio",
            ],
        },
        "assets/case-palm-beach-truck-scale-logo.webp": {
            "hub_slug": "west-palm-beach-palm-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/showcase/palm-beach-truck-scale",
            "title": "Palm Beach Truck Weigh Scale Case Study — Local SEO & 50-Mile GeoCircle Schema",
            "subject": "Palm Beach Truck Weigh Scale Local SEO & GBP NAP Optimization",
            "description": "Verified Lion Heart Advertising case study: non-disruptive Local SEO, 50-mile GeoCircle schema, $20 flat-rate Offer JSON-LD, and 28 clean Next.js 16 routes in West Palm Beach, FL.",
            "keywords": [
                "Palm Beach Truck Weigh Scale case study",
                "West Palm Beach FL local SEO",
                "GeoCircle JSON-LD schema",
                "Google Business Profile optimization Palm Beach",
                "Lion Heart Advertising",
            ],
        },
        "assets/case-safebound-card.webp": {
            "hub_slug": "west-palm-beach-palm-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/showcase/safebound-junk-removal",
            "title": "Safebound Junk Removal Case Study — 70-Page Astro Website & 38 Palm Beach Cities",
            "subject": "Safebound Junk Removal 70-Page Local SEO & Volume Estimator Build",
            "description": "Verified Lion Heart Advertising case study: 70-page Astro static website for Safebound Junk Removal with 18-cubic-yard estimator, 25-mile SVG coverage map, and 38 Palm Beach city hubs.",
            "keywords": [
                "Safebound Junk Removal case study",
                "junk removal SEO West Palm Beach FL",
                "junk removal volume calculator",
                "38 Palm Beach city SEO pages",
                "Lion Heart Advertising",
            ],
        },
        "assets/case-safebound-logo.webp": {
            "hub_slug": "west-palm-beach-palm-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/showcase/safebound-junk-removal",
            "title": "Safebound Junk Removal Logo — Palm Beach Local SEO Case Study | Lion Heart",
            "subject": "Safebound Junk Removal Verified Client Build — West Palm Beach, FL",
            "description": "Official client mark for Safebound Junk Removal featured in Lion Heart Advertising's verified South Florida Local SEO and conversion engineering portfolio.",
            "keywords": [
                "Safebound Junk Removal West Palm Beach",
                "junk removal website design FL",
                "Palm Beach County local SEO case study",
                "Lion Heart Advertising",
            ],
        },
        "assets/case-safebound-preview.webp": {
            "hub_slug": "west-palm-beach-palm-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/showcase/safebound-junk-removal",
            "title": "Safebound Junk Removal Live Site Preview — 2-Step Guided Quote Funnel & Coverage Map",
            "subject": "Safebound Junk Removal UI Preview — Astro Local SEO Build",
            "description": "Live rendered preview of Safebound Junk Removal's high-speed Astro website with interactive cubic-yard volume estimator and 25-mile Palm Beach service map.",
            "keywords": [
                "Safebound Junk Removal live preview",
                "junk removal quote funnel CRO",
                "West Palm Beach SEO web design",
                "Lion Heart Advertising showcase",
            ],
        },
        "assets/case-safebound-realty-logo.webp": {
            "hub_slug": "west-palm-beach-palm-beach-fl",
            "page_url": f"{geo.HQ_WEBSITE}/showcase/safebound-realty",
            "title": "Safebound Realty Case Study — 84-Page Next.js 16 Luxury Brokerage & AI CRM Platform",
            "subject": "Safebound Realty Full-Stack Next.js, Supabase CRM & Gemini AI Platform",
            "description": "Verified Lion Heart Advertising full-stack engineering case study: 84 App Router pages, 60 API endpoints, Supabase RLS CRM, Client Portal, CMA engine, and n8n/Twilio workflows in West Palm Beach, FL.",
            "keywords": [
                "Safebound Realty case study",
                "luxury real estate brokerage Next.js platform",
                "West Palm Beach real estate SEO",
                "custom real estate CRM Supabase AI",
                "Lion Heart Advertising",
            ],
        },
    }


def enrich_jpeg_losslessly(path: Path, exif_bytes: bytes, xmp_bytes: bytes) -> None:
    """Inject EXIF 2.32 + GPS + XMP into an existing JPEG without re-encoding pixels."""
    raw = path.read_bytes()
    tagged = geo.inject_exif_and_xmp_into_jpeg_bytes(raw, exif_bytes, xmp_bytes)
    path.write_bytes(tagged)


def enrich_webp(path: Path, exif_bytes: bytes, xmp_bytes: bytes) -> None:
    """Re-save WebP cleanly with embedded EXIF + GPS + XMP/IPTC."""
    with Image.open(path) as im:
        has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
        img = im.convert("RGBA" if has_alpha else "RGB")
        buf = io.BytesIO()
        img.save(
            buf,
            format="WEBP",
            quality=84,
            method=6,
            exif=exif_bytes,
            xmp=xmp_bytes,
        )
        path.write_bytes(buf.getvalue())


def verify_all_public_images() -> Tuple[int, List[str]]:
    """Verify every JPG/JPEG/WebP under public/ has EXIF, GPS, XMP, and XPKeywords."""
    total = 0
    failures: List[str] = []
    for f in sorted(PUBLIC_DIR.rglob("*")):
        if f.is_dir() or f.suffix.lower() not in (".jpg", ".jpeg", ".webp"):
            continue
        total += 1
        rel = str(f.relative_to(PUBLIC_DIR)).replace("\\", "/")
        try:
            with Image.open(f) as im:
                ex = im.getexif()
                gps = ex.get_ifd(IFD.GPSInfo) if ex else {}
                raw = f.read_bytes()
                has_xmp = b"xmpmeta" in raw or b"dc:subject" in raw
                xp_kw = ex.get(40094) if ex else None
                missing = []
                if not ex or len(ex) < 3:
                    missing.append("NO_EXIF")
                if not gps:
                    missing.append("NO_GPS")
                if not has_xmp:
                    missing.append("NO_XMP")
                if not xp_kw:
                    missing.append("NO_XPKEYWORDS")
                if missing:
                    failures.append(f"{rel} ({','.join(missing)})")
        except Exception as e:
            failures.append(f"{rel} (ERR: {e})")
    return total, failures


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify-only", action="store_true")
    args = parser.parse_args()

    if args.verify_only:
        total, failures = verify_all_public_images()
        print(f"Verified {total} JPG/WebP files across public/ | Failures: {len(failures)}")
        for item in failures[:30]:
            print(f"  FAIL: {item}")
        sys.exit(1 if failures else 0)

    # 1. Remove unused Next.js starter placeholder files if present
    for unused in ("placeholder.jpg", "placeholder-user.jpg"):
        p = PUBLIC_DIR / unused
        if p.exists():
            p.unlink()
            print(f"Removed unused starter asset: public/{unused}")

    day_meta = load_30day_day_metadata()
    explicit_specs = build_explicit_asset_specs()

    updated = 0

    # 2. Enrich all 30 YouTube thumbnails (page-specific keywords from 30-day queue + slug)
    yt_dir = PUBLIC_DIR / "images" / "youtube"
    if yt_dir.exists():
        for jpg in sorted(yt_dir.glob("*.jpg")):
            m = re.match(r"day-(\d+)-", jpg.name)
            day_num = int(m.group(1)) if m else 0
            dm = day_meta.get(day_num, {})
            hub_slug = str(dm.get("hub_slug") or "atlantic-highlands-nj")
            hub = geo.GEO_HUBS.get(hub_slug, geo.GEO_HUBS["atlantic-highlands-nj"])
            title = str(dm.get("title") or jpg.stem.replace("-", " ").title())
            primary_kw = str(dm.get("primary_kw") or "AI SEO & Lead Generation")
            pillar = str(dm.get("pillar") or "SEO, AEO & AI Voice")
            desc = str(dm.get("description") or f"{title} — Lion Heart Advertising.")
            target_url = str(dm.get("target_url") or geo.HQ_WEBSITE)
            kws = list(
                dict.fromkeys(
                    [primary_kw, pillar, *slug_to_keywords(jpg.stem), "Lion Heart Advertising YouTube", *hub.keywords[:4]]
                )
            )
            exif_b = geo.build_exif_bytes(hub, title, f"{pillar} Video Thumbnail", desc, kws)
            xmp_b = geo.build_xmp_packet(hub, title, f"{pillar} Video Thumbnail", desc, kws, target_url)
            enrich_jpeg_losslessly(jpg, exif_b, xmp_b)
            updated += 1

    # 3. Enrich all 30 Pinterest pins (embed full XMP/IPTC + page-specific EXIF/GPS)
    pin_dir = PUBLIC_DIR / "images" / "pinterest"
    if pin_dir.exists():
        for jpg in sorted(pin_dir.glob("pin-day-*.jpg")):
            m = re.match(r"pin-day-(\d+)\.jpg$", jpg.name)
            day_num = int(m.group(1)) if m else 0
            dm = day_meta.get(day_num, {})
            hub_slug = str(dm.get("hub_slug") or "atlantic-highlands-nj")
            hub = geo.GEO_HUBS.get(hub_slug, geo.GEO_HUBS["atlantic-highlands-nj"])
            title = str(dm.get("title") or f"Lion Heart Advertising Day {day_num} Blueprint")
            primary_kw = str(dm.get("primary_kw") or "Local SEO & AI Marketing")
            pillar = str(dm.get("pillar") or "SEO, AEO & AI Marketing")
            desc = str(dm.get("description") or f"{title} — Visual 2:3 Blueprint by Lion Heart Advertising.")
            target_url = str(dm.get("target_url") or geo.HQ_WEBSITE)
            kws = list(
                dict.fromkeys(
                    [primary_kw, pillar, f"{primary_kw} infographic", "Lion Heart Advertising Pinterest Blueprint", *hub.keywords[:4]]
                )
            )
            exif_b = geo.build_exif_bytes(hub, title, f"{pillar} Pinterest Blueprint", desc, kws)
            xmp_b = geo.build_xmp_packet(hub, title, f"{pillar} Pinterest Blueprint", desc, kws, target_url)
            enrich_jpeg_losslessly(jpg, exif_b, xmp_b)
            updated += 1

    # 4. Enrich explicit badges, case studies, and site visuals
    for rel, spec in explicit_specs.items():
        fp = PUBLIC_DIR / rel
        if not fp.exists():
            continue
        hub = geo.GEO_HUBS.get(str(spec["hub_slug"]), geo.GEO_HUBS["atlantic-highlands-nj"])
        kws = list(dict.fromkeys([*spec["keywords"], *hub.keywords[:4]]))
        exif_b = geo.build_exif_bytes(
            hub, str(spec["title"]), str(spec["subject"]), str(spec["description"]), kws
        )
        xmp_b = geo.build_xmp_packet(
            hub,
            str(spec["title"]),
            str(spec["subject"]),
            str(spec["description"]),
            kws,
            str(spec["page_url"]),
        )
        if fp.suffix.lower() in (".jpg", ".jpeg"):
            enrich_jpeg_losslessly(fp, exif_b, xmp_b)
        elif fp.suffix.lower() == ".webp":
            enrich_webp(fp, exif_b, xmp_b)
        updated += 1

    total, failures = verify_all_public_images()
    print(f"Enriched {updated} assets | Full public/ audit: {total} JPG/WebP files verified | Failures: {len(failures)}")
    for item in failures[:30]:
        print(f"  FAIL: {item}")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
