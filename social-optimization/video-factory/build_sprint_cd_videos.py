#!/usr/bin/env python3
"""
Lion Heart Advertising — Sprints C & D Narrated Video & Thumbnail Factory (Days 22-30: Dec 31 - Jan 8)
Completes the full 30-day YouTube production library:
  - Day 22 (Thu Dec 31): 16:9 Widescreen Flagship Video (1920x1080) featuring a REAL LIVE scan
    executed on lionheartadvertising.com/#ai-audit + custom 1280x720 thumbnail
  - Days 23-30 (Fri Jan 1 - Fri Jan 8): 8 Vertical 9:16 YouTube Shorts (1080x1920) across
    Roofing, HVAC, Dental/Med-Spa, Law Firms, Monmouth County NJ HQ, Delray Beach/Boca FL Hub,
    Free DIY 'Spam Likely' SOP (mobile iPhone bezel), and Verified Client Showcase + 8 thumbnails.
"""

from __future__ import annotations

import asyncio
import json
import math
import subprocess
import tempfile
import time
from pathlib import Path

import edge_tts
import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

from chop_raw_video import render_youtube_thumbnail
from build_sprint_b_videos import (
    AMBER,
    FFMPEG,
    FONT_BOLD,
    FONT_MONO,
    FONT_SEMI,
    LION_ICON_PATH,
    NAVY,
    NAVY_MID,
    ORANGE,
    SLATE,
    WHITE,
    build_cta_closer_16x9,
    build_cta_closer_9x16,
    build_frame_overlay_16x9,
    build_frame_overlay_9x16,
    eval_waypoints,
    smoothstep,
    synth_voice_and_ass,
)

ROOT = Path(__file__).resolve().parents[2]
CAP_DIR = ROOT / "social-optimization" / "video-factory" / "captures" / "sprint-cd"
OUT_DIR = ROOT / "social-optimization" / "video-factory" / "rendered-shorts"
THUMB_DIR = ROOT / "social-optimization" / "video-factory" / "thumbnails"
OUT_DIR.mkdir(parents=True, exist_ok=True)
THUMB_DIR.mkdir(parents=True, exist_ok=True)

SPRINT_CD_VIDEOS = [
    {
        "day": 22,
        "format": "16x9",
        "slug": "day-22-2027-free-ai-seo-visibility-audit-16x9",
        "urlDisplay": "lionheartadvertising.com/#ai-audit",
        "badge": "2027 AI AUDIT",
        "headline": ["FREE 60-SECOND LIVE AI & SEO VISIBILITY AUDIT"],
        "thumbImage": "/images/heroes/atlantic-highlands-nj-ai-seo-aeo-geo-agency-hero.jpg",
        "thumbHook": "2027 FREE AI SEO AUDIT",
        "segments": [
            {
                "capture": "day22_home_desktop",
                "weight": 0.28,
                "waypoints": [
                    (0.00, 0),
                    (0.25, 0),
                    (0.65, 1480),
                    (1.00, 2680),
                ],
            },
            {
                "capture": "day22_live_audit_result",
                "weight": 0.72,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.32, 620),
                    (0.48, 620),
                    (0.66, 1180),
                    (0.82, 1180),
                    (1.00, 1700),
                ],
            },
        ],
        "narration": (
            "Before you lock in a single dollar of your 2027 marketing budget, run a sixty-second live crawl on your own website to see what Google and ChatGPT actually read. "
            "Most agencies charge up to fifteen hundred dollars for an AI visibility audit—we built a free live server scanner right on Lion Heart Advertising dot com with zero login required. "
            "Watch what happens when we run a live crawl right here. In under two seconds, our scanner inspects four critical growth signals. "
            "Check number one: live response speed, clean canonical tags, sitemap parity, and your Text-to-HTML ratio—making sure bloated WordPress themes are not burying your content under piles of code. "
            "Check number two: connected Schema-dot-org JSON-LD markup, including LocalBusiness, FAQPage, and verified same-as entity links so Google's Knowledge Graph trusts who you are. "
            "Check number three: your slash llms-dot-txt AI directory file so ChatGPT, Perplexity, and Gemini can cite your services accurately. "
            "And check number four: after-hours call readiness—exposing whether sixty-two percent of evening and weekend callers hit dead voicemail instead of a twenty-four-seven bilingual AI receptionist and under-sixty-second SMS rescue. "
            "Test your own domain free right now at Lion Heart Advertising dot com, or call 732-757-4841."
        ),
    },
    {
        "day": 23,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-23-roofing-seo-24-7-storm-ai",
        "urlDisplay": "lionheartadvertising.com/industries/roofing-storm-restoration",
        "badge": "ROOFING SEO + AI",
        "headline": ["ONE MISSED STORM", "CALL COSTS $18K"],
        "thumbImage": "/images/heroes/industry-roofing-storm-restoration-seo-ai-hero.jpg",
        "thumbHook": "ROOFING SEO + 24/7 AI",
        "segments": [
            {
                "capture": "day23_roofing",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.30, 880),
                    (0.46, 1650),
                    (0.64, 2380),
                    (0.82, 3480),
                    (1.00, 5050),
                ],
            }
        ],
        "narration": (
            "One missed roof replacement call while your crew is up on a ladder just cost your roofing company eighteen thousand dollars. "
            "When a Jersey Shore nor'easter or South Florida storm hits, homeowners dial down the Google Map Pack until someone picks up live—every call sent to voicemail goes straight to your rival. "
            "Backed by verified roofing turnarounds including a three hundred percent organic rank lift and over fifty dollars cut from Cost Per Acquisition, our Roofing Growth Engine pairs twenty-mile Google Map Pack and ChatGPT GEO visibility with a twenty-four-seven bilingual AI voice dispatcher. "
            "It handles unlimited storm calls simultaneously, captures leak details by SMS, and books inspections straight onto your calendar—month-to-month starting at four hundred ninety-nine dollars. "
            "One booked roof pays for three full years. Inspect the roofing blueprint at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 24,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-24-hvac-seo-emergency-ai-dispatch",
        "urlDisplay": "lionheartadvertising.com/industries/hvac-air-conditioning",
        "badge": "HVAC 24/7 AI",
        "headline": ["WIN EVERY 2 AM", "NO-HEAT CALL"],
        "thumbImage": "/images/heroes/industry-hvac-air-conditioning-seo-ai-hero.jpg",
        "thumbHook": "HVAC 24/7 AI DISPATCH",
        "segments": [
            {
                "capture": "day24_hvac",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.30, 860),
                    (0.48, 1630),
                    (0.66, 2350),
                    (0.84, 3380),
                    (1.00, 4520),
                ],
            }
        ],
        "narration": (
            "When a homeowner's furnace dies at eleven P.M. in January, nobody leaves a voicemail and waits until Monday morning—they hire the very first HVAC shop that picks up live. "
            "Most contractors overpay ninety dollars a click on Google Ads while losing after-hours emergencies and watching slow spring and fall maintenance schedules sit empty. "
            "Our three-part HVAC AI system fixes all three leaks at once. "
            "First, twenty-mile Google Map Pack and ChatGPT GEO built to outrank private-equity chains. "
            "Second, twenty-four-seven bilingual AI emergency triage that separates true no-heat emergencies from routine bookings and routes on-call techs cleanly. "
            "And third, automated shoulder-season CRM tune-up reactivation that fills your board without extra ad spend. "
            "Live in five business days with zero lock-in. See the HVAC playbook at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 25,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-25-dental-medspa-ai-receptionist",
        "urlDisplay": "lionheartadvertising.com/industries/dental-orthodontics",
        "badge": "DENTAL & MED-SPA",
        "headline": ["STOP MISSING $6K", "IMPLANT CALLS"],
        "thumbImage": "/images/heroes/industry-dental-orthodontics-seo-ai-hero.jpg",
        "thumbHook": "BOOK MORE $6K PATIENTS",
        "segments": [
            {
                "capture": "day25_dental",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.30, 860),
                    (0.48, 1640),
                    (0.66, 2360),
                    (0.84, 3320),
                    (1.00, 4260),
                ],
            }
        ],
        "narration": (
            "Your front desk is busy checking in patients right now while a sixty-five-hundred-dollar dental implant or Invisalign inquiry just hung up on your hold music. "
            "Busy dental, orthodontic, and med-spa offices miss over thirty percent of new-patient calls—and high-value cosmetic buyers research at night and never leave voicemails. "
            "Plug in a twenty-four-seven bilingual English and Spanish AI patient concierge that catches overflow and evening inquiries on ring two, answers insurance and financing basics politely, and texts a direct consult booking link in under sixty seconds. "
            "Pair that with high-authority Google Map Pack and ChatGPT GEO starting at four hundred ninety-nine dollars a month—one single booked implant case pays for the entire year. "
            "Inspect the dental blueprint at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 26,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-26-law-firm-seo-bilingual-ai-intake",
        "urlDisplay": "lionheartadvertising.com/industries/law-firms-legal-intake",
        "badge": "LAW FIRM GEO",
        "headline": ["ESCAPE $180 LEGAL", "PPC CLICKS"],
        "thumbImage": "/images/heroes/industry-law-firms-legal-intake-seo-ai-hero.jpg",
        "thumbHook": "LAW FIRM GEO + 24/7 AI",
        "segments": [
            {
                "capture": "day26_law",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.30, 860),
                    (0.48, 1640),
                    (0.66, 2360),
                    (0.84, 3350),
                    (1.00, 4220),
                ],
            }
        ],
        "narration": (
            "Paying one hundred eighty dollars per Google Ads click for legal leads—only to let weekend and evening calls hit voicemail—is setting signed retainers on fire. "
            "Personal injury, criminal defense, family, and estate clients call in moments of crisis at night, on Sundays, and often in Spanish. "
            "Replace bloated five-thousand-dollar legal agency lock-ins with three compounding assets you own one hundred percent. "
            "First, bar-aware practice-area SEO, Digital PR, and ChatGPT GEO citations that slash paid-click dependence. "
            "Second, twenty-four-seven bilingual AI legal intake capturing case type, incident date, jurisdiction, and conflict-check basics instantly. "
            "And third, warm live attorney transfers plus under-sixty-second SMS follow-up. "
            "Inspect our Law Firm GEO blueprint at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 27,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-27-monmouth-county-nj-seo-ai-agency",
        "urlDisplay": "lionheartadvertising.com/locations/atlantic-highlands-nj",
        "badge": "MONMOUTH NJ HQ",
        "headline": ["OWN MONMOUTH NJ", "WITHOUT $5K FEES"],
        "thumbImage": "/images/heroes/location-atlantic-highlands-nj-07716-seo-hero.jpg",
        "thumbHook": "MONMOUTH COUNTY NJ SEO",
        "segments": [
            {
                "capture": "day27_nj_hub",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.30, 860),
                    (0.48, 1610),
                    (0.66, 2950),
                    (0.84, 4680),
                    (1.00, 5140),
                ],
            }
        ],
        "narration": (
            "If you run a local business in Atlantic Highlands, Red Bank, Middletown, Rumson, or Holmdel, you do not need a five-thousand-dollar agency retainer to own Monmouth County in 2027. "
            "Headquartered right at 66 West Washington Ave in Atlantic Highlands since 2009, Lion Heart Advertising brings seventeen years of direct-response experience together with autonomous AI execution. "
            "Across our entire twenty-mile Bayshore, Two River, and Route 35 corridor, we deploy Google Map Pack authority, ChatGPT and Perplexity GEO, sub-second Next.js websites, and twenty-four-seven bilingual AI call rescue—strictly month-to-month starting at four hundred ninety-nine to nine hundred ninety-five dollars with one hundred percent ownership. "
            "Call our local team right now at 732-757-4841 or run your free audit at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 28,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-28-delray-beach-boca-raton-fl-seo",
        "urlDisplay": "lionheartadvertising.com/locations/delray-beach-fl",
        "badge": "SOUTH FLORIDA",
        "headline": ["WIN DELRAY & BOCA", "IN 2 LANGUAGES"],
        "thumbImage": "/images/heroes/location-delray-beach-fl-33445-seo-hero.jpg",
        "thumbHook": "DELRAY & BOCA FL SEO",
        "segments": [
            {
                "capture": "day28_fl_hub",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.30, 860),
                    (0.48, 1690),
                    (0.66, 2870),
                    (0.84, 4340),
                    (1.00, 5020),
                ],
            }
        ],
        "narration": (
            "Running a service business or clinic in Delray Beach, Boca Raton, or Palm Beach County? Stop paying six-thousand-dollar Boca retainers while missing high-value English and Spanish calls. "
            "From Atlantic Ave and Mizner Park out across Boynton Beach, Deerfield Beach, and West Palm Beach, affluent homeowners expect top-three Google Map Pack proof and instant answers. "
            "Operating from our Delray Beach hub backed by seventeen years in business, we power twenty-mile Palm Beach and North Broward Map Pack SEO, ChatGPT GEO citations, fast Next.js builds, and fluent twenty-four-seven English and Spanish AI voice reception starting at four hundred ninety-nine dollars a month—zero lock-in and full client ownership. "
            "Run your free South Florida AI visibility audit today at Lion Heart Advertising dot com."
        ),
    },
    {
        "day": 29,
        "format": "9x16",
        "frameType": "phone",
        "slug": "day-29-remove-spam-likely-phone-number-free",
        "urlDisplay": "lionheartadvertising.com/diy/clean-phone-number",
        "badge": "FREE DIY SOP",
        "headline": ["REMOVE 'SPAM", "LIKELY' FOR FREE"],
        "thumbImage": "/images/heroes/diy-clean-spam-likely-phone-number-twilio-hero.jpg",
        "thumbHook": "FIX 'SPAM LIKELY' FREE",
        "segments": [
            {
                "capture": "day29_spam_mobile",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.30, 960),
                    (0.48, 1540),
                    (0.68, 2840),
                    (0.86, 4400),
                    (1.00, 5820),
                ],
            }
        ],
        "narration": (
            "If your business phone flashes 'Spam Likely' when you call warm leads back, eighty percent of customers hit decline without ever knowing it was you. "
            "Unregistered VoIP, Twilio, and busy office lines get auto-flagged by carrier spam filters every week—and you will not know until you test across AT&T, Verizon, and T-Mobile. "
            "Fix it free in twenty minutes with three clean steps. "
            "One: register your exact legal business name, EIN, and phone number at Free Caller Registry dot com—covering Hiya, First Orion, and TNS in one form. "
            "Two: turn on SHAKEN/STIR attestation and CNAM business caller ID with your phone carrier. "
            "Three: complete A2P 10DLC registration for any business SMS lines. "
            "Grab our ungated step-by-step SOP checklist free at Lion Heart Advertising dot com slash diy."
        ),
    },
    {
        "day": 30,
        "format": "9x16",
        "frameType": "browser",
        "slug": "day-30-local-seo-case-studies-300-rank-lift",
        "urlDisplay": "lionheartadvertising.com/showcase",
        "badge": "VERIFIED PROOF",
        "headline": ["PROOF BEATS", "PROMISES EVERY TIME"],
        "thumbImage": "/images/heroes/client-case-studies-roi-results-nj-fl-hero.jpg",
        "thumbHook": "+300% RANK LIFT PROOF",
        "segments": [
            {
                "capture": "day30_showcase",
                "weight": 1.0,
                "waypoints": [
                    (0.00, 0),
                    (0.14, 0),
                    (0.30, 720),
                    (0.50, 1850),
                    (0.70, 3150),
                    (0.86, 4250),
                    (1.00, 5100),
                ],
            }
        ],
        "narration": (
            "Any marketing agency can promise more leads—here is what verified three hundred percent organic rank lifts and over fifty-dollar Cost Per Acquisition drops actually look like. "
            "When you combine sub-second Next.js engineering, twenty-mile Google Map Pack and ChatGPT GEO authority, clear mobile conversion architecture, and twenty-four-seven bilingual AI call rescue, results compound month after month. "
            "Inspect thirteen real NJ, Florida, and nationwide client turnarounds right inside our public Client Showcase—backed by five-point-oh stars on Google, seventeen years in business, month-to-month plans starting at four hundred ninety-nine dollars, and one hundred percent ownership of every asset we build. "
            "Book your free fifteen-minute 2027 ROI audit at Lion Heart Advertising dot com slash showcase, or call 732-757-4841."
        ),
    },
]


def load_capture_array(key: str, target_w: int, min_h: int) -> np.ndarray:
    im = Image.open(CAP_DIR / f"{key}.png").convert("RGB")
    if im.width != target_w:
        new_h = max(min_h, int(round(im.height * (target_w / im.width))))
        im = im.resize((target_w, new_h), Image.Resampling.LANCZOS)
    if im.height < min_h:
        pad = Image.new("RGB", (target_w, min_h), (7, 26, 47))
        pad.paste(im, (0, 0))
        im = pad
    return np.asarray(im, dtype=np.uint8)


def generate_scroll_video(segments: list[dict], box_w: int, box_h: int, duration: float, out_path: Path) -> None:
    fps = 30
    total_frames = int(math.ceil((duration + 0.35) * fps))

    loaded = []
    w_sum = sum(s["weight"] for s in segments)
    cursor = 0
    for idx, seg in enumerate(segments):
        arr = load_capture_array(seg["capture"], box_w, box_h + 4)
        n_frames = total_frames - cursor if idx == len(segments) - 1 else int(round(total_frames * (seg["weight"] / w_sum)))
        loaded.append({
            "arr": arr,
            "max_y": arr.shape[0] - box_h,
            "waypoints": seg["waypoints"],
            "start_f": cursor,
            "end_f": cursor + n_frames,
        })
        cursor += n_frames

    xfade_frames = 15

    cmd = [
        FFMPEG, "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-pix_fmt", "rgb24",
        "-s", f"{box_w}x{box_h}",
        "-r", str(fps),
        "-i", "pipe:0",
        "-c:v", "libx264", "-preset", "ultrafast", "-crf", "16", "-pix_fmt", "yuv420p",
        str(out_path),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    assert proc.stdin is not None

    try:
        for f in range(total_frames):
            seg_idx = 0
            for idx, item in enumerate(loaded):
                if f < item["end_f"] or idx == len(loaded) - 1:
                    seg_idx = idx
                    break
            cur = loaded[seg_idx]
            seg_len = max(1, cur["end_f"] - cur["start_f"] - 1)
            prog = (f - cur["start_f"]) / seg_len
            y = eval_waypoints(prog, cur["waypoints"], cur["max_y"])
            frame = cur["arr"][y : y + box_h, :box_w].copy()

            if seg_idx + 1 < len(loaded):
                rem = cur["end_f"] - f
                if 0 < rem <= xfade_frames:
                    nxt = loaded[seg_idx + 1]
                    ny = eval_waypoints(0.0, nxt["waypoints"], nxt["max_y"])
                    nxt_frame = nxt["arr"][ny : ny + box_h, :box_w]
                    alpha = smoothstep(1.0 - (rem / xfade_frames))
                    frame = (frame.astype(np.float32) * (1.0 - alpha) + nxt_frame.astype(np.float32) * alpha).astype(np.uint8)

            overall_prog = min(1.0, f / max(1, total_frames - 1))
            bar_w = max(1, int(round(box_w * overall_prog)))
            frame[0:5, :bar_w, 0] = AMBER[0]
            frame[0:5, :bar_w, 1] = AMBER[1]
            frame[0:5, :bar_w, 2] = AMBER[2]

            proc.stdin.write(frame.tobytes())
        proc.stdin.close()
        stderr = proc.stderr.read().decode("utf-8", errors="ignore") if proc.stderr else ""
        ret = proc.wait()
        if ret != 0:
            raise RuntimeError(f"Scroll pipe FFmpeg failed ({ret}): {stderr[-500:]}")
    finally:
        if proc.poll() is None:
            proc.kill()


def render_video(cfg: dict, lion_icon: Image.Image) -> dict:
    is_16x9 = cfg["format"] == "16x9"
    out_w, out_h = (1920, 1080) if is_16x9 else (1080, 1920)
    out_mp4 = OUT_DIR / f"{cfg['slug']}.mp4"
    out_thumb = THUMB_DIR / f"{cfg['slug']}-thumb.jpg"

    render_youtube_thumbnail(ROOT / "public" / cfg["thumbImage"].lstrip("/"), cfg["thumbHook"], cfg["badge"], out_thumb)

    with tempfile.TemporaryDirectory() as td:
        tdir = Path(td)
        audio_mp3 = tdir / "voice.mp3"
        ass_file = tdir / "captions.ass"
        frame_png = tdir / "frame.png"
        cta_png = tdir / "cta.png"
        scroll_mp4 = tdir / "scroll.mp4"

        total_dur = asyncio.run(synth_voice_and_ass(cfg["narration"], audio_mp3, ass_file, is_16x9))
        if is_16x9:
            box_x, box_y, box_w, box_h = build_frame_overlay_16x9(cfg, lion_icon, frame_png)
            build_cta_closer_16x9(lion_icon, cta_png)
            cta_dur = 7.2
        else:
            box_x, box_y, box_w, box_h = build_frame_overlay_9x16(cfg, lion_icon, frame_png)
            build_cta_closer_9x16(lion_icon, cta_png)
            cta_dur = 6.2

        fade = 0.35
        screen_dur = max(14.0, total_dur - cta_dur + fade + 0.30)
        cta_frames = int(round((cta_dur + 0.6) * 30))

        generate_scroll_video(cfg["segments"], box_w, box_h, screen_dur, scroll_mp4)

        ass_esc = str(ass_file.resolve()).replace("\\", "/").replace(":", "\\:")

        fc = [
            f"color=c=#071a2f:s={out_w}x{out_h}:r=30:d={screen_dur:.3f}[base]",
            f"[0:v]trim=duration={screen_dur:.3f},setpts=PTS-STARTPTS[scr]",
            f"[base][scr]overlay={box_x}:{box_y}:shortest=1[comp1]",
            "[1:v]format=rgba[frm]",
            f"[comp1][frm]overlay=0:0:eof_action=repeat,trim=duration={screen_dur:.3f},setpts=PTS-STARTPTS,format=yuv420p[s0]",
            (
                f"[2:v]scale={out_w}:{out_h},zoompan=z='min(zoom+0.0004,1.04)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
                f"d={cta_frames}:s={out_w}x{out_h}:fps=30,format=yuv420p,setpts=PTS-STARTPTS[s1]"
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
            "-i", str(scroll_mp4),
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
            raise RuntimeError(f"FFmpeg composite failed on Day {cfg['day']}:\n{res.stderr[-1200:]}")

    return {
        "day": cfg["day"],
        "format": cfg["format"],
        "slug": cfg["slug"],
        "video": str(out_mp4),
        "thumb": str(out_thumb),
        "duration_s": round(total_dur, 1),
        "size_mb": round(out_mp4.stat().st_size / (1024 * 1024), 2),
    }


def main() -> None:
    lion_icon = Image.open(LION_ICON_PATH).convert("RGBA")
    results = []
    for cfg in SPRINT_CD_VIDEOS:
        t0 = time.time()
        print(f"[BUILD] Day {cfg['day']} ({cfg['format']}) -> {cfg['slug']} ...", flush=True)
        info = render_video(cfg, lion_icon)
        info["render_s"] = round(time.time() - t0, 1)
        results.append(info)
        print(
            f"   -> {info['size_mb']:.2f} MB | {info['duration_s']:.1f}s | rendered in {info['render_s']:.1f}s",
            flush=True,
        )
        time.sleep(1.5)

    manifest_path = OUT_DIR / "week4-sprint-cd-manifest.json"
    manifest_path.write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(f"\n[DONE] Built all {len(results)} Sprint C & D videos & thumbnails -> {manifest_path}", flush=True)


if __name__ == "__main__":
    main()
