#!/usr/bin/env python3
"""
Lion Heart Advertising — Automated Week 1 Narrated & Captioned YouTube Shorts Factory (1080x1920, 9:16)
Generates 7 broadcast-ready vertical Shorts (Days 1-7) with:
  1. Neural voiceover narration (edge-tts en-US-AndrewMultilingualNeural) + exact word-level caption timing
  2. 4 custom branded visual scenes per Short (Hook Photo Card -> Big Stat Card -> Numbered Blueprint -> CTA Closer)
  3. Subtle Ken Burns zoom motion + burned-in mobile-safe bold captions (above Shorts bottom UI)
  4. Broadcast -14 LUFS loudness-normalized AAC audio + H.264 30fps MP4 (+faststart)
  5. Matching 1280x720 high-CTR YouTube thumbnails
"""

from __future__ import annotations

import asyncio
import json
import subprocess
import tempfile
from pathlib import Path

import edge_tts
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont, ImageOps

from chop_raw_video import render_youtube_thumbnail

ROOT = Path(__file__).resolve().parents[2]
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
OUT_SHORTS = ROOT / "social-optimization" / "video-factory" / "rendered-shorts"
OUT_THUMBS = ROOT / "social-optimization" / "video-factory" / "thumbnails"
OUT_SHORTS.mkdir(parents=True, exist_ok=True)
OUT_THUMBS.mkdir(parents=True, exist_ok=True)

W, H = 1080, 1920
NAVY = (7, 26, 47)
NAVY_MID = (11, 54, 85)
BLUE = (5, 4, 170)
AMBER = (221, 153, 51)
ORANGE = (236, 120, 52)
WHITE = (255, 255, 255)
SLATE = (209, 221, 235)

FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_SEMI = r"C:\Windows\Fonts\seguisb.ttf"
LION_ICON_PATH = ROOT / "public" / "assets" / "lion-icon.png"

VOICE = "en-US-AndrewMultilingualNeural"

WEEK1_SHORTS = [
    {
        "day": 1,
        "slug": "day-01-missed-calls-100k-ai-voice",
        "image": "/images/blog/why-missed-calls-cost-local-businesses-thousands-ai-voice.jpg",
        "badge": "24/7 AI VOICE RESCUE",
        "thumbHook": "$100K LOST TO VOICEMAIL",
        "scene1Headline": "STOP LOSING $100K/YR TO VOICEMAIL",
        "scene2Eyebrow": "THE SILENT VOICEMAIL MATH",
        "scene2Stat": "$124,800 / YR",
        "scene2Sub": "Just 4 missed calls a week at $600 average job value handed straight to competitors.",
        "scene3Eyebrow": "THE $499/MO FIX (LIVE IN 5 DAYS)",
        "scene3Bullets": [
            "24/7 Bilingual English & Spanish AI Voice answers on ring two",
            "Under-60-second missed-call SMS text-back rescues busy lines",
            "Works on your existing business phone number",
            "Month-to-month flexibility — zero lock-in contracts",
        ],
        "narration": (
            "Every time your business phone rings four times and hits voicemail, you are paying Google Ads to hand a hot buyer to your competitor. "
            "Over sixty percent of first-time callers will not leave a message. They tap the next listing on Google Maps. "
            "Do the quick math. Just four missed inquiries a week at a six hundred dollar average job equals over one hundred twenty-four thousand dollars a year lost. "
            "Here is the fix. Plug in a twenty-four-seven bilingual English and Spanish AI voice receptionist with under-sixty-second missed-call text-back. "
            "It answers on ring two, qualifies the job, and runs right on your existing phone number for four hundred ninety-nine dollars a month with zero lock-in. "
            "Run your free missed-call audit today at Lion Heart Advertising dot com, or call 732-757-4841."
        ),
    },
    {
        "day": 2,
        "slug": "day-02-rank-in-chatgpt-ai-overviews",
        "image": "/images/blog/how-to-rank-in-chatgpt-perplexity-google-ai-overviews-nj.jpg",
        "badge": "AEO & GEO 2026",
        "thumbHook": "RANK #1 IN CHATGPT",
        "scene1Headline": "HOW TO RANK IN CHATGPT & AI OVERVIEWS",
        "scene2Eyebrow": "THE 2026 SEARCH SHIFT",
        "scene2Stat": "40%+ ZERO-CLICK",
        "scene2Sub": "Buyers now ask ChatGPT, Perplexity & Google AI Overviews who to hire before clicking blue links.",
        "scene3Eyebrow": "4 SIGNALS THAT WIN AI CITATIONS",
        "scene3Bullets": [
            "Connected Schema.org JSON-LD @graph (LocalBusiness + GeoCircle)",
            "100%-parity /llms.txt directory with verified pricing & towns",
            "Fast server-rendered Next.js HTML with 15%+ text-to-HTML ratio",
            "Consistent NAP & sameAs entity links across GBP, PR & social",
        ],
        "narration": (
            "Open ChatGPT right now and ask who the best company in your industry is near your town. "
            "If your competitor gets named and you do not, traditional blue-link SEO alone will not save you in 2026. "
            "AI answer engines like ChatGPT, Perplexity, and Google AI Overviews verify four concrete technical signals before citing a local brand. "
            "First, connected JSON-LD entity schema linking your business, service radius, and offers. "
            "Second, a clean llms dot txt file with verified pricing and territory facts. "
            "Third, fast server-rendered pages with crisp text-to-HTML ratios. "
            "And fourth, consistent NAP and social citations across the web. "
            "Test what AI engines see on your domain free right now at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 3,
        "slug": "day-03-nextjs-vs-wordpress-seo-speed",
        "image": "/images/blog/nextjs-vs-wordpress-core-web-vitals-text-to-html-ratio.jpg",
        "badge": "CORE WEB VITALS",
        "thumbHook": "NEXT.JS VS WORDPRESS",
        "scene1Headline": "NEXT.JS VS WORDPRESS FOR SEO IN 2026",
        "scene2Eyebrow": "MOBILE SPEED BENCHMARK",
        "scene2Stat": "100/100 VS 40/100",
        "scene2Sub": "Bloated WordPress builders wrap 300 words inside 18,000 lines of slow code — losing half of mobile leads.",
        "scene3Eyebrow": "WHY CLEAN NEXT.JS WINS",
        "scene3Bullets": [
            "Sub-second mobile Core Web Vitals (98-100/100 PageSpeed)",
            "15%+ semantic text-to-HTML ratio built for Google & AI crawlers",
            "Zero plugin crashes, PHP hacks, or maintenance retainers",
            "100% client ownership of domain and custom codebase",
        ],
        "narration": (
            "Your WordPress page builder is probably wrapping three hundred words of copy inside eighteen thousand lines of bloated code, and Google hates it. "
            "Most local agency WordPress sites run thirty plus plugins, score under fifty on mobile speed, and ship a tiny four percent text-to-HTML ratio. "
            "Now compare clean Next.js architecture. "
            "Ninety-eight to one hundred mobile Core Web Vitals out of the box. "
            "Zero plugin update crashes or security holes. "
            "Over fifteen percent clean semantic text-to-HTML ratio that Google and ChatGPT parse effortlessly. "
            "And you own one hundred percent of your domain and codebase. "
            "Check your real speed and AI visibility score free today at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 4,
        "slug": "day-04-20-mile-google-map-pack-seo",
        "image": "/images/blog/local-seo-google-map-pack-20-mile-monmouth-county.jpg",
        "badge": "LOCAL MAP PACK SEO",
        "thumbHook": "OWN A 20-MILE MAP PACK",
        "scene1Headline": "EXPAND YOUR GOOGLE MAP PACK TO 20 MILES",
        "scene2Eyebrow": "THE 2-MILE BULLSEYE TRAP",
        "scene2Stat": "2 MILES → 20 MILES",
        "scene2Sub": "Most local companies rank #1 on their own block and vanish two towns over where the big jobs live.",
        "scene3Eyebrow": "4-PART TERRITORY EXPANSION SYSTEM",
        "scene3Bullets": [
            "Authentic hyper-local town hubs (real corridors & ZIPs, zero spam)",
            "Suspension-safe GBP categories + 10 structured GBP Products",
            "Geo-EXIF authentic job photography + steady 5-star reviews",
            "GeoCircle JSON-LD declaring your exact 32,187-meter radius",
        ],
        "narration": (
            "If you rank number one in your own ZIP code on Google Maps but completely vanish three miles away, you are stuck in the proximity trap. "
            "Google Maps defaults to tight proximity unless your site and Google Business Profile prove unmistakable authority across neighboring towns. "
            "Here are the four levers that expand your Map Pack to a full twenty-mile radius. "
            "One: real neighborhood hubs citing local corridors and ZIP codes, never thin copy-paste spam. "
            "Two: complete primary and secondary GBP categories plus structured Products. "
            "Three: geo-tagged job photography paired with weekly five-star review velocity. "
            "Four: GeoCircle JSON-LD schema confirming your service radius. "
            "Get our full twenty-mile Map Pack blueprint at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 5,
        "slug": "day-05-60-second-missed-call-text-back",
        "image": "/images/blog/bilingual-ai-receptionist-60-second-missed-call-text-back.jpg",
        "badge": "SPEED-TO-LEAD",
        "thumbHook": "TEXT BACK IN 60 SECS",
        "scene1Headline": "60-SECOND MISSED-CALL TEXT-BACK + BILINGUAL AI",
        "scene2Eyebrow": "FIRST RESPONDER WINS",
        "scene2Stat": "70%+ HIRE FIRST",
        "scene2Sub": "Waiting 15 minutes to call a local lead back means they already booked your fastest competitor.",
        "scene3Eyebrow": "2-LAYER LEAD SHIELD ($499/MO)",
        "scene3Bullets": [
            "Layer 1: 24/7 English & Spanish AI Voice answers on ring two",
            "Layer 2: Instant <60s SMS texts back if lines spike or caller drops",
            "Stops prospects from dialing the next Google Map Pack listing",
            "Live in 5 business days on your existing phone number",
        ],
        "narration": (
            "If you wait fifteen minutes to return a missed call, that lead has already booked your competitor. "
            "Over seventy percent of urgent local buyers hire the very first company that responds. "
            "That is why top New Jersey and South Florida operators deploy a two-layer lead shield. "
            "Layer one: a twenty-four-seven bilingual English and Spanish AI voice receptionist answers live on ring two with zero hold queues. "
            "Layer two: if a caller hangs up early or lines spike, an automatic under-sixty-second SMS immediately starts the booking conversation and stops them from calling anyone else. "
            "Launch it on your current phone number in five days for four hundred ninety-nine dollars a month at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 6,
        "slug": "day-06-llms-txt-json-ld-schema-blueprint",
        "image": "/images/blog/llms-txt-json-ld-schema-markup-local-business-nj.jpg",
        "badge": "TECHNICAL AIO",
        "thumbHook": "LLMS.TXT + JSON-LD",
        "scene1Headline": "LLMS.TXT & CONNECTED JSON-LD SCHEMA",
        "scene2Eyebrow": "THE MISSING 3RD FILE",
        "scene2Stat": "95% MISSING IT",
        "scene2Sub": "Almost every local site has robots.txt and sitemap.xml — but zero /llms.txt for ChatGPT & Perplexity.",
        "scene3Eyebrow": "ZERO-HALLUCINATION AI BLUEPRINT",
        "scene3Bullets": [
            "Publish /llms.txt with exact NAP, services, pricing & service areas",
            "Connect one unified Schema.org @graph (never plugin fragments)",
            "Link LocalBusiness + GeoCircle + Service + FAQPage + sameAs",
            "Keep 100% parity across site, GBP, press & social hubs",
        ],
        "narration": (
            "You already know robots dot txt and sitemap dot xml. But in 2026, there is a third file that tells ChatGPT, Perplexity, and Gemini exactly why to recommend your business. "
            "It is called llms dot txt, and ninety-five percent of local websites are missing it completely. "
            "Large language models hate parsing bloated marketing fluff. "
            "Publishing a clean llms dot txt directory paired with one connected Schema dot org JSON-LD graph gives AI engines verified facts: your exact address, twenty-mile service territory, transparent pricing, and official sameAs profiles. "
            "Copy our exact technical AIO blueprint today at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 7,
        "slug": "day-07-why-5000-agency-retainers-are-dead",
        "image": "/images/heroes/about-lion-heart-advertising-atlantic-highlands-hq-hero.jpg",
        "badge": "TRANSPARENT ROI",
        "thumbHook": "$5K RETAINERS ARE DEAD",
        "scene1Headline": "WHY $5,000/MO AGENCY RETAINERS ARE DYING",
        "scene2Eyebrow": "LEGACY RETAINER BLOAT",
        "scene2Stat": "$499–$995 / MO",
        "scene2Sub": "Replace $5,000/mo 12-month lock-in contracts with automated AI search & 24/7 call capture.",
        "scene3Eyebrow": "THE LION HEART STANDARD (EST. 2009)",
        "scene3Bullets": [
            "100% automated technical stack (Next.js, JSON-LD, llms.txt, AI Voice)",
            "Transparent month-to-month plans — zero lock-in contracts",
            "100% client ownership of domain, website code & lead data",
            "17+ years of NJ & FL direct-response ROI accountability",
        ],
        "narration": (
            "If a local marketing agency is locking you into a five thousand dollar a month contract just to babysit a slow WordPress site and email vanity PDFs, you are overpaying. "
            "After seventeen years in business across New Jersey and Florida, we tore up the bloated retainer model for good. "
            "When you automate the repetitive technical stack inside Next.js, connected schema, llms dot txt, and twenty-four-seven bilingual AI voice pickup, you get faster rankings and more booked calls for four hundred ninety-nine to nine hundred ninety-five dollars a month. "
            "Month-to-month, zero lock-in, and one hundred percent ownership of everything we build. "
            "Book a straight-talking fifteen-minute audit at Lion Heart Advertising dot com or call 732-757-4841."
        ),
    },
]


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def wrap_lines(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_w: int) -> list[str]:
    words = text.split()
    lines, cur = [], ""
    for w in words:
        cand = f"{cur} {w}".strip()
        if draw.textbbox((0, 0), cand, font=font)[2] <= max_w or not cur:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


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


def draw_brand_header(canvas: Image.Image, lion_icon: Image.Image, badge: str) -> None:
    draw = ImageDraw.Draw(canvas)
    px, py = 54, 110
    draw.rounded_rectangle([px, py, px + 530, py + 76], radius=38, fill=(7, 26, 47, 225), outline=(*AMBER, 210), width=2)
    canvas.alpha_composite(make_circle_avatar(lion_icon, 58), (px + 11, py + 9))
    draw.text((px + 84, py + 14), "LION HEART ADVERTISING", font=load_font(FONT_BOLD, 25), fill=WHITE)
    draw.text((px + 84, py + 45), "NJ HQ & DELRAY BEACH FL • EST. 2009", font=load_font(FONT_SEMI, 16), fill=AMBER)

    f_b = load_font(FONT_BOLD, 22)
    bw = draw.textbbox((0, 0), badge, font=f_b)[2] + 44
    draw.rounded_rectangle([W - 54 - bw, py + 12, W - 54, py + 64], radius=26, fill=(*ORANGE, 245))
    draw.text((W - 54 - bw + 22, py + 23), badge, font=f_b, fill=WHITE)


def build_scenes(cfg: dict, lion_icon: Image.Image, work_dir: Path) -> list[Path]:
    src_img = Image.open(ROOT / "public" / cfg["image"].lstrip("/")).convert("RGB")
    paths = []

    # Scene 1: High-Impact Hook Photo Card
    c1 = Image.new("RGBA", (W, H), (*NAVY, 255))
    photo = ImageOps.fit(src_img, (W, 1120), method=Image.Resampling.LANCZOS, centering=(0.5, 0.4)).convert("RGBA")
    c1.paste(photo, (0, 0))
    c1.alpha_composite(make_vertical_gradient(W, 280, (*NAVY, 220), (*NAVY, 0)), (0, 0))
    c1.alpha_composite(make_vertical_gradient(W, 440, (*NAVY, 0), (*NAVY, 255)), (0, 1120 - 440))
    c1.alpha_composite(make_vertical_gradient(W, H - 1120, (*NAVY, 255), (*NAVY_MID, 255)), (0, 1120))
    draw_brand_header(c1, lion_icon, cfg["badge"])
    d1 = ImageDraw.Draw(c1)
    d1.rectangle([72, 860, 210, 869], fill=AMBER)
    f_h1 = load_font(FONT_BOLD, 82)
    lines = wrap_lines(d1, cfg["scene1Headline"], f_h1, W - 144)
    y = 895
    for idx, ln in enumerate(lines[:4]):
        fill = AMBER if idx == len(lines) - 1 else WHITE
        d1.text((75, y + 4), ln, font=f_h1, fill=(0, 0, 0, 170))
        d1.text((72, y), ln, font=f_h1, fill=fill)
        y += 96
    p1 = work_dir / "scene1.png"
    c1.convert("RGB").save(p1)
    paths.append(p1)

    # Scene 2: Giant Proof / Stat Card over subtle dimmed photo backdrop
    c2 = ImageOps.fit(src_img, (W, H), method=Image.Resampling.LANCZOS).convert("RGBA")
    c2.alpha_composite(Image.new("RGBA", (W, H), (7, 26, 47, 228)))
    draw_brand_header(c2, lion_icon, cfg["badge"])
    d2 = ImageDraw.Draw(c2)
    # Centered editorial data card
    d2.rounded_rectangle([64, 420, W - 64, 1210], radius=34, fill=(11, 54, 85, 225), outline=(*AMBER, 170), width=3)
    f_eye = load_font(FONT_BOLD, 30)
    ew = d2.textbbox((0, 0), cfg["scene2Eyebrow"], font=f_eye)[2]
    d2.text(((W - ew) // 2, 485), cfg["scene2Eyebrow"], font=f_eye, fill=AMBER)
    d2.rectangle([W // 2 - 80, 540, W // 2 + 80, 547], fill=ORANGE)

    # Big stat
    stat_txt = cfg["scene2Stat"]
    for sz in (118, 102, 88, 76):
        f_stat = load_font(FONT_BOLD, sz)
        sw = d2.textbbox((0, 0), stat_txt, font=f_stat)[2]
        if sw <= W - 180:
            break
    d2.text(((W - sw) // 2 + 3, 608), stat_txt, font=f_stat, fill=(0, 0, 0, 160))
    d2.text(((W - sw) // 2, 604), stat_txt, font=f_stat, fill=WHITE)

    f_sub = load_font(FONT_SEMI, 40)
    slines = wrap_lines(d2, cfg["scene2Sub"], f_sub, W - 210)
    sy = 805
    for sl in slines[:4]:
        slw = d2.textbbox((0, 0), sl, font=f_sub)[2]
        d2.text(((W - slw) // 2, sy), sl, font=f_sub, fill=SLATE)
        sy += 56
    p2 = work_dir / "scene2.png"
    c2.convert("RGB").save(p2)
    paths.append(p2)

    # Scene 3: Numbered Blueprint Checklist Card
    c3 = make_vertical_gradient(W, H, (*NAVY, 255), (*NAVY_MID, 255))
    draw_brand_header(c3, lion_icon, cfg["badge"])
    d3 = ImageDraw.Draw(c3)
    d3.rounded_rectangle([64, 300, W - 64, 372], radius=14, fill=(*BLUE, 235))
    f_e3 = load_font(FONT_BOLD, 30)
    e3w = d3.textbbox((0, 0), cfg["scene3Eyebrow"], font=f_e3)[2]
    d3.text(((W - e3w) // 2, 316), cfg["scene3Eyebrow"], font=f_e3, fill=WHITE)

    by = 420
    f_num = load_font(FONT_BOLD, 34)
    f_bul = load_font(FONT_BOLD, 35)
    for i, bul in enumerate(cfg["scene3Bullets"], 1):
        blines = wrap_lines(d3, bul, f_bul, W - 260)
        card_h = max(124, 48 + len(blines) * 46)
        d3.rounded_rectangle([64, by, W - 64, by + card_h], radius=22, fill=(7, 26, 47, 225), outline=(221, 153, 51, 120), width=2)
        d3.rounded_rectangle([88, by + 28, 156, by + 96], radius=16, fill=ORANGE)
        nw = d3.textbbox((0, 0), f"0{i}", font=f_num)[2]
        d3.text((88 + (68 - nw) // 2, by + 40), f"0{i}", font=f_num, fill=WHITE)
        ty = by + 26
        for bl in blines[:3]:
            d3.text((180, ty), bl, font=f_bul, fill=WHITE)
            ty += 46
        by += card_h + 24
    p3 = work_dir / "scene3.png"
    c3.convert("RGB").save(p3)
    paths.append(p3)

    # Scene 4: High-Converting CTA Closer
    c4 = make_vertical_gradient(W, H, (*NAVY_MID, 255), (*NAVY, 255))
    d4 = ImageDraw.Draw(c4)
    # Centered large circular lion emblem
    av = make_circle_avatar(lion_icon, 210)
    d4.ellipse([W // 2 - 114, 290, W // 2 + 114, 518], fill=(7, 26, 47, 255), outline=AMBER, width=6)
    c4.alpha_composite(av, (W // 2 - 105, 299))

    f_c_title = load_font(FONT_BOLD, 66)
    for idx, ln in enumerate(["FREE LIVE AI", "VISIBILITY AUDIT"]):
        lw = d4.textbbox((0, 0), ln, font=f_c_title)[2]
        d4.text(((W - lw) // 2, 570 + idx * 80), ln, font=f_c_title, fill=AMBER if idx == 1 else WHITE)

    f_c_sub = load_font(FONT_SEMI, 34)
    for idx, ln in enumerate(["Google Maps • ChatGPT • Core Web Vitals", "Month-to-Month Plans from $499/mo • Zero Lock-In"]):
        lw = d4.textbbox((0, 0), ln, font=f_c_sub)[2]
        d4.text(((W - lw) // 2, 765 + idx * 50), ln, font=f_c_sub, fill=SLATE)

    # Giant Orange URL Button
    d4.rounded_rectangle([84, 920, W - 84, 1036], radius=24, fill=ORANGE)
    f_url = load_font(FONT_BOLD, 42)
    utxt = "LIONHEARTADVERTISING.COM"
    uw = d4.textbbox((0, 0), utxt, font=f_url)[2]
    d4.text(((W - uw) // 2, 952), utxt, font=f_url, fill=WHITE)

    f_ph = load_font(FONT_BOLD, 54)
    ptxt = "CALL: (732) 757-4841"
    pw = d4.textbbox((0, 0), ptxt, font=f_ph)[2]
    d4.text(((W - pw) // 2, 1088), ptxt, font=f_ph, fill=AMBER)

    f_loc = load_font(FONT_SEMI, 28)
    ltxt = "Atlantic Highlands, NJ HQ  •  Delray Beach, FL Hub"
    lw = d4.textbbox((0, 0), ltxt, font=f_loc)[2]
    d4.text(((W - lw) // 2, 1178), ltxt, font=f_loc, fill=SLATE)

    p4 = work_dir / "scene4.png"
    c4.convert("RGB").save(p4)
    paths.append(p4)
    return paths


def fmt_ass_time(sec: float) -> str:
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    cs = int(round((sec - int(sec)) * 100))
    if cs >= 100:
        cs = 99
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


async def synth_voice_and_ass(text: str, audio_path: Path, ass_path: Path) -> float:
    voices = [VOICE, "en-US-BrianMultilingualNeural", "en-US-GuyNeural"]
    words: list[tuple[float, float, str]] = []
    last_err: Exception | None = None
    for attempt in range(5):
        v = voices[min(attempt, len(voices) - 1)] if attempt >= 3 else VOICE
        words = []
        try:
            comm = edge_tts.Communicate(text, v, rate="+6%", boundary="WordBoundary")
            with open(audio_path, "wb") as f:
                async for chunk in comm.stream():
                    if chunk["type"] == "audio":
                        f.write(chunk["data"])
                    elif chunk["type"] == "WordBoundary":
                        start = chunk["offset"] / 10_000_000.0
                        dur = chunk["duration"] / 10_000_000.0
                        words.append((start, start + dur, chunk["text"]))
            if audio_path.exists() and audio_path.stat().st_size > 4000 and words:
                last_err = None
                break
            raise RuntimeError("Empty audio or missing word boundaries from edge-tts")
        except Exception as exc:
            last_err = exc
            wait_s = 2.0 * (attempt + 1)
            print(f"  [TTS retry {attempt + 1}/5 after {wait_s:.0f}s]: {type(exc).__name__}", flush=True)
            await asyncio.sleep(wait_s)
    if last_err is not None:
        raise last_err

    total_dur = (words[-1][1] + 0.8) if words else 35.0

    # Group into crisp 2-3 word (<=22 char) kinetic caption chunks in mobile safe zone (MarginV=380 above Shorts UI)
    chunks: list[tuple[float, float, str]] = []
    i = 0
    while i < len(words):
        grp = []
        char_len = 0
        while i < len(words) and len(grp) < 3:
            w_item = words[i]
            w_txt = w_item[2]
            next_len = char_len + (1 if grp else 0) + len(w_txt)
            if grp and next_len > 22:
                break
            grp.append(w_item)
            char_len = next_len
            i += 1
            if w_txt.endswith((".", "!", "?", ":")):
                break
        st = grp[0][0]
        en = grp[-1][1]
        caption = " ".join(w[2] for w in grp).upper()
        chunks.append((st, en, caption))

    ass_header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: ShortCap,Segoe UI,64,&H00FFFFFF,&H003399DD,&H00071A2F,&H90000000,-1,0,0,0,100,100,1,0,1,6,2,2,90,90,380,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines = [ass_header]
    for idx, (st, en, cap) in enumerate(chunks):
        # Prevent overlap with next chunk
        if idx + 1 < len(chunks):
            en = min(en + 0.12, chunks[idx + 1][0])
        safe_cap = cap.replace("{", "(").replace("}", ")")
        lines.append(f"Dialogue: 0,{fmt_ass_time(st)},{fmt_ass_time(en)},ShortCap,,0,0,0,,{safe_cap}")
    ass_path.write_text("\n".join(lines), encoding="utf-8")
    return total_dur


def render_short(cfg: dict, lion_icon: Image.Image) -> tuple[Path, Path, float]:
    out_mp4 = OUT_SHORTS / f"{cfg['slug']}.mp4"
    out_thumb = OUT_THUMBS / f"{cfg['slug']}-thumb.jpg"

    # Also render matching 1280x720 YouTube thumbnail
    render_youtube_thumbnail(ROOT / "public" / cfg["image"].lstrip("/"), cfg["thumbHook"], cfg["badge"], out_thumb)

    with tempfile.TemporaryDirectory() as td:
        tdir = Path(td)
        audio_mp3 = tdir / "voice.mp3"
        ass_file = tdir / "captions.ass"
        total_dur = asyncio.run(synth_voice_and_ass(cfg["narration"], audio_mp3, ass_file))
        scenes = build_scenes(cfg, lion_icon, tdir)

        # Scene timing split: Hook (16%), Big Stat (24%), Checklist (40%), CTA Closer (20%)
        durs = [total_dur * 0.16, total_dur * 0.24, total_dur * 0.40, total_dur * 0.20 + 0.4]
        ass_esc = str(ass_file.resolve()).replace("\\", "/").replace(":", "\\:")

        # Build smooth Ken Burns zoompan filter per scene + concat + burn ASS captions + loudnorm audio
        fc_parts = []
        for idx, dur in enumerate(durs):
            frames = max(30, int(round(dur * 30)))
            # Gentle zoom-in on scenes 0 & 1, crisp hold + micro-zoom on scenes 2 & 3
            z_expr = "min(zoom+0.0008,1.08)" if idx < 2 else "min(zoom+0.0003,1.03)"
            fc_parts.append(
                f"[{idx}:v]scale=1080:1920,zoompan=z='{z_expr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s=1080x1920:fps=30,format=yuv420p[v{idx}]"
            )
        fc_parts.append(f"[v0][v1][v2][v3]concat=n=4:v=1:a=0[vcat]")
        fc_parts.append(f"[vcat]ass='{ass_esc}'[vout]")

        cmd = [FFMPEG, "-y"]
        for sp in scenes:
            # Single still image input (NO -loop 1): zoompan emits exactly `d` frames per scene cleanly!
            cmd.extend(["-i", str(sp)])
        cmd.extend(["-i", str(audio_mp3)])
        cmd.extend([
            "-filter_complex", ";".join(fc_parts),
            "-map", "[vout]", "-map", "4:a",
            "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
            "-c:v", "libx264", "-preset", "fast", "-crf", "21", "-pix_fmt", "yuv420p", "-r", "30",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-shortest", "-movflags", "+faststart",
            str(out_mp4),
        ])
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0:
            raise RuntimeError(f"FFmpeg error on Day {cfg['day']}:\n{res.stderr[-2000:]}")

    return out_mp4, out_thumb, total_dur


def main():
    import time
    lion_icon = Image.open(LION_ICON_PATH).convert("RGBA")
    manifest = []
    for idx, cfg in enumerate(WEEK1_SHORTS):
        if idx > 0:
            time.sleep(1.5)
        mp4, thumb, dur = render_short(cfg, lion_icon)
        sz = mp4.stat().st_size
        print(f"Day {cfg['day']:02d} Short OK: {mp4.name} | {dur:.1f}s | {sz/1024/1024:.2f} MB", flush=True)
        manifest.append({
            "day": cfg["day"],
            "slug": cfg["slug"],
            "mp4": str(mp4),
            "thumb": str(thumb),
            "durationSec": round(dur, 1),
            "bytes": sz,
        })
    (OUT_SHORTS / "week1-shorts-manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"ALL {len(manifest)}/7 Week 1 Shorts + Thumbnails rendered cleanly!", flush=True)


if __name__ == "__main__":
    main()
