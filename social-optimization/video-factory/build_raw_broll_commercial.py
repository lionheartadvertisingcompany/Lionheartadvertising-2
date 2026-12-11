#!/usr/bin/env python3
"""
Lion Heart Advertising — Raw B-Roll Multi-Cut Commercial Video Factory
Turns raw motion B-roll clips in social-optimization/raw-drops/ into:
  1. 9:16 Vertical Commercial YouTube Short (1080x1920, 30fps, H.264)
  2. 16:9 Widescreen Commercial Promo (1920x1080, 30fps, H.264 — LinkedIn / Facebook / YouTube)
  3. 1280x720 High-CTR Thumbnail

Features:
  - Frame-accurate multi-cut assembly across all 4 dropped raw MP4s (speed-ramped time-lapse + slow-mo)
  - Smooth 0.30s crossfade transitions (xfade) between every scene
  - Transparent Pillow RGBA motion-graphic overlays (glassmorphic Navy/Gold/Orange cards + circular crest)
  - Neural voiceover (edge-tts) + word-level kinetic burned captions (zero-clip WrapStyle: 0)
  - Subtle copyright-free warm ambient underscore bed ducked cleanly under voiceover (-14 LUFS broadcast)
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

ROOT = Path(__file__).resolve().parents[2]
RAW_DIR = ROOT / "social-optimization" / "raw-drops"
OUT_DIR = ROOT / "social-optimization" / "video-factory" / "rendered-raw-edits"
OUT_DIR.mkdir(parents=True, exist_ok=True)

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_SEMI = r"C:\Windows\Fonts\seguisb.ttf"
LION_ICON_PATH = ROOT / "public" / "assets" / "lion-icon.png"

VOICE = "en-US-AndrewMultilingualNeural"

NAVY = (7, 26, 47)
NAVY_MID = (11, 54, 85)
BLUE = (5, 4, 170)
AMBER = (221, 153, 51)
ORANGE = (236, 120, 52)
WHITE = (255, 255, 255)
SLATE = (214, 226, 238)

# Verified Day 8 (Week 2 Kickoff) punchy <52s YouTube Shorts script matching 30-day calendar
NARRATION = (
    "Stop paying lead directories to fight five competitors for the exact same phone call. "
    "Buying shared leads means renting somebody else's pipeline and racing to the bottom on price. "
    "In 2026, durable local growth comes from owning three layers working together twenty-four-seven. "
    "First, a twenty-mile Google Map Pack plus ChatGPT and Google AI Overviews citations. "
    "Second, surgical paid capture with Google Local Services Ads and cheaper Microsoft Bing Ads. "
    "Third, a one hundred out of one hundred Next.js site paired with twenty-four-seven bilingual AI voice pickup and under-sixty-second missed-call text-back. "
    "Own your pipeline month-to-month from four ninety-nine a month with zero lock-in. "
    "Run your free live audit today at Lion Heart Advertising dot com, or call 732-757-4841."
)

# Exact raw-drop clip cuts (all 4 dropped files used!)
CLIP_SPEC = [
    # (filename, start_sec, src_span_sec, weight_fraction, label)
    ("19498-302627994.mp4", 4.6, 3.0, 0.125, "Buyer scrolling phone"),
    ("22109-325253551.mp4", 1.5, 24.5, 0.215, "Chalkboard agency meeting timelapse"),
    ("19498-302627994.mp4", 8.1, 3.9, 0.160, "Rising ROI charts"),
    ("141482-777708179.mp4", 0.5, 15.5, 0.230, "Sleek keyboard + espresso execution"),
    ("203260-920602949.mp4", 0.0, 5.0, 0.135, "4K sunlit patio laptop freedom"),
    ("19498-302627994.mp4", 0.0, 3.7, 0.135, "City traffic backdrop CTA closer"),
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


def make_circle_avatar(img: Image.Image, size: int) -> Image.Image:
    sq = ImageOps.fit(img.convert("RGBA"), (size, size), method=Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size - 1, size - 1], fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(sq, (0, 0), mask)
    return out


def make_vertical_gradient(w: int, h: int, top_rgba: tuple, bot_rgba: tuple) -> Image.Image:
    grad = Image.new("RGBA", (1, h))
    px = grad.load()
    for y in range(h):
        t = y / max(1, h - 1)
        px[0, y] = tuple(int(top_rgba[i] + (bot_rgba[i] - top_rgba[i]) * t) for i in range(4))
    return grad.resize((w, h), Image.Resampling.BILINEAR)


def make_horizontal_gradient(w: int, h: int, left_rgba: tuple, right_rgba: tuple) -> Image.Image:
    grad = Image.new("RGBA", (w, 1))
    px = grad.load()
    for x in range(w):
        t = x / max(1, w - 1)
        px[x, 0] = tuple(int(left_rgba[i] + (right_rgba[i] - left_rgba[i]) * t) for i in range(4))
    return grad.resize((w, h), Image.Resampling.BILINEAR)


def draw_brand_header_vertical(canvas: Image.Image, lion_icon: Image.Image, badge: str) -> None:
    W = canvas.width
    draw = ImageDraw.Draw(canvas)
    px, py = 52, 108
    draw.rounded_rectangle([px, py, px + 520, py + 76], radius=38, fill=(7, 26, 47, 220), outline=(*AMBER, 215), width=2)
    canvas.alpha_composite(make_circle_avatar(lion_icon, 58), (px + 10, py + 9))
    draw.text((px + 82, py + 14), "LION HEART ADVERTISING", font=load_font(FONT_BOLD, 24), fill=WHITE)
    draw.text((px + 82, py + 45), "NJ HQ & DELRAY BEACH FL • EST. 2009", font=load_font(FONT_SEMI, 15), fill=AMBER)

    f_b = load_font(FONT_BOLD, 21)
    bw = draw.textbbox((0, 0), badge, font=f_b)[2] + 42
    draw.rounded_rectangle([W - 52 - bw, py + 12, W - 52, py + 64], radius=26, fill=(*ORANGE, 240))
    draw.text((W - 52 - bw + 21, py + 23), badge, font=f_b, fill=WHITE)


def build_vertical_overlays(lion_icon: Image.Image, work_dir: Path) -> list[Path]:
    """Build 6 crisp transparent RGBA 1080x1920 overlays to composite over moving B-roll."""
    W, H = 1080, 1920
    paths: list[Path] = []

    def base_scrim(top_a: int = 205, bot_a: int = 235) -> Image.Image:
        c = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        c.alpha_composite(make_vertical_gradient(W, 420, (*NAVY, top_a), (*NAVY, 0)), (0, 0))
        c.alpha_composite(make_vertical_gradient(W, 760, (*NAVY, 0), (*NAVY, bot_a)), (0, H - 760))
        return c

    # Overlay 0: Hook banner over scrolling buyer video
    c0 = base_scrim(220, 245)
    draw_brand_header_vertical(c0, lion_icon, "2026 LEAD GEN")
    d0 = ImageDraw.Draw(c0)
    d0.rounded_rectangle([60, 265, W - 60, 585], radius=30, fill=(7, 26, 47, 198), outline=(*AMBER, 195), width=3)
    d0.rectangle([98, 304, 218, 312], fill=ORANGE)
    f_h = load_font(FONT_BOLD, 74)
    lines = ["STOP BUYING", "SHARED LEADS"]
    y = 334
    for idx, ln in enumerate(lines):
        d0.text((101, y + 4), ln, font=f_h, fill=(0, 0, 0, 180))
        d0.text((98, y), ln, font=f_h, fill=AMBER if idx == 1 else WHITE)
        y += 88
    d0.text((98, 520), "OWN YOUR 2026 PIPELINE INSTEAD", font=load_font(FONT_BOLD, 28), fill=SLATE)
    p0 = work_dir / "ov_v0.png"
    c0.save(p0)
    paths.append(p0)

    # Overlay 1: Problem card floating cleanly at top over chalkboard meeting timelapse
    c1 = base_scrim(225, 240)
    draw_brand_header_vertical(c1, lion_icon, "THE RENTED TRAP")
    d1 = ImageDraw.Draw(c1)
    d1.rounded_rectangle([60, 238, W - 60, 448], radius=26, fill=(7, 26, 47, 212), outline=(*ORANGE, 200), width=3)
    d1.text((96, 268), "SHARED DIRECTORY LEADS =", font=load_font(FONT_BOLD, 28), fill=AMBER)
    d1.text((96, 312), "5-WAY PRICE WAR", font=load_font(FONT_BOLD, 66), fill=WHITE)
    d1.text((96, 394), "Every lead sold to 5 rivals in 5 minutes", font=load_font(FONT_SEMI, 28), fill=SLATE)
    p1 = work_dir / "ov_v1.png"
    c1.save(p1)
    paths.append(p1)

    # Overlay 2: Floating proof card over rising 33% -> 36% charts
    c2 = base_scrim(205, 240)
    draw_brand_header_vertical(c2, lion_icon, "VERIFIED ROI")
    d2 = ImageDraw.Draw(c2)
    d2.rounded_rectangle([64, 300, W - 64, 720], radius=30, fill=(7, 26, 47, 208), outline=(*AMBER, 205), width=3)
    e_txt = "OWNED DEMAND COMPOUNDS"
    f_e = load_font(FONT_BOLD, 28)
    ew = d2.textbbox((0, 0), e_txt, font=f_e)[2]
    d2.text(((W - ew) // 2, 344), e_txt, font=f_e, fill=AMBER)
    d2.rectangle([W // 2 - 70, 392, W // 2 + 70, 398], fill=ORANGE)
    st = "+300% RANK LIFT"
    f_st = load_font(FONT_BOLD, 82)
    sw = d2.textbbox((0, 0), st, font=f_st)[2]
    d2.text(((W - sw) // 2, 434), st, font=f_st, fill=WHITE)
    st2 = ">$50 CPA REDUCTIONS"
    f_st2 = load_font(FONT_BOLD, 50)
    sw2 = d2.textbbox((0, 0), st2, font=f_st2)[2]
    d2.text(((W - sw2) // 2, 550), st2, font=f_st2, fill=ORANGE)
    sub = "Google Maps • ChatGPT AEO • 24/7 AI Voice"
    f_sub = load_font(FONT_SEMI, 30)
    subw = d2.textbbox((0, 0), sub, font=f_sub)[2]
    d2.text(((W - subw) // 2, 636), sub, font=f_sub, fill=SLATE)
    p2 = work_dir / "ov_v2.png"
    c2.save(p2)
    paths.append(p2)

    # Overlay 3: 3-Layer Owned System cards floating cleanly over Apple keyboard typing
    c3 = base_scrim(215, 245)
    draw_brand_header_vertical(c3, lion_icon, "3-LAYER ENGINE")
    d3 = ImageDraw.Draw(c3)
    d3.rounded_rectangle([64, 242, W - 64, 310], radius=14, fill=(*BLUE, 232))
    h3 = "THE 2026 OWNED LEAD GEN STACK"
    f_h3 = load_font(FONT_BOLD, 30)
    h3w = d3.textbbox((0, 0), h3, font=f_h3)[2]
    d3.text(((W - h3w) // 2, 256), h3, font=f_h3, fill=WHITE)

    bullets = [
        ("01", "20-Mile Map Pack + ChatGPT AEO", "Organic & AI Overviews citations"),
        ("02", "Google LSA + Bing Ads Capture", "30–45% lower CPC paid demand"),
        ("03", "100/100 Next.js + 24/7 AI Voice", "Ring-two pickup & <60s SMS rescue"),
    ]
    by = 342
    f_num = load_font(FONT_BOLD, 34)
    f_bt = load_font(FONT_BOLD, 34)
    f_bs = load_font(FONT_SEMI, 25)
    for num, title, sub in bullets:
        d3.rounded_rectangle([64, by, W - 64, by + 132], radius=22, fill=(7, 26, 47, 214), outline=(*AMBER, 160), width=2)
        d3.rounded_rectangle([88, by + 30, 158, by + 100], radius=16, fill=ORANGE)
        nw = d3.textbbox((0, 0), num, font=f_num)[2]
        d3.text((88 + (70 - nw) // 2, by + 42), num, font=f_num, fill=WHITE)
        d3.text((182, by + 26), title, font=f_bt, fill=WHITE)
        d3.text((182, by + 74), sub, font=f_bs, fill=AMBER)
        by += 152
    p3 = work_dir / "ov_v3.png"
    c3.save(p3)
    paths.append(p3)

    # Overlay 4: Offer card over 4K sunlit patio laptop freedom shot
    c4 = base_scrim(205, 240)
    draw_brand_header_vertical(c4, lion_icon, "ZERO LOCK-IN")
    d4 = ImageDraw.Draw(c4)
    d4.rounded_rectangle([64, 248, W - 64, 520], radius=28, fill=(7, 26, 47, 206), outline=(*AMBER, 205), width=3)
    t4a = "MONTH-TO-MONTH GROWTH"
    f4a = load_font(FONT_BOLD, 28)
    w4a = d4.textbbox((0, 0), t4a, font=f4a)[2]
    d4.text(((W - w4a) // 2, 286), t4a, font=f4a, fill=AMBER)
    t4b = "$499 – $995 / MO"
    f4b = load_font(FONT_BOLD, 78)
    w4b = d4.textbbox((0, 0), t4b, font=f4b)[2]
    d4.text(((W - w4b) // 2, 338), t4b, font=f4b, fill=WHITE)
    t4c = "100% Ownership of Domain, Code & Lead Data"
    f4c = load_font(FONT_SEMI, 30)
    w4c = d4.textbbox((0, 0), t4c, font=f4c)[2]
    d4.text(((W - w4c) // 2, 448), t4c, font=f4c, fill=SLATE)
    p4 = work_dir / "ov_v4.png"
    c4.save(p4)
    paths.append(p4)

    # Overlay 5: Full Branded CTA Closer over moody moving city crowd backdrop
    c5 = Image.new("RGBA", (W, H), (7, 26, 47, 218))
    d5 = ImageDraw.Draw(c5)
    av = make_circle_avatar(lion_icon, 210)
    d5.ellipse([W // 2 - 114, 270, W // 2 + 114, 498], fill=(7, 26, 47, 255), outline=AMBER, width=6)
    c5.alpha_composite(av, (W // 2 - 105, 279))

    f_ct = load_font(FONT_BOLD, 66)
    for idx, ln in enumerate(["FREE LIVE AI", "VISIBILITY AUDIT"]):
        lw = d5.textbbox((0, 0), ln, font=f_ct)[2]
        d5.text(((W - lw) // 2, 548 + idx * 80), ln, font=f_ct, fill=AMBER if idx == 1 else WHITE)

    f_cs = load_font(FONT_SEMI, 34)
    for idx, ln in enumerate(["Google Maps • ChatGPT • Core Web Vitals", "Transparent Plans from $499/mo • Zero Lock-In"]):
        lw = d5.textbbox((0, 0), ln, font=f_cs)[2]
        d5.text(((W - lw) // 2, 742 + idx * 48), ln, font=f_cs, fill=SLATE)

    d5.rounded_rectangle([84, 892, W - 84, 1008], radius=24, fill=ORANGE)
    f_u = load_font(FONT_BOLD, 42)
    ut = "LIONHEARTADVERTISING.COM"
    uw = d5.textbbox((0, 0), ut, font=f_u)[2]
    d5.text(((W - uw) // 2, 924), ut, font=f_u, fill=WHITE)

    f_ph = load_font(FONT_BOLD, 54)
    pt = "CALL: (732) 757-4841"
    pw = d5.textbbox((0, 0), pt, font=f_ph)[2]
    d5.text(((W - pw) // 2, 1060), pt, font=f_ph, fill=AMBER)

    f_lo = load_font(FONT_SEMI, 28)
    lt = "Atlantic Highlands, NJ HQ  •  Delray Beach, FL Hub"
    lw = d5.textbbox((0, 0), lt, font=f_lo)[2]
    d5.text(((W - lw) // 2, 1148), lt, font=f_lo, fill=SLATE)
    p5 = work_dir / "ov_v5.png"
    c5.save(p5)
    paths.append(p5)

    return paths


def build_widescreen_overlays(lion_icon: Image.Image, work_dir: Path) -> list[Path]:
    """Build 6 crisp transparent RGBA 1920x1080 overlays (LinkedIn / Facebook / YouTube 16:9)."""
    W, H = 1920, 1080
    paths: list[Path] = []

    def draw_top_bar(canvas: Image.Image, badge: str) -> None:
        d = ImageDraw.Draw(canvas)
        d.rounded_rectangle([54, 42, 620, 118], radius=38, fill=(7, 26, 47, 215), outline=(*AMBER, 210), width=2)
        canvas.alpha_composite(make_circle_avatar(lion_icon, 58), (64, 51))
        d.text((138, 56), "LION HEART ADVERTISING", font=load_font(FONT_BOLD, 25), fill=WHITE)
        d.text((138, 86), "NJ HQ & DELRAY BEACH FL • EST. 2009", font=load_font(FONT_SEMI, 16), fill=AMBER)
        f_b = load_font(FONT_BOLD, 24)
        bw = d.textbbox((0, 0), badge, font=f_b)[2] + 48
        d.rounded_rectangle([W - 54 - bw, 52, W - 54, 108], radius=28, fill=(*ORANGE, 240))
        d.text((W - 54 - bw + 24, 65), badge, font=f_b, fill=WHITE)

    def side_scrim() -> Image.Image:
        c = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        c.alpha_composite(make_horizontal_gradient(1120, H, (*NAVY, 225), (*NAVY, 0)), (0, 0))
        c.alpha_composite(make_vertical_gradient(W, 250, (*NAVY, 0), (*NAVY, 220)), (0, H - 250))
        return c

    # Widescreen 0: Hook left panel over phone-scroll video
    c0 = side_scrim()
    draw_top_bar(c0, "2026 LEAD GEN BLUEPRINT")
    d0 = ImageDraw.Draw(c0)
    d0.rectangle([64, 290, 190, 299], fill=ORANGE)
    f_h = load_font(FONT_BOLD, 88)
    for idx, ln in enumerate(["STOP BUYING", "SHARED LEADS"]):
        d0.text((68, 326 + idx * 102 + 4), ln, font=f_h, fill=(0, 0, 0, 175))
        d0.text((64, 326 + idx * 102), ln, font=f_h, fill=AMBER if idx == 1 else WHITE)
    d0.text((64, 562), "Build an owned 2026 pipeline that compounds.", font=load_font(FONT_SEMI, 36), fill=SLATE)
    p0 = work_dir / "ov_w0.png"
    c0.save(p0)
    paths.append(p0)

    # Widescreen 1: Lower-left transparent banner so full 3K chalkboard drawing shines!
    c1 = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    c1.alpha_composite(make_vertical_gradient(W, 280, (*NAVY, 0), (*NAVY, 230)), (0, H - 280))
    draw_top_bar(c1, "THE RENTED LEAD TRAP")
    d1 = ImageDraw.Draw(c1)
    d1.rounded_rectangle([54, 152, 740, 314], radius=22, fill=(7, 26, 47, 210), outline=(*ORANGE, 200), width=3)
    d1.text((84, 176), "SHARED LEADS = 5-WAY PRICE WAR", font=load_font(FONT_BOLD, 34), fill=AMBER)
    d1.text((84, 232), "Stop paying aggregators to pit you against 5 rivals.", font=load_font(FONT_SEMI, 26), fill=WHITE)
    p1 = work_dir / "ov_w1.png"
    c1.save(p1)
    paths.append(p1)

    # Widescreen 2: Left proof panel over animated 33%->36% ROI charts
    c2 = side_scrim()
    draw_top_bar(c2, "VERIFIED CLIENT ROI")
    d2 = ImageDraw.Draw(c2)
    d2.rounded_rectangle([64, 240, 880, 690], radius=28, fill=(7, 26, 47, 212), outline=(*AMBER, 200), width=3)
    d2.text((104, 282), "OWNED DEMAND COMPOUNDS", font=load_font(FONT_BOLD, 30), fill=AMBER)
    d2.rectangle([104, 330, 224, 338], fill=ORANGE)
    d2.text((104, 362), "+300% RANK LIFT", font=load_font(FONT_BOLD, 84), fill=WHITE)
    d2.text((104, 480), ">$50 CPA REDUCTIONS", font=load_font(FONT_BOLD, 54), fill=ORANGE)
    d2.text((104, 578), "20-Mile Map Pack • ChatGPT AEO • 24/7 AI Voice", font=load_font(FONT_SEMI, 30), fill=SLATE)
    p2 = work_dir / "ov_w2.png"
    c2.save(p2)
    paths.append(p2)

    # Widescreen 3: Left 3-layer stack over sleek Apple keyboard typing
    c3 = side_scrim()
    draw_top_bar(c3, "3-LAYER OWNED STACK")
    d3 = ImageDraw.Draw(c3)
    bullets = [
        ("01", "20-Mile Map Pack + ChatGPT AEO", "High-intent organic & AI Overviews citations"),
        ("02", "Google LSA + Microsoft Bing Ads", "30–45% lower CPC surgical paid capture"),
        ("03", "100/100 Next.js + 24/7 AI Voice", "Ring-two pickup + <60s missed-call SMS"),
    ]
    by = 215
    f_num = load_font(FONT_BOLD, 34)
    f_bt = load_font(FONT_BOLD, 34)
    f_bs = load_font(FONT_SEMI, 24)
    for num, title, sub in bullets:
        d3.rounded_rectangle([64, by, 930, by + 136], radius=22, fill=(7, 26, 47, 218), outline=(*AMBER, 165), width=2)
        d3.rounded_rectangle([88, by + 32, 158, by + 102], radius=16, fill=ORANGE)
        nw = d3.textbbox((0, 0), num, font=f_num)[2]
        d3.text((88 + (70 - nw) // 2, by + 44), num, font=f_num, fill=WHITE)
        d3.text((184, by + 26), title, font=f_bt, fill=WHITE)
        d3.text((184, by + 76), sub, font=f_bs, fill=AMBER)
        by += 160
    p3 = work_dir / "ov_w3.png"
    c3.save(p3)
    paths.append(p3)

    # Widescreen 4: Left offer card over 4K sunlit patio laptop shot
    c4 = side_scrim()
    draw_top_bar(c4, "MONTH-TO-MONTH")
    d4 = ImageDraw.Draw(c4)
    d4.rounded_rectangle([64, 260, 880, 640], radius=28, fill=(7, 26, 47, 212), outline=(*AMBER, 200), width=3)
    d4.text((104, 304), "TRANSPARENT PLANS • ZERO LOCK-IN", font=load_font(FONT_BOLD, 28), fill=AMBER)
    d4.text((104, 360), "$499 – $995 / MO", font=load_font(FONT_BOLD, 82), fill=WHITE)
    d4.text((104, 488), "100% Ownership of Domain, Code & Lead Data", font=load_font(FONT_SEMI, 32), fill=SLATE)
    d4.text((104, 548), "NJ HQ (Atlantic Highlands) & FL Hub (Delray Beach)", font=load_font(FONT_SEMI, 26), fill=ORANGE)
    p4 = work_dir / "ov_w4.png"
    c4.save(p4)
    paths.append(p4)

    # Widescreen 5: Full Branded CTA Closer over moody moving backdrop
    c5 = Image.new("RGBA", (W, H), (7, 26, 47, 222))
    d5 = ImageDraw.Draw(c5)
    av = make_circle_avatar(lion_icon, 190)
    d5.ellipse([W // 2 - 104, 118, W // 2 + 104, 326], fill=(7, 26, 47, 255), outline=AMBER, width=6)
    c5.alpha_composite(av, (W // 2 - 95, 127))
    f_ct = load_font(FONT_BOLD, 76)
    ct = "FREE LIVE AI VISIBILITY AUDIT"
    cw = d5.textbbox((0, 0), ct, font=f_ct)[2]
    d5.text(((W - cw) // 2, 368), ct, font=f_ct, fill=WHITE)
    sub = "Google Maps • ChatGPT & Perplexity • Core Web Vitals • 24/7 AI Voice"
    f_cs = load_font(FONT_SEMI, 34)
    sw = d5.textbbox((0, 0), sub, font=f_cs)[2]
    d5.text(((W - sw) // 2, 474), sub, font=f_cs, fill=AMBER)
    d5.rounded_rectangle([W // 2 - 420, 560, W // 2 + 420, 668], radius=24, fill=ORANGE)
    f_u = load_font(FONT_BOLD, 46)
    ut = "LIONHEARTADVERTISING.COM"
    uw = d5.textbbox((0, 0), ut, font=f_u)[2]
    d5.text(((W - uw) // 2, 586), ut, font=f_u, fill=WHITE)
    f_ph = load_font(FONT_BOLD, 50)
    pt = "CALL: (732) 757-4841  •  NJ HQ & DELRAY BEACH FL"
    pw = d5.textbbox((0, 0), pt, font=f_ph)[2]
    d5.text(((W - pw) // 2, 712), pt, font=f_ph, fill=SLATE)
    p5 = work_dir / "ov_w5.png"
    c5.save(p5)
    paths.append(p5)

    return paths


def fmt_ass_time(sec: float) -> str:
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    cs = min(99, int(round((sec - int(sec)) * 100)))
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


async def synth_voice_and_ass(text: str, audio_path: Path, ass_v_path: Path, ass_w_path: Path) -> float:
    voices = [VOICE, "en-US-BrianMultilingualNeural", "en-US-GuyNeural"]
    words: list[tuple[float, float, str]] = []
    last_err: Exception | None = None
    for attempt in range(5):
        v = voices[min(attempt, len(voices) - 1)] if attempt >= 3 else VOICE
        words = []
        try:
            comm = edge_tts.Communicate(text, v, rate="+8%", boundary="WordBoundary")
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
        except Exception as exc:
            last_err = exc
            await asyncio.sleep(2.0 * (attempt + 1))
    if last_err is not None:
        raise last_err

    total_dur = words[-1][1] + 0.9

    def build_chunks(max_words: int, max_chars: int) -> list[tuple[float, float, str]]:
        out = []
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
            out.append((grp[0][0], grp[-1][1], " ".join(x[2] for x in grp).upper()))
        return out

    # Vertical 9:16 kinetic captions (2-3 words, mobile safe zone MarginV=380)
    v_chunks = build_chunks(3, 22)
    v_lines = ["""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: ShortCap,Segoe UI,66,&H00FFFFFF,&H003399DD,&H00071A2F,&H90000000,-1,0,0,0,100,100,1,0,1,6,2,2,90,90,380,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]
    for idx, (st, en, cap) in enumerate(v_chunks):
        if idx + 1 < len(v_chunks):
            en = min(en + 0.10, v_chunks[idx + 1][0])
        v_lines.append(f"Dialogue: 0,{fmt_ass_time(st)},{fmt_ass_time(en)},ShortCap,,0,0,0,,{cap.replace('{', '(').replace('}', ')')}")
    ass_v_path.write_text("\n".join(v_lines), encoding="utf-8")

    # Widescreen 16:9 clean lower-third captions (5-6 words, MarginV=76)
    w_chunks = build_chunks(6, 44)
    w_lines = ["""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: WideCap,Segoe UI,54,&H00FFFFFF,&H003399DD,&H00071A2F,&H90000000,-1,0,0,0,100,100,1,0,1,5,2,2,140,140,74,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]
    for idx, (st, en, cap) in enumerate(w_chunks):
        if idx + 1 < len(w_chunks):
            en = min(en + 0.10, w_chunks[idx + 1][0])
        w_lines.append(f"Dialogue: 0,{fmt_ass_time(st)},{fmt_ass_time(en)},WideCap,,0,0,0,,{cap.replace('{', '(').replace('}', ')')}")
    ass_w_path.write_text("\n".join(w_lines), encoding="utf-8")

    return total_dur


def render_edit(
    aspect: str,
    width: int,
    height: int,
    overlays: list[Path],
    audio_mp3: Path,
    ass_file: Path,
    total_dur: float,
    out_mp4: Path,
) -> None:
    fade = 0.30
    n = len(CLIP_SPEC)
    # Sum of clip durations = total_dur + (n - 1) * fade + 0.4s tail
    gross_dur = total_dur + (n - 1) * fade + 0.4
    durs = [round(gross_dur * w, 3) for _, _, _, w, _ in CLIP_SPEC]

    cmd = [FFMPEG, "-y"]
    # Inputs 0..5: the 6 raw video slices
    for fname, ss, span, _, _ in CLIP_SPEC:
        cmd.extend(["-ss", f"{ss:.2f}", "-t", f"{span:.2f}", "-i", str(RAW_DIR / fname)])
    # Inputs 6..11: the 6 transparent RGBA overlay PNGs
    for ov in overlays:
        cmd.extend(["-i", str(ov)])
    # Input 12: voiceover MP3
    cmd.extend(["-i", str(audio_mp3)])

    fc = []
    # Prepare each moving B-roll slice with speed-ramp, smart framing, unified subtle grade & RGBA overlay
    for idx, (_, _, span, _, _) in enumerate(CLIP_SPEC):
        target_d = durs[idx]
        # pts factor > 1 slows clip down; < 1 speeds clip up (e.g. 22109 chalkboard timelapse!)
        pts_factor = (target_d + 0.25) / max(0.5, span)
        if aspect == "9x16" and idx == 1:
            # Chalkboard office meeting: shift crop slightly left-of-center to frame the two execs & desk cleanly
            crop_expr = f"scale=-2:{height},crop={width}:{height}:(iw-{width})*0.36:0"
        elif aspect == "9x16" and idx == 4:
            # 4K patio laptop: shift crop slightly right so hands & laptop stay dead-center
            crop_expr = f"scale=-2:{height},crop={width}:{height}:(iw-{width})*0.56:0"
        else:
            crop_expr = f"scale={width}:{height}:force_original_aspect_ratio=increase,crop={width}:{height}"

        fc.append(
            f"[{idx}:v]setpts={pts_factor:.4f}*(PTS-STARTPTS),fps=30,{crop_expr},setsar=1,"
            f"eq=contrast=1.06:saturation=1.08:brightness=-0.02,"
            f"trim=duration={target_d:.3f},setpts=PTS-STARTPTS,format=rgba[bg{idx}]"
        )
        fc.append(f"[{idx + n}:v]format=rgba[ov{idx}]")
        fc.append(f"[bg{idx}][ov{idx}]overlay=0:0:eof_action=repeat,format=yuv420p[s{idx}]")

    # Chain smooth 0.30s xfade dissolves across all 6 cuts
    prev = "s0"
    offset = durs[0] - fade
    for idx in range(1, n):
        nxt = f"xf{idx}" if idx < n - 1 else "vcat"
        fc.append(f"[{prev}][s{idx}]xfade=transition=fade:duration={fade:.2f}:offset={offset:.3f}[{nxt}]")
        prev = nxt
        offset += durs[idx] - fade

    ass_esc = str(ass_file.resolve()).replace("\\", "/").replace(":", "\\:")
    fc.append(f"[vcat]ass='{ass_esc}',format=yuv420p[vout]")

    # Audio: clean broadcast voiceover + ultra-subtle copyright-free warm ambient sub-pad (-28 dB)
    fc.append(
        f"aevalsrc=exprs='0.032*sin(2*PI*110*t)*(0.75+0.25*sin(2*PI*0.18*t))"
        f"+0.020*sin(2*PI*164.81*t)*(0.75+0.25*cos(2*PI*0.13*t))"
        f"+0.012*sin(2*PI*220*t)':s=48000:d={total_dur + 1.0:.2f},"
        f"lowpass=f=280,afade=t=in:st=0:d=1.2,afade=t=out:st={max(1.0, total_dur - 1.4):.2f}:d=1.5,volume=0.35[bed]"
    )
    fc.append("[12:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.0[vo]")
    fc.append("[vo][bed]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-14:TP=-1.5:LRA=11[aout]")

    cmd.extend([
        "-filter_complex", ";".join(fc),
        "-map", "[vout]", "-map", "[aout]",
        "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p", "-r", "30",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-t", f"{total_dur + 0.3:.2f}",
        "-movflags", "+faststart",
        str(out_mp4),
    ])

    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg failed ({aspect}):\n{res.stderr[-2500:]}")


def build_thumbnail(work_dir: Path, out_thumb: Path) -> None:
    """Extract sharp chalkboard frame from 22109 and render high-CTR 1280x720 thumbnail."""
    frame_jpg = work_dir / "chalk_frame.jpg"
    subprocess.run(
        [FFMPEG, "-y", "-ss", "22.5", "-i", str(RAW_DIR / "22109-325253551.mp4"), "-frames:v", "1", "-q:v", "2", str(frame_jpg)],
        check=True,
        capture_output=True,
    )
    from chop_raw_video import render_youtube_thumbnail
    render_youtube_thumbnail(frame_jpg, "STOP BUYING SHARED LEADS", "2026 LEAD GEN", out_thumb)


def main() -> None:
    lion_icon = Image.open(LION_ICON_PATH).convert("RGBA")
    out_v = OUT_DIR / "day-08-2026-lead-generation-stack-9x16-short.mp4"
    out_w = OUT_DIR / "day-08-2026-lead-generation-stack-16x9-promo.mp4"
    out_t = OUT_DIR / "day-08-2026-lead-generation-stack-thumb.jpg"

    with tempfile.TemporaryDirectory() as td:
        tdir = Path(td)
        audio_mp3 = tdir / "voice.mp3"
        ass_v = tdir / "cap_v.ass"
        ass_w = tdir / "cap_w.ass"

        print("1/4 Synthesizing neural narration + word-level captions...", flush=True)
        total_dur = asyncio.run(synth_voice_and_ass(NARRATION, audio_mp3, ass_v, ass_w))
        print(f"    Narration ready: {total_dur:.2f}s", flush=True)

        print("2/4 Rendering transparent motion-graphic overlays & thumbnail...", flush=True)
        v_overlays = build_vertical_overlays(lion_icon, tdir)
        w_overlays = build_widescreen_overlays(lion_icon, tdir)
        build_thumbnail(tdir, out_t)

        print("3/4 Rendering 9:16 Vertical Commercial Short (1080x1920, 6 live cuts)...", flush=True)
        render_edit("9x16", 1080, 1920, v_overlays, audio_mp3, ass_v, total_dur, out_v)
        print(f"    9:16 OK: {out_v.name} ({out_v.stat().st_size/1024/1024:.2f} MB)", flush=True)

        print("4/4 Rendering 16:9 Widescreen Commercial Promo (1920x1080, 6 live cuts)...", flush=True)
        render_edit("16x9", 1920, 1080, w_overlays, audio_mp3, ass_w, total_dur, out_w)
        print(f"    16:9 OK: {out_w.name} ({out_w.stat().st_size/1024/1024:.2f} MB)", flush=True)

    manifest = {
        "day": 8,
        "topic": "The 2026 Local & B2B Lead Generation Stack: Stop Buying Shared Leads",
        "durationSec": round(total_dur, 1),
        "rawSourcesUsed": [c[0] for c in CLIP_SPEC],
        "outputs": {
            "short_9x16": str(out_v),
            "promo_16x9": str(out_w),
            "thumbnail_1280x720": str(out_t),
        },
    }
    (OUT_DIR / "day-08-raw-edit-manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print("ALL DONE!", flush=True)


if __name__ == "__main__":
    main()
