#!/usr/bin/env python3
"""
Lion Heart Advertising — Sprint B Narrated Video & Thumbnail Factory (Days 15-21: Dec 24-30)
Produces:
  - Day 15 (Thu Dec 24): 16:9 Widescreen Flagship Video (1920x1080, ~78s) + 1280x720 thumbnail
  - Days 16-21 (Fri Dec 25 - Wed Dec 30): 6 Vertical 9:16 YouTube Shorts (1080x1920) + 6 thumbnails
Uses pixel-crisp live Chrome captures of lionheartadvertising.com scrolled with keyframed
cubic smoothstep easing (pausing cleanly at each real section heading), studio Navy/Gold
browser & mobile bezels, neural voiceover + word-synced ASS captions, ambient underscore bed,
and broadcast -14 LUFS loudness normalization.
"""

from __future__ import annotations

import asyncio
import json
import math
import subprocess
import tempfile
import time
from pathlib import Path

import edge_tts
import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

from chop_raw_video import render_youtube_thumbnail

ROOT = Path(__file__).resolve().parents[2]
CAP_DIR = ROOT / "social-optimization" / "video-factory" / "captures" / "sprint-b"
OUT_DIR = ROOT / "social-optimization" / "video-factory" / "rendered-shorts"
THUMB_DIR = ROOT / "social-optimization" / "video-factory" / "thumbnails"
OUT_DIR.mkdir(parents=True, exist_ok=True)
THUMB_DIR.mkdir(parents=True, exist_ok=True)

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_SEMI = r"C:\Windows\Fonts\seguisb.ttf"
FONT_MONO = r"C:\Windows\Fonts\consola.ttf"
LION_ICON_PATH = ROOT / "public" / "assets" / "lion-icon.png"

VOICE = "en-US-AndrewMultilingualNeural"

NAVY = (7, 26, 47)
NAVY_MID = (11, 54, 85)
AMBER = (221, 153, 51)
ORANGE = (236, 120, 52)
WHITE = (255, 255, 255)
SLATE = (214, 226, 238)

# ---------------------------------------------------------------------------
# Sprint B Definitions (Days 15-21: Dec 24 - Dec 30, 2026)
# ---------------------------------------------------------------------------
SPRINT_B_VIDEOS = [
    {
        "day": 15,
        "format": "16x9",
        "slug": "day-15-ai-crm-database-reactivation-16x9",
        "urlDisplay": "lionheartadvertising.com/blog/custom-ai-employees-crm-automation-small-business-roi",
        "badge": "AI CRM REACTIVATION",
        "headline": ["TURN OLD CRM QUOTES INTO BOOKED CASH"],
        "thumbImage": "/images/blog/custom-ai-employees-crm-database-reactivation-roi.jpg",
        "thumbHook": "TURN OLD LEADS TO CASH",
        "segments": [
            {
                "capture": "day15_crm",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 120),
                    (0.10, 120),
                    (0.18, 920),
                    (0.28, 920),
                    (0.38, 2400),
                    (0.49, 2400),
                    (0.60, 3080),
                    (0.72, 3080),
                    (0.84, 4100),
                    (0.93, 4750),
                    (1.00, 5580),
                ],
            }
        ],
        "narration": (
            "The highest-return marketing campaign you can run before 2027 costs zero dollars in ad spend. "
            "Right now, most established contractors, medical practices, and home-service firms are sitting on five hundred to five thousand old unclosed quotes collecting dust inside their CRM. "
            "Why do those warm leads go cold? Because human teams are busy answering today's emergencies and usually stop following up after attempt number one—even though eighty percent of local deals close between touch four and touch seven. "
            "Here is how autonomous AI Employees turn that dormant database back into booked revenue. "
            "Instead of blasting annoying spam coupons, a custom conversational AI SMS and voice agent checks in politely by name, references the exact service they requested, answers scheduling or financing questions naturally, and drops confirmed appointments directly onto your calendar. "
            "Every workflow runs on verified A2P 10DLC messaging with clean instant opt-out guardrails and strict business-hours pacing, so your brand reputation stays spotless. "
            "We see HVAC teams fill slow shoulder-season tune-ups, dental and med-spa clinics rebook overdue ninety-day patients, and remodelers recover five to fifteen percent of stalled proposals inside the first thirty days—often funding their entire annual marketing budget from leads they already paid for. "
            "Read the full blueprint and run a free site and AI readiness audit at Lion Heart Advertising dot com, or call 732-757-4841."
        ),
    },
    {
        "day": 16,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-16-human-voice-content-vs-ai-slop",
        "urlDisplay": "lionheartadvertising.com/blog/human-voice-content-clusters-beating-generic-ai-slop",
        "badge": "CONTENT SEO 2026",
        "headline": ["BEAT GENERIC", "AI BLOG SLOP"],
        "thumbImage": "/images/blog/human-voice-content-clusters-beating-generic-ai-slop.jpg",
        "thumbHook": "BEAT GENERIC AI SLOP",
        "segments": [
            {
                "capture": "day16_content",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 95),
                    (0.14, 95),
                    (0.28, 1280),
                    (0.42, 1940),
                    (0.56, 2500),
                    (0.72, 3290),
                    (0.88, 4150),
                    (1.00, 4750),
                ],
            }
        ],
        "narration": (
            "If your company blog starts with 'In today's fast-paced digital landscape,' both Google and real customers hit the back button in two seconds. "
            "Publishing fifty copy-paste AI articles without real pricing, field experience, or local proof drags down your entire site's authority—and ChatGPT never cites generic filler. "
            "Look at the three-part formula winning Google Search and AI Overviews in 2026. "
            "One: direct human-operator answers with concrete pricing math and real towns you serve. "
            "Two: a tight hub-and-spoke internal linking structure connecting every deep guide straight back to your core money service pages. "
            "And three: a clean fifty-word direct answer block right near the top of every page. "
            "Steal our complete content cluster blueprint at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 17,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-17-ap-press-releases-geo-citations",
        "urlDisplay": "lionheartadvertising.com/blog/how-ap-style-press-releases-boost-geo-brand-citations",
        "badge": "DIGITAL PR + GEO",
        "headline": ["PRESS RELEASES", "FUEL AI CITATIONS"],
        "thumbImage": "/images/blog/ap-style-press-releases-boost-geo-ai-brand-citations.jpg",
        "thumbHook": "PRESS RELEASES + AI SEO",
        "segments": [
            {
                "capture": "day17_pr_geo",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 95),
                    (0.14, 95),
                    (0.28, 1280),
                    (0.42, 1940),
                    (0.58, 2500),
                    (0.74, 3290),
                    (0.89, 4100),
                    (1.00, 4480),
                ],
            }
        ],
        "narration": (
            "Old-school SEO wrote off press releases years ago because syndicated links are nofollow. "
            "In 2026, they just made a huge comeback—because ChatGPT, Perplexity, and Google's Knowledge Graph verify local brands through corroborated third-party news mentions. "
            "Here are the three rules that turn a press release into real AI citation power. "
            "First, publish an actual news angle—a local data study, expansion, or service milestone, never hollow hype. "
            "Second, write in crisp AP style with your exact verified business name, street address, phone number, and founding facts. "
            "Third, point straight to your canonical hub page matching your JSON-LD same-as schema. "
            "Grab our AP-style GEO press release blueprint at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 18,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-18-brand-identity-visual-trust-signals",
        "urlDisplay": "lionheartadvertising.com/blog/corporate-brand-identity-trust-signals-higher-conversion",
        "badge": "BRAND TRUST ROI",
        "headline": ["50 MILLISECONDS", "SETS YOUR PRICE"],
        "thumbImage": "/images/blog/corporate-brand-identity-trust-signals-higher-conversion.jpg",
        "thumbHook": "BRANDING = HIGHER PRICES",
        "segments": [
            {
                "capture": "day18_home",
                "weight": 0.24,
                "waypoints": [
                    (0.00, 0),
                    (0.35, 0),
                    (0.75, 1180),
                    (1.00, 1240),
                ],
            },
            {
                "capture": "day18_branding",
                "weight": 0.76,
                "waypoints": [
                    (0.00, 95),
                    (0.15, 95),
                    (0.32, 1480),
                    (0.50, 1960),
                    (0.70, 2480),
                    (0.88, 3280),
                    (1.00, 4200),
                ],
            },
        ],
        "narration": (
            "Buyers decide whether you are a premium specialist or a cheap bargain bid in fifty milliseconds—long before they ever read your quote. "
            "Mismatched fonts, blurry logos, and cheesy stock photos silently push your business into discount wars, even when your work is the best in town. "
            "Look at the five visual trust signals that raise conversion rates and protect full-margin pricing. "
            "A disciplined three-color palette with high contrast. Authentic local photography instead of generic stock models. "
            "Scannable typography that reads cleanly in three seconds on a smartphone. "
            "And complete visual consistency across your website, Google Business Profile, proposals, and work trucks. "
            "Read our full visual trust checklist at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 19,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-19-website-redesign-seo-301-checklist",
        "urlDisplay": "lionheartadvertising.com/blog/rebranding-without-losing-google-rankings-or-local-equity",
        "badge": "SEO MIGRATION",
        "headline": ["DON'T TANK SEO", "ON A REDESIGN"],
        "thumbImage": "/images/blog/rebranding-without-losing-google-rankings-seo-migration.jpg",
        "thumbHook": "DON'T TANK SEO ON REDESIGN",
        "segments": [
            {
                "capture": "day19_redesign",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 95),
                    (0.14, 95),
                    (0.28, 1280),
                    (0.42, 1940),
                    (0.58, 2500),
                    (0.74, 3200),
                    (0.88, 3740),
                    (1.00, 4520),
                ],
            }
        ],
        "narration": (
            "Launching a gorgeous new website for 2027 can wipe out sixty percent of your Google traffic in fourteen days if you skip four technical migration steps. "
            "When designers rename your old URLs without redirects, every backlink and top-ranking page turns into a dead 404 overnight. "
            "Follow these four non-negotiables before you flip the switch. "
            "One: crawl and map every single legacy URL with a permanent one-to-one 301 redirect. "
            "Two: preserve your winning page titles, H1 headlines, and JSON-LD schema. "
            "Three: if your company name changes, declare alternate-name schema and sync Google Business Profile, Bing, and social listings the same week. "
            "Four: submit your fresh sitemap to Search Console and Bing immediately. "
            "Save our complete migration checklist at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 20,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-20-custom-web-app-vs-saas-roi",
        "urlDisplay": "lionheartadvertising.com/blog/when-to-build-custom-web-app-vs-off-the-shelf-saas",
        "badge": "APP VS SAAS ROI",
        "headline": ["OWN YOUR APP,", "CUT SAAS BLOAT"],
        "thumbImage": "/images/blog/custom-web-application-vs-off-the-shelf-saas-roi.jpg",
        "thumbHook": "CUSTOM APP VS SAAS ROI",
        "segments": [
            {
                "capture": "day20_saas",
                "weight": 0.76,
                "waypoints": [
                    (0.00, 95),
                    (0.16, 95),
                    (0.35, 1480),
                    (0.54, 2020),
                    (0.74, 2490),
                    (0.92, 3340),
                    (1.00, 3900),
                ],
            },
            {
                "capture": "day20_audit_tool",
                "weight": 0.24,
                "waypoints": [
                    (0.00, 20),
                    (0.45, 110),
                    (1.00, 240),
                ],
            },
        ],
        "narration": (
            "Paying twenty-five hundred dollars a month across eight duct-taped SaaS tools that do not even talk to each other hits thirty thousand dollars a year fast. "
            "Here is the honest Build-versus-Buy rule for growing businesses. "
            "Keep off-the-shelf SaaS for pure commodities like payroll, accounting, and email—never reinvent the wheel there. "
            "Build a custom Next.js web application when per-seat subscription fees punish you for hiring, when your crew wastes hours copy-pasting between disconnected spreadsheets, or when a custom quoting tool, live scanner, or AI CRM portal gives you an unfair edge with one hundred percent ownership. "
            "Run the three-year ROI breakdown right now at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 21,
        "format": "9x16",
        "frameType": "phone",
        "slug": "day-21-first-5-minute-cx-close-rate",
        "urlDisplay": "lionheartadvertising.com/blog/lead-generation-metrics-customer-experience",
        "badge": "CRO & SPEED",
        "headline": ["FIX YOUR CLOSE", "RATE IN 5 MIN"],
        "thumbImage": "/images/blog/lead-generation-metrics-customer-experience-cro-nj.jpg",
        "thumbHook": "FIX YOUR CLOSE RATE FAST",
        "segments": [
            {
                "capture": "day21_cx_mobile",
                "weight": 0.74,
                "waypoints": [
                    (0.00, 95),
                    (0.16, 95),
                    (0.36, 1550),
                    (0.58, 2420),
                    (0.80, 3420),
                    (1.00, 5120),
                ],
            },
            {
                "capture": "day21_contact_mobile",
                "weight": 0.26,
                "waypoints": [
                    (0.00, 35),
                    (0.40, 35),
                    (0.85, 1380),
                    (1.00, 1480),
                ],
            },
        ],
        "narration": (
            "Before you blame your marketing for bad leads, try mystery-shopping your own website on your phone at six P.M. tonight. "
            "A generic thank-you screen promising someone will reply in twenty-four to forty-eight hours kills hot local buyers who are comparing three companies right now. "
            "Make four fast customer-experience upgrades driven straight from your funnel metrics. "
            "One: instant under-sixty-second SMS confirmation with a direct booking link. "
            "Two: twenty-four-seven bilingual AI voice pickup with zero annoying phone trees. "
            "Three: clear upfront pricing expectations on mobile. "
            "And four: a fast two-step contact form anyone can finish in thirty seconds. "
            "Turn the leads you already get into thirty to sixty percent more booked jobs at Lion Heart Advertising dot com."
        ),
    },
]


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def make_vertical_gradient(w: int, h: int, top_rgba: tuple, bot_rgba: tuple) -> Image.Image:
    grad = Image.new("RGBA", (1, h))
    px = grad.load()
    for y in range(h):
        t = y / max(1, h - 1)
        px[0, y] = tuple(int(top_rgba[i] + (bot_rgba[i] - top_rgba[i]) * t) for i in range(4))
    return grad.resize((w, h), Image.Resampling.BILINEAR)


def make_circle_avatar(img: Image.Image, size: int) -> Image.Image:
    sq = ImageOps.fit(img.convert("RGBA"), (size, size), method=Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size - 1, size - 1], fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(sq, (0, 0), mask)
    return out


def smoothstep(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def eval_waypoints(progress: float, waypoints: list[tuple[float, int]], max_y: int) -> int:
    if progress <= waypoints[0][0]:
        return min(max_y, max(0, waypoints[0][1]))
    for i in range(len(waypoints) - 1):
        t0, y0 = waypoints[i]
        t1, y1 = waypoints[i + 1]
        if progress <= t1:
            span = max(1e-6, t1 - t0)
            local = smoothstep((progress - t0) / span)
            val = y0 + (y1 - y0) * local
            return min(max_y, max(0, int(round(val))))
    return min(max_y, max(0, waypoints[-1][1]))


def build_frame_overlay_9x16(cfg: dict, lion_icon: Image.Image, out_png: Path) -> tuple[int, int, int, int]:
    w, h = 1080, 1920
    canvas = make_vertical_gradient(w, h, (*NAVY, 255), (*NAVY_MID, 255))
    draw = ImageDraw.Draw(canvas)

    # Top brand header pill + badge
    px, py = 52, 86
    draw.rounded_rectangle([px, py, px + 520, py + 74], radius=37, fill=(7, 26, 47, 240), outline=(*AMBER, 215), width=2)
    canvas.alpha_composite(make_circle_avatar(lion_icon, 56), (px + 10, py + 9))
    draw.text((px + 80, py + 13), "LION HEART ADVERTISING", font=load_font(FONT_BOLD, 24), fill=WHITE)
    draw.text((px + 80, py + 43), "NJ HQ & DELRAY BEACH FL • EST. 2009", font=load_font(FONT_SEMI, 15), fill=AMBER)

    f_b = load_font(FONT_BOLD, 21)
    bw = draw.textbbox((0, 0), cfg["badge"], font=f_b)[2] + 42
    draw.rounded_rectangle([w - 52 - bw, py + 11, w - 52, py + 63], radius=26, fill=(*ORANGE, 248))
    draw.text((w - 52 - bw + 21, py + 22), cfg["badge"], font=f_b, fill=WHITE)

    # Bold 2-line Hook Headline
    f_h = load_font(FONT_BOLD, 66)
    y = 186
    for idx, ln in enumerate(cfg["headline"]):
        lw = draw.textbbox((0, 0), ln, font=f_h)[2]
        draw.text(((w - lw) // 2 + 3, y + 4), ln, font=f_h, fill=(0, 0, 0, 180))
        draw.text(((w - lw) // 2, y), ln, font=f_h, fill=AMBER if idx == 1 else WHITE)
        y += 74

    if cfg.get("frameType") == "phone":
        box_w, box_h = 540, 1004
        box_x = (w - box_w) // 2
        box_y = 358
        rad = 44
    else:
        box_w, box_h = 984, 974
        box_x = (w - box_w) // 2
        box_y = 374
        rad = 26

    # Punch transparent cutout
    alpha = canvas.getchannel("A")
    ImageDraw.Draw(alpha).rounded_rectangle([box_x, box_y, box_x + box_w, box_y + box_h], radius=rad, fill=0)
    canvas.putalpha(alpha)

    draw = ImageDraw.Draw(canvas)
    draw.rounded_rectangle(
        [box_x - 3, box_y - 3, box_x + box_w + 3, box_y + box_h + 3],
        radius=rad + 2,
        outline=(*AMBER, 235),
        width=4,
    )

    if cfg.get("frameType") == "phone":
        # Sleek phone speaker notch pill at top of mobile bezel
        draw.rounded_rectangle([w // 2 - 58, box_y + 10, w // 2 + 58, box_y + 28], radius=9, fill=(7, 26, 47, 245))
    else:
        tag_txt = "LIONHEARTADVERTISING.COM"
        f_t = load_font(FONT_BOLD, 17)
        tw = draw.textbbox((0, 0), tag_txt, font=f_t)[2] + 34
        tx = (w - tw) // 2
        draw.rounded_rectangle([tx, box_y - 18, tx + tw, box_y + 14], radius=16, fill=(7, 26, 47, 255), outline=(*AMBER, 235), width=2)
        draw.text((tx + 17, box_y - 12), tag_txt, font=f_t, fill=AMBER)

    canvas.save(out_png)
    return box_x, box_y, box_w, box_h


def build_frame_overlay_16x9(cfg: dict, lion_icon: Image.Image, out_png: Path) -> tuple[int, int, int, int]:
    """Build crisp 1920x1080 widescreen browser studio frame with clean dark bottom subtitle bar."""
    w, h = 1920, 1080
    canvas = make_vertical_gradient(w, h, (*NAVY, 255), (*NAVY_MID, 255))
    draw = ImageDraw.Draw(canvas)

    # Top header bar: left brand pill, center headline, right orange badge
    px, py = 48, 22
    draw.rounded_rectangle([px, py, px + 440, py + 62], radius=31, fill=(7, 26, 47, 240), outline=(*AMBER, 215), width=2)
    canvas.alpha_composite(make_circle_avatar(lion_icon, 46), (px + 9, py + 8))
    draw.text((px + 66, py + 9), "LION HEART ADVERTISING", font=load_font(FONT_BOLD, 20), fill=WHITE)
    draw.text((px + 66, py + 35), "NJ HQ & DELRAY BEACH FL • EST. 2009", font=load_font(FONT_SEMI, 13), fill=AMBER)

    f_b = load_font(FONT_BOLD, 19)
    bw = draw.textbbox((0, 0), cfg["badge"], font=f_b)[2] + 38
    draw.rounded_rectangle([w - 48 - bw, py + 8, w - 48, py + 54], radius=23, fill=(*ORANGE, 248))
    draw.text((w - 48 - bw + 19, py + 17), cfg["badge"], font=f_b, fill=WHITE)

    f_h = load_font(FONT_BOLD, 34)
    hl = cfg["headline"][0]
    hl_w = draw.textbbox((0, 0), hl, font=f_h)[2]
    draw.text(((w - hl_w) // 2 + 2, py + 13), hl, font=f_h, fill=(0, 0, 0, 180))
    draw.text(((w - hl_w) // 2, py + 11), hl, font=f_h, fill=WHITE)

    # Browser chrome header (y=102..140) + live viewport cutout (1760x816 at x=80, y=140)
    box_w, box_h = 1760, 816
    box_x, box_y = (w - box_w) // 2, 140
    chrome_top = 102
    rad = 20

    # Draw outer browser shell first
    draw.rounded_rectangle(
        [box_x - 3, chrome_top - 3, box_x + box_w + 3, box_y + box_h + 3],
        radius=rad + 2,
        fill=(14, 34, 58, 255),
        outline=(*AMBER, 235),
        width=3,
    )
    # macOS traffic light dots + URL pill inside top chrome bar
    dot_y = chrome_top + 19
    for idx, col in enumerate([(239, 68, 68), (245, 158, 11), (34, 197, 94)]):
        cx = box_x + 24 + idx * 24
        draw.ellipse([cx - 6, dot_y - 6, cx + 6, dot_y + 6], fill=col)

    url_txt = f"https://{cfg['urlDisplay']}"
    f_url = load_font(FONT_MONO, 16)
    draw.rounded_rectangle([box_x + 110, chrome_top + 6, box_x + box_w - 110, chrome_top + 32], radius=13, fill=(7, 20, 38, 255))
    uw = draw.textbbox((0, 0), url_txt, font=f_url)[2]
    draw.text(((w - uw) // 2, chrome_top + 11), url_txt, font=f_url, fill=SLATE)

    # Punch transparent viewport hole cleanly below the 38px browser chrome bar
    alpha = canvas.getchannel("A")
    ImageDraw.Draw(alpha).rectangle([box_x, box_y, box_x + box_w, box_y + box_h], fill=0)
    canvas.putalpha(alpha)

    # Bottom crisp gold separator & dark caption stage
    draw = ImageDraw.Draw(canvas)
    draw.line([(box_x, box_y), (box_x + box_w, box_y)], fill=(*AMBER, 160), width=2)
    draw.rectangle([0, box_y + box_h + 12, w, h], fill=(5, 18, 34, 245))

    canvas.save(out_png)
    return box_x, box_y, box_w, box_h


def build_cta_closer_9x16(lion_icon: Image.Image, out_png: Path) -> None:
    w, h = 1080, 1920
    c = make_vertical_gradient(w, h, (*NAVY_MID, 255), (*NAVY, 255))
    d = ImageDraw.Draw(c)
    av = make_circle_avatar(lion_icon, 210)
    d.ellipse([w // 2 - 114, 280, w // 2 + 114, 508], fill=(7, 26, 47, 255), outline=AMBER, width=6)
    c.alpha_composite(av, (w // 2 - 105, 289))

    f_ct = load_font(FONT_BOLD, 66)
    for idx, ln in enumerate(["FREE LIVE AI", "VISIBILITY AUDIT"]):
        lw = d.textbbox((0, 0), ln, font=f_ct)[2]
        d.text(((w - lw) // 2, 558 + idx * 80), ln, font=f_ct, fill=AMBER if idx == 1 else WHITE)

    f_cs = load_font(FONT_SEMI, 34)
    for idx, ln in enumerate(["Google Maps • ChatGPT • Core Web Vitals", "Month-to-Month Plans from $499/mo • Zero Lock-In"]):
        lw = d.textbbox((0, 0), ln, font=f_cs)[2]
        d.text(((w - lw) // 2, 752 + idx * 48), ln, font=f_cs, fill=SLATE)

    d.rounded_rectangle([84, 904, w - 84, 1020], radius=24, fill=ORANGE)
    f_u = load_font(FONT_BOLD, 42)
    ut = "LIONHEARTADVERTISING.COM"
    uw = d.textbbox((0, 0), ut, font=f_u)[2]
    d.text(((w - uw) // 2, 936), ut, font=f_u, fill=WHITE)

    f_ph = load_font(FONT_BOLD, 54)
    pt = "CALL: (732) 757-4841"
    pw = d.textbbox((0, 0), pt, font=f_ph)[2]
    d.text(((w - pw) // 2, 1072), pt, font=f_ph, fill=AMBER)

    f_lo = load_font(FONT_SEMI, 28)
    lt = "Atlantic Highlands, NJ HQ  •  Delray Beach, FL Hub"
    lw = d.textbbox((0, 0), lt, font=f_lo)[2]
    d.text(((w - lw) // 2, 1160), lt, font=f_lo, fill=SLATE)
    c.convert("RGB").save(out_png)


def build_cta_closer_16x9(lion_icon: Image.Image, out_png: Path) -> None:
    w, h = 1920, 1080
    c = make_vertical_gradient(w, h, (*NAVY_MID, 255), (*NAVY, 255))
    d = ImageDraw.Draw(c)
    av = make_circle_avatar(lion_icon, 210)
    d.ellipse([w // 2 - 114, 110, w // 2 + 114, 338], fill=(7, 26, 47, 255), outline=AMBER, width=6)
    c.alpha_composite(av, (w // 2 - 105, 119))

    f_ct = load_font(FONT_BOLD, 74)
    t1 = "FREE LIVE AI & CRM VISIBILITY AUDIT"
    lw = d.textbbox((0, 0), t1, font=f_ct)[2]
    d.text(((w - lw) // 2, 378), t1, font=f_ct, fill=WHITE)

    f_cs = load_font(FONT_SEMI, 34)
    s1 = "Google Maps • ChatGPT GEO • AI Employees • Month-to-Month from $499/mo"
    sw = d.textbbox((0, 0), s1, font=f_cs)[2]
    d.text(((w - sw) // 2, 482), s1, font=f_cs, fill=SLATE)

    d.rounded_rectangle([w // 2 - 420, 574, w // 2 + 420, 686], radius=24, fill=ORANGE)
    f_u = load_font(FONT_BOLD, 48)
    ut = "LIONHEARTADVERTISING.COM"
    uw = d.textbbox((0, 0), ut, font=f_u)[2]
    d.text(((w - uw) // 2, 603), ut, font=f_u, fill=WHITE)

    f_ph = load_font(FONT_BOLD, 56)
    pt = "CALL OR TEXT 24/7: (732) 757-4841"
    pw = d.textbbox((0, 0), pt, font=f_ph)[2]
    d.text(((w - pw) // 2, 730), pt, font=f_ph, fill=AMBER)

    f_lo = load_font(FONT_SEMI, 28)
    lt = "Atlantic Highlands, NJ HQ  •  Delray Beach, FL Hub  •  Est. 2009"
    lw = d.textbbox((0, 0), lt, font=f_lo)[2]
    d.text(((w - lw) // 2, 822), lt, font=f_lo, fill=SLATE)
    c.convert("RGB").save(out_png)


def fmt_ass_time(sec: float) -> str:
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    cs = min(99, int(round((sec - int(sec)) * 100)))
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


async def synth_voice_and_ass(text: str, audio_path: Path, ass_path: Path, is_16x9: bool) -> float:
    voices = [VOICE, "en-US-BrianMultilingualNeural", "en-US-GuyNeural"]
    words: list[tuple[float, float, str]] = []
    last_err: Exception | None = None
    for attempt in range(5):
        v = voices[min(attempt, len(voices) - 1)] if attempt >= 3 else VOICE
        words = []
        try:
            comm = edge_tts.Communicate(text, v, rate="+7%", boundary="WordBoundary")
            with open(audio_path, "wb") as f:
                async for chunk in comm.stream():
                    if chunk["type"] == "audio":
                        f.write(chunk["data"])
                    elif chunk["type"] == "WordBoundary":
                        st = chunk["offset"] / 10_000_000.0
                        du = chunk["duration"] / 10_000_000.0
                        words.append((st, st + du, chunk["text"]))
            if audio_path.exists() and audio_path.stat().st_size > 4000 and words:
                last_err = None
                break
            raise RuntimeError("Empty audio or word boundaries")
        except Exception as exc:
            last_err = exc
            wait_s = 2.0 * (attempt + 1)
            print(f"  [TTS retry {attempt + 1}/5 after {wait_s:.0f}s]: {type(exc).__name__}", flush=True)
            await asyncio.sleep(wait_s)
    if last_err is not None:
        raise last_err

    total_dur = words[-1][1] + 0.90

    max_words = 7 if is_16x9 else 3
    max_chars = 56 if is_16x9 else 22
    chunks = []
    i = 0
    while i < len(words):
        grp = []
        clen = 0
        while i < len(words) and len(grp) < max_words:
            w = words[i]
            nlen = clen + (1 if grp else 0) + len(w[2])
            if grp and nlen > max_chars:
                break
            grp.append(w)
            clen = nlen
            i += 1
            if w[2].endswith((".", "!", "?", ":")):
                break
        label = " ".join(x[2] for x in grp)
        chunks.append((grp[0][0], grp[-1][1], label if is_16x9 else label.upper()))

    if is_16x9:
        header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Segoe UI,46,&H00FFFFFF,&H003399DD,&H00071A2F,&H90000000,-1,0,0,0,100,100,0.5,0,1,4,2,2,120,120,28,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""
    else:
        header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Segoe UI,64,&H00FFFFFF,&H003399DD,&H00071A2F,&H90000000,-1,0,0,0,100,100,1,0,1,6,2,2,90,90,365,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""

    lines = [header]
    for idx, (st, en, cap) in enumerate(chunks):
        if idx + 1 < len(chunks):
            en = min(en + 0.10, chunks[idx + 1][0])
        safe = cap.replace("{", "(").replace("}", ")")
        lines.append(f"Dialogue: 0,{fmt_ass_time(st)},{fmt_ass_time(en)},Cap,,0,0,0,,{safe}")
    ass_path.write_text("\n".join(lines), encoding="utf-8")
    return total_dur


def load_capture_array(key: str, target_w: int, min_h: int) -> np.ndarray:
    im = Image.open(CAP_DIR / f"{key}.png").convert("RGB")
    if im.width != target_w:
        new_h = max(min_h, int(round(im.height * (target_w / im.width))))
        im = im.resize((target_w, new_h), Image.Resampling.LANCZOS)
    if im.height < min_h:
        pad = Image.new("RGB", (target_w, min_h), (250, 248, 244))
        pad.paste(im, (0, 0))
        im = pad
    return np.asarray(im, dtype=np.uint8)


def generate_scroll_video(segments: list[dict], box_w: int, box_h: int, duration: float, out_path: Path) -> None:
    """Pipe buttery-smooth 30fps eased scrolled webpage frames into a lossless-grade temp H.264 clip."""
    fps = 30
    total_frames = int(math.ceil((duration + 0.35) * fps))

    # Preload segment arrays & compute frame ranges
    loaded = []
    weights = [s["weight"] for s in segments]
    w_sum = sum(weights)
    cursor = 0
    for idx, seg in enumerate(segments):
        arr = load_capture_array(seg["capture"], box_w, box_h + 4)
        n_frames = total_frames - cursor if idx == len(segments) - 1 else int(round(total_frames * (seg["weight"] / w_sum)))
        loaded.append({
            "arr": arr,
            "max_y": arr.shape[0] - box_h,
            "waypoints": seg["waypoints"],
            "start_f": cursor,
            "end_f": cursor + n_frames,
        })
        cursor += n_frames

    xfade_frames = 15  # 0.50s smooth crossfade between multi-page segments

    cmd = [
        FFMPEG, "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-pix_fmt", "rgb24",
        "-s", f"{box_w}x{box_h}",
        "-r", str(fps),
        "-i", "pipe:0",
        "-c:v", "libx264", "-preset", "ultrafast", "-crf", "16", "-pix_fmt", "yuv420p",
        str(out_path),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    assert proc.stdin is not None

    try:
        for f in range(total_frames):
            # Identify active segment
            seg_idx = 0
            for idx, item in enumerate(loaded):
                if f < item["end_f"] or idx == len(loaded) - 1:
                    seg_idx = idx
                    break
            cur = loaded[seg_idx]
            seg_len = max(1, cur["end_f"] - cur["start_f"] - 1)
            prog = (f - cur["start_f"]) / seg_len
            y = eval_waypoints(prog, cur["waypoints"], cur["max_y"])
            frame = cur["arr"][y : y + box_h, :box_w].copy()

            # Smooth crossfade into next segment during final 0.5s of current segment
            if seg_idx + 1 < len(loaded):
                rem = cur["end_f"] - f
                if 0 < rem <= xfade_frames:
                    nxt = loaded[seg_idx + 1]
                    ny = eval_waypoints(0.0, nxt["waypoints"], nxt["max_y"])
                    nxt_frame = nxt["arr"][ny : ny + box_h, :box_w]
                    alpha = smoothstep(1.0 - (rem / xfade_frames))
                    frame = (frame.astype(np.float32) * (1.0 - alpha) + nxt_frame.astype(np.float32) * alpha).astype(np.uint8)

            # Subtle 5px Lion Heart Gold reading progress bar along top edge of viewport
            overall_prog = min(1.0, f / max(1, total_frames - 1))
            bar_w = max(1, int(round(box_w * overall_prog)))
            frame[0:5, :bar_w, 0] = AMBER[0]
            frame[0:5, :bar_w, 1] = AMBER[1]
            frame[0:5, :bar_w, 2] = AMBER[2]

            proc.stdin.write(frame.tobytes())
        proc.stdin.close()
        stderr = proc.stderr.read().decode("utf-8", errors="ignore") if proc.stderr else ""
        ret = proc.wait()
        if ret != 0:
            raise RuntimeError(f"Scroll pipe FFmpeg failed ({ret}): {stderr[-500:]}")
    finally:
        if proc.poll() is None:
            proc.kill()


def render_sprint_b_video(cfg: dict, lion_icon: Image.Image) -> dict:
    is_16x9 = cfg["format"] == "16x9"
    out_w, out_h = (1920, 1080) if is_16x9 else (1080, 1920)
    out_mp4 = OUT_DIR / f"{cfg['slug']}.mp4"
    out_thumb = THUMB_DIR / f"{cfg['slug']}-thumb.jpg"

    render_youtube_thumbnail(ROOT / "public" / cfg["thumbImage"].lstrip("/"), cfg["thumbHook"], cfg["badge"], out_thumb)

    with tempfile.TemporaryDirectory() as td:
        tdir = Path(td)
        audio_mp3 = tdir / "voice.mp3"
        ass_file = tdir / "captions.ass"
        frame_png = tdir / "frame.png"
        cta_png = tdir / "cta.png"
        scroll_mp4 = tdir / "scroll.mp4"

        total_dur = asyncio.run(synth_voice_and_ass(cfg["narration"], audio_mp3, ass_file, is_16x9))
        if is_16x9:
            box_x, box_y, box_w, box_h = build_frame_overlay_16x9(cfg, lion_icon, frame_png)
            build_cta_closer_16x9(lion_icon, cta_png)
            cta_dur = 7.2
        else:
            box_x, box_y, box_w, box_h = build_frame_overlay_9x16(cfg, lion_icon, frame_png)
            build_cta_closer_9x16(lion_icon, cta_png)
            cta_dur = 6.2

        fade = 0.35
        screen_dur = max(14.0, total_dur - cta_dur + fade + 0.30)
        cta_frames = int(round((cta_dur + 0.6) * 30))

        generate_scroll_video(cfg["segments"], box_w, box_h, screen_dur, scroll_mp4)

        ass_esc = str(ass_file.resolve()).replace("\\", "/").replace(":", "\\:")

        fc = [
            f"color=c=#071a2f:s={out_w}x{out_h}:r=30:d={screen_dur:.3f}[base]",
            f"[0:v]trim=duration={screen_dur:.3f},setpts=PTS-STARTPTS[scr]",
            f"[base][scr]overlay={box_x}:{box_y}:shortest=1[comp1]",
            "[1:v]format=rgba[frm]",
            f"[comp1][frm]overlay=0:0:eof_action=repeat,trim=duration={screen_dur:.3f},setpts=PTS-STARTPTS,format=yuv420p[s0]",
            (
                f"[2:v]scale={out_w}:{out_h},zoompan=z='min(zoom+0.0004,1.04)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
                f"d={cta_frames}:s={out_w}x{out_h}:fps=30,format=yuv420p,setpts=PTS-STARTPTS[s1]"
            ),
            f"[s0][s1]xfade=transition=fade:duration={fade:.2f}:offset={screen_dur - fade:.3f}[vcat]",
            f"[vcat]ass='{ass_esc}',format=yuv420p[vout]",
            (
                f"aevalsrc=exprs='0.030*sin(2*PI*110*t)*(0.75+0.25*sin(2*PI*0.18*t))"
                f"+0.018*sin(2*PI*164.81*t)*(0.75+0.25*cos(2*PI*0.13*t))"
                f"+0.010*sin(2*PI*220*t)':s=48000:d={total_dur + 1.0:.2f},"
                f"lowpass=f=280,afade=t=in:st=0:d=1.2,afade=t=out:st={max(1.0, total_dur - 1.4):.2f}:d=1.5,volume=0.35[bed]"
            ),
            "[3:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.0[vo]",
            "[vo][bed]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-14:TP=-1.5:LRA=11[aout]",
        ]

        cmd = [
            FFMPEG, "-y",
            "-i", str(scroll_mp4),
            "-i", str(frame_png),
            "-i", str(cta_png),
            "-i", str(audio_mp3),
            "-filter_complex", ";".join(fc),
            "-map", "[vout]", "-map", "[aout]",
            "-c:v", "libx264", "-preset", "fast", "-crf", "21", "-pix_fmt", "yuv420p", "-r", "30",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-t", f"{total_dur + 0.25:.2f}",
            "-movflags", "+faststart",
            str(out_mp4),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0:
            raise RuntimeError(f"FFmpeg composite failed on Day {cfg['day']}:\n{res.stderr[-1200:]}")

    return {
        "day": cfg["day"],
        "format": cfg["format"],
        "slug": cfg["slug"],
        "video": str(out_mp4),
        "thumb": str(out_thumb),
        "duration_s": round(total_dur, 1),
        "size_mb": round(out_mp4.stat().st_size / (1024 * 1024), 2),
    }


def main() -> None:
    lion_icon = Image.open(LION_ICON_PATH).convert("RGBA")
    results = []
    for cfg in SPRINT_B_VIDEOS:
        t0 = time.time()
        print(f"[BUILD] Day {cfg['day']} ({cfg['format']}) -> {cfg['slug']} ...", flush=True)
        info = render_sprint_b_video(cfg, lion_icon)
        info["render_s"] = round(time.time() - t0, 1)
        results.append(info)
        print(
            f"   -> {info['size_mb']:.2f} MB | {info['duration_s']:.1f}s | rendered in {info['render_s']:.1f}s",
            flush=True,
        )
        time.sleep(1.5)  # courteous spacing for edge_tts WebSocket

    manifest_path = OUT_DIR / "week3-sprint-b-manifest.json"
    manifest_path.write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(f"\n[DONE] Built all {len(results)} Sprint B videos & thumbnails -> {manifest_path}", flush=True)


if __name__ == "__main__":
    main()
