#!/usr/bin/env python3
"""
Lion Heart Advertising — Batch 3 ChatGPT, Perplexity, AEO & AI Search Visual Asset Factory
------------------------------------------------------------------------------------------
Processes all 10 unique uploaded Batch 3 visual explainers into:
  1. 10 uncropped 1000x1500 (2:3) Pinterest & HTML-Embed cards under
     `public/images/pins/<slug>-pin.jpg` and `.webp` with full binary EXIF 2.32 +
     WGS-84 GPS + Adobe XMP + IPTC Core metadata.
  2. 10 crisp 1280x720 (16:9) editorial blog hero / OG covers registered in
     `lib/image-manifest.json` (`blog-aeo-01` .. `blog-aeo-10`) and processed
     through `scripts/tag_site_images.py` into `.jpg`, `.webp`, and `-sm.webp`.
  3. `social-optimization/pinterest-batch3-aeo-pins.csv` ready for Pinterest upload.
"""

from __future__ import annotations

import csv
import io
import json
import sys
import textwrap
from pathlib import Path
from typing import Dict, List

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
RAW_HERO_TMP = REPO_ROOT / "social-optimization" / "tmp-aeo-batch3-heroes"
CSV_OUT = REPO_ROOT / "social-optimization" / "pinterest-batch3-aeo-pins.csv"
UPLOADS_DIR = Path(
    r"C:\Users\dtadmin\.gemini\antigravity\brain\41481515-de1b-4508-9953-4518f9322812\.user_uploaded"
)

FONTS_DIR = Path(r"C:\Windows\Fonts")
FONT_BOLD = str(FONTS_DIR / "segoeuib.ttf")
FONT_REG = str(FONTS_DIR / "segoeui.ttf")
FONT_MONO = str(FONTS_DIR / "consolab.ttf")

NAVY = (7, 26, 47)
IVORY = (250, 248, 244)
WHITE = (255, 255, 255)
GOLD = (221, 153, 51)
GOLD_LIGHT = (242, 206, 130)
TERRA = (194, 78, 16)
SLATE_LIGHT = (205, 218, 232)

ITEMS: List[Dict[str, object]] = [
    {
        "num": "21",
        "key": "blog-aeo-01",
        "slug": "llms-txt-missing-65-percent-local-ai-visibility-audit",
        "srcFile": "media_1798399303257_51875ff2.jpg",
        "geoHub": "atlantic-highlands-nj",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 21",
        "statBadge": "65.1% MISSING /LLMS.TXT",
        "heroTitle": "The Local AI Visibility Audit",
        "heroSub": "Why 65.1% of 63 audited NJ & FL local sites lack /llms.txt and leave ChatGPT guessing.",
        "title": "The AI Visibility Audit: 65.1% Missing /llms.txt in NJ & FL",
        "alt": "The AI Visibility Audit donut chart showing 95 percent of local businesses invisible to AI agents compared to 5 percent optimized for AEO citations in ChatGPT and Perplexity",
        "pinAlt": "Infographic: The AI Visibility Audit showing why most local businesses remain invisible to ChatGPT and Perplexity without /llms.txt and AEO engineering",
        "board": "SEO, AEO & ChatGPT Search Guides",
        "keywords": [
            "llms.txt Local Business",
            "AI Visibility Audit",
            "ChatGPT Local SEO",
            "63 Site NJ FL Benchmark",
            "Atlantic Highlands NJ AEO",
        ],
    },
    {
        "num": "22",
        "key": "blog-aeo-02",
        "slug": "llms-full-txt-98-percent-missing-63-site-ai-audit",
        "srcFile": "media_1798399303321_13a5ff0c.jpg",
        "geoHub": "red-bank-nj",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 22",
        "statBadge": "62 OF 63 MISSING /LLMS-FULL.TXT",
        "heroTitle": "The 63-Site AI Discovery Gap",
        "heroSub": "98.4% of audited NJ & FL sites lack /llms-full.txt (100% in Central NJ). Claim AI search first.",
        "title": "63-Site AI Audit: 98.4% (62 of 63) Missing /llms-full.txt",
        "alt": "The 63-Site AI Audit grid graphic showing 62 out of 63 local business sites missing full AI discovery files while only 1 site is ready for AI agents",
        "pinAlt": "Infographic: The 63-Site AI Audit grid illustrating 62 of 63 local sites missing /llms-full.txt AI discovery feeds and only 1 site ready",
        "board": "SEO, AEO & ChatGPT Search Guides",
        "keywords": [
            "llms-full.txt Guide",
            "98.4 Percent Missing llms-full.txt",
            "AI Discovery Files",
            "Monmouth County NJ AEO",
            "ChatGPT Search Indexing",
        ],
    },
    {
        "num": "23",
        "key": "blog-aeo-03",
        "slug": "faq-schema-ai-citation-multiplier-76-percent-missing",
        "srcFile": "media_1798399303259_bd4e1270.jpg",
        "geoHub": "middletown-nj",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 23",
        "statBadge": "76.2% MISSING FAQ SCHEMA",
        "heroTitle": "The AI Citation Multiplier",
        "heroSub": "Structured Q&A schema and clean data tables outperform walls of prose in AI citations.",
        "title": "FAQ Schema & Tables: The 4x AI Citation Multiplier (AEO)",
        "alt": "The AI Citation Multiplier bar chart comparing plain text pages at 1x base citations against structured Q and A plus tables earning up to 4x more AI citations",
        "pinAlt": "Infographic: The AI Citation Multiplier comparing plain prose pages against structured FAQPage Q&As and comparison tables that earn up to 4x more AI citations",
        "board": "SEO, AEO & ChatGPT Search Guides",
        "keywords": [
            "FAQPage JSON-LD Schema",
            "AI Citation Multiplier",
            "Structured Q&A Tables AEO",
            "85.7 Percent Missing FAQ NJ",
            "Middletown NJ SEO",
        ],
    },
    {
        "num": "24",
        "key": "blog-aeo-04",
        "slug": "speakable-schema-ai-crawlability-divide-96-percent-missing",
        "srcFile": "media_1798399303261_ee6cf493.jpg",
        "geoHub": "holmdel-hazlet-nj",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 24",
        "statBadge": "96.8% MISSING SPEAKABLE SCHEMA",
        "heroTitle": "The AI Crawlability Divide",
        "heroSub": "100% of Monmouth County sites missed Speakable schema. AI cannot quote what it cannot read.",
        "title": "Speakable Schema & AI Crawlability: 96.8% Miss It in NJ/FL",
        "alt": "The AI Crawlability Divide bar chart comparing full-audit-passing sites earning 340 monthly citations versus robots-only sites at 85 and failed sites at 12",
        "pinAlt": "Infographic: The AI Crawlability Divide showing how full technical AI readiness including Speakable schema outperforms partial or broken site setups",
        "board": "SEO, AEO & ChatGPT Search Guides",
        "keywords": [
            "SpeakableSpecification Schema",
            "AI Crawlability Divide",
            "Voice Search Schema",
            "Monmouth County NJ AEO",
            "Technical AI SEO",
        ],
    },
    {
        "num": "25",
        "key": "blog-aeo-05",
        "slug": "robots-txt-cloudflare-bot-fight-blocking-ai-crawlers",
        "srcFile": "media_1798399303317_23e7954e.jpg",
        "geoHub": "delray-beach-fl",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 25",
        "statBadge": "ONLY 11.1% WELCOME AI BOTS",
        "heroTitle": "The Cloudflare Bot Fight Blindspot",
        "heroSub": "Why default firewalls and WordPress security plugins block ChatGPT and Perplexity by accident.",
        "title": "robots.txt & Cloudflare Bot Fight: Blocking AI by Accident",
        "alt": "The Cloudflare Bot Fight Blindspot diagram showing 26 out of 29 Cloudflare sites blocking Perplexity AI crawlers by accident under default Bot Fight Mode",
        "pinAlt": "Infographic: The Cloudflare Bot Fight Blindspot showing how default Bot Fight Mode and restrictive robots.txt rules block Perplexity and ChatGPT crawlers",
        "board": "SEO, AEO & ChatGPT Search Guides",
        "keywords": [
            "Cloudflare Bot Fight Mode AI",
            "robots.txt Allow GPTBot",
            "PerplexityBot Blocked Fix",
            "AI Crawler Access",
            "Delray Beach FL Technical SEO",
        ],
    },
    {
        "num": "26",
        "key": "blog-aeo-06",
        "slug": "founder-person-schema-perplexity-local-entity-authority",
        "srcFile": "media_1798399303290_b50ad056.jpg",
        "geoHub": "rumson-fair-haven-nj",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 26",
        "statBadge": "74.6% MISSING PERSON SCHEMA",
        "heroTitle": "How Perplexity Finds Local Experts",
        "heroSub": "AI engines distrust faceless companies. Attach verified Founder/Person schema and real proof.",
        "title": "Founder & Person Schema: How Perplexity Picks Local Experts",
        "alt": "How Perplexity Finds Local Experts 3-step flowchart covering entity disambiguation, on-site structured evidence, and external citation proof",
        "pinAlt": "Infographic: How Perplexity Finds Local Experts detailing the 3 verification layers: entity disambiguation, on-site evidence, and external citation proof",
        "board": "SEO, AEO & ChatGPT Search Guides",
        "keywords": [
            "Founder Person Schema",
            "Perplexity Local SEO",
            "Entity Disambiguation E-E-A-T",
            "74.6 Percent Missing Person Schema",
            "Rumson NJ SEO",
        ],
    },
    {
        "num": "27",
        "key": "blog-aeo-07",
        "slug": "top-30-percent-direct-answer-rule-ai-search-conversion",
        "srcFile": "media_1798399303312_26c5b971.jpg",
        "geoHub": "boca-raton-fl",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 27",
        "statBadge": "TOP-30% ANSWER = HIGHER INTENT",
        "heroTitle": "Higher Intent, Fewer Clicks",
        "heroSub": "Put a tight 40-to-60-word Direct Answer in your top 30% to capture high-converting AI referrals.",
        "title": "The Top-30% Direct Answer Rule: Win High-Intent AI Clicks",
        "alt": "Higher Intent Fewer Clicks comparison contrasting 7.18 percent AI referral conversion rate against 6.08 percent organic search conversion rate at 1.18x higher conversion",
        "pinAlt": "Infographic: Higher Intent Fewer Clicks showing AI search referrals converting at 1.18x higher rates than standard organic clicks when pages provide direct answers",
        "board": "SEO, AEO & ChatGPT Search Guides",
        "keywords": [
            "Top 30 Percent Direct Answer Rule",
            "AI Referral Conversion Rate",
            "Google AI Overviews Optimization",
            "BLUF Copywriting AEO",
            "Boca Raton FL AEO",
        ],
    },
    {
        "num": "28",
        "key": "blog-aeo-08",
        "slug": "ai-recommendation-bias-google-maps-number-1-not-enough",
        "srcFile": "media_1798399303302_52d48ca7.jpg",
        "geoHub": "delray-beach-fl",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 28",
        "statBadge": "1 RECOMMENDED WINNER vs. 10 LINKS",
        "heroTitle": "The AI Recommendation Bias",
        "heroSub": "Why ranking #1 on Google Maps no longer guarantees the call when buyers ask ChatGPT first.",
        "title": "AI Recommendation Bias: Why Google Maps #1 Is Not Enough",
        "alt": "The AI Recommendation Bias diagram showing traditional search displaying 10 blue links collapsing into one recommended winner answer inside AI search",
        "pinAlt": "Infographic: The AI Recommendation Bias showing how AI search replaces 10 blue links with a single recommended winner before buyers open Google Maps",
        "board": "South Florida & Delray Beach Marketing",
        "keywords": [
            "AI Recommendation Bias",
            "Google Maps vs ChatGPT Search",
            "Best Roofer Delray Beach ChatGPT",
            "Local GEO Strategy",
            "Delray Beach FL Local SEO",
        ],
    },
    {
        "num": "29",
        "key": "blog-aeo-09",
        "slug": "press-releases-context-rich-reviews-ai-search-citations",
        "srcFile": "media_1798399303305_b6ce90a1.jpg",
        "geoHub": "west-palm-beach-palm-beach-fl",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 29",
        "statBadge": "PRESS + REVIEWS = AI PROOF",
        "heroTitle": "Reviews & Local Press as AI Proof",
        "heroSub": "Why AP-style press releases and context-rich service+town reviews feed 2027 AI recommendations.",
        "title": "Press Releases & Context-Rich Reviews as AI Citation Proof",
        "alt": "Reviews as AI Training Data diagram comparing generic Thanks for business replies that teach AI nothing against context-rich Roof repair in Cherry Hill replies confirming AI citations",
        "pinAlt": "Infographic: Reviews as AI Training Data showing how context-rich service and city review replies paired with corroborated local press confirm AI search citations",
        "board": "Commercial Video, Branding & Digital PR",
        "keywords": [
            "Reviews as AI Training Data",
            "Press Releases for AI Search GEO",
            "Context Rich Google Review Replies",
            "Third Party Brand Citations",
            "West Palm Beach Digital PR",
        ],
    },
    {
        "num": "30",
        "key": "blog-aeo-10",
        "slug": "connected-json-ld-graph-vs-plugins-ai-fanout-queries",
        "srcFile": "media_1798399303315_98978200.jpg",
        "geoHub": "boynton-beach-fl",
        "eyebrow": "AEO, GEO & AI SEARCH · GUIDE 30",
        "statBadge": "10+ AI FANOUT CHECKS PER PROMPT",
        "heroTitle": "Connected @graph vs. AI Fanout Queries",
        "heroSub": "AI splits one buyer prompt into 10+ verification checks. Connected JSON-LD @graph passes every one.",
        "title": "Connected JSON-LD @graph vs. Plugins for AI Fanout Queries",
        "alt": "Keywords vs AI Fanout Queries flowchart contrasting traditional single keyword SEO against AI engines running 10 plus background fanout checks across reviews, pricing, reputation, licensing, availability, and location",
        "pinAlt": "Infographic: Keywords vs AI Fanout Queries illustrating how AI engines cross-reference reviews, pricing, licensing, availability, and location using connected JSON-LD @graph entities",
        "board": "SEO, AEO & ChatGPT Search Guides",
        "keywords": [
            "Connected JSON-LD Graph Schema",
            "AI Fanout Queries AEO",
            "WordPress Schema Plugins vs Graph",
            "LocalBusiness GeoCircle Schema",
            "Boynton Beach FL Technical SEO",
        ],
    },
]


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def build_pinterest_pin(item: Dict[str, object], src_img: Image.Image) -> tuple[Path, Path]:
    W, H = 1000, 1500
    canvas = Image.new("RGB", (W, H), IVORY)
    draw = ImageDraw.Draw(canvas)

    draw.rectangle([0, 0, W, 8], fill=GOLD)
    draw.rectangle([0, 8, W, 84], fill=NAVY)
    f_eyebrow = load_font(FONT_MONO, 21)
    f_badge = load_font(FONT_MONO, 19)
    draw.text((34, 34), "LION HEART ADVERTISING  ·  AEO, GEO & AI SEARCH PLAYBOOK", font=f_eyebrow, fill=GOLD_LIGHT)
    num_text = f"GUIDE #{item['num']}"
    bbox = draw.textbbox((0, 0), num_text, font=f_badge)
    draw.text((W - 34 - (bbox[2] - bbox[0]), 35), num_text, font=f_badge, fill=WHITE)

    fitted_info = src_img.resize((960, 1280), Image.Resampling.LANCZOS)
    draw.rounded_rectangle([18, 94, 982, 1378], radius=14, outline=(214, 212, 205), width=2, fill=WHITE)
    canvas.paste(fitted_info, (20, 96))

    draw.rectangle([0, 1392, W, 1396], fill=GOLD)
    draw.rectangle([0, 1396, W, H], fill=NAVY)
    f_url = load_font(FONT_BOLD, 24)
    f_sub = load_font(FONT_REG, 20)
    draw.text((34, 1412), "lionheartadvertising.com/blog", font=f_url, fill=WHITE)
    draw.text(
        (34, 1448),
        "Free AI Visibility Audit · Atlantic Highlands, NJ & Delray Beach, FL · (732) 757-4841",
        font=f_sub,
        fill=SLATE_LIGHT,
    )
    tag_txt = "SAVE & EMBED FREE"
    tb = draw.textbbox((0, 0), tag_txt, font=f_badge)
    tw = tb[2] - tb[0]
    draw.rounded_rectangle([W - 34 - tw - 28, 1414, W - 34, 1452], radius=6, fill=TERRA)
    draw.text((W - 34 - tw - 14, 1423), tag_txt, font=f_badge, fill=WHITE)

    hub = geo.GEO_HUBS[str(item["geoHub"])]
    slug = str(item["slug"])
    target_url = f"{geo.HQ_WEBSITE}/blog/{slug}"
    title = str(item["title"])
    subject = f"{title} — AEO & AI Search Visual Blueprint | Lion Heart Advertising"
    desc = f"{item['heroSub']} Full guide, video breakdown & free HTML embed code at {target_url}"
    kws = list(item["keywords"]) + list(hub.keywords)  # type: ignore[arg-type]

    exif_bytes = geo.build_exif_bytes(hub, title, subject, desc, kws)
    xmp_bytes = geo.build_xmp_packet(hub, title, subject, desc, kws, target_url)

    PINS_DIR.mkdir(parents=True, exist_ok=True)
    jpg_path = PINS_DIR / f"{slug}-pin.jpg"
    webp_path = PINS_DIR / f"{slug}-pin.webp"

    buf = io.BytesIO()
    canvas.save(buf, format="JPEG", quality=86, optimize=True, progressive=True, subsampling="4:2:0")
    jpg_path.write_bytes(geo.inject_exif_and_xmp_into_jpeg_bytes(buf.getvalue(), exif_bytes, xmp_bytes))
    canvas.save(webp_path, format="WEBP", quality=82, method=6, exif=exif_bytes, xmp=xmp_bytes)
    return jpg_path, webp_path


def build_widescreen_hero_raw(item: Dict[str, object], src_img: Image.Image) -> Path:
    W, H = 1280, 720
    canvas = Image.new("RGB", (W, H), NAVY)
    draw = ImageDraw.Draw(canvas)

    for gx in range(64, W, 64):
        draw.line([(gx, 0), (gx, H)], fill=(14, 38, 66), width=1)
    for gy in range(64, H, 64):
        draw.line([(0, gy), (W, gy)], fill=(14, 38, 66), width=1)

    draw.rectangle([0, 0, W, 6], fill=GOLD)
    draw.rectangle([56, 78, 62, 634], fill=GOLD)

    f_eye = load_font(FONT_MONO, 21)
    f_stat = load_font(FONT_MONO, 20)
    f_h1 = load_font(FONT_BOLD, 54)
    f_sub = load_font(FONT_REG, 27)
    f_foot = load_font(FONT_MONO, 19)

    draw.text((88, 80), str(item["eyebrow"]), font=f_eye, fill=GOLD_LIGHT)

    stat_text = str(item["statBadge"])
    sb = draw.textbbox((0, 0), stat_text, font=f_stat)
    sw = sb[2] - sb[0]
    draw.rounded_rectangle([88, 128, 88 + sw + 34, 174], radius=6, fill=TERRA)
    draw.text((105, 140), stat_text, font=f_stat, fill=WHITE)

    wrapped_h1 = textwrap.wrap(str(item["heroTitle"]), width=21)
    y_cursor = 204
    for line in wrapped_h1[:3]:
        draw.text((88, y_cursor), line, font=f_h1, fill=WHITE)
        y_cursor += 66

    wrapped_sub = textwrap.wrap(str(item["heroSub"]), width=42)
    y_cursor += 20
    for line in wrapped_sub[:3]:
        draw.text((88, y_cursor), line, font=f_sub, fill=SLATE_LIGHT)
        y_cursor += 38

    draw.line([(88, 566), (710, 566)], fill=(45, 78, 112), width=2)
    draw.text((88, 586), "LION HEART ADVERTISING  ·  BY PETER DIMAIRA", font=f_foot, fill=GOLD_LIGHT)
    draw.text((88, 616), "Includes Visual Infographic + 30-Sec Video + HTML Embed", font=f_foot, fill=WHITE)

    card_w, card_h = 450, 600
    card_x, card_y = 776, 60
    draw.rounded_rectangle([card_x + 10, card_y + 12, card_x + card_w + 18, card_y + card_h + 20], radius=16, fill=(3, 12, 24))
    draw.rounded_rectangle([card_x - 6, card_y - 6, card_x + card_w + 6, card_y + card_h + 6], radius=14, fill=IVORY, outline=GOLD, width=2)
    thumb_info = src_img.resize((card_w, card_h), Image.Resampling.LANCZOS)
    canvas.paste(thumb_info, (card_x, card_y))

    RAW_HERO_TMP.mkdir(parents=True, exist_ok=True)
    out = RAW_HERO_TMP / f"{item['key']}.png"
    canvas.save(out, format="PNG")
    return out


def verify_pin(path_obj: Path) -> bool:
    raw = path_obj.read_bytes()
    has_xmp = b"Iptc4xmpExt:LocationShown" in raw
    with Image.open(path_obj) as im:
        w, h = im.size
        exif = im.getexif()
        gps_ifd = exif.get_ifd(IFD.GPSInfo)
        has_gps = bool(gps_ifd and 2 in gps_ifd and 4 in gps_ifd)
        has_title = bool(exif.get(0x9C9B))
        has_kws = bool(exif.get(0x9C9E))
        has_desc = bool(exif.get(Base.ImageDescription))
    ok = (w, h) == (1000, 1500) and has_xmp and has_gps and has_title and has_kws and has_desc
    if not ok:
        print(f"[PIN FAIL] {path_obj.name}: {w}x{h} xmp={has_xmp} gps={has_gps} title={has_title} kws={has_kws} desc={has_desc}")
    return ok


def main() -> None:
    manifest: Dict[str, Dict[str, object]] = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    csv_rows: List[Dict[str, str]] = []
    pin_fails = 0

    for item in ITEMS:
        src_path = UPLOADS_DIR / str(item["srcFile"])
        if not src_path.exists():
            raise FileNotFoundError(f"Missing uploaded visual explainer: {src_path}")

        with Image.open(src_path) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            pin_jpg, pin_webp = build_pinterest_pin(item, im)
            raw_hero = build_widescreen_hero_raw(item, im)

        if not verify_pin(pin_jpg):
            pin_fails += 1
        if not verify_pin(pin_webp):
            pin_fails += 1

        slug = str(item["slug"])
        key = str(item["key"])
        hub = geo.GEO_HUBS[str(item["geoHub"])]
        entry = {
            "publicPath": f"/images/blog/{slug}.jpg",
            "pagePath": f"/blog/{slug}",
            "geoHub": str(item["geoHub"]),
            "title": f"{item['title']} | Lion Heart Advertising ({hub.city}, {hub.state})",
            "subject": f"AEO Batch 3 Guide #{item['num']} — Lion Heart Advertising",
            "alt": str(item["alt"]),
            "description": f"{item['heroSub']} Published by Lion Heart Advertising serving {hub.city}, {hub.state} and surrounding NJ and South Florida local service markets.",
            "keywords": list(item["keywords"]) + ["Lion Heart Advertising"],  # type: ignore[arg-type]
        }
        manifest[key] = entry
        res = tagger.process_image(key, raw_hero, entry)

        print(
            f"[OK #{item['num']}] {key} | Hero JPG {res['jpg_kb']:5.1f}KB WebP {res['webp_kb']:4.1f}KB 640w {res['sm_webp_kb']:4.1f}KB "
            f"| Pin JPG {pin_jpg.stat().st_size/1024:5.1f}KB WebP {pin_webp.stat().st_size/1024:4.1f}KB"
        )

        csv_rows.append(
            {
                "Title": str(item["title"]),
                "Media URL": f"{geo.HQ_WEBSITE}/images/pins/{slug}-pin.jpg",
                "Pinterest board": str(item["board"]),
                "Thumbnail": "",
                "Description": f"{item['heroSub']} Read the full AEO & ChatGPT Search guide, watch the 30-second video breakdown, and copy the free HTML embed at {geo.HQ_WEBSITE}/blog/{slug}",
                "Link": f"{geo.HQ_WEBSITE}/blog/{slug}",
                "Publish date": "",
                "Keywords": ", ".join(list(item["keywords"])),  # type: ignore[arg-type]
            }
        )

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    CSV_OUT.parent.mkdir(parents=True, exist_ok=True)
    with CSV_OUT.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(
            fh,
            fieldnames=["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"],
        )
        writer.writeheader()
        writer.writerows(csv_rows)

    print(f"\nUpdated {MANIFEST_PATH.relative_to(REPO_ROOT)} (total entries: {len(manifest)})")
    print(f"Exported {CSV_OUT.relative_to(REPO_ROOT)} ({len(csv_rows)} Pinterest rows)")
    print(f"Pinterest pin Geo-EXIF/XMP failures: {pin_fails}")

    for p in RAW_HERO_TMP.glob("*.png"):
        p.unlink()
    if RAW_HERO_TMP.exists():
        RAW_HERO_TMP.rmdir()

    if pin_fails > 0:
        sys.exit(1)

    print("\nRunning full site tag_site_images.py --verify-only...")
    fails = tagger.verify_all(manifest)
    if fails > 0:
        sys.exit(1)


if __name__ == "__main__":
    main()
