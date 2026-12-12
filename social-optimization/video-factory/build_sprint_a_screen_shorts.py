#!/usr/bin/env python3
"""
Lion Heart Advertising — Sprint A Screen-Share Narrated Shorts Factory (Days 9-14: Dec 18-23)
Turns silent/raw screen recordings in social-optimization/raw-drops/02-screen-recordings/ into
6 broadcast-grade 9:16 vertical YouTube Shorts (1080x1920) + 6 matching 1280x720 thumbnails:
  - Smart pixel-accurate cropping (zero DevTools bars, zero wasted white margins)
  - Sleek Navy/Gold Picture-in-Frame browser & iPhone bezels + top Hook Headline
  - Trimmed to exact active scrolling/highlighting windows (zero frozen dead opening seconds)
  - Mutes raw recording audio; synthesizes crisp neural voiceover + word-synced captions + gentle underscore
  - Smooth 0.30s xfade into branded Lion Heart Advertising CTA Closer
  - Broadcast -14 LUFS loudness normalization, H.264 30fps MP4 (+faststart)
"""

from __future__ import annotations

import asyncio
import json
import subprocess
import tempfile
import time
from pathlib import Path

import edge_tts
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont, ImageOps

from chop_raw_video import render_youtube_thumbnail

ROOT = Path(__file__).resolve().parents[2]
REC_DIR = ROOT / "social-optimization" / "raw-drops" / "02-screen-recordings"
OUT_DIR = ROOT / "social-optimization" / "video-factory" / "rendered-shorts"
THUMB_DIR = ROOT / "social-optimization" / "video-factory" / "thumbnails"
OUT_DIR.mkdir(parents=True, exist_ok=True)
THUMB_DIR.mkdir(parents=True, exist_ok=True)

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_SEMI = r"C:\Windows\Fonts\seguisb.ttf"
LION_ICON_PATH = ROOT / "public" / "assets" / "lion-icon.png"

VOICE = "en-US-AndrewMultilingualNeural"

W, H = 1080, 1920
NAVY = (7, 26, 47)
NAVY_MID = (11, 54, 85)
AMBER = (221, 153, 51)
ORANGE = (236, 120, 52)
WHITE = (255, 255, 255)
SLATE = (214, 226, 238)

SPRINT_A_SHORTS = [
    {
        "day": 9,
        "slug": "day-09-bing-ads-vs-google-ads-2026",
        "sourceFile": "Recording 2026-12-11 231125.mp4",
        "ss": 1.0,
        "span": 35.0,
        "crop": "880:880:40:25",
        "frameType": "browser",
        "badge": "BING ADS 2026",
        "headline": ["40% CHEAPER CLICKS", "ON MICROSOFT BING"],
        "thumbImage": "/images/blog/benefits-of-bing-ads-microsoft-advertising-chatgpt-nj.jpg",
        "thumbHook": "40% CHEAPER PPC CLICKS",
        "narration": (
            "Everyone is bidding Google Ads up to eighty dollars a click right now, while completely ignoring the exact same local buyers on Bing for forty percent less. "
            "Look right here at a live Monmouth County roofing search on Bing. "
            "Far fewer advertisers competing means thirty to forty-five percent lower Cost Per Click across home services, medical, legal, and B2B searches. "
            "Even better, Microsoft Advertising reaches affluent desktop buyers across Bing, Yahoo, DuckDuckGo, Microsoft Copilot, and ChatGPT Search—plus you can layer native LinkedIn job-title targeting right onto your bids. "
            "Stop overpaying on Google alone. Read our complete 2026 Bing Ads playbook at Lion Heart Advertising dot com, or call 732-757-4841."
        ),
    },
    {
        "day": 10,
        "slug": "day-10-mobile-landing-page-ux-checklist",
        "sourceFile": "Recording 2026-12-11 231523.mp4",
        "ss": 35.5,
        "span": 18.5,
        "crop": "404:860:213:74",
        "frameType": "phone",
        "badge": "MOBILE CRO UX",
        "headline": ["OPEN YOUR SITE", "ON YOUR PHONE"],
        "thumbImage": "/images/blog/high-converting-local-service-landing-page-mobile-ux.jpg",
        "thumbHook": "2X LANDING PAGE LEADS",
        "narration": (
            "You do not need double the traffic to double your leads. You just need to fix what happens on a smartphone screen. "
            "Over seventy-five percent of local buyers visit your website from their phone. If they hit a slow slider, tiny text, or a buried phone number, they bounce straight back to Google in three seconds. "
            "Look at how a high-converting mobile page is engineered instead. "
            "Exact service and territory clarity above the fold. Verified five-star proof, real client rank lifts, and transparent pricing as you scroll. "
            "And a sticky thumb-zone call and free audit dock pinned cleanly at the bottom of the screen. "
            "Lifting mobile conversion from two-point-five percent to five percent doubles your ad budget for zero dollars. Grab our mobile UX checklist at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 11,
        "slug": "day-11-digital-pr-vs-spammy-backlinks",
        "sourceFile": "Recording 2026-12-11 231729.mp4",
        "ss": 24.0,
        "span": 22.0,
        "crop": "880:870:490:58",
        "frameType": "browser",
        "badge": "DIGITAL PR SEO",
        "headline": ["5 PR LINKS BEAT", "500 SPAM LINKS"],
        "thumbImage": "/images/blog/earned-backlinks-digital-pr-vs-spammy-link-building.jpg",
        "thumbHook": "5 PR LINKS > 500 SPAM LINKS",
        "narration": (
            "Buying a one hundred ninety-nine dollar pack of five hundred high-DA backlinks is the fastest way to bury your business website in 2026. "
            "Look at this side-by-side breakdown. Google's SpamBrain and Ahrefs instantly spot link farms, private blog networks, and recycled guest-post blasts—giving you zero real traffic and high penalty risk. "
            "What actually builds permanent authority in both Google and ChatGPT? "
            "Five earned editorial mentions from real local news outlets, chambers of commerce, supplier partners, and original data guides that journalists actually cite. "
            "Protect the backlinks you already earned and build real brand trust that compounds for years. Read our white-hat Digital PR guide at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 12,
        "slug": "day-12-youtube-video-seo-videoobject-schema",
        "sourceFile": "Recording 2026-12-11 232101.mp4",
        "ss": 18.0,
        "span": 23.5,
        "crop": "980:890:240:25",
        "frameType": "browser",
        "badge": "YOUTUBE VIDEO SEO",
        "headline": ["WHY GOOD VIDEOS", "DIE AT 40 VIEWS"],
        "thumbImage": "/images/blog/video-seo-youtube-videoobject-schema-lead-generation.jpg",
        "thumbHook": "RANK VIDEOS ON GOOGLE",
        "narration": (
            "You spent three thousand dollars filming a sharp company video, uploaded it to YouTube with a random file name, and watched it stall at forty views. "
            "YouTube is the second largest search engine on Earth, and Google surfaces video results right above traditional organic links—but only when you give crawlers structured clues. "
            "Flip these five Video SEO switches on every upload. "
            "One, front-load a real buyer-question title with timestamped chapters. "
            "Two, add clean captions and a full on-page transcript. "
            "Three, embed validated VideoObject JSON-LD schema on your matching website page. "
            "Four, put your website link and phone number in the top two lines. And five, use lazy-loaded embeds so mobile speed stays at one hundred. "
            "Copy our full Video SEO checklist at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 13,
        "slug": "day-13-cost-per-lead-cac-marketing-metrics",
        "sourceFile": "Recording 2026-12-11 232239.mp4",
        "ss": 34.0,
        "span": 22.0,
        "crop": "860:860:370:60",
        "frameType": "browser",
        "badge": "MARKETING ROI",
        "headline": ["IMPRESSIONS DON'T", "MAKE PAYROLL"],
        "thumbImage": "/images/blog/measuring-lead-generation-effectiveness-cpl-cac-roi-nj.jpg",
        "thumbHook": "4 METRICS THAT MATTER",
        "narration": (
            "If your marketing agency emails a twenty-page PDF bragging about impressions and clicks, but cannot tell you what a booked customer actually cost, you are paying for vanity theater. "
            "Look right here at the exact formulas that tell the whole truth on a single monthly scorecard. "
            "Demand four hard numbers every thirty days. "
            "First, Cost Per Qualified Lead—filtering out spam and wrong numbers. "
            "Second, your live Call Answer and sixty-second missed-call rescue rate. "
            "Third, Customer Acquisition Cost—total marketing spend divided by closed paying jobs. "
            "And fourth, your Lifetime Value to Acquisition Cost ratio, targeting three-to-one or higher. "
            "Steal our closed-loop attribution scorecard free at Lion Heart Advertising dot com, or call 732-757-4841."
        ),
    },
    {
        "day": 14,
        "slug": "day-14-short-form-video-ads-3-second-hook",
        "sourceFile": "Recording 2026-12-11 232101.mp4",
        "ss": 39.5,
        "span": 36.0,
        "crop": "476:860:778:58",
        "frameType": "phone",
        "badge": "SHORT-FORM ADS",
        "headline": ["KILL THE 4-SECOND", "SPINNING LOGO"],
        "thumbImage": "/images/blog/short-form-commercial-video-ads-that-actually-convert.jpg",
        "thumbHook": "3-SECOND VIDEO HOOKS",
        "narration": (
            "If your business video ad opens with a four-second spinning 3D logo, eighty percent of viewers already swiped past before you said word one. "
            "Watch how high-converting vertical Shorts and Reels are structured instead—following four disciplined beats. "
            "Beat one, seconds zero to three: open with a sharp local pain-point hook that stops the thumb immediately. "
            "Beat two, seconds four to eighteen: show unmistakable visual proof—real numbers, real work, or live search results. "
            "Beat three, seconds nineteen to thirty-five: crush the buyer's number-one pricing or trust objection head-on. "
            "And beat four: close with bold mobile-safe burned captions and one crystal-clear call to action. "
            "Copy our four-beat commercial video script template at Lion Heart Advertising dot com."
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


def build_frame_overlay(cfg: dict, lion_icon: Image.Image, out_png: Path) -> tuple[int, int, int, int]:
    """Build 1080x1920 Navy frame with transparent rounded cutout for live screen video."""
    canvas = make_vertical_gradient(W, H, (*NAVY, 255), (*NAVY_MID, 255))
    draw = ImageDraw.Draw(canvas)

    # Top brand header pill + badge
    px, py = 52, 86
    draw.rounded_rectangle([px, py, px + 520, py + 74], radius=37, fill=(7, 26, 47, 240), outline=(*AMBER, 215), width=2)
    canvas.alpha_composite(make_circle_avatar(lion_icon, 56), (px + 10, py + 9))
    draw.text((px + 80, py + 13), "LION HEART ADVERTISING", font=load_font(FONT_BOLD, 24), fill=WHITE)
    draw.text((px + 80, py + 43), "NJ HQ & DELRAY BEACH FL • EST. 2009", font=load_font(FONT_SEMI, 15), fill=AMBER)

    f_b = load_font(FONT_BOLD, 21)
    bw = draw.textbbox((0, 0), cfg["badge"], font=f_b)[2] + 42
    draw.rounded_rectangle([W - 52 - bw, py + 11, W - 52, py + 63], radius=26, fill=(*ORANGE, 248))
    draw.text((W - 52 - bw + 21, py + 22), cfg["badge"], font=f_b, fill=WHITE)

    # Bold 2-line Hook Headline centered cleanly above the live screen cutout
    f_h = load_font(FONT_BOLD, 66)
    y = 186
    for idx, ln in enumerate(cfg["headline"]):
        lw = draw.textbbox((0, 0), ln, font=f_h)[2]
        draw.text(((W - lw) // 2 + 3, y + 4), ln, font=f_h, fill=(0, 0, 0, 180))
        draw.text(((W - lw) // 2, y), ln, font=f_h, fill=AMBER if idx == 1 else WHITE)
        y += 74

    # Cutout geometry: wide browser frame OR sleek centered vertical phone bezel
    if cfg["frameType"] == "phone":
        box_w, box_h = 540, 1004
        box_x = (W - box_w) // 2
        box_y = 358
        rad = 44
    else:
        box_w, box_h = 984, 974
        box_x = (W - box_w) // 2
        box_y = 374
        rad = 26

    # Punch transparent rounded hole in alpha channel so live video shows through crisply
    alpha = canvas.getchannel("A")
    adraw = ImageDraw.Draw(alpha)
    adraw.rounded_rectangle([box_x, box_y, box_x + box_w, box_y + box_h], radius=rad, fill=0)
    canvas.putalpha(alpha)

    # Draw crisp gold bezel border around cutout + tiny "LIVE WALKTHROUGH" pill at top edge of bezel
    draw = ImageDraw.Draw(canvas)
    draw.rounded_rectangle(
        [box_x - 3, box_y - 3, box_x + box_w + 3, box_y + box_h + 3],
        radius=rad + 2,
        outline=(*AMBER, 235),
        width=4,
    )
    if cfg["frameType"] == "browser":
        # Subtle decorative browser top dots pill
        tag_txt = "LIVE SCREEN WALKTHROUGH"
        f_t = load_font(FONT_BOLD, 18)
        tw = draw.textbbox((0, 0), tag_txt, font=f_t)[2] + 34
        tx = (W - tw) // 2
        draw.rounded_rectangle([tx, box_y - 18, tx + tw, box_y + 14], radius=16, fill=(7, 26, 47, 255), outline=(*AMBER, 235), width=2)
        draw.text((tx + 17, box_y - 13), tag_txt, font=f_t, fill=AMBER)

    canvas.save(out_png)
    return box_x, box_y, box_w, box_h


def build_cta_closer(lion_icon: Image.Image, out_png: Path) -> None:
    c = make_vertical_gradient(W, H, (*NAVY_MID, 255), (*NAVY, 255))
    d = ImageDraw.Draw(c)
    av = make_circle_avatar(lion_icon, 210)
    d.ellipse([W // 2 - 114, 280, W // 2 + 114, 508], fill=(7, 26, 47, 255), outline=AMBER, width=6)
    c.alpha_composite(av, (W // 2 - 105, 289))

    f_ct = load_font(FONT_BOLD, 66)
    for idx, ln in enumerate(["FREE LIVE AI", "VISIBILITY AUDIT"]):
        lw = d.textbbox((0, 0), ln, font=f_ct)[2]
        d.text(((W - lw) // 2, 558 + idx * 80), ln, font=f_ct, fill=AMBER if idx == 1 else WHITE)

    f_cs = load_font(FONT_SEMI, 34)
    for idx, ln in enumerate(["Google Maps • ChatGPT • Core Web Vitals", "Month-to-Month Plans from $499/mo • Zero Lock-In"]):
        lw = d.textbbox((0, 0), ln, font=f_cs)[2]
        d.text(((W - lw) // 2, 752 + idx * 48), ln, font=f_cs, fill=SLATE)

    d.rounded_rectangle([84, 904, W - 84, 1020], radius=24, fill=ORANGE)
    f_u = load_font(FONT_BOLD, 42)
    ut = "LIONHEARTADVERTISING.COM"
    uw = d.textbbox((0, 0), ut, font=f_u)[2]
    d.text(((W - uw) // 2, 936), ut, font=f_u, fill=WHITE)

    f_ph = load_font(FONT_BOLD, 54)
    pt = "CALL: (732) 757-4841"
    pw = d.textbbox((0, 0), pt, font=f_ph)[2]
    d.text(((W - pw) // 2, 1072), pt, font=f_ph, fill=AMBER)

    f_lo = load_font(FONT_SEMI, 28)
    lt = "Atlantic Highlands, NJ HQ  •  Delray Beach, FL Hub"
    lw = d.textbbox((0, 0), lt, font=f_lo)[2]
    d.text(((W - lw) // 2, 1160), lt, font=f_lo, fill=SLATE)
    c.convert("RGB").save(out_png)


def fmt_ass_time(sec: float) -> str:
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    cs = min(99, int(round((sec - int(sec)) * 100)))
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


async def synth_voice_and_ass(text: str, audio_path: Path, ass_path: Path) -> float:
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

    total_dur = words[-1][1] + 0.85

    chunks = []
    i = 0
    while i < len(words):
        grp = []
        clen = 0
        while i < len(words) and len(grp) < 3:
            w = words[i]
            nlen = clen + (1 if grp else 0) + len(w[2])
            if grp and nlen > 22:
                break
            grp.append(w)
            clen = nlen
            i += 1
            if w[2].endswith((".", "!", "?", ":")):
                break
        chunks.append((grp[0][0], grp[-1][1], " ".join(x[2] for x in grp).upper()))

    lines = ["""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: ShortCap,Segoe UI,64,&H00FFFFFF,&H003399DD,&H00071A2F,&H90000000,-1,0,0,0,100,100,1,0,1,6,2,2,90,90,365,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]
    for idx, (st, en, cap) in enumerate(chunks):
        if idx + 1 < len(chunks):
            en = min(en + 0.10, chunks[idx + 1][0])
        safe = cap.replace("{", "(").replace("}", ")")
        lines.append(f"Dialogue: 0,{fmt_ass_time(st)},{fmt_ass_time(en)},ShortCap,,0,0,0,,{safe}")
    ass_path.write_text("\n".join(lines), encoding="utf-8")
    return total_dur


def render_day_short(cfg: dict, lion_icon: Image.Image) -> tuple[Path, Path, float]:
    out_mp4 = OUT_DIR / f"{cfg['slug']}.mp4"
    out_thumb = THUMB_DIR / f"{cfg['slug']}-thumb.jpg"

    render_youtube_thumbnail(ROOT / "public" / cfg["thumbImage"].lstrip("/"), cfg["thumbHook"], cfg["badge"], out_thumb)

    with tempfile.TemporaryDirectory() as td:
        tdir = Path(td)
        audio_mp3 = tdir / "voice.mp3"
        ass_file = tdir / "captions.ass"
        frame_png = tdir / "frame.png"
        cta_png = tdir / "cta.png"

        total_dur = asyncio.run(synth_voice_and_ass(cfg["narration"], audio_mp3, ass_file))
        box_x, box_y, box_w, box_h = build_frame_overlay(cfg, lion_icon, frame_png)
        build_cta_closer(lion_icon, cta_png)

        fade = 0.30
        cta_dur = 6.2
        screen_dur = max(12.0, total_dur - cta_dur + fade + 0.3)
        # Smoothly pace the active screen window across screen_dur
        pts_factor = (screen_dur + 0.35) / max(1.0, cfg["span"])
        cta_frames = int(round((cta_dur + 0.5) * 30))

        ass_esc = str(ass_file.resolve()).replace("\\", "/").replace(":", "\\:")

        fc = [
            f"color=c=#071a2f:s={W}x{H}:r=30:d={screen_dur:.3f}[base]",
            (
                f"[0:v]setpts={pts_factor:.4f}*(PTS-STARTPTS),fps=30,"
                f"crop={cfg['crop']},"
                f"scale={box_w}:{box_h}:force_original_aspect_ratio=increase,"
                f"crop={box_w}:{box_h},setsar=1,"
                f"trim=duration={screen_dur:.3f},setpts=PTS-STARTPTS[scr]"
            ),
            f"[base][scr]overlay={box_x}:{box_y}:shortest=1[comp1]",
            "[1:v]format=rgba[frm]",
            f"[comp1][frm]overlay=0:0:eof_action=repeat,trim=duration={screen_dur:.3f},setpts=PTS-STARTPTS,format=yuv420p[s0]",
            (
                f"[2:v]scale={W}:{H},zoompan=z='min(zoom+0.0004,1.04)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
                f"d={cta_frames}:s={W}x{H}:fps=30,format=yuv420p,setpts=PTS-STARTPTS[s1]"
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
            "-ss", f"{cfg['ss']:.2f}", "-t", f"{cfg['span']:.2f}", "-i", str(REC_DIR / cfg["sourceFile"]),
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
            raise RuntimeError(f"FFmpeg error on Day {cfg['day']}:\n{res.stderr[-2500:]}")

    return out_mp4, out_thumb, total_dur


def main() -> None:
    lion_icon = Image.open(LION_ICON_PATH).convert("RGBA")
    manifest = []
    for idx, cfg in enumerate(SPRINT_A_SHORTS):
        if idx > 0:
            time.sleep(1.5)
        mp4, thumb, dur = render_day_short(cfg, lion_icon)
        sz = mp4.stat().st_size
        print(f"Day {cfg['day']:02d} Short OK: {mp4.name} | {dur:.1f}s | {sz/1024/1024:.2f} MB", flush=True)
        manifest.append({
            "day": cfg["day"],
            "slug": cfg["slug"],
            "sourceRecording": cfg["sourceFile"],
            "mp4": str(mp4),
            "thumb": str(thumb),
            "durationSec": round(dur, 1),
            "bytes": sz,
        })
    (OUT_DIR / "week2-sprint-a-manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"ALL {len(manifest)}/6 Week 2 Sprint A Shorts + Thumbnails rendered cleanly!", flush=True)


if __name__ == "__main__":
    main()
