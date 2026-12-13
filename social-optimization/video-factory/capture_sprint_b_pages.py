#!/usr/bin/env python3
"""
Lion Heart Advertising — Live Chrome CDP Full-Page Capture for Sprint B (Days 15-21)
Drives local headless Google Chrome via DevTools Protocol (aiohttp WebSocket) to capture
pixel-crisp, lazy-image-loaded, full-height renders of live lionheartadvertising.com pages
plus exact heading/section Y-coordinates for smooth eased video scrolling.
"""

from __future__ import annotations

import asyncio
import base64
import json
import shutil
import subprocess
import tempfile
import time
from pathlib import Path

import aiohttp
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
CAP_DIR = ROOT / "social-optimization" / "video-factory" / "captures" / "sprint-b"
CAP_DIR.mkdir(parents=True, exist_ok=True)

CHROME_EXE = Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe")
CDP_PORT = 9231

# Capture targets tailored to exact native frame widths so zero blurry upscaling occurs
TARGETS = [
    # Day 15: 16:9 Flagship browser cutout is 1760x860 -> viewport 1174px @ 1.5x DPR = 1761px native
    {
        "key": "day15_crm",
        "url": "https://lionheartadvertising.com/blog/custom-ai-employees-crm-automation-small-business-roi",
        "vp_w": 1174,
        "vp_h": 760,
        "dpr": 1.5,
        "target_w": 1760,
        "max_h": 7600,
    },
    # Day 16: 9:16 Short browser cutout is 984x974 -> viewport 756px @ 1.3x DPR ≈ 984px native (huge legible text!)
    {
        "key": "day16_content",
        "url": "https://lionheartadvertising.com/blog/human-voice-content-clusters-beating-generic-ai-slop",
        "vp_w": 756,
        "vp_h": 780,
        "dpr": 1.3,
        "target_w": 984,
        "max_h": 6800,
    },
    # Day 17: 9:16 Short browser cutout
    {
        "key": "day17_pr_geo",
        "url": "https://lionheartadvertising.com/blog/how-ap-style-press-releases-boost-geo-brand-citations",
        "vp_w": 756,
        "vp_h": 780,
        "dpr": 1.3,
        "target_w": 984,
        "max_h": 6800,
    },
    # Day 18A: Homepage hero brand showcase (984px wide)
    {
        "key": "day18_home",
        "url": "https://lionheartadvertising.com/",
        "vp_w": 756,
        "vp_h": 780,
        "dpr": 1.3,
        "target_w": 984,
        "max_h": 3400,
    },
    # Day 18B: Brand Identity & Trust Signals guide
    {
        "key": "day18_branding",
        "url": "https://lionheartadvertising.com/blog/corporate-brand-identity-trust-signals-higher-conversion",
        "vp_w": 756,
        "vp_h": 780,
        "dpr": 1.3,
        "target_w": 984,
        "max_h": 6800,
    },
    # Day 19: Website Redesign & 301 Redirect SEO Migration checklist
    {
        "key": "day19_redesign",
        "url": "https://lionheartadvertising.com/blog/rebranding-without-losing-google-rankings-or-local-equity",
        "vp_w": 756,
        "vp_h": 780,
        "dpr": 1.3,
        "target_w": 984,
        "max_h": 6800,
    },
    # Day 20A: Custom Web App vs SaaS ROI guide
    {
        "key": "day20_saas",
        "url": "https://lionheartadvertising.com/blog/when-to-build-custom-web-app-vs-off-the-shelf-saas",
        "vp_w": 756,
        "vp_h": 780,
        "dpr": 1.3,
        "target_w": 984,
        "max_h": 6800,
    },
    # Day 20B: Interactive AI Audit live tool section on homepage
    {
        "key": "day20_audit_tool",
        "url": "https://lionheartadvertising.com/#ai-audit",
        "vp_w": 756,
        "vp_h": 780,
        "dpr": 1.3,
        "target_w": 984,
        "max_h": 2400,
        "anchor_id": "ai-audit",
    },
    # Day 21A: Mobile iPhone frame (540x1004) -> true mobile 390px @ 1.385x DPR = 540px
    {
        "key": "day21_cx_mobile",
        "url": "https://lionheartadvertising.com/blog/lead-generation-metrics-customer-experience",
        "vp_w": 390,
        "vp_h": 725,
        "dpr": 1.385,
        "target_w": 540,
        "max_h": 7200,
        "mobile": True,
    },
    # Day 21B: Fast 2-step Contact / Audit form in mobile iPhone frame
    {
        "key": "day21_contact_mobile",
        "url": "https://lionheartadvertising.com/contact",
        "vp_w": 390,
        "vp_h": 725,
        "dpr": 1.385,
        "target_w": 540,
        "max_h": 2800,
        "mobile": True,
    },
]


class CDPClient:
    def __init__(self, ws: aiohttp.ClientWebSocketResponse):
        self.ws = ws
        self._id = 0

    async def send(self, method: str, params: dict | None = None) -> dict:
        self._id += 1
        req_id = self._id
        payload = {"id": req_id, "method": method, "params": params or {}}
        await self.ws.send_json(payload)
        while True:
            msg = await self.ws.receive_json()
            if msg.get("id") == req_id:
                if "error" in msg:
                    raise RuntimeError(f"CDP error in {method}: {msg['error']}")
                return msg.get("result", {})


async def wait_for_cdp(session: aiohttp.ClientSession, timeout: float = 20.0) -> str:
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            async with session.get(f"http://127.0.0.1:{CDP_PORT}/json/list") as resp:
                if resp.status == 200:
                    tabs = await resp.json()
                    for tab in tabs:
                        if tab.get("type") == "page" and tab.get("webSocketDebuggerUrl"):
                            return tab["webSocketDebuggerUrl"]
        except Exception:
            pass
        await asyncio.sleep(0.3)
    raise RuntimeError("Chrome CDP did not become ready in time")


async def capture_all() -> None:
    user_data = Path(tempfile.mkdtemp(prefix="lh_chrome_cdp_"))
    proc = subprocess.Popen(
        [
            str(CHROME_EXE),
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--disable-dev-shm-usage",
            "--hide-scrollbars",
            f"--remote-debugging-port={CDP_PORT}",
            f"--user-data-dir={user_data}",
            "about:blank",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    manifest = {}
    try:
        async with aiohttp.ClientSession() as session:
            ws_url = await wait_for_cdp(session)
            async with session.ws_connect(ws_url, max_msg_size=128 * 1024 * 1024) as ws:
                cdp = CDPClient(ws)
                await cdp.send("Page.enable")
                await cdp.send("Runtime.enable")
                await cdp.send("Network.enable")

                for t in TARGETS:
                    key = t["key"]
                    print(f"[CAPTURE] {key}: {t['url']} ({t['vp_w']}x{t['vp_h']} @ {t['dpr']}x)", flush=True)
                    await cdp.send(
                        "Emulation.setDeviceMetricsOverride",
                        {
                            "width": t["vp_w"],
                            "height": t["vp_h"],
                            "deviceScaleFactor": t["dpr"],
                            "mobile": bool(t.get("mobile", False)),
                        },
                    )
                    await cdp.send("Page.navigate", {"url": t["url"]})
                    await asyncio.sleep(2.4)

                    # Wait for fonts & scroll gently to trigger all lazy images & scroll animations
                    await cdp.send(
                        "Runtime.evaluate",
                        {
                            "expression": """
                            (async () => {
                                await document.fonts.ready;
                                const maxScroll = Math.min(document.body.scrollHeight, 10000);
                                for (let y = 0; y <= maxScroll; y += 550) {
                                    window.scrollTo(0, y);
                                    await new Promise(r => setTimeout(r, 110));
                                }
                                window.scrollTo(0, 0);
                                await new Promise(r => setTimeout(r, 350));
                                // Make sticky header sit naturally at top & hide fixed mobile floating bars for clean seamless scroll strips
                                document.querySelectorAll('header, nav, div, aside').forEach(el => {
                                    const st = getComputedStyle(el);
                                    if (st.position === 'sticky') {
                                        el.style.position = 'relative';
                                    } else if (st.position === 'fixed') {
                                        const rect = el.getBoundingClientRect();
                                        if (rect.top > window.innerHeight * 0.5 || rect.height < 120) {
                                            el.style.display = 'none';
                                        }
                                    }
                                });
                                // Force any opacity-0 reveal sections visible
                                document.querySelectorAll('section, article, main *').forEach(el => {
                                    const st = getComputedStyle(el);
                                    if (st.opacity === '0') el.style.opacity = '1';
                                });
                                // Wait for all visible <img> elements to decode
                                const imgs = Array.from(document.querySelectorAll('img'));
                                await Promise.all(imgs.map(img => {
                                    img.loading = 'eager';
                                    if (img.complete) return Promise.resolve();
                                    return new Promise(res => {
                                        img.addEventListener('load', res, { once: true });
                                        img.addEventListener('error', res, { once: true });
                                        setTimeout(res, 2500);
                                    });
                                }));
                                return true;
                            })()
                            """,
                            "awaitPromise": True,
                            "returnByValue": True,
                        },
                    )
                    await asyncio.sleep(0.6)

                    # Measure full document height, footer top, anchor top, and H2 section positions
                    metrics_res = await cdp.send(
                        "Runtime.evaluate",
                        {
                            "expression": f"""
                            (() => {{
                                const footer = document.querySelector('footer');
                                const footerTop = footer ? Math.round(footer.getBoundingClientRect().top + window.scrollY) : document.body.scrollHeight;
                                const anchorId = {json.dumps(t.get("anchor_id", ""))};
                                let clipY = 0;
                                if (anchorId) {{
                                    const a = document.getElementById(anchorId);
                                    if (a) clipY = Math.max(0, Math.round(a.getBoundingClientRect().top + window.scrollY - 28));
                                }}
                                const h2s = Array.from(document.querySelectorAll('main h1, main h2, article h1, article h2')).slice(0, 14).map(el => ({{
                                    text: (el.innerText || '').trim().slice(0, 80),
                                    y: Math.round(el.getBoundingClientRect().top + window.scrollY)
                                }}));
                                return {{
                                    scrollHeight: document.body.scrollHeight,
                                    footerTop,
                                    clipY,
                                    h2s
                                }};
                            }})()
                            """,
                            "returnByValue": True,
                        },
                    )
                    metrics = metrics_res["result"]["value"]
                    clip_y = metrics["clipY"]
                    # Stop cleanly right before the giant footer so the video stays focused on article content
                    usable_css_h = max(t["vp_h"] + 200, min(metrics["footerTop"] - clip_y + 40, int(t["max_h"] / t["dpr"])))
                    if t.get("anchor_id"):
                        usable_css_h = min(metrics["scrollHeight"] - clip_y, int(t["max_h"] / t["dpr"]))

                    shot = await cdp.send(
                        "Page.captureScreenshot",
                        {
                            "format": "png",
                            "captureBeyondViewport": True,
                            "clip": {
                                "x": 0,
                                "y": clip_y,
                                "width": t["vp_w"],
                                "height": usable_css_h,
                                "scale": 1,
                            },
                        },
                    )
                    raw_png = CAP_DIR / f"{key}.png"
                    raw_png.write_bytes(base64.b64decode(shot["data"]))

                    # Normalize exact width to target_w so FFmpeg needs zero scaling
                    im = Image.open(raw_png).convert("RGB")
                    if im.width != t["target_w"]:
                        new_h = int(round(im.height * (t["target_w"] / im.width)))
                        im = im.resize((t["target_w"], new_h), Image.Resampling.LANCZOS)
                        im.save(raw_png, optimize=True)

                    scale_factor = im.width / t["vp_w"]
                    manifest[key] = {
                        "file": str(raw_png),
                        "url": t["url"],
                        "width": im.width,
                        "height": im.height,
                        "clipY": clip_y,
                        "h2s": [
                            {"text": h["text"], "y_px": int(round((h["y"] - clip_y) * scale_factor))}
                            for h in metrics["h2s"]
                            if h["y"] >= clip_y
                        ],
                    }
                    print(f"   -> saved {im.width}x{im.height}px ({raw_png.stat().st_size / 1024:.0f} KB), {len(manifest[key]['h2s'])} headings", flush=True)

        (CAP_DIR / "capture-manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        print(f"\n[DONE] Captured {len(manifest)} live pages into {CAP_DIR}", flush=True)
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except Exception:
            proc.kill()
        shutil.rmtree(user_data, ignore_errors=True)


if __name__ == "__main__":
    asyncio.run(capture_all())
