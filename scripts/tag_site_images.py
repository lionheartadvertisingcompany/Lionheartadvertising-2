#!/usr/bin/env python3
"""
Lion Heart Advertising — Complete Site Hero & Blog Image Geo-EXIF / XMP Tagger
------------------------------------------------------------------------------
Reads lib/image-manifest.json and a source image map JSON, converts each bespoke
generated image to a fast-loading 1280x720 sRGB JPEG (optimized for Core Web Vitals LCP),
and embeds complete page-specific, keyword-specific EXIF 2.32 + GPS WGS-84 + Windows XP
+ Adobe XMP/IPTC Core & Extension metadata tied to the exact target NJ geo hub and page URL.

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
from typing import Dict, List

from PIL import Image, ImageOps
from PIL.ExifTags import Base, IFD

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent
sys.path.insert(0, str(SCRIPT_DIR))

import geo_exif_optimizer as geo  # noqa: E402

MANIFEST_PATH = REPO_ROOT / "lib" / "image-manifest.json"
PUBLIC_DIR = REPO_ROOT / "public"
TARGET_SIZE = (1280, 720)
JPEG_QUALITY = 84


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

    page_path = str(meta["pagePath"])
    target_url = f"{geo.HQ_WEBSITE}{'' if page_path == '/' else page_path}"
    title = str(meta["title"])
    subject = str(meta["subject"])
    description = str(meta["description"])
    # Merge page-specific keywords + hub-specific geo keywords (deduplicated)
    page_kws = [str(k) for k in meta["keywords"]]
    combined_kws: List[str] = []
    seen = set()
    for kw in page_kws + list(hub.keywords):
        low = kw.lower().strip()
        if low and low not in seen:
            seen.add(low)
            combined_kws.append(kw)

    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode != "RGB":
            im = im.convert("RGB")
        fitted = ImageOps.fit(im, TARGET_SIZE, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
        buf = io.BytesIO()
        fitted.save(buf, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=False)
        raw_jpeg = buf.getvalue()

    exif_bytes = geo.build_exif_bytes(hub, title, subject, description, combined_kws)
    xmp_bytes = geo.build_xmp_packet(hub, title, subject, description, combined_kws, target_url)
    tagged_jpeg = geo.inject_exif_and_xmp_into_jpeg_bytes(raw_jpeg, exif_bytes, xmp_bytes)
    dest_path.write_bytes(tagged_jpeg)

    return {
        "key": key,
        "dest": str(dest_path.relative_to(REPO_ROOT)),
        "size_kb": round(len(tagged_jpeg) / 1024, 1),
        "geo_hub": hub.name,
        "lat": hub.lat,
        "lng": hub.lng,
        "page_url": target_url,
        "keyword_count": len(combined_kws),
    }


def verify_all(manifest: Dict[str, Dict[str, object]]) -> int:
    failures = 0
    total_kb = 0.0
    for key, meta in manifest.items():
        public_rel = str(meta["publicPath"]).lstrip("/")
        fp = PUBLIC_DIR / public_rel
        if not fp.exists():
            print(f"[MISSING] {key} -> {fp}")
            failures += 1
            continue

        raw = fp.read_bytes()
        size_kb = len(raw) / 1024
        total_kb += size_kb
        has_xmp = b"http://ns.adobe.com/xap/1.0/" in raw and b"Iptc4xmpExt:LocationShown" in raw

        with Image.open(fp) as im:
            w, h = im.size
            exif = im.getexif()
            gps_ifd = exif.get_ifd(IFD.GPSInfo)
            has_gps = bool(gps_ifd and 2 in gps_ifd and 4 in gps_ifd)
            has_title = bool(exif.get(0x9C9B))
            has_kws = bool(exif.get(0x9C9E))
            has_desc = bool(exif.get(Base.ImageDescription))
            has_rating = exif.get(0x4746) == 5

        if not (has_gps and has_xmp and has_title and has_kws and has_desc and has_rating and w == 1280 and h == 720):
            print(
                f"[FAIL] {key}: {w}x{h} gps={has_gps} xmp={has_xmp} title={has_title} "
                f"kws={has_kws} desc={has_desc} rating={has_rating}"
            )
            failures += 1

    print(
        f"Verified {len(manifest)} images | Failures: {failures} | "
        f"Avg size: {round(total_kb / max(1, len(manifest)), 1)} KB"
    )
    return failures


def main() -> None:
    parser = argparse.ArgumentParser(description="Geo-EXIF/XMP tagger for Lion Heart site images")
    parser.add_argument("--sources", type=str, help="Path to JSON mapping manifest keys -> raw image file paths")
    parser.add_argument("--verify-only", action="store_true", help="Verify all manifest JPEGs in public/")
    args = parser.parse_args()

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))

    if args.verify_only:
        sys.exit(verify_all(manifest))

    if not args.sources:
        parser.error("--sources is required unless --verify-only is passed")

    sources: Dict[str, str] = json.loads(Path(args.sources).read_text(encoding="utf-8"))
    results = []
    missing_keys = []

    for key, meta in manifest.items():
        if key not in sources:
            missing_keys.append(key)
            continue
        src = Path(sources[key])
        if not src.exists():
            raise FileNotFoundError(f"Source file not found for {key}: {src}")
        res = process_image(key, src, meta)
        results.append(res)
        print(
            f"[OK] {key:36s} -> {res['dest']} ({res['size_kb']} KB) | "
            f"{res['geo_hub']} ({res['lat']}, {res['lng']}) | {res['keyword_count']} kws"
        )

    if missing_keys:
        print(f"\n[WARN] {len(missing_keys)} manifest keys not in sources yet: {', '.join(missing_keys)}")

    # Also copy hero-home to public/assets/og-share.jpg (1200x630) with full HQ EXIF/XMP
    if "hero-home" in sources:
        og_dest = PUBLIC_DIR / "assets" / "og-share.jpg"
        hub = geo.GEO_HUBS["atlantic-highlands-nj"]
        hm = manifest["hero-home"]
        with Image.open(sources["hero-home"]) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            og_im = ImageOps.fit(im, (1200, 630), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
            buf = io.BytesIO()
            og_im.save(buf, format="JPEG", quality=86, optimize=True)
            raw_og = buf.getvalue()
        exif_b = geo.build_exif_bytes(hub, str(hm["title"]), str(hm["subject"]), str(hm["description"]), list(hm["keywords"]))
        xmp_b = geo.build_xmp_packet(hub, str(hm["title"]), str(hm["subject"]), str(hm["description"]), list(hm["keywords"]), geo.HQ_WEBSITE)
        og_dest.write_bytes(geo.inject_exif_and_xmp_into_jpeg_bytes(raw_og, exif_b, xmp_b))
        print(f"[OK] Refreshed public/assets/og-share.jpg ({round(og_dest.stat().st_size / 1024, 1)} KB) with HQ EXIF/XMP")

    if not missing_keys:
        print("\nRunning full verification audit...")
        fails = verify_all(manifest)
        if fails > 0:
            sys.exit(1)


if __name__ == "__main__":
    main()
