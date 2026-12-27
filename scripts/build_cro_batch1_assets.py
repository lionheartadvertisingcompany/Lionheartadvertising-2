#!/usr/bin/env python3
"""
Lion Heart Advertising — Batch 1 CRO Visual Explainer & Pinterest Asset Factory
-------------------------------------------------------------------------------
Processes the 10 unique uploaded Batch 1 visual explainers (skipping the duplicate
Topic 7 file) into:
  1. 10 full-resolution, zero-crop 1000x1500 (2:3) Pinterest & HTML-Embed cards
     under `public/images/pins/<slug>-pin.jpg` and `.webp` with full binary
     EXIF 2.32 + WGS-84 GPS + Adobe XMP + IPTC Core metadata.
  2. 10 crisp 1280x720 (16:9) editorial blog hero / OG covers registered in
     `lib/image-manifest.json` (`blog-cro-01` .. `blog-cro-10`) and processed
     through `scripts/tag_site_images.py` into `.jpg`, `.webp`, and `-sm.webp`.
  3. `social-optimization/pinterest-batch1-cro-pins.csv` ready for Pinterest upload.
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
RAW_HERO_TMP = REPO_ROOT / "social-optimization" / "tmp-cro-batch1-heroes"
CSV_OUT = REPO_ROOT / "social-optimization" / "pinterest-batch1-cro-pins.csv"
UPLOADS_DIR = Path(
    r"C:\Users\dtadmin\.gemini\antigravity\brain\41481515-de1b-4508-9953-4518f9322812\.user_uploaded"
)

FONTS_DIR = Path(r"C:\Windows\Fonts")
FONT_BOLD = str(FONTS_DIR / "segoeuib.ttf")
FONT_REG = str(FONTS_DIR / "segoeui.ttf")
FONT_MONO = str(FONTS_DIR / "consolab.ttf")

# WCAG AA brand tokens
NAVY = (7, 26, 47)
NAVY_MID = (15, 45, 76)
IVORY = (250, 248, 244)
WHITE = (255, 255, 255)
GOLD = (221, 153, 51)
GOLD_LIGHT = (242, 206, 130)
TERRA = (194, 78, 16)
SLATE_LIGHT = (205, 218, 232)

ITEMS: List[Dict[str, object]] = [
    {
        "num": "01",
        "key": "blog-cro-01",
        "slug": "above-the-fold-rule-80-percent-never-scroll-cro",
        "srcFile": "media_1798391567185_9e7d9ff8.jpg",
        "geoHub": "atlantic-highlands-nj",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 01",
        "statBadge": "80% NEVER SCROLL PAST THE FOLD",
        "heroTitle": "The 3-Second Above-the-Fold Rule",
        "heroSub": "Put your headline, local proof, and primary CTA above the fold before paid clicks vanish.",
        "title": "The 3-Second Fold Rule: Why 80% Never Scroll Below the Fold",
        "alt": "The 3-Second Fold Rule visual explainer showing why 80 percent of website visitors never scroll past the above-the-fold headline, proof, and CTA",
        "pinAlt": "Infographic: The 3-Second Fold Rule showing headline, proof, and CTA placement above the fold because 80 percent of visitors never scroll further",
        "board": "Website Conversion Rate Optimization (CRO)",
        "keywords": [
            "Above the Fold CRO",
            "Local Service Website Conversion",
            "3-Second Fold Rule",
            "Hero Section Optimization",
            "Atlantic Highlands NJ Web Design",
        ],
    },
    {
        "num": "02",
        "key": "blog-cro-02",
        "slug": "50-millisecond-website-credibility-first-impression-cro",
        "srcFile": "media_1798391567239_44d0a87b.jpg",
        "geoHub": "delray-beach-fl",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 02",
        "statBadge": "0.05 SECONDS TO JUDGE TRUST",
        "heroTitle": "The 50-Millisecond Credibility Test",
        "heroSub": "Why blurry stock photos and cluttered headers silently kill high-ticket pricing power.",
        "title": "The 50-Millisecond Credibility Test: First Impressions & Pricing Power",
        "alt": "The 50-Millisecond First Impression visual explainer comparing cluttered blurry sites that lose pricing power against sharp clean high-trust layouts",
        "pinAlt": "Infographic: The 50-Millisecond First Impression comparing cluttered blurry websites against sharp clean websites that earn high-ticket buyer trust",
        "board": "Website Conversion Rate Optimization (CRO)",
        "keywords": [
            "50 Millisecond First Impression",
            "Website Visual Credibility",
            "High Ticket Pricing Power",
            "Local Service UX Design",
            "Delray Beach FL Web Design",
        ],
    },
    {
        "num": "03",
        "key": "blog-cro-03",
        "slug": "five-second-grunt-test-local-website-hero-conversion",
        "srcFile": "media_1798391567115_162e8b9e.jpg",
        "geoHub": "red-bank-nj",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 03",
        "statBadge": "5 SECONDS: WHAT + HOW TO HIRE",
        "heroTitle": "The 5-Second Grunt Test",
        "heroSub": "Hand your phone to a stranger for 5 seconds. Confusion costs booked calls immediately.",
        "title": "The 5-Second Grunt Test for Local Service Website Heroes",
        "alt": "The 5-Second Grunt Test mobile smartphone visual explainer testing whether visitors know what you sell and how to hire you in 5 seconds",
        "pinAlt": "Infographic: The 5-Second Grunt Test diagram showing the two instant hero questions on a smartphone: what do you sell and how do I hire you",
        "board": "Website Conversion Rate Optimization (CRO)",
        "keywords": [
            "5 Second Grunt Test",
            "Hero Messaging Clarity",
            "Local Business Homepage UX",
            "Booked Call Conversion",
            "Red Bank NJ Marketing",
        ],
    },
    {
        "num": "04",
        "key": "blog-cro-04",
        "slug": "mobile-first-local-buyers-75-percent-smartphone-ux",
        "srcFile": "media_1798391567212_b7daf5e3.jpg",
        "geoHub": "boca-raton-fl",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 04",
        "statBadge": "75%+ CHECK YOU ON A SMARTPHONE",
        "heroTitle": "Where Local Buyers Actually Look",
        "heroSub": "Stop approving websites on a 27-inch office monitor when three in four buyers are on mobile.",
        "title": "75%+ of Local Buyers Check on Mobile First: Smartphone UX Playbook",
        "alt": "Where Local Buyers Actually Look chart comparing 75 percent plus mobile smartphone visits against under 25 percent desktop visits",
        "pinAlt": "Infographic: Where Local Buyers Actually Look showing 75 percent plus smartphone traffic versus under 25 percent desktop traffic",
        "board": "Mobile UX & Local SEO",
        "keywords": [
            "Mobile First Local UX",
            "Smartphone Buyer Behavior",
            "Mobile Conversion Optimization",
            "Responsive Local Web Design",
            "Boca Raton FL Digital Marketing",
        ],
    },
    {
        "num": "05",
        "key": "blog-cro-05",
        "slug": "three-second-mobile-speed-cliff-53-percent-bounce-rate",
        "srcFile": "media_1798391567112_8992b22e.jpg",
        "geoHub": "middletown-nj",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 05",
        "statBadge": "53% LEAVE OVER 3 SECONDS",
        "heroTitle": "The 3-Second Mobile Speed Cliff",
        "heroSub": "Every extra second of WordPress plugin bloat burns half your Google and Meta ad spend.",
        "title": "The 3-Second Speed Cliff: Why 53% of Mobile Visitors Bounce",
        "alt": "The 3-Second Speed Cliff retention drop graph showing 53 percent of mobile visitors abandoning websites that load slower than 3 seconds",
        "pinAlt": "Infographic: The 3-Second Speed Cliff chart showing mobile visitor retention plunging after 3 seconds and wasting half of local ad budgets",
        "board": "Core Web Vitals & Website Speed",
        "keywords": [
            "3 Second Mobile Speed Cliff",
            "53 Percent Mobile Bounce Rate",
            "Next.js vs WordPress Speed",
            "Core Web Vitals CRO",
            "Middletown NJ SEO",
        ],
    },
    {
        "num": "06",
        "key": "blog-cro-06",
        "slug": "clickable-tel-phone-link-local-website-conversion-leak",
        "srcFile": "media_1798391567230_8294b1f9.jpg",
        "geoHub": "west-palm-beach-palm-beach-fl",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 06",
        "statBadge": "15.9% OF AUDITED SITES MISS THIS",
        "heroTitle": "The Click-to-Call Phone Link Leak",
        "heroSub": "Forcing smartphone buyers to copy, switch apps, and paste your phone number kills calls.",
        "title": "The Click-to-Call Leak: 15.9% of NJ & FL Sites Lack tel: Links",
        "alt": "The Click-to-Call Leak diagram comparing plain text phone numbers requiring copy switch paste against one-tap clickable tel phone buttons",
        "pinAlt": "Infographic: The Click-to-Call Leak showing 15.9 percent of audited NJ and FL sites missing clickable tel phone links and losing urgent calls",
        "board": "Mobile UX & Local SEO",
        "keywords": [
            "Clickable Tel Phone Link",
            "Click to Call Conversion",
            "Mobile Phone Call UX",
            "NJ FL Website Audit Data",
            "West Palm Beach Local SEO",
        ],
    },
    {
        "num": "07",
        "key": "blog-cro-07",
        "slug": "two-step-quote-forms-vs-12-field-walls-cro",
        "srcFile": "media_1798391567112_1a7c0b8c.jpg",
        "geoHub": "holmdel-hazlet-nj",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 07",
        "statBadge": "2X FORM COMPLETIONS",
        "heroTitle": "2-Step Quote Forms vs. 12-Field Walls",
        "heroSub": "Ask one tiny low-friction question first and watch qualified estimate requests double.",
        "title": "2-Step Quote Forms vs. 12-Field Walls: Micro-Commitment CRO",
        "alt": "2-Step Forms vs 12-Field Walls visual comparison showing buyers abandoning 12-field interrogation forms while 2-step forms double completions",
        "pinAlt": "Infographic: 2-Step Forms vs 12-Field Walls comparing high-abandonment 12-field walls against step 1 easy question and step 2 contact info",
        "board": "Lead Generation & Form Optimization",
        "keywords": [
            "2 Step Quote Form CRO",
            "Multi Step Lead Form",
            "Micro Commitment Conversion",
            "Contractor Quote Form Design",
            "Holmdel NJ Marketing",
        ],
    },
    {
        "num": "08",
        "key": "blog-cro-08",
        "slug": "value-first-cta-button-copy-vs-submit-learn-more",
        "srcFile": "media_1798391567112_f39acbfb.jpg",
        "geoHub": "boynton-beach-fl",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 08",
        "statBadge": "VALUE-FIRST COPY = MORE LEADS",
        "heroTitle": "Why 'Submit' Buttons Kill Conversions",
        "heroSub": "Replace vague friction words with outcome-driven CTAs paired with clear risk reversal.",
        "title": "Why Submit and Learn More Buttons Kill Local Lead Conversions",
        "alt": "Button Copy That Converts infographic contrasting generic Submit and Learn More buttons with value-first Get My Free 60-Second Audit CTA",
        "pinAlt": "Infographic: Button Copy That Converts comparing low-click generic Submit and Learn More buttons against value-first CTA copy",
        "board": "Website Conversion Rate Optimization (CRO)",
        "keywords": [
            "CTA Button Copywriting",
            "Value First Call to Action",
            "Why Submit Kills Conversions",
            "Landing Page Microcopy",
            "Boynton Beach FL Marketing",
        ],
    },
    {
        "num": "09",
        "key": "blog-cro-09",
        "slug": "ios-auto-zoom-bug-16px-mobile-form-inputs-fix",
        "srcFile": "media_1798391567233_de222b7b.jpg",
        "geoHub": "rumson-fair-haven-nj",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 09",
        "statBadge": "16PX MINIMUM PREVENTS iOS ZOOM",
        "heroTitle": "The iOS Auto-Zoom Form Bug",
        "heroSub": "Any input under 16px zooms Safari violently on iPhones and triggers form abandonment.",
        "title": "The iOS Auto-Zoom Bug: Why Mobile Inputs Must Be 16px Minimum",
        "alt": "The iOS Auto-Zoom Bug comparison showing iPhone Safari auto-zooming sub-16px inputs versus smooth zero-zoom completion at 16px or larger",
        "pinAlt": "Infographic: The iOS Auto-Zoom Bug comparing sub-16px inputs that break iPhone screens against 16px or larger inputs for smooth form completion",
        "board": "Mobile UX & Local SEO",
        "keywords": [
            "iOS Auto Zoom Bug",
            "16px Mobile Input Font Size",
            "Safari Mobile Form UX",
            "Mobile Conversion Fixes",
            "Rumson NJ Web Engineering",
        ],
    },
    {
        "num": "10",
        "key": "blog-cro-10",
        "slug": "thumb-zone-sticky-mobile-call-bar-conversion-guide",
        "srcFile": "media_1798391567235_de097941.jpg",
        "geoHub": "coral-springs-parkland-fl",
        "eyebrow": "CONVERSION ARCHITECTURE · GUIDE 10",
        "statBadge": "MORE BOOKED CALLS · $0 EXTRA AD SPEND",
        "heroTitle": "The Thumb-Zone Sticky Call Bar",
        "heroSub": "Place Call Now + Free Audit right inside the natural thumb arc once visitors start scrolling.",
        "title": "The Thumb-Zone Sticky Call Bar: More Mobile Calls at $0 Ad Spend",
        "alt": "The Thumb-Zone Sticky Call Bar smartphone ergonomics diagram placing Call Now and Free Audit buttons inside the natural bottom thumb zone",
        "pinAlt": "Infographic: The Thumb-Zone Sticky Call Bar showing hard-to-reach top screen areas versus a persistent bottom thumb-zone call and audit bar",
        "board": "Mobile UX & Local SEO",
        "keywords": [
            "Thumb Zone Sticky Call Bar",
            "Mobile Ergonomics CRO",
            "Sticky Bottom Call Button",
            "One Handed Mobile UX",
            "Coral Springs FL Local SEO",
        ],
    },
]


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def build_pinterest_pin(item: Dict[str, object], src_img: Image.Image) -> tuple[Path, Path]:
    """Compose an uncropped 1000x1500 (2:3) Pinterest & HTML-embed infographic card with Geo-EXIF/XMP."""
    W, H = 1000, 1500
    canvas = Image.new("RGB", (W, H), IVORY)
    draw = ImageDraw.Draw(canvas)

    # Top gold bar + clean maritime navy header
    draw.rectangle([0, 0, W, 8], fill=GOLD)
    draw.rectangle([0, 8, W, 84], fill=NAVY)
    f_eyebrow = load_font(FONT_MONO, 21)
    f_badge = load_font(FONT_MONO, 19)
    draw.text((34, 34), "LION HEART ADVERTISING  ·  CONVERSION ARCHITECTURE", font=f_eyebrow, fill=GOLD_LIGHT)
    num_text = f"GUIDE #{item['num']}"
    bbox = draw.textbbox((0, 0), num_text, font=f_badge)
    draw.text((W - 34 - (bbox[2] - bbox[0]), 35), num_text, font=f_badge, fill=WHITE)

    # Full, UNCROPPED 3:4 visual explainer scaled cleanly to 960x1280 centered at (20, 96)
    fitted_info = src_img.resize((960, 1280), Image.Resampling.LANCZOS)
    # Crisp subtle frame around the infographic
    draw.rounded_rectangle([18, 94, 982, 1378], radius=14, outline=(214, 212, 205), width=2, fill=WHITE)
    canvas.paste(fitted_info, (20, 96))

    # Bottom white-hat brand attribution footer (travels on every Pinterest re-pin & external HTML embed)
    draw.rectangle([0, 1392, W, 1396], fill=GOLD)
    draw.rectangle([0, 1396, W, H], fill=NAVY)
    f_url = load_font(FONT_BOLD, 24)
    f_sub = load_font(FONT_REG, 20)
    draw.text((34, 1412), "lionheartadvertising.com/blog", font=f_url, fill=WHITE)
    draw.text(
        (34, 1448),
        "Free 60-Sec Site Audit · Atlantic Highlands, NJ & Delray Beach, FL · (732) 757-4841",
        font=f_sub,
        fill=SLATE_LIGHT,
    )
    tag_txt = "SAVE & EMBED FREE"
    tb = draw.textbbox((0, 0), tag_txt, font=f_badge)
    tw = tb[2] - tb[0]
    draw.rounded_rectangle([W - 34 - tw - 28, 1414, W - 34, 1452], radius=6, fill=TERRA)
    draw.text((W - 34 - tw - 14, 1423), tag_txt, font=f_badge, fill=WHITE)

    # Embed binary EXIF 2.32 + WGS-84 GPS + Adobe XMP + IPTC Core
    hub = geo.GEO_HUBS[str(item["geoHub"])]
    slug = str(item["slug"])
    target_url = f"{geo.HQ_WEBSITE}/blog/{slug}"
    title = str(item["title"])
    subject = f"{title} — Visual Conversion Blueprint | Lion Heart Advertising"
    desc = f"{item['heroSub']} Full guide & HTML embed code at {target_url}"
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
    """Compose a crisp 1280x720 (16:9) widescreen blog hero featuring the full uncropped explainer card on the right."""
    W, H = 1280, 720
    canvas = Image.new("RGB", (W, H), NAVY)
    draw = ImageDraw.Draw(canvas)

    # Architectural subtle grid lines
    for gx in range(64, W, 64):
        draw.line([(gx, 0), (gx, H)], fill=(14, 38, 66), width=1)
    for gy in range(64, H, 64):
        draw.line([(0, gy), (W, gy)], fill=(14, 38, 66), width=1)

    # Left-side editorial accent bar + top gold hairline
    draw.rectangle([0, 0, W, 6], fill=GOLD)
    draw.rectangle([56, 78, 62, 634], fill=GOLD)

    f_eye = load_font(FONT_MONO, 21)
    f_stat = load_font(FONT_MONO, 20)
    f_h1 = load_font(FONT_BOLD, 54)
    f_sub = load_font(FONT_REG, 27)
    f_foot = load_font(FONT_MONO, 19)

    # Eyebrow
    draw.text((88, 80), str(item["eyebrow"]), font=f_eye, fill=GOLD_LIGHT)

    # High-contrast stat pill (#c24e10 terracotta AA)
    stat_text = str(item["statBadge"])
    sb = draw.textbbox((0, 0), stat_text, font=f_stat)
    sw = sb[2] - sb[0]
    draw.rounded_rectangle([88, 128, 88 + sw + 34, 174], radius=6, fill=TERRA)
    draw.text((105, 140), stat_text, font=f_stat, fill=WHITE)

    # Wrapped Hero Headline (left column width ~620px)
    wrapped_h1 = textwrap.wrap(str(item["heroTitle"]), width=21)
    y_cursor = 204
    for line in wrapped_h1[:3]:
        draw.text((88, y_cursor), line, font=f_h1, fill=WHITE)
        y_cursor += 66

    # Subtitle
    wrapped_sub = textwrap.wrap(str(item["heroSub"]), width=42)
    y_cursor += 20
    for line in wrapped_sub[:3]:
        draw.text((88, y_cursor), line, font=f_sub, fill=SLATE_LIGHT)
        y_cursor += 38

    # Footer metadata line
    draw.line([(88, 566), (710, 566)], fill=(45, 78, 112), width=2)
    draw.text((88, 586), "LION HEART ADVERTISING  ·  BY PETER DIMAIRA", font=f_foot, fill=GOLD_LIGHT)
    draw.text((88, 616), "Includes Visual Infographic + 30-Sec Video + HTML Embed", font=f_foot, fill=WHITE)

    # Right column: full uncropped 450x600 (exact 3:4) visual explainer card floated cleanly
    card_w, card_h = 450, 600
    card_x, card_y = 776, 60
    # Soft drop shadow offset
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
            "subject": f"CRO Batch 1 Guide #{item['num']} — Lion Heart Advertising",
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
                "Description": f"{item['heroSub']} Read the full conversion guide, watch the 30-second video breakdown, and grab the free HTML embed code at {geo.HQ_WEBSITE}/blog/{slug}",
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

    # Clean up temporary raw PNGs so repo stays spotless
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
