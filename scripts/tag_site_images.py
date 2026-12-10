#!/usr/bin/env python3
"""
Lion Heart Advertising — Complete Site Hero & Blog Image Geo-EXIF / XMP + WebP Speed Optimizer
----------------------------------------------------------------------------------------------
Reads lib/image-manifest.json and a source image map JSON, then generates THREE geo-tagged
static assets per image for maximum Core Web Vitals speed + full search/AI metadata fidelity:
  1. <name>.jpg      (1280x720 progressive sRGB JPEG, quality=80, full EXIF 2.32 + GPS + XMP/IPTC)
  2. <name>.webp     (1280x720 WebP, quality=78, embedded EXIF + GPS + XMP/IPTC — ~65-75% lighter)
  3. <name>-sm.webp  (640x360 mobile/card WebP, quality=76, embedded EXIF + GPS + XMP/IPTC — ~88% lighter)

Also generates lightweight WebP companions for brand logos and showcase case-study images.

Usage:
  python scripts/tag_site_images.py --sources path/to/raw_sources.json
  python scripts/tag_site_images.py --verify-only
"""

from __future__ import annotations

import argparse
import io
import json
import sys
from pathlib import Path
from typing import Dict, List, Tuple

from PIL import Image, ImageOps
from PIL.ExifTags import Base, IFD

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent
sys.path.insert(0, str(SCRIPT_DIR))

import geo_exif_optimizer as geo  # noqa: E402

MANIFEST_PATH = REPO_ROOT / "lib" / "image-manifest.json"
PUBLIC_DIR = REPO_ROOT / "public"
TARGET_SIZE = (1280, 720)
SMALL_SIZE = (640, 360)
JPEG_QUALITY = 80
WEBP_QUALITY = 78
WEBP_SM_QUALITY = 76


def webp_paths_for(jpg_path: Path) -> Tuple[Path, Path]:
    return (
        jpg_path.with_suffix(".webp"),
        jpg_path.with_name(f"{jpg_path.stem}-sm.webp"),
    )


def process_image(
    key: str,
    src_path: Path,
    meta: Dict[str, object],
) -> Dict[str, object]:
    hub_slug = str(meta["geoHub"])
    if hub_slug not in geo.GEO_HUBS:
        raise KeyError(f"Unknown geoHub '{hub_slug}' for image key '{key}'")
    hub = geo.GEO_HUBS[hub_slug]

    public_rel = str(meta["publicPath"]).lstrip("/")
    dest_path = PUBLIC_DIR / public_rel
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    webp_path, webp_sm_path = webp_paths_for(dest_path)

    page_path = str(meta["pagePath"])
    target_url = f"{geo.HQ_WEBSITE}{'' if page_path == '/' else page_path}"
    title = str(meta["title"])
    subject = str(meta["subject"])
    description = str(meta["description"])

    page_kws = [str(k) for k in meta["keywords"]]
    combined_kws: List[str] = []
    seen = set()
    for kw in page_kws + list(hub.keywords):
        low = kw.lower().strip()
        if low and low not in seen:
            seen.add(low)
            combined_kws.append(kw)

    exif_bytes = geo.build_exif_bytes(hub, title, subject, description, combined_kws)
    xmp_bytes = geo.build_xmp_packet(hub, title, subject, description, combined_kws, target_url)

    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode != "RGB":
            im = im.convert("RGB")
        fitted = ImageOps.fit(im, TARGET_SIZE, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
        small = fitted.resize(SMALL_SIZE, Image.Resampling.LANCZOS)

        # 1. Progressive optimized sRGB JPEG (canonical SEO/OG/fallback)
        buf = io.BytesIO()
        fitted.save(
            buf,
            format="JPEG",
            quality=JPEG_QUALITY,
            optimize=True,
            progressive=True,
            subsampling="4:2:0",
        )
        tagged_jpeg = geo.inject_exif_and_xmp_into_jpeg_bytes(buf.getvalue(), exif_bytes, xmp_bytes)
        dest_path.write_bytes(tagged_jpeg)

        # 2. Full 1280x720 WebP with native EXIF + GPS + XMP/IPTC embedded
        fitted.save(
            webp_path,
            format="WEBP",
            quality=WEBP_QUALITY,
            method=6,
            exif=exif_bytes,
            xmp=xmp_bytes,
        )

        # 3. Responsive 640x360 mobile/card WebP with native EXIF + GPS + XMP/IPTC embedded
        small.save(
            webp_sm_path,
            format="WEBP",
            quality=WEBP_SM_QUALITY,
            method=6,
            exif=exif_bytes,
            xmp=xmp_bytes,
        )

    return {
        "key": key,
        "dest": str(dest_path.relative_to(REPO_ROOT)),
        "jpg_kb": round(len(tagged_jpeg) / 1024, 1),
        "webp_kb": round(webp_path.stat().st_size / 1024, 1),
        "sm_webp_kb": round(webp_sm_path.stat().st_size / 1024, 1),
        "geo_hub": hub.name,
        "lat": hub.lat,
        "lng": hub.lng,
        "keyword_count": len(combined_kws),
    }


def optimize_brand_and_showcase_assets() -> None:
    """Create crisp WebP companions for brand logos and showcase case-study visuals."""
    assets_dir = PUBLIC_DIR / "assets"
    targets = [
        ("logo-main.png", "logo-main.webp", (300, 222), 88),
        ("logo-dark-bg.png", "logo-dark-bg.webp", (480, 361), 88),
        ("case-aastro.png", "case-aastro.webp", None, 82),
        ("case-diversified.jpg", "case-diversified.webp", None, 82),
        ("case-bigapple.png", "case-bigapple.webp", None, 82),
        ("case-dragon.jpg", "case-dragon.webp", None, 82),
        ("case-panchos.jpg", "case-panchos.webp", None, 82),
        ("case-fred.png", "case-fred.webp", None, 82),
    ]
    hub = geo.GEO_HUBS["atlantic-highlands-nj"]
    exif_b = geo.build_exif_bytes(
        hub,
        "Lion Heart Advertising — Verified NJ & FL Brand & Case Study Asset",
        "Lion Heart Advertising Brand & Portfolio Visual",
        "Optimized WebP asset for Lion Heart Advertising (Atlantic Highlands, NJ & Delray Beach, FL).",
        list(hub.keywords),
    )
    xmp_b = geo.build_xmp_packet(
        hub,
        "Lion Heart Advertising — Verified NJ & FL Brand & Case Study Asset",
        "Lion Heart Advertising Brand & Portfolio Visual",
        "Optimized WebP asset for Lion Heart Advertising (Atlantic Highlands, NJ & Delray Beach, FL).",
        list(hub.keywords),
        f"{geo.HQ_WEBSITE}/showcase",
    )

    for src_name, dest_name, max_size, q in targets:
        src = assets_dir / src_name
        if not src.exists():
            continue
        dest = assets_dir / dest_name
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im)
            if max_size:
                im.thumbnail(max_size, Image.Resampling.LANCZOS)
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
            im.save(dest, format="WEBP", quality=q, method=6, exif=exif_b, xmp=xmp_b)
        print(
            f"[ASSET] {src_name:24s} ({round(src.stat().st_size/1024,1):5.1f} KB) -> "
            f"{dest_name:24s} ({round(dest.stat().st_size/1024,1):5.1f} KB)"
        )


def verify_all(manifest: Dict[str, Dict[str, object]]) -> int:
    failures = 0
    total_jpg_kb = 0.0
    total_webp_kb = 0.0
    total_sm_kb = 0.0

    for key, meta in manifest.items():
        public_rel = str(meta["publicPath"]).lstrip("/")
        fp = PUBLIC_DIR / public_rel
        wp, wsm = webp_paths_for(fp)

        for label, path_obj, expected_size in [
            ("JPG", fp, TARGET_SIZE),
            ("WEBP", wp, TARGET_SIZE),
            ("SM-WEBP", wsm, SMALL_SIZE),
        ]:
            if not path_obj.exists():
                print(f"[MISSING {label}] {key} -> {path_obj}")
                failures += 1
                continue

            raw = path_obj.read_bytes()
            kb = len(raw) / 1024
            if label == "JPG":
                total_jpg_kb += kb
            elif label == "WEBP":
                total_webp_kb += kb
            else:
                total_sm_kb += kb

            has_xmp = b"Iptc4xmpExt:LocationShown" in raw
            with Image.open(path_obj) as im:
                w, h = im.size
                exif = im.getexif()
                gps_ifd = exif.get_ifd(IFD.GPSInfo)
                has_gps = bool(gps_ifd and 2 in gps_ifd and 4 in gps_ifd)
                has_title = bool(exif.get(0x9C9B))
                has_kws = bool(exif.get(0x9C9E))
                has_desc = bool(exif.get(Base.ImageDescription))
                has_rating = exif.get(0x4746) == 5

            if not (
                has_gps
                and has_xmp
                and has_title
                and has_kws
                and has_desc
                and has_rating
                and (w, h) == expected_size
            ):
                print(
                    f"[FAIL {label}] {key}: {w}x{h} gps={has_gps} xmp={has_xmp} "
                    f"title={has_title} kws={has_kws} desc={has_desc} rating={has_rating}"
                )
                failures += 1

    n = max(1, len(manifest))
    print(
        f"Verified {len(manifest)} sets ({len(manifest) * 3} geo-tagged files) | Failures: {failures} | "
        f"Avg JPG: {round(total_jpg_kb / n, 1)} KB | Avg WebP: {round(total_webp_kb / n, 1)} KB | "
        f"Avg 640w WebP: {round(total_sm_kb / n, 1)} KB"
    )
    return failures


def main() -> None:
    parser = argparse.ArgumentParser(description="Geo-EXIF/XMP + WebP optimizer for Lion Heart site images")
    parser.add_argument("--sources", type=str, help="Path to JSON mapping manifest keys -> raw image file paths")
    parser.add_argument("--verify-only", action="store_true", help="Verify all manifest JPEGs & WebPs in public/")
    args = parser.parse_args()

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))

    if args.verify_only:
        sys.exit(verify_all(manifest))

    if not args.sources:
        parser.error("--sources is required unless --verify-only is passed")

    sources: Dict[str, str] = json.loads(Path(args.sources).read_text(encoding="utf-8"))
    missing_keys = []

    for key, meta in manifest.items():
        if key not in sources:
            missing_keys.append(key)
            continue
        src = Path(sources[key])
        if not src.exists():
            raise FileNotFoundError(f"Source file not found for {key}: {src}")
        res = process_image(key, src, meta)
        print(
            f"[OK] {key:38s} | JPG {res['jpg_kb']:5.1f} KB | "
            f"WebP {res['webp_kb']:5.1f} KB | 640w {res['sm_webp_kb']:4.1f} KB"
        )

    if missing_keys:
        print(f"\n[WARN] {len(missing_keys)} manifest keys not in sources: {', '.join(missing_keys)}")

    if "hero-home" in sources:
        og_dest = PUBLIC_DIR / "assets" / "og-share.jpg"
        hub = geo.GEO_HUBS["atlantic-highlands-nj"]
        hm = manifest["hero-home"]
        with Image.open(sources["hero-home"]) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            og_im = ImageOps.fit(im, (1200, 630), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
            buf = io.BytesIO()
            og_im.save(buf, format="JPEG", quality=82, optimize=True, progressive=True)
            raw_og = buf.getvalue()
        exif_b = geo.build_exif_bytes(hub, str(hm["title"]), str(hm["subject"]), str(hm["description"]), list(hm["keywords"]))
        xmp_b = geo.build_xmp_packet(hub, str(hm["title"]), str(hm["subject"]), str(hm["description"]), list(hm["keywords"]), geo.HQ_WEBSITE)
        og_dest.write_bytes(geo.inject_exif_and_xmp_into_jpeg_bytes(raw_og, exif_b, xmp_b))
        print(f"[OK] Refreshed public/assets/og-share.jpg ({round(og_dest.stat().st_size / 1024, 1)} KB)")

    optimize_brand_and_showcase_assets()

    if not missing_keys:
        print("\nRunning full 219-file verification audit...")
        fails = verify_all(manifest)
        if fails > 0:
            sys.exit(1)


if __name__ == "__main__":
    main()
