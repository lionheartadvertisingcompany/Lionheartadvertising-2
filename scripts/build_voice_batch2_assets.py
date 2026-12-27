#!/usr/bin/env python3
"""
Lion Heart Advertising — Batch 2 Missed Calls & 24/7 AI Voice Visual Asset Factory
----------------------------------------------------------------------------------
Processes all 10 unique uploaded Batch 2 visual explainers into:
  1. 10 uncropped 1000x1500 (2:3) Pinterest & HTML-Embed cards under
     `public/images/pins/<slug>-pin.jpg` and `.webp` with full binary EXIF 2.32 +
     WGS-84 GPS + Adobe XMP + IPTC Core metadata.
  2. 10 crisp 1280x720 (16:9) editorial blog hero / OG covers registered in
     `lib/image-manifest.json` (`blog-voice-01` .. `blog-voice-10`) and processed
     through `scripts/tag_site_images.py` into `.jpg`, `.webp`, and `-sm.webp`.
  3. `social-optimization/pinterest-batch2-voice-pins.csv` ready for Pinterest upload.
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
RAW_HERO_TMP = REPO_ROOT / "social-optimization" / "tmp-voice-batch2-heroes"
CSV_OUT = REPO_ROOT / "social-optimization" / "pinterest-batch2-voice-pins.csv"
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
        "num": "11",
        "key": "blog-voice-01",
        "slug": "voicemail-dead-end-85-percent-hang-up-local-calls",
        "srcFile": "media_1798397011677_0b411a68.jpg",
        "geoHub": "atlantic-highlands-nj",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 11",
        "statBadge": "85% HANG UP ON VOICEMAIL",
        "heroTitle": "The Voicemail Dead End",
        "heroSub": "Why 85% of callers never leave a message and dial your next Google Maps competitor instead.",
        "title": "The Voicemail Dead End: 85% Hang Up and Call Competitors",
        "alt": "The Voicemail Dead End flowchart showing 85 percent of callers hanging up on voicemail and calling the next Google Maps listing while only 15 percent leave a message",
        "pinAlt": "Infographic: The Voicemail Dead End showing 85 percent of callers hanging up and calling the next Google Maps competitor instead of leaving a message",
        "board": "24/7 AI Voice & Missed-Call Rescue",
        "keywords": [
            "Voicemail Abandonment Rate",
            "85 Percent Never Leave Voicemail",
            "Missed Call Rescue",
            "24/7 AI Receptionist",
            "Atlantic Highlands NJ Marketing",
        ],
    },
    {
        "num": "12",
        "key": "blog-voice-02",
        "slug": "first-to-respond-wins-78-percent-speed-to-lead-rule",
        "srcFile": "media_1798397011761_62fef8de.jpg",
        "geoHub": "delray-beach-fl",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 12",
        "statBadge": "78% BUY FROM FIRST RESPONDER",
        "heroTitle": "First to Respond Wins the Job",
        "heroSub": "Being 20% better loses to a local competitor who answers 20 minutes faster.",
        "title": "First to Respond Wins: Why 78% Buy From the Fastest Reply",
        "alt": "First to Respond Wins bar chart comparing 78 percent of local buyers purchasing from the first responder against 22 percent going to everyone else",
        "pinAlt": "Infographic: First to Respond Wins showing 78 percent of customers buy from the first business to reply because 20 minutes faster beats 20 percent better",
        "board": "24/7 AI Voice & Missed-Call Rescue",
        "keywords": [
            "78 Percent Buy First Responder",
            "Speed to Lead Local Business",
            "Fast Lead Response",
            "AI Voice Receptionist",
            "Delray Beach FL Marketing",
        ],
    },
    {
        "num": "13",
        "key": "blog-voice-03",
        "slug": "after-hours-call-capture-62-percent-calls-missed-busy",
        "srcFile": "media_1798397011757_ef6d0606.jpg",
        "geoHub": "middletown-nj",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 13",
        "statBadge": "62% CALL AFTER 5 PM OR BUSY",
        "heroTitle": "When Local Buyers Actually Call",
        "heroSub": "Voicemail is your most expensive employee when 62% of inbound calls arrive after hours or on busy lines.",
        "title": "62% of Local Calls Hit After 5 PM or Busy Lines: Fix It",
        "alt": "When Local Buyers Actually Call donut chart comparing 62 percent after 5 PM or busy line calls against 38 percent standard work hour calls",
        "pinAlt": "Infographic: When Local Buyers Actually Call showing 62 percent of inbound calls happen after 5 PM or while lines are busy",
        "board": "24/7 AI Voice & Missed-Call Rescue",
        "keywords": [
            "After Hours Call Answering",
            "62 Percent Calls After 5 PM",
            "Busy Line Overflow AI",
            "Local Contractor Answering Service",
            "Middletown NJ Local SEO",
        ],
    },
    {
        "num": "14",
        "key": "blog-voice-04",
        "slug": "five-minute-speed-to-lead-cliff-20x-qualification-drop",
        "srcFile": "media_1798397011754_2332a239.jpg",
        "geoHub": "boca-raton-fl",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 14",
        "statBadge": "20X LOWER ODDS AFTER 30 MIN",
        "heroTitle": "The 5-Minute Speed-to-Lead Cliff",
        "heroSub": "Waiting 30 minutes to call back a web lead drops qualification odds by more than 20x.",
        "title": "The 5-Minute Speed-to-Lead Cliff: 20x Qualification Drop",
        "alt": "The 5-Minute Speed-to-Lead Cliff graph illustrating peak booking odds under 5 minutes plunging to 20x lower qualification odds by 30 minutes",
        "pinAlt": "Infographic: The 5-Minute Speed-to-Lead Cliff chart showing qualification odds dropping 20x when web lead callbacks wait 30 minutes",
        "board": "24/7 AI Voice & Missed-Call Rescue",
        "keywords": [
            "5 Minute Speed to Lead",
            "Web Lead Callback Speed",
            "20x Qualification Drop",
            "Automated Outbound AI Callback",
            "Boca Raton FL Lead Gen",
        ],
    },
    {
        "num": "15",
        "key": "blog-voice-05",
        "slug": "missed-call-roi-math-15k-job-pays-years-ai-voice",
        "srcFile": "media_1798397011752_05306eb8.jpg",
        "geoHub": "west-palm-beach-palm-beach-fl",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 15",
        "statBadge": "1 SAVED $15K JOB = 2.5 YEARS AI",
        "heroTitle": "The Missed-Call ROI Math",
        "heroSub": "One saved $15,000 roofing or remodeling call pays for 30 months of $499/mo 24/7 AI Voice.",
        "title": "Missed-Call ROI Math: One $15K Call Pays 2.5 Yrs AI Voice",
        "alt": "The Missed-Call Math visual comparison equating one lost $15,000 roofing call to 2.5 years of 24/7 AI Voice answering coverage",
        "pinAlt": "Infographic: The Missed-Call Math showing how one saved $15,000 roofing or remodeling call funds 2.5 years of 24/7 AI Voice coverage",
        "board": "24/7 AI Voice & Missed-Call Rescue",
        "keywords": [
            "Missed Call ROI Calculator",
            "AI Voice Receptionist Cost",
            "Roofing Missed Call Math",
            "Remodeling Call Capture ROI",
            "West Palm Beach Marketing",
        ],
    },
    {
        "num": "16",
        "key": "blog-voice-06",
        "slug": "under-60-second-missed-call-sms-text-back-playbook",
        "srcFile": "media_1798397011759_ab826aa8.jpg",
        "geoHub": "red-bank-nj",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 16",
        "statBadge": "AUTO-SMS UNDER 60 SECONDS",
        "heroTitle": "The 60-Second SMS Save",
        "heroSub": "Even when a ring slips through, an instant text stops buyers from dialing competitor #2.",
        "title": "The 60-Second SMS Save: Missed-Call Text-Back Playbook",
        "alt": "The 60-Second SMS Save mobile diagram showing an automated missed-call text under 60 seconds stopping a buyer from dialing competitor number 2",
        "pinAlt": "Infographic: The 60-Second SMS Save flow showing how instant missed-call text-back keeps buyers in conversation and stops calls to competitors",
        "board": "24/7 AI Voice & Missed-Call Rescue",
        "keywords": [
            "Missed Call Text Back",
            "60 Second Auto SMS",
            "A2P 10DLC Local SMS",
            "Stop Missed Call Leaks",
            "Red Bank NJ Marketing",
        ],
    },
    {
        "num": "17",
        "key": "blog-voice-07",
        "slug": "why-press-1-phone-trees-kill-urgent-local-calls",
        "srcFile": "media_1798397011750_a99efe23.jpg",
        "geoHub": "boynton-beach-fl",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 17",
        "statBadge": "NO MORE PRESS 1 PHONE TREES",
        "heroTitle": "Phone Trees Kill Urgent Calls",
        "heroSub": "Modern buyers want a natural conversation in under 2 rings, not a robot menu and hold music.",
        "title": "Why Press 1 Phone Trees Kill Urgent Local Service Calls",
        "alt": "Phone Trees Kill Urgent Calls comparison contrasting a robot Press 1 Press 2 hold-music menu leading to hang-ups against under-2-ring human-sounding AI booking jobs",
        "pinAlt": "Infographic: Phone Trees Kill Urgent Calls comparing Press 1 robot menus and hold music against natural ring-two AI voice booking jobs live",
        "board": "24/7 AI Voice & Missed-Call Rescue",
        "keywords": [
            "Replace IVR Phone Tree",
            "Press 1 Phone Menu Hang Ups",
            "Natural AI Voice Answering",
            "Urgent Service Call Capture",
            "Boynton Beach FL SEO",
        ],
    },
    {
        "num": "18",
        "key": "blog-voice-08",
        "slug": "bilingual-english-spanish-24-7-call-capture-nj-fl",
        "srcFile": "media_1798397011747_afee5d5c.jpg",
        "geoHub": "lake-worth-beach-greenacres-fl",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 18",
        "statBadge": "ENGLISH & ESPAÑOL UNDER 2 RINGS",
        "heroTitle": "24/7 Bilingual Call Capture",
        "heroSub": "Losing Spanish-speaking callers before ring 4 leaves a massive NJ and South FL market untapped.",
        "title": "24/7 Bilingual English & Spanish Call Capture in NJ & FL",
        "alt": "24/7 Bilingual Call Capture visual displaying English and Espanol speech bubbles answered in under 2 rings before ring 4 abandonment",
        "pinAlt": "Infographic: 24/7 Bilingual Call Capture showing fluent English and Spanish phone answering under 2 rings across NJ and South Florida",
        "board": "South Florida & Delray Beach Marketing",
        "keywords": [
            "Bilingual AI Receptionist",
            "English Spanish Call Answering",
            "South Florida Hispanic Marketing",
            "NJ Bilingual Lead Capture",
            "Lake Worth Beach FL Marketing",
        ],
    },
    {
        "num": "19",
        "key": "blog-voice-09",
        "slug": "conditional-call-forwarding-keep-your-existing-number",
        "srcFile": "media_1798397011738_22d5f16c.jpg",
        "geoHub": "holmdel-hazlet-nj",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 19",
        "statBadge": "KEEP YOUR EXACT PHONE NUMBER",
        "heroTitle": "Zero Changes to Trucks or Signs",
        "heroSub": "Conditional call forwarding routes only busy or unanswered rings to 24/7 AI pickup automatically.",
        "title": "Conditional Call Forwarding: Add 24/7 AI & Keep Number",
        "alt": "Keep Your Exact Phone Number flowchart illustrating conditional call forwarding sending answered calls to your team and busy or after-hours calls to 24/7 AI pickup",
        "pinAlt": "Infographic: Keep Your Exact Phone Number using conditional call forwarding so your team answers first and 24/7 AI catches busy or after-hours rings",
        "board": "24/7 AI Voice & Missed-Call Rescue",
        "keywords": [
            "Conditional Call Forwarding",
            "Keep Existing Business Number",
            "No Answer Call Forwarding AI",
            "Busy Call Overflow Setup",
            "Holmdel NJ Marketing",
        ],
    },
    {
        "num": "20",
        "key": "blog-voice-10",
        "slug": "mystery-shop-your-business-630pm-call-form-audit",
        "srcFile": "media_1798397011730_834c1e6a.jpg",
        "geoHub": "coral-springs-parkland-fl",
        "eyebrow": "AI VOICE & SPEED-TO-LEAD · GUIDE 20",
        "statBadge": "TONIGHT AT 6:30 PM SELF-AUDIT",
        "heroTitle": "The 6:30 PM Mystery Shop Test",
        "heroSub": "Call your own phone number and submit your own web form tonight; what happens next will shock you.",
        "title": "The 6:30 PM Mystery Shop Test: Audit Your Calls & Forms",
        "alt": "The 6:30 PM Mystery Shop Test checklist showing two steps tonight at 6:30 PM: call your own number and fill out your own web form to see what buyers experience",
        "pinAlt": "Infographic: The 6:30 PM Mystery Shop Test showing two fast self-audit checks to experience your own phone answering and web lead follow-up speed",
        "board": "DIY Marketing & Outsourcing SOPs",
        "keywords": [
            "Mystery Shop Your Business",
            "After Hours Lead Audit",
            "Call Response Speed Test",
            "Web Form Follow Up Audit",
            "Coral Springs FL Marketing",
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
    draw.text((34, 34), "LION HEART ADVERTISING  ·  24/7 AI VOICE & SPEED-TO-LEAD", font=f_eyebrow, fill=GOLD_LIGHT)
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
        "24/7 Bilingual AI Voice · Atlantic Highlands, NJ & Delray Beach, FL · (732) 757-4841",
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
    subject = f"{title} — 24/7 AI Voice & Speed-to-Lead Blueprint | Lion Heart Advertising"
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
            "subject": f"AI Voice Batch 2 Guide #{item['num']} — Lion Heart Advertising",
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
                "Description": f"{item['heroSub']} Read the full speed-to-lead & AI voice guide, watch the 30-second video breakdown, and copy the free HTML embed code at {geo.HQ_WEBSITE}/blog/{slug}",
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
