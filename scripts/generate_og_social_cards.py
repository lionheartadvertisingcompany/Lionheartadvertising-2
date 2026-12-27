#!/usr/bin/env python3
"""
Lion Heart Advertising — Per-Page 1200x630 Editorial Social Share Card (OG / Twitter) Generator
-----------------------------------------------------------------------------------------------
Generates unique, topic-specific 1200x630 progressive sRGB JPEG social share cards under
public/images/og/<slug>.jpg for every route on lionheartadvertising.com (preserving the 30
custom infographic cards already built for CRO/Voice/AEO batch guides), embeds page-specific
EXIF 2.32 + GPS + Adobe XMP/IPTC keyword metadata into every card, and emits lib/og-cards.json.

Usage:
  python scripts/generate_og_social_cards.py
"""

from __future__ import annotations

import html as html_lib
import io
import json
import re
import sys
from pathlib import Path
from typing import Dict, List, Optional, Tuple

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent
sys.path.insert(0, str(SCRIPT_DIR))

import geo_exif_optimizer as geo  # noqa: E402

PUBLIC_DIR = REPO_ROOT / "public"
OG_DIR = PUBLIC_DIR / "images" / "og"
NEXT_APP_DIR = REPO_ROOT / ".next" / "server" / "app"
MANIFEST_PATH = REPO_ROOT / "lib" / "image-manifest.json"
OUT_MAP_PATH = REPO_ROOT / "lib" / "og-cards.json"
LOGO_PATH = PUBLIC_DIR / "assets" / "logo-dark-bg.png"

CARD_W = 1200
CARD_H = 630

# Brand Palette
NAVY_BG = (7, 26, 47)          # #071a2f
NAVY_DEEP = (4, 17, 32)        # #041120
NAVY_PANEL = (11, 37, 66)      # #0b2542
GOLD = (232, 184, 75)          # #e8b84b
ORANGE_PILL = (194, 78, 16)    # #c24e10 (WCAG AA with white)
WHITE = (255, 255, 255)
SLATE_LIGHT = (209, 221, 235)
SLATE_MUTED = (148, 168, 190)

FONT_DIR = Path("C:/Windows/Fonts")


def load_font(candidates: List[str], size: int) -> ImageFont.FreeTypeFont:
    for name in candidates:
        fp = FONT_DIR / name
        if fp.exists():
            return ImageFont.truetype(str(fp), size=size)
    return ImageFont.load_default()


def clean_text(raw: str) -> str:
    s = html_lib.unescape(re.sub(r"<[^>]+>", " ", raw or ""))
    s = re.sub(r"\s+", " ", s).strip()
    return s


def route_to_filename(route: str) -> str:
    if route == "/":
        return "home.jpg"
    slug = route.strip("/").replace("/", "--")
    slug = re.sub(r"[^a-zA-Z0-9_-]+", "-", slug).strip("-")
    return f"{slug}.jpg"


def classify_route(route: str, h1: str) -> Tuple[str, str, str]:
    """Return (eyebrow_badge, photo_caption_tag, footer_tag)."""
    if route == "/":
        return ("AI SEO · AEO · 24/7 VOICE", "NJ HQ & South FL Hub", "EST. 2009 · NJ & FL")
    if route == "/founder":
        return ("FOUNDER & GROWTH ARCHITECT", "Peter DiMaira · Founder", "20,000+ HOURS EXPERIENCE")
    if route == "/about":
        return ("ABOUT LION HEART ADVERTISING", "West Palm Beach & NJ HQ", "100% CLIENT OWNERSHIP")
    if route == "/contact":
        return ("FREE 15-MIN STRATEGY AUDIT", "Atlantic Highlands & Delray", "CALL (732) 757-4841")
    if route == "/demos/ai-voice":
        return ("LIVE 24/7 AI VOICE DEMOS", "English & Spanish Audio", "UNDER-2-RING PICKUP")
    if route == "/compare":
        return ("AGENCY PRICING COMPARISON", "Month-to-Month · Zero Lock-In", "FROM $499/MO")
    if route == "/editorial-standards":
        return ("E-E-A-T & EDITORIAL POLICY", "Verified Human Authorship", "WHITE-HAT STANDARDS")
    if route == "/qa":
        return ("FREQUENTLY ASKED QUESTIONS", "Transparent Pricing & SLA", "DIRECT ANSWERS")
    if route.startswith("/reports/"):
        return ("2027 ORIGINAL DATA BENCHMARK", "63 Live NJ & FL Sites Audited", "PRIMARY RESEARCH STUDY")
    if route.startswith("/tools/"):
        return ("FREE INTERACTIVE AUDIT TOOL", "Zero Email Gate · Instant", "FREE GROWTH UTILITY")
    if route == "/services":
        return ("FULL-STACK AI & SEO SERVICES", "20 Productized Growth Systems", "FROM $499/MO · NO LOCK-IN")
    if route.startswith("/services/"):
        return ("SERVICE BLUEPRINT · NJ & FL", "Done-For-You Growth Engine", "MONTH-TO-MONTH · 100% OWNED")
    if route == "/industries":
        return ("23 SERVICE INDUSTRY PLAYBOOKS", "Built for Call-Driven Trades", "NJ & SOUTH FLORIDA")
    if route.startswith("/industries/"):
        ind_slug = route.replace("/industries/", "")
        words = [w.capitalize() if w.lower() not in ("hvac", "cpa", "ai", "seo") else w.upper() for w in ind_slug.split("-")]
        short = " ".join(words[:3])
        if len(short) > 28:
            short = " ".join(words[:2])
        return ("INDUSTRY GROWTH PLAYBOOK", short, "SEO · AEO · 24/7 AI VOICE")
    if route == "/locations":
        return ("32 NJ & SOUTH FLORIDA HUBS", "25-Mi NJ & 20-Mi FL Coverage", "LOCAL MAP PACK + GEO")
    if route.startswith("/locations/"):
        is_fl = route.endswith("-fl")
        is_ny = route.endswith("-ny")
        region = "SOUTH FLORIDA · LOCAL SEO" if is_fl else ("STATEN ISLAND, NY · LOCAL SEO" if is_ny else "MONMOUTH & NJ · LOCAL SEO")
        town = route.replace("/locations/", "").replace("-fl", ", FL").replace("-nj", ", NJ").replace("-ny", ", NY").replace("-", " ").title()
        town = town.replace(", Fl", ", FL").replace(", Nj", ", NJ").replace(", Ny", ", NY")
        if len(town) > 30:
            town = town.split(" ")[0] + " " + town.split(" ")[1] + (", FL" if is_fl else ", NJ")
        return (region, town, "MAP PACK · CHATGPT · AI VOICE")
    if route == "/showcase":
        return ("VERIFIED CLIENT PORTFOLIO", "13 Live Builds & Case Studies", "VERIFIED OUTCOMES")
    if route.startswith("/showcase/"):
        return ("VERIFIED CLIENT CASE STUDY", "Live Production Build", "REAL TELEMETRY · ZERO HYPE")
    if route == "/diy":
        return ("9 FREE STEP-BY-STEP DIY SOPS", "Zero Gate · Copy-Paste Checklists", "DO IT YOURSELF OR AUTOMATE")
    if route.startswith("/diy/"):
        return ("FREE STEP-BY-STEP DIY SOP", "Actionable Checklist", "BY PETER DIMAIRA")
    if route == "/blog":
        return ("85 MARKETING & AI GUIDES", "SEO · AEO · CRO · AI Voice", "BY PETER DIMAIRA")
    if route.startswith("/blog/"):
        return ("IN-DEPTH STRATEGY GUIDE", "By Peter DiMaira", "LION HEART LEARNING LIBRARY")
    if route in ("/privacy-policy", "/terms"):
        return ("LEGAL & CLIENT OWNERSHIP", "100% Ownership Guarantee", "TRANSPARENT TERMS")
    return ("LION HEART ADVERTISING", "SEO · AEO · 24/7 AI Voice", "NJ & FL · EST. 2009")


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_w: int, max_lines: int) -> List[str]:
    words = text.split()
    lines: List[str] = []
    cur = ""
    for word in words:
        test = (cur + " " + word).strip()
        bbox = draw.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
                if len(lines) >= max_lines:
                    break
            cur = word
    if cur and len(lines) < max_lines:
        lines.append(cur)

    # If words remained past max_lines, cleanly ellipsis the final line
    used_words = sum(len(l.split()) for l in lines)
    if used_words < len(words) and lines:
        last = lines[-1]
        while last:
            cand = last.rstrip(" ,.;:-–—") + "…"
            bbox = draw.textbbox((0, 0), cand, font=font)
            if bbox[2] - bbox[0] <= max_w:
                lines[-1] = cand
                break
            parts = last.split()
            if len(parts) <= 1:
                lines[-1] = cand[: max(4, len(cand) - 2)] + "…"
                break
            last = " ".join(parts[:-1])
    return lines


def draw_rounded_mask(size: Tuple[int, int], radius: int) -> Image.Image:
    mask = Image.new("L", size, 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle((0, 0, size[0], size[1]), radius=radius, fill=255)
    return mask


def render_og_card(
    route: str,
    headline: str,
    description: str,
    source_image_path: Path,
    logo_img: Optional[Image.Image],
    is_portrait: bool = False,
) -> Image.Image:
    eyebrow, photo_tag, footer_tag = classify_route(route, headline)

    canvas = Image.new("RGBA", (CARD_W, CARD_H), NAVY_BG + (255,))
    draw = ImageDraw.Draw(canvas)

    # Subtle vertical navy depth gradient + architectural grid
    for y in range(0, CARD_H, 2):
        t = y / CARD_H
        r = int(NAVY_BG[0] * (1 - 0.35 * t) + NAVY_DEEP[0] * (0.35 * t))
        g = int(NAVY_BG[1] * (1 - 0.35 * t) + NAVY_DEEP[1] * (0.35 * t))
        b = int(NAVY_BG[2] * (1 - 0.35 * t) + NAVY_DEEP[2] * (0.35 * t))
        draw.line([(0, y), (CARD_W, y)], fill=(r, g, b, 255), width=2)

    # Subtle architectural grid properly alpha-composited (~4.5% white)
    grid_layer = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    grid_draw = ImageDraw.Draw(grid_layer)
    grid_color = (255, 255, 255, 11)
    for gx in range(0, CARD_W, 48):
        grid_draw.line([(gx, 0), (gx, CARD_H)], fill=grid_color, width=1)
    for gy in range(0, CARD_H, 48):
        grid_draw.line([(0, gy), (CARD_W, gy)], fill=grid_color, width=1)
    canvas = Image.alpha_composite(canvas, grid_layer)

    # Soft warm gold ambient glow behind the right visual frame
    glow = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((620, 10, 1240, 620), fill=(232, 184, 75, 26))
    gd.ellipse((680, 70, 1180, 570), fill=(5, 4, 170, 28))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=65))
    canvas = Image.alpha_composite(canvas, glow)
    draw = ImageDraw.Draw(canvas)

    # Top gold accent bar
    draw.rectangle((0, 0, CARD_W, 7), fill=GOLD + (255,))

    # Left vertical gold editorial rule
    draw.rectangle((48, 56, 54, 574), fill=GOLD + (255,))

    # Right framed photo panel
    px, py, pw, ph = 698, 56, 454, 518
    # Drop shadow behind photo card
    shadow = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle((px + 6, py + 12, px + pw + 6, py + ph + 12), radius=22, fill=(0, 0, 0, 120))
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=16))
    canvas = Image.alpha_composite(canvas, shadow)
    draw = ImageDraw.Draw(canvas)

    with Image.open(source_image_path) as src:
        src = ImageOps.exif_transpose(src)
        if src.mode != "RGB":
            src = src.convert("RGB")
        centering = (0.5, 0.20) if is_portrait else (0.5, 0.45)
        fitted = ImageOps.fit(src, (pw, ph), method=Image.Resampling.LANCZOS, centering=centering).convert("RGBA")

    # Subtle bottom gradient inside photo so photo caption pill reads cleanly
    grad = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    grd = ImageDraw.Draw(grad)
    for gy in range(ph - 120, ph):
        alpha = int(175 * ((gy - (ph - 120)) / 120))
        grd.line([(0, gy), (pw, gy)], fill=(7, 26, 47, alpha))
    fitted = Image.alpha_composite(fitted, grad)

    mask = draw_rounded_mask((pw, ph), 22)
    canvas.paste(fitted, (px, py), mask)
    draw = ImageDraw.Draw(canvas)

    # Gold border + bottom-left topic tag pill (alpha-composited cleanly)
    ui_layer = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    ui_draw = ImageDraw.Draw(ui_layer)
    ui_draw.rounded_rectangle((px, py, px + pw, py + ph), radius=22, outline=GOLD + (210,), width=3)

    tag_font = load_font(["segoeuib.ttf", "arialbd.ttf"], 16)
    tb = ui_draw.textbbox((0, 0), photo_tag, font=tag_font)
    tw = tb[2] - tb[0]
    th = tb[3] - tb[1]
    pill_w = min(pw - 36, tw + 44)
    pill_h = th + 18
    pill_x = px + 18
    pill_y = py + ph - pill_h - 18
    ui_draw.rounded_rectangle(
        (pill_x, pill_y, pill_x + pill_w, pill_y + pill_h),
        radius=10,
        fill=(7, 26, 47, 220),
        outline=(232, 184, 75, 190),
        width=1,
    )
    ui_draw.ellipse((pill_x + 13, pill_y + pill_h // 2 - 4, pill_x + 21, pill_y + pill_h // 2 + 4), fill=GOLD + (255,))
    ui_draw.text((pill_x + 29, pill_y + 7), photo_tag[:34], font=tag_font, fill=WHITE + (255,))

    # ---------------- LEFT EDITORIAL COLUMN ----------------
    lx = 78
    max_text_w = 588

    # Category Orange Pill Badge
    badge_font = load_font(["segoeuib.ttf", "arialbd.ttf"], 15)
    bb = ui_draw.textbbox((0, 0), eyebrow, font=badge_font)
    bw = bb[2] - bb[0]
    bh = bb[3] - bb[1]
    b_pad_x, b_pad_y = 16, 9
    ui_draw.rounded_rectangle(
        (lx, 58, lx + bw + b_pad_x * 2, 58 + bh + b_pad_y * 2),
        radius=7,
        fill=ORANGE_PILL + (255,),
    )
    ui_draw.text((lx + b_pad_x, 58 + b_pad_y - 2), eyebrow, font=badge_font, fill=WHITE + (255,))

    # Dynamic Headline Sizing (fits 1-4 crisp lines cleanly)
    hl_clean = headline.strip()
    if len(hl_clean) <= 28:
        hl_size = 52
        hl_max_lines = 2
    elif len(hl_clean) <= 58:
        hl_size = 42
        hl_max_lines = 3
    elif len(hl_clean) <= 84:
        hl_size = 37
        hl_max_lines = 4
    else:
        hl_size = 33
        hl_max_lines = 4

    hl_font = load_font(["segoeuib.ttf", "arialbd.ttf"], hl_size)
    hl_lines = wrap_text(ui_draw, hl_clean, hl_font, max_text_w, hl_max_lines)
    cur_y = 122
    line_step = int(hl_size * 1.18)
    for line in hl_lines:
        ui_draw.text((lx, cur_y), line, font=hl_font, fill=WHITE + (255,))
        cur_y += line_step

    # Value Proposition Subline
    sub_y = cur_y + 24
    if sub_y < 430:
        sub_font = load_font(["segoeui.ttf", "arial.ttf"], 22)
        sub_max_lines = 3 if sub_y <= 355 else 2
        sub_lines = wrap_text(ui_draw, description.strip(), sub_font, max_text_w, sub_max_lines)
        for sl in sub_lines:
            if sub_y > 462:
                break
            ui_draw.text((lx, sub_y), sl, font=sub_font, fill=SLATE_LIGHT + (255,))
            sub_y += 32

    # Bottom Editorial Masthead Bar
    div_y = 502
    ui_draw.line([(lx, div_y), (lx + max_text_w, div_y)], fill=(255, 255, 255, 42), width=1)
    canvas = Image.alpha_composite(canvas, ui_layer)

    brand_x = lx
    if logo_img is not None:
        logo_h = 46
        logo_w = int(logo_img.width * (logo_h / logo_img.height))
        small_logo = logo_img.resize((logo_w, logo_h), Image.Resampling.LANCZOS)
        canvas.paste(small_logo, (lx, div_y + 18), small_logo)
        brand_x = lx + logo_w + 14

    draw = ImageDraw.Draw(canvas)
    brand_font = load_font(["segoeuib.ttf", "arialbd.ttf"], 17)
    url_font = load_font(["segoeui.ttf", "arial.ttf"], 15)
    draw.text((brand_x, div_y + 19), f"LION HEART ADVERTISING  ·  {footer_tag}", font=brand_font, fill=GOLD + (255,))
    short_url = f"lionheartadvertising.com{'' if route == '/' else route}"
    if len(short_url) > 56:
        short_url = short_url[:53] + "…"
    draw.text((brand_x, div_y + 44), short_url, font=url_font, fill=SLATE_MUTED + (255,))

    return canvas.convert("RGB")


def extract_route_records(manifest: Dict[str, Dict[str, object]]) -> List[Dict[str, object]]:
    """Extract canonical route, H1, description, existing OG, and best photo from .next/server/app."""
    by_public_path: Dict[str, Dict[str, object]] = {}
    by_page_path: Dict[str, Dict[str, object]] = {}
    for k, v in manifest.items():
        by_public_path[str(v.get("publicPath") or "")] = v
        by_page_path[str(v.get("pagePath") or "")] = v

    records: List[Dict[str, object]] = []
    for html_file in sorted(NEXT_APP_DIR.rglob("*.html")):
        rel = html_file.relative_to(NEXT_APP_DIR).as_posix()
        if rel.startswith("_") or "/_" in rel:
            continue
        route = "/" + rel[:-5]
        route = re.sub(r"/index$", "", route) or "/"
        if route == "/index":
            route = "/"

        content = html_file.read_text(encoding="utf-8", errors="ignore")

        h1_m = re.search(r"<h1[^>]*>([\s\S]*?)</h1>", content, re.I)
        title_m = re.search(r"<title[^>]*>([\s\S]*?)</title>", content, re.I)
        desc_m = (
            re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']*)["\']', content, re.I)
            or re.search(r'<meta[^>]+content=["\']([^"\']*)["\'][^>]+name=["\']description["\']', content, re.I)
        )
        og_m = (
            re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']*)["\']', content, re.I)
            or re.search(r'<meta[^>]+content=["\']([^"\']*)["\'][^>]+property=["\']og:image["\']', content, re.I)
        )

        h1 = clean_text(h1_m.group(1)) if h1_m else clean_text(title_m.group(1) if title_m else route)
        title = clean_text(title_m.group(1)) if title_m else h1
        desc = clean_text(desc_m.group(1)) if desc_m else title
        current_og = og_m.group(1).strip() if og_m else ""

        # Check if already using a custom editorial batch graphic (CRO/Voice/AEO 30 guides)
        is_custom_batch = (
            bool(current_og)
            and "/assets/og-share-banner.jpg" not in current_og
            and "/images/og/" not in current_og
        )

        # Find best local photo from JSON-LD ImageObject or manifest
        photo_rel = None
        is_portrait = False
        if route == "/founder":
            photo_rel = "/images/peter-dimaira-digital-marketing-specialist.jpg"
            is_portrait = True
        else:
            for m in re.finditer(r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>([\s\S]*?)</script>', content, re.I):
                try:
                    data = json.loads(m.group(1).strip())
                except Exception:
                    continue
                nodes = data.get("@graph", [data]) if isinstance(data, dict) else []
                for node in nodes:
                    if isinstance(node, dict) and node.get("@type") == "ImageObject":
                        node_id = str(node.get("@id") or "")
                        url = str(node.get("url") or node.get("contentUrl") or "")
                        if "#primaryimage" in node_id and url.startswith("https://lionheartadvertising.com/"):
                            cand = url.replace("https://lionheartadvertising.com", "")
                            if (PUBLIC_DIR / cand.lstrip("/")).exists():
                                photo_rel = cand
                                break
                if photo_rel:
                    break

        if not photo_rel and route in by_page_path:
            photo_rel = str(by_page_path[route].get("publicPath"))

        if not photo_rel or not (PUBLIC_DIR / photo_rel.lstrip("/")).exists():
            photo_rel = "/images/hero-home-atlantic-highlands-nj.jpg"
            if not (PUBLIC_DIR / photo_rel.lstrip("/")).exists():
                photo_rel = str(manifest["hero-home"]["publicPath"])

        m_entry = by_public_path.get(photo_rel) or by_page_path.get(route) or {}
        hub_slug = str(m_entry.get("geoHub") or ("delray-beach-fl" if "-fl" in route else "atlantic-highlands-nj"))
        kws = list(m_entry.get("keywords") or [])
        if not kws:
            kws = [h1[:60], "Lion Heart Advertising", "SEO AEO GEO AI Voice"]

        records.append(
            {
                "route": route,
                "h1": h1,
                "title": title,
                "description": desc,
                "current_og": current_og,
                "is_custom_batch": is_custom_batch,
                "photo_rel": photo_rel,
                "is_portrait": is_portrait,
                "hub_slug": hub_slug,
                "keywords": kws,
            }
        )
    return records


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    OG_DIR.mkdir(parents=True, exist_ok=True)
    logo_img = Image.open(LOGO_PATH).convert("RGBA") if LOGO_PATH.exists() else None

    records = extract_route_records(manifest)
    og_map: Dict[str, Dict[str, object]] = {}
    generated = 0
    preserved = 0

    for rec in records:
        route = str(rec["route"])
        if rec["is_custom_batch"]:
            rel_existing = str(rec["current_og"]).replace("https://lionheartadvertising.com", "")
            og_map[route] = {
                "path": rel_existing,
                "width": 1280,
                "height": 720,
                "alt": f"{rec['h1']} — Lion Heart Advertising",
            }
            preserved += 1
            continue

        filename = route_to_filename(route)
        out_path = OG_DIR / filename
        src_path = PUBLIC_DIR / str(rec["photo_rel"]).lstrip("/")

        card = render_og_card(
            route=route,
            headline=str(rec["h1"]),
            description=str(rec["description"]),
            source_image_path=src_path,
            logo_img=logo_img,
            is_portrait=bool(rec["is_portrait"]),
        )

        # Save progressive JPEG + inject page-specific EXIF 2.32 + GPS + Adobe XMP/IPTC
        buf = io.BytesIO()
        card.save(buf, format="JPEG", quality=84, optimize=True, progressive=True, subsampling="4:2:0")

        hub = geo.GEO_HUBS.get(str(rec["hub_slug"]), geo.GEO_HUBS["atlantic-highlands-nj"])
        target_url = f"{geo.HQ_WEBSITE}{'' if route == '/' else route}"
        kws = list(dict.fromkeys([*rec["keywords"], "social share card", *hub.keywords[:4]]))
        exif_b = geo.build_exif_bytes(
            hub,
            str(rec["title"]),
            f"{rec['h1']} | Social Share Card",
            str(rec["description"]),
            kws,
        )
        xmp_b = geo.build_xmp_packet(
            hub,
            str(rec["title"]),
            f"{rec['h1']} | Social Share Card",
            str(rec["description"]),
            kws,
            target_url,
        )
        tagged = geo.inject_exif_and_xmp_into_jpeg_bytes(buf.getvalue(), exif_b, xmp_b)
        out_path.write_bytes(tagged)

        og_map[route] = {
            "path": f"/images/og/{filename}",
            "width": CARD_W,
            "height": CARD_H,
            "alt": f"{rec['h1']} — Lion Heart Advertising",
        }
        generated += 1

    OUT_MAP_PATH.write_text(json.dumps(og_map, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    sizes = [f.stat().st_size for f in OG_DIR.glob("*.jpg")]
    avg_kb = round((sum(sizes) / max(1, len(sizes))) / 1024, 1)
    total_mb = round(sum(sizes) / (1024 * 1024), 2)
    print(
        f"OG Cards Complete: {generated} generated ({avg_kb} KB avg, {total_mb} MB total) + "
        f"{preserved} custom infographic cards preserved = {len(og_map)} unique routes mapped -> lib/og-cards.json"
    )


if __name__ == "__main__":
    main()
