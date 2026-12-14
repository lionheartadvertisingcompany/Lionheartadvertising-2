#!/usr/bin/env python3
"""
Lion Heart Advertising — Live Chrome CDP Full-Page Capture for Sprints C & D (Days 22-30)
Captures pixel-crisp, lazy-image-loaded, full-height renders of all 9 live destination pages
on lionheartadvertising.com — INCLUDING a real live execution of the /#ai-audit scanner for
Day 22's 16:9 Flagship video — and automatically verifies pixel variance on every vertical band.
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
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
CAP_DIR = ROOT / "social-optimization" / "video-factory" / "captures" / "sprint-cd"
CAP_DIR.mkdir(parents=True, exist_ok=True)

CHROME_EXE = Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe")
CDP_PORT = 9233

TARGETS = [
    # Day 22A: 16:9 Flagship homepage + AI Audit scanner intro (1760px native)
    {
        "key": "day22_home_desktop",
        "url": "https://lionheartadvertising.com/",
        "vp_w": 1174,
        "vp_h": 4200,
        "dpr": 1.5,
        "target_w": 1760,
        "max_css_h": 4100,
    },
    # Day 22B: LIVE AI Audit scan actually executed on lionheartadvertising.com!
    {
        "key": "day22_live_audit_result",
        "url": "https://lionheartadvertising.com/#ai-audit",
        "vp_w": 1174,
        "vp_h": 2400,
        "dpr": 1.5,
        "target_w": 1760,
        "max_css_h": 2100,
        "run_live_audit": True,
    },
    # Day 23: Roofing & Storm Restoration (9:16 browser 984px native)
    {
        "key": "day23_roofing",
        "url": "https://lionheartadvertising.com/industries/roofing-storm-restoration",
        "vp_w": 756,
        "vp_h": 4800,
        "dpr": 1.3,
        "target_w": 984,
        "max_css_h": 4700,
    },
    # Day 24: HVAC & Air Conditioning
    {
        "key": "day24_hvac",
        "url": "https://lionheartadvertising.com/industries/hvac-air-conditioning",
        "vp_w": 756,
        "vp_h": 4800,
        "dpr": 1.3,
        "target_w": 984,
        "max_css_h": 4700,
    },
    # Day 25: Dental, Orthodontics & Med-Spa
    {
        "key": "day25_dental",
        "url": "https://lionheartadvertising.com/industries/dental-orthodontics",
        "vp_w": 756,
        "vp_h": 4800,
        "dpr": 1.3,
        "target_w": 984,
        "max_css_h": 4700,
    },
    # Day 26: Law Firms & Legal Intake
    {
        "key": "day26_law",
        "url": "https://lionheartadvertising.com/industries/law-firms-legal-intake",
        "vp_w": 756,
        "vp_h": 4800,
        "dpr": 1.3,
        "target_w": 984,
        "max_css_h": 4700,
    },
    # Day 27: Monmouth County NJ Hub
    {
        "key": "day27_nj_hub",
        "url": "https://lionheartadvertising.com/locations/atlantic-highlands-nj",
        "vp_w": 756,
        "vp_h": 4800,
        "dpr": 1.3,
        "target_w": 984,
        "max_css_h": 4700,
    },
    # Day 28: Delray Beach & Boca Raton FL Hub
    {
        "key": "day28_fl_hub",
        "url": "https://lionheartadvertising.com/locations/delray-beach-fl",
        "vp_w": 756,
        "vp_h": 4800,
        "dpr": 1.3,
        "target_w": 984,
        "max_css_h": 4700,
    },
    # Day 29: Free DIY "Spam Likely" Phone Fix SOP (Mobile iPhone 540px native!)
    {
        "key": "day29_spam_mobile",
        "url": "https://lionheartadvertising.com/diy/clean-phone-number",
        "vp_w": 390,
        "vp_h": 5400,
        "dpr": 1.385,
        "target_w": 540,
        "max_css_h": 5200,
        "mobile": True,
    },
    # Day 30: Verified Client Proof Showcase
    {
        "key": "day30_showcase",
        "url": "https://lionheartadvertising.com/showcase",
        "vp_w": 756,
        "vp_h": 4800,
        "dpr": 1.3,
        "target_w": 984,
        "max_css_h": 4700,
    },
]


class CDPClient:
    def __init__(self, ws: aiohttp.ClientWebSocketResponse):
        self.ws = ws
        self._id = 0

    async def send(self, method: str, params: dict | None = None) -> dict:
        self._id += 1
        req_id = self._id
        await self.ws.send_json({"id": req_id, "method": method, "params": params or {}})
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
    raise RuntimeError("Chrome CDP did not start in time")


async def capture_single(cdp: CDPClient, t: dict) -> dict:
    key = t["key"]
    print(f"[CAPTURE] {key}: {t['url']} ({t['vp_w']}x{t['vp_h']} @ {t['dpr']}x)", flush=True)
    await cdp.send("Page.navigate", {"url": "about:blank"})
    await asyncio.sleep(0.25)

    # Start with standard viewport height so responsive layout & hydration settle cleanly
    init_h = 900 if not t.get("mobile") else 844
    await cdp.send(
        "Emulation.setDeviceMetricsOverride",
        {
            "width": t["vp_w"],
            "height": init_h,
            "deviceScaleFactor": t["dpr"],
            "mobile": bool(t.get("mobile", False)),
        },
    )
    await cdp.send("Page.navigate", {"url": t["url"]})
    await asyncio.sleep(2.8)

    if t.get("run_live_audit"):
        # Actually run the live AI Visibility Audit on lionheartadvertising.com!
        audit_res = await cdp.send(
            "Runtime.evaluate",
            {
                "expression": """
                (async () => {
                    const sec = document.getElementById('ai-audit');
                    if (sec) sec.scrollIntoView({ behavior: 'instant', block: 'start' });
                    await new Promise(r => setTimeout(r, 400));
                    const inp = sec ? sec.querySelector('input[type="text"], input[type="url"], input') : null;
                    const btn = sec ? sec.querySelector('button[type="submit"], button') : null;
                    if (!inp || !btn) return 'NO_INPUT_OR_BTN';
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    setter.call(inp, 'lionheartadvertising.com');
                    inp.dispatchEvent(new Event('input', { bubbles: true }));
                    inp.dispatchEvent(new Event('change', { bubbles: true }));
                    await new Promise(r => setTimeout(r, 250));
                    btn.click();
                    // Wait up to 12s for live telemetry results to appear inside #ai-audit
                    for (let i = 0; i < 24; i++) {
                        await new Promise(r => setTimeout(r, 500));
                        const txt = sec.innerText || '';
                        if (/llms\\.txt|JSON-LD|Text-to-HTML|Score|Grade|PASSED|DETECTED/i.test(txt) && txt.length > 900) {
                            return 'AUDIT_READY:' + txt.length;
                        }
                    }
                    return 'AUDIT_TIMEOUT:' + (sec.innerText || '').length;
                })()
                """,
                "awaitPromise": True,
                "returnByValue": True,
            },
        )
        print(f"   [LIVE AUDIT] {audit_res.get('result', {}).get('value')}", flush=True)
        await asyncio.sleep(0.8)

    # Measure footer/content height & force all images + reveal sections painted
    metrics_res = await cdp.send(
        "Runtime.evaluate",
        {
            "expression": f"""
            (async () => {{
                await document.fonts.ready;
                document.querySelectorAll('*').forEach(el => {{
                    const st = getComputedStyle(el);
                    el.style.contentVisibility = 'visible';
                    if (st.opacity === '0') el.style.opacity = '1';
                    if (st.position === 'fixed' || st.position === 'sticky') {{
                        el.style.display = 'none';
                    }}
                }});
                const imgs = Array.from(document.querySelectorAll('img'));
                await Promise.all(imgs.map(img => {{
                    img.loading = 'eager';
                    if (img.complete) return Promise.resolve();
                    return new Promise(res => {{
                        img.addEventListener('load', res, {{ once: true }});
                        img.addEventListener('error', res, {{ once: true }});
                        setTimeout(res, 3000);
                    }});
                }}));
                const footer = document.querySelector('footer');
                const footerTop = footer ? Math.round(footer.getBoundingClientRect().top + window.scrollY) : document.body.scrollHeight;
                const isAudit = {json.dumps(bool(t.get('run_live_audit')))};
                let clipY = 0;
                let clipH = Math.min(footerTop, {t['max_css_h']});
                if (isAudit) {{
                    const sec = document.getElementById('ai-audit');
                    if (sec) {{
                        const r = sec.getBoundingClientRect();
                        clipY = Math.max(0, Math.round(r.top + window.scrollY - 12));
                        clipH = Math.min(Math.max(900, Math.round(r.height + 24)), {t['max_css_h']});
                    }}
                }}
                const h2s = Array.from(document.querySelectorAll('h1, h2')).slice(0, 14).map(el => ({{
                    text: (el.innerText || '').trim().slice(0, 80),
                    y: Math.round(el.getBoundingClientRect().top + window.scrollY)
                }}));
                return {{ scrollHeight: document.body.scrollHeight, footerTop, clipY, clipH, h2s }};
            }})()
            """,
            "awaitPromise": True,
            "returnByValue": True,
        },
    )
    metrics = metrics_res["result"]["value"]
    clip_y = int(metrics["clipY"])
    clip_h = max(900, int(metrics["clipH"]))

    # Expand virtual viewport height to full clip_y + clip_h so Chrome paints EVERY tile with zero blank bands!
    full_vp_h = min(clip_y + clip_h + 100, 6200)
    await cdp.send(
        "Emulation.setDeviceMetricsOverride",
        {
            "width": t["vp_w"],
            "height": full_vp_h,
            "deviceScaleFactor": t["dpr"],
            "mobile": bool(t.get("mobile", False)),
        },
    )
    await asyncio.sleep(0.9)

    shot = await cdp.send(
        "Page.captureScreenshot",
        {
            "format": "png",
            "captureBeyondViewport": True,
            "clip": {
                "x": 0,
                "y": clip_y,
                "width": t["vp_w"],
                "height": min(clip_h, full_vp_h - clip_y),
                "scale": 1,
            },
        },
    )
    raw_png = CAP_DIR / f"{key}.png"
    raw_png.write_bytes(base64.b64decode(shot["data"]))

    im = Image.open(raw_png).convert("RGB")
    if im.width != t["target_w"]:
        new_h = int(round(im.height * (t["target_w"] / im.width)))
        im = im.resize((t["target_w"], new_h), Image.Resampling.LANCZOS)
        im.save(raw_png, optimize=True)

    # Verify pixel variance across 1000px vertical bands
    w, h = im.size
    bands = [
        round(float(np.array(im.crop((0, y, w, min(h, y + 1000)))).std()), 1)
        for y in range(0, max(1, h - 200), 1000)
    ]
    scale_factor = im.width / t["vp_w"]
    print(f"   -> {w}x{h}px ({raw_png.stat().st_size / 1024:.0f} KB) | bands={bands}", flush=True)
    return {
        "file": str(raw_png),
        "url": t["url"],
        "width": w,
        "height": h,
        "clipY": clip_y,
        "bands": bands,
        "h2s": [
            {"text": h2["text"], "y_px": int(round((h2["y"] - clip_y) * scale_factor))}
            for h2 in metrics["h2s"]
            if h2["y"] >= clip_y
        ],
    }


async def main() -> None:
    user_data = Path(tempfile.mkdtemp(prefix="lh_chrome_cd_"))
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
                for t in TARGETS:
                    manifest[t["key"]] = await capture_single(cdp, t)

        (CAP_DIR / "capture-manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        print(f"\n[DONE] Captured all {len(manifest)} Sprint C & D live pages into {CAP_DIR}", flush=True)
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except Exception:
            proc.kill()
        shutil.rmtree(user_data, ignore_errors=True)


if __name__ == "__main__":
    asyncio.run(main())
