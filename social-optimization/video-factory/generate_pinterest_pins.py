#!/usr/bin/env python3
"""
Lion Heart Advertising — 30-Day Branded Vertical Pinterest Pin Renderer (1000x1500, 2:3)
Generates high-CTR, mobile-scannable 2:3 vertical Pin graphics over verified geo-EXIF site
photography using Lion Heart's exact brand palette (#071a2f, #0b3655, #0504aa, #dd9933, #ec7834).
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT / "social-optimization" / "30-day-plan" / "data"
OUT_DIR = ROOT / "public" / "images" / "pinterest"
OUT_DIR.mkdir(parents=True, exist_ok=True)

W, H = 1000, 1500
NAVY = (7, 26, 47)        # #071a2f
NAVY_MID = (11, 54, 85)   # #0b3655
BLUE = (5, 4, 170)        # #0504aa
AMBER = (221, 153, 51)    # #dd9933
ORANGE = (236, 120, 52)   # #ec7834
WHITE = (255, 255, 255)
SLATE = (209, 221, 235)

FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_SEMI = r"C:\Windows\Fonts\seguisb.ttf"
FONT_REG = r"C:\Windows\Fonts\segoeui.ttf"
FONT_IMPACT = r"C:\Windows\Fonts\bahnschrift.ttf"

LION_ICON_PATH = ROOT / "public" / "assets" / "lion-icon.png"


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", size)


def wrap_lines(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_w: int) -> list[str]:
    words = text.split()
    lines, cur = [], ""
    for w in words:
        cand = f"{cur} {w}".strip()
        bbox = draw.textbbox((0, 0), cand, font=font)
        if bbox[2] - bbox[0] <= max_w or not cur:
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


def cta_label_for(day_obj: dict) -> str:
    p = day_obj["canonicalPath"]
    if "ai-audit" in p:
        return "RUN FREE AI AUDIT  →"
    if "/diy/" in p:
        return "GET FREE DIY SOP  →"
    if "/industries/" in p:
        return "VIEW INDUSTRY BLUEPRINT  →"
    if "/locations/" in p:
        return "EXPLORE LOCAL GROWTH HUB  →"
    if "/showcase" in p:
        return "SEE VERIFIED ROI PROOF  →"
    if "/agency" in p:
        return "COMPARE $499/MO PLANS  →"
    return "READ THE FREE 2026 GUIDE  →"


def smart_case(text: str) -> str:
    acronyms = {
        "ai": "AI", "seo": "SEO", "aeo": "AEO", "geo": "GEO", "aio": "AIO",
        "chatgpt": "ChatGPT", "next.js": "Next.js", "wordpress": "WordPress",
        "hvac": "HVAC", "pr": "PR", "crm": "CRM", "saas": "SaaS", "cro": "CRO",
        "roi": "ROI", "nj": "NJ", "fl": "FL", "gbp": "GBP", "youtube": "YouTube",
        "llms.txt": "llms.txt", "bing": "Bing", "google": "Google",
    }
    words = text.split()
    out = []
    for i, w in enumerate(words):
        lw = w.lower()
        if lw in acronyms:
            out.append(acronyms[lw])
        elif i > 0 and lw in {"for", "and", "in", "to", "of", "the", "vs", "on", "with"}:
            out.append(lw)
        else:
            out.append(w.capitalize())
    return " ".join(out)


def short_subhead(day_obj: dict) -> str:
    kw = smart_case(day_obj["targetKeyword"])
    svc = day_obj["service"]
    if "FL Geo" in svc:
        return "Delray Beach, Boca Raton & Palm Beach County • Month-to-Month from $499/mo"
    if "NJ Geo" in svc:
        return "Atlantic Highlands HQ • 20-Mile Monmouth County Dominance • Zero Lock-In"
    if kw.lower().startswith(("how to", "what is", "remove", "improve")):
        return f"{kw} • Transparent Month-to-Month Plans from $499/mo"
    return f"2026 Playbook: {kw} • Zero Lock-In • 100% Ownership"


def make_circle_avatar(img: Image.Image, size: int) -> Image.Image:
    sq = ImageOps.fit(img.convert("RGBA"), (size, size), method=Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size - 1, size - 1], fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(sq, (0, 0), mask)
    return out


def render_pin(day_obj: dict, lion_icon: Image.Image) -> Path:
    day_num = day_obj["day"]
    src_path = ROOT / "public" / day_obj["imagePath"].lstrip("/")
    src_img = Image.open(src_path)
    exif_bytes = src_img.info.get("exif")
    src_rgb = src_img.convert("RGB")

    canvas = Image.new("RGBA", (W, H), (*NAVY, 255))

    # 1. Top hero photo (0..820) with rich cover crop
    photo_h = 820
    photo = ImageOps.fit(src_rgb, (W, photo_h), method=Image.Resampling.LANCZOS, centering=(0.5, 0.42)).convert("RGBA")
    canvas.paste(photo, (0, 0))

    # 2. Top subtle vignette so brand bar pops
    top_vig = make_vertical_gradient(W, 210, (*NAVY, 215), (*NAVY, 0))
    canvas.alpha_composite(top_vig, (0, 0))

    # 3. Smooth deep-navy transition from photo into editorial card
    mid_fade = make_vertical_gradient(W, 340, (*NAVY, 0), (*NAVY, 255))
    canvas.alpha_composite(mid_fade, (0, photo_h - 340))

    # Bottom panel gradient (#071a2f -> #0b3655 -> #071a2f)
    bot_grad = make_vertical_gradient(W, H - photo_h, (*NAVY, 255), (*NAVY_MID, 255))
    canvas.alpha_composite(bot_grad, (0, photo_h))

    draw = ImageDraw.Draw(canvas)

    # 4. Top Brand Pill (Circular Lion Emblem + Brand Name)
    pill_x, pill_y = 54, 48
    icon_sz = 54
    icon_resized = make_circle_avatar(lion_icon, icon_sz)
    draw.rounded_rectangle([pill_x, pill_y, pill_x + 485, pill_y + 72], radius=36, fill=(7, 26, 47, 225), outline=(*AMBER, 200), width=2)
    canvas.alpha_composite(icon_resized, (pill_x + 11, pill_y + 9))
    f_brand = load_font(FONT_BOLD, 24)
    f_subbrand = load_font(FONT_SEMI, 16)
    draw.text((pill_x + 80, pill_y + 13), "LION HEART ADVERTISING", font=f_brand, fill=WHITE)
    draw.text((pill_x + 80, pill_y + 42), "NJ HQ & DELRAY BEACH FL  •  EST. 2009", font=f_subbrand, fill=AMBER)

    # Day tag pill top-right
    f_tag = load_font(FONT_BOLD, 20)
    tag_txt = f"2026 PLAYBOOK"
    tb = draw.textbbox((0, 0), tag_txt, font=f_tag)
    tw = tb[2] - tb[0] + 40
    draw.rounded_rectangle([W - 54 - tw, pill_y + 12, W - 54, pill_y + 60], radius=24, fill=(*ORANGE, 240))
    draw.text((W - 54 - tw + 20, pill_y + 22), tag_txt, font=f_tag, fill=WHITE)

    # 5. Category Eyebrow + Gold Accent Bar
    eyebrow_y = 695
    eyebrow = day_obj["service"].upper()
    f_eye = load_font(FONT_BOLD, 24)
    eb = draw.textbbox((0, 0), eyebrow, font=f_eye)
    ew = min(W - 120, eb[2] - eb[0] + 44)
    draw.rounded_rectangle([64, eyebrow_y, 64 + ew, eyebrow_y + 48], radius=10, fill=(*BLUE, 235), outline=(255, 255, 255, 70), width=1)
    draw.text((86, eyebrow_y + 9), eyebrow, font=f_eye, fill=WHITE)

    # Gold rule
    draw.rectangle([64, eyebrow_y + 66, 194, eyebrow_y + 73], fill=AMBER)

    # 6. Giant High-CTR Display Headline (pinOverlayText)
    headline = day_obj["posts"]["pinterest"]["pinOverlayText"].upper()
    max_text_w = W - 128
    # Choose largest font size that fits cleanly in <= 4 lines
    chosen_font = load_font(FONT_BOLD, 68)
    chosen_lines = []
    for sz in (78, 72, 66, 60, 54):
        f_try = load_font(FONT_BOLD, sz)
        lines = wrap_lines(draw, headline, f_try, max_text_w)
        if len(lines) <= 4:
            chosen_font = f_try
            chosen_lines = lines
            break
    if not chosen_lines:
        chosen_font = load_font(FONT_BOLD, 52)
        chosen_lines = wrap_lines(draw, headline, chosen_font, max_text_w)[:4]

    hy = eyebrow_y + 94
    line_step = int(chosen_font.size * 1.16)
    has_num_highlight = any(bool(re.search(r"[\$%0-9]", ln)) and i > 0 for i, ln in enumerate(chosen_lines))
    for idx, ln in enumerate(chosen_lines):
        # Highlight numeric proof line, or the final punchline if no numeric line exists
        is_highlight = (bool(re.search(r"[\$%0-9]", ln)) and idx > 0) or (not has_num_highlight and idx == len(chosen_lines) - 1 and len(chosen_lines) >= 2)
        color = AMBER if is_highlight else WHITE
        draw.text((64 + 2, hy + 3), ln, font=chosen_font, fill=(0, 0, 0, 150))
        draw.text((64, hy), ln, font=chosen_font, fill=color)
        hy += line_step

    # 7. Crisp Subheadline / Value Anchor
    sub_y = max(hy + 22, 1140)
    f_sub = load_font(FONT_SEMI, 28)
    sub_lines = wrap_lines(draw, short_subhead(day_obj), f_sub, max_text_w)[:2]
    for sl in sub_lines:
        draw.text((64, sub_y), sl, font=f_sub, fill=SLATE)
        sub_y += 38

    # 8. High-Contrast CTA Button + Footer Trust Line
    btn_y = 1285
    btn_h = 86
    draw.rounded_rectangle([64, btn_y, W - 64, btn_y + btn_h], radius=18, fill=ORANGE)
    f_cta = load_font(FONT_BOLD, 32)
    cta_txt = cta_label_for(day_obj)
    cb = draw.textbbox((0, 0), cta_txt, font=f_cta)
    cw, ch = cb[2] - cb[0], cb[3] - cb[1]
    draw.text(((W - cw) // 2, btn_y + (btn_h - ch) // 2 - 4), cta_txt, font=f_cta, fill=WHITE)

    # Bottom domain + phone strip
    f_foot = load_font(FONT_SEMI, 24)
    foot_txt = "lionheartadvertising.com   •   (732) 757-4841   •   NJ & FL"
    fb = draw.textbbox((0, 0), foot_txt, font=f_foot)
    fw = fb[2] - fb[0]
    draw.text(((W - fw) // 2, 1412), foot_txt, font=f_foot, fill=(221, 153, 51))

    out_path = OUT_DIR / f"pin-day-{day_num:02d}.jpg"
    rgb_out = canvas.convert("RGB")
    save_kwargs = {"format": "JPEG", "quality": 88, "optimize": True, "progressive": True}
    if exif_bytes:
        save_kwargs["exif"] = exif_bytes
    rgb_out.save(out_path, **save_kwargs)
    return out_path


def main():
    lion_icon = Image.open(LION_ICON_PATH).convert("RGBA")
    count = 0
    for fn in ["week-1-data.json", "week-2-data.json", "week-3-data.json", "week-4-data.json"]:
        days = json.loads((DATA_DIR / fn).read_text(encoding="utf-8"))
        for d in days:
            out = render_pin(d, lion_icon)
            count += 1
    print(f"Rendered {count}/30 vertical 1000x1500 Pinterest Pin graphics into {OUT_DIR}")


if __name__ == "__main__":
    main()
