#!/usr/bin/env python3
"""
Lion Heart Advertising — Raw Video Chopping, Vertical 9:16 Reframing, Caption Burn-In & Thumbnail Factory
Uses bundled FFmpeg 9.0.2 (imageio_ffmpeg) + Pillow to turn any raw founder recording, screen recording,
or voice memo dropped in social-optimization/raw-drops/ into upload-ready YouTube 16:9, 9:16 Shorts,
and 1280x720 high-CTR thumbnails.

Usage examples:
  # Chop a single vertical 9:16 Short (00:12 -> 00:58) with audio normalization + SRT captions:
  python chop_raw_video.py slice --input ../raw-drops/01-founder-videos/raw.mp4 --start 12 --end 58 --out rendered-shorts/clip-01.mp4 --srt clip-01.srt

  # Create a high-CTR 1280x720 YouTube thumbnail from any photo/frame + 3-4 word power hook:
  python chop_raw_video.py thumb --image ../../public/images/blog/why-missed-calls-cost-local-businesses-thousands-ai-voice.jpg --hook "$100K LOST TO VOICEMAIL" --out rendered-shorts/thumb-day-01.jpg
"""

from __future__ import annotations

import argparse
import subprocess
from pathlib import Path

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont, ImageOps

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
ROOT = Path(__file__).resolve().parents[2]
FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
LION_ICON = ROOT / "public" / "assets" / "lion-icon.png"


def run_ff(cmd: list[str]) -> None:
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg failed:\n{res.stderr[-1500:]}")


def slice_to_short(inp: Path, out: Path, start: float, end: float, srt: Path | None, vertical: bool = True) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    dur = max(1.0, end - start)
    vf_parts = []
    if vertical:
        # Smart center-crop + scale to 1080x1920 9:16 vertical Short
        vf_parts.append("scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1")
    else:
        vf_parts.append("scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=#071a2f,setsar=1")

    if srt and srt.exists():
        # Escape Windows path for FFmpeg subtitles filter
        srt_esc = str(srt.resolve()).replace("\\", "/").replace(":", "\\:")
        style = (
            "FontName=Segoe UI,FontSize=18,Bold=1,PrimaryColour=&H00FFFFFF,"
            "OutlineColour=&H00071A2F,BorderStyle=1,Outline=3,Shadow=1,"
            "Alignment=2,MarginV=68"
        )
        vf_parts.append(f"subtitles='{srt_esc}':force_style='{style}'")

    cmd = [
        FFMPEG, "-y",
        "-ss", f"{start:.2f}",
        "-i", str(inp),
        "-t", f"{dur:.2f}",
        "-vf", ",".join(vf_parts),
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-r", "30",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart",
        str(out),
    ]
    run_ff(cmd)
    print(f"Rendered clip: {out} ({out.stat().st_size:,} bytes)")


def render_youtube_thumbnail(image_path: Path, hook: str, badge: str, out: Path) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    W, H = 1280, 720
    src = ImageOps.fit(Image.open(image_path).convert("RGB"), (W, H), method=Image.Resampling.LANCZOS).convert("RGBA")

    # Left-side dark navy contrast gradient so giant power text pops on mobile thumbnails
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    px = overlay.load()
    for x in range(W):
        t = max(0.0, 1.0 - (x / (W * 0.78)))
        alpha = int(235 * (t ** 1.15))
        for y in range(H):
            px[x, y] = (7, 26, 47, alpha)
    src.alpha_composite(overlay)

    draw = ImageDraw.Draw(src)
    # Top-left amber/orange badge
    f_badge = ImageFont.truetype(FONT_BOLD, 28)
    bb = draw.textbbox((0, 0), badge.upper(), font=f_badge)
    bw = bb[2] - bb[0] + 44
    draw.rounded_rectangle([54, 48, 54 + bw, 102], radius=12, fill=(236, 120, 52, 245))
    draw.text((76, 59), badge.upper(), font=f_badge, fill=(255, 255, 255))

    # Giant 2-3 line hook text (kept strictly inside left 43% dark-gradient safe zone away from centered faces)
    words = hook.upper().split()
    f_hook = ImageFont.truetype(FONT_BOLD, 76)
    lines, cur = [], ""
    for w in words:
        cand = f"{cur} {w}".strip()
        if draw.textbbox((0, 0), cand, font=f_hook)[2] <= 480 or not cur:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)

    y = 152
    for idx, ln in enumerate(lines[:4]):
        fill = (221, 153, 51) if idx == len(lines) - 1 else (255, 255, 255)
        draw.text((58, y + 4), ln, font=f_hook, fill=(0, 0, 0, 185))
        draw.text((54, y), ln, font=f_hook, fill=fill)
        y += 88

    # Bottom-left brand strip
    f_foot = ImageFont.truetype(FONT_BOLD, 26)
    draw.rectangle([54, 620, 144, 626], fill=(221, 153, 51))
    draw.text((54, 640), "LION HEART ADVERTISING  •  NJ & FL", font=f_foot, fill=(220, 232, 245))

    src.convert("RGB").save(out, format="JPEG", quality=90, optimize=True)
    print(f"Rendered 1280x720 YouTube thumbnail: {out}")


def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)

    s1 = sub.add_parser("slice")
    s1.add_argument("--input", required=True, type=Path)
    s1.add_argument("--start", required=True, type=float)
    s1.add_argument("--end", required=True, type=float)
    s1.add_argument("--out", required=True, type=Path)
    s1.add_argument("--srt", type=Path, default=None)
    s1.add_argument("--landscape", action="store_true")

    s2 = sub.add_parser("thumb")
    s2.add_argument("--image", required=True, type=Path)
    s2.add_argument("--hook", required=True)
    s2.add_argument("--badge", default="2026 PLAYBOOK")
    s2.add_argument("--out", required=True, type=Path)

    args = p.parse_args()
    if args.cmd == "slice":
        slice_to_short(args.input, args.out, args.start, args.end, args.srt, vertical=not args.landscape)
    elif args.cmd == "thumb":
        render_youtube_thumbnail(args.image, args.hook, args.badge, args.out)


if __name__ == "__main__":
    main()
