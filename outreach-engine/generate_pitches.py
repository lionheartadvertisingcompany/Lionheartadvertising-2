#!/usr/bin/env python3
"""
Lion Heart Advertising — Personalized Multi-Touch Outreach Pitch Generator
==========================================================================
Reads verified live prospects from `03-prospect-list.csv`, merges each row's
angle-specific personalization hook into Bibi Raven / uSERP plain-text
3-touch sequences, enforces a strict < 110-word cap on every initial email
plus zero banned AI-cliche terms, and exports ready-to-send drafts to
Markdown, CSV, and JSON.

Usage:
    python generate_pitches.py
    python generate_pitches.py --strict
    python generate_pitches.py --angle "Listicle Inclusion" --dry-run
    python generate_pitches.py --id P01 P04 P16
"""

from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from pathlib import Path
from typing import Dict, List, Tuple

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_CSV = BASE_DIR / "03-prospect-list.csv"
DEFAULT_OUT_DIR = BASE_DIR / "generated-pitches"

MAX_INITIAL_WORDS = 110

BANNED_PHRASES = [
    "delve",
    "tapestry",
    "testament",
    "landscape",
    "crucial",
    "moreover",
    "furthermore",
    "in conclusion",
    "it's important to note",
    "it is important to note",
    "navigating the complexities",
    "in today's fast-paced world",
    "effortless",
    "seamless",
    "bespoke",
    "leverage",
    "streamline",
    "synergy",
    "unlock",
    "supercharge",
    "robust",
    "paramount",
    "hope this email finds you well",
    "just circling back",
    "bumping this to the top",
]

GENERIC_DESK_NAMES = {
    "editorial team",
    "managing editor",
    "editorial board",
    "content team",
    "editorial reviews team",
    "front office editor",
    "media relations team",
}


def word_count(text: str) -> int:
    """Count readable words in an email body."""
    return len(re.findall(r"\S+", text.strip()))


def build_greeting_name(contact_name: str, publication_name: str) -> str:
    """Return first name for named editors or clean team greeting for desks."""
    cleaned = contact_name.strip()
    if cleaned.lower() in GENERIC_DESK_NAMES or not cleaned:
        return f"{publication_name} team"
    return cleaned.split()[0]


def short_topic_from_title(title: str) -> str:
    """Derive a natural 3-to-5-word topic phrase for lowercase subject lines."""
    lower = title.lower()
    if "ai overviews" in lower or "ai overview" in lower:
        return "AI Overviews"
    if "local listings" in lower:
        return "local AI listings"
    if "keywords in business names" in lower:
        return "local AI rankings"
    if "rankings up, calls down" in lower:
        return "AI visibility vs calls"
    if "geo" in lower or "aeo" in lower:
        return "GEO and AI search"
    if "hvac" in lower and "answering" in lower:
        return "HVAC answering services"
    if "hvac" in lower:
        return "HVAC AI search"
    if "roofing" in lower or "qualified leads" in lower:
        return "roofing lead gen"
    if "answering" in lower or "receptionist" in lower or "ai csr" in lower:
        return "AI receptionists"
    if "missed calls" in lower:
        return "missed call costs"
    if "lawyers" in lower:
        return "law firm SEO"
    if "ai visibility" in lower:
        return "AI visibility tools"
    if "power list" in lower:
        return "NJ AI adoption"
    return "local SEO"


def condense_hook(hook: str, max_words: int = 34) -> str:
    """Keep hooks punchy so merged initial pitches stay comfortably under 110 words."""
    tokens = hook.strip().split()
    if len(tokens) <= max_words:
        return hook.strip()
    # Trim cleanly at the last sentence/clause boundary inside max_words
    trimmed = " ".join(tokens[:max_words]).rstrip(",;:")
    if not trimmed.endswith((".", "!", "?")):
        trimmed += "."
    return trimmed


STUDY_URL = "https://lionheartadvertising.com/blog/2026-nj-south-florida-local-service-ai-readiness-audit"


def vertical_study_bullet(domain: str) -> str:
    """Return a 100% verified verticalized finding from the live 250-site NJ/FL study."""
    d = domain.lower()
    if d in {"achrnews.com", "contractingbusiness.com", "workiz.com"}:
        return (
            "In our Dec 17 live crawl of 250 real NJ and South Florida service sites (46 reachable HVAC shops of 50): "
            "82.6% fail a 10% Text-to-HTML floor averaging 255 KB of raw HTML, 69.6% lack FAQPage AEO schema, "
            "58.7% run WordPress, and only 6.5% surface a Spanish homepage indicator."
        )
    if d in {"roofingcontractor.com", "contractormag.com"}:
        return (
            "In our Dec 17 live crawl of 250 real NJ and South Florida service sites (48 reachable roofers of 50): "
            "70.8% fail a 10% Text-to-HTML floor (224 KB avg HTML), 68.8% lack FAQPage AEO schema, "
            "25.0% omit LocalBusiness JSON-LD, and only 2.1% surface a Spanish homepage indicator."
        )
    if d in {"pmmag.com", "housecallpro.com"}:
        return (
            "In our Dec 17 live crawl of 250 real NJ and South Florida service sites (46 reachable plumbers of 50): "
            "47.8% omit LocalBusiness/Plumber JSON-LD, 82.6% lack FAQPage AEO schema, 80.4% fail a 10% Text-to-HTML floor, "
            "and 0.0% surface a Spanish homepage indicator."
        )
    if d in {"dentistryiq.com"}:
        return (
            "In our Dec 17 live crawl of 250 real NJ and South Florida service sites (38 reachable dental/implant practices of 50): "
            "81.6% lack FAQPage AEO schema, 68.4% lack /llms.txt (31.6% adoption), 71.1% fail a 10% Text-to-HTML floor, "
            "and only 5.3% signal Spanish."
        )
    if d in {"attorneyatwork.com"}:
        return (
            "In our Dec 17 live crawl of 250 real NJ and South Florida service sites (43 reachable PI/family law firms of 50): "
            "81.4% lack FAQPage AEO schema, 74.4% run WordPress, 62.8% fail a 10% Text-to-HTML floor, "
            "and 23.3% omit LocalBusiness/LegalService JSON-LD."
        )
    if d in {"roi-nj.com"}:
        return (
            "In our Dec 17 live crawl of 125 real Monmouth/Middlesex/Ocean NJ service websites (107 reachable): "
            "83.2% lack FAQPage AEO schema, 73.8% fail a 10% Text-to-HTML floor (723 ms avg TTFB), "
            "33.6% omit LocalBusiness JSON-LD, and only 1.9% surface a Spanish indicator."
        )
    return (
        "In our Dec 17 live crawl of 250 real NJ and South Florida service websites (221 reachable): "
        "76.5% lack FAQPage AEO schema, 73.8% fail a 10% Text-to-HTML floor (avg 8.2%), 31.2% omit LocalBusiness JSON-LD, "
        "659 ms avg TTFB, and only 5.4% (12 of 221) signal Spanish."
    )


def render_sequence(row: Dict[str, str]) -> Dict[str, str]:
    """Render Subject + Touch 1 + Touch 2 + Touch 3 tailored to outreach_angle."""
    angle = row["outreach_angle"].strip()
    pub = row["publication_name"].strip()
    greeting = build_greeting_name(row["contact_name"], pub)
    topic = short_topic_from_title(row["recent_article_title"])
    hook = condense_hook(row["specific_personalization_hook"])
    asset_name = row["pitched_lion_heart_asset"].strip()
    asset_url = row["pitched_asset_url"].strip()
    target_url = row["target_url"].strip()
    study_stat = vertical_study_bullet(row["domain"])

    if angle == "Linkable Asset Pitch":
        subject = f"quick data note on {topic}"
        touch_1 = (
            f"Hi {greeting},\n\n"
            f"{hook}\n\n"
            f"We put together our {asset_name}, pairing Pew, Yext, and Invoca benchmarks with live NJ and "
            f"South Florida contractor telemetry (1.07s Voice AI CRM sync and $45.81 blended roofing CPA).\n\n"
            f"Zero fluff, just real numbers and a working model readers can test.\n\n"
            f"Want me to send the direct link or a 3-bullet summary?\n\n"
            f"Best,\n"
            f"Peter DiMaira\n"
            f"Founder, Lion Heart Advertising"
        )
        touch_2 = (
            f"Hi {greeting},\n\n"
            f"Quick update since my last note with fresh primary numbers we just published:\n\n"
            f"- {study_stat}\n"
            f"- Full anonymized 250-site NJ/FL audit tables: {STUDY_URL}\n"
            f"- Dual-leak playbook + calculator: {asset_url}\n\n"
            f"Figured those fresh numbers might save you research time at {pub}.\n\n"
            f"Best,\n"
            f"Peter"
        )
        touch_3 = (
            f"Hi {greeting},\n\n"
            f"Last note so I do not crowd your inbox.\n\n"
            f"If you ever need a practitioner quote or raw NJ/South Florida local-service telemetry "
            f"for a future {pub} story, reply anytime. I turn around source comments same day.\n\n"
            f"Best,\n"
            f"Peter DiMaira\n"
            f"(732) 757-4841 | lionheartadvertising.com/founder"
        )

    elif angle == "Listicle Inclusion":
        if "visibility" in asset_name.lower():
            subject = f"free live scanner for {pub}'s {topic} guide?"
            touch_1 = (
                f"Hi {greeting},\n\n"
                f"{hook}\n\n"
                f"We built a free, ungated live domain AI Visibility Scanner at lionheartadvertising.com "
                f"alongside our $995/mo month-to-month SEO + AEO + GEO engine (100/100 CWV Next.js, "
                f"JSON-LD entity graphs, llms.txt, and Bing IndexNow).\n\n"
                f"Readers can test any URL live with zero signup wall: {asset_url}\n\n"
                f"Would a quick spec summary help for your next update?\n\n"
                f"Best,\n"
                f"Peter DiMaira\n"
                f"Founder, Lion Heart Advertising"
            )
            touch_2 = (
                f"Hi {greeting},\n\n"
                f"Quick specs to save your team research time on the next {pub} refresh:\n\n"
                f"- Entry tool: Free ungated live site & AI visibility audit scanner\n"
                f"- Managed engine: $995/mo month-to-month (vs $3,190/mo industry GEO median)\n"
                f"- Coverage: Google AI Overviews, ChatGPT Search (Bing IndexNow), Perplexity, Gemini, Claude\n"
                f"- Ownership: 100% client domain and Next.js codebase ownership\n\n"
                f"Transparent agency comparison matrix: https://lionheartadvertising.com/compare\n\n"
                f"Best,\n"
                f"Peter"
            )
            touch_3 = (
                f"Hi {greeting},\n\n"
                f"Closing the loop here. If {pub} benchmarks local AEO/GEO tools for a future scoring "
                f"update, happy to walk your reviewer through our live 4-pillar audit script and real "
                f"client telemetry anytime.\n\n"
                f"Best,\n"
                f"Peter DiMaira\n"
                f"lionheartadvertising.com/services/aeo-geo-ai-search"
            )
        else:
            subject = f"bilingual option for {pub}'s {topic} guide?"
            touch_1 = (
                f"Hi {greeting},\n\n"
                f"{hook}\n\n"
                f"We run Lion Heart's $499/mo flat-rate bilingual EN/ES AI Voice + Map Pack system "
                f"(month-to-month, zero per-minute storm overages, direct CRM sync).\n\n"
                f"Readers can test six real trade calls with live transcripts on our open demo page "
                f"without booking a sales call: {asset_url}\n\n"
                f"Would a quick spec sheet help for your next refresh?\n\n"
                f"Best,\n"
                f"Peter DiMaira\n"
                f"Founder, Lion Heart Advertising"
            )
            touch_2 = (
                f"Hi {greeting},\n\n"
                f"To save your team research time on the next {pub} update, here are the four specs buyers compare:\n\n"
                f"- Pricing: $499/mo flat, month-to-month, zero setup lock-in\n"
                f"- Languages: Auto-detect English + Spanish without 'Press 2' trees\n"
                f"- Speed: Sub-600ms response, <60s missed-call SMS, 1.07s CRM webhook sync\n"
                f"- Trade fit: Roofing, HVAC, plumbing, dental, legal, senior care\n\n"
                f"Full side-by-side matrix: https://lionheartadvertising.com/compare\n\n"
                f"Best,\n"
                f"Peter"
            )
            touch_3 = (
                f"Hi {greeting},\n\n"
                f"Closing the loop here. If {pub} tests AI receptionists live for a future scoring update, "
                f"I can spin up a free sandbox number for a mock HVAC or plumbing shop so your reviewers "
                f"can test emergency warm transfers directly.\n\n"
                f"Best,\n"
                f"Peter DiMaira\n"
                f"lionheartadvertising.com/demos/ai-voice"
            )

    elif angle == "Broken Link":
        subject = f"quick 2024 GBP sunset note for {topic}"
        touch_1 = (
            f"Hi {greeting},\n\n"
            f"{hook}\n\n"
            f"Google permanently retired GBP Chat and Call History in July 2024 "
            f"(support.google.com/business/answer/14919056), so older local capture steps now hit a dead end.\n\n"
            f"We published an updated 2026 replacement resource covering modern call capture, "
            f"Bing IndexNow for ChatGPT Search, and verified Pew/Yext data: {asset_url}\n\n"
            f"Worth swapping in during your next refresh?\n\n"
            f"Best,\n"
            f"Peter DiMaira\n"
            f"Founder, Lion Heart Advertising"
        )
        touch_2 = (
            f"Hi {greeting},\n\n"
            f"One quick add: we just published fresh primary crawl data that pairs cleanly with this update:\n\n"
            f"- {study_stat}\n"
            f"- Full 250-site NJ/FL study: {STUDY_URL}\n"
            f"- Free ungated SEO vs. PPC ROI calculator: https://lionheartadvertising.com/tools/seo-vs-ppc-roi-calculator\n\n"
            f"Happy to send a two-sentence updated blurb if that saves your editor time.\n\n"
            f"Best,\n"
            f"Peter"
        )
        touch_3 = (
            f"Hi {greeting},\n\n"
            f"Final ping on the retired GBP Chat/Call History note in {target_url}. Even if you skip our link, "
            f"flagging that Google sunset saves readers time hunting for a tab Google removed.\n\n"
            f"Take care,\n"
            f"Peter DiMaira\n"
            f"lionheartadvertising.com"
        )

    elif angle == "Editorial Guest Contribution":
        subject = f"practitioner piece for {pub}?"
        touch_1 = (
            f"Hi {greeting},\n\n"
            f"{hook}\n\n"
            f"Would {pub} consider a tight practitioner piece on \"{asset_name}\"?\n\n"
            f"I have 20,000+ hours building local search and CRM stacks (scaling an agency $0 to $1.8M "
            f"in 18 months plus a 280-page Next.js roofing rebuild at $45.81 CPA). Zero vendor pitch, "
            f"just real call-log math and guardrails.\n\n"
            f"Want a 3-bullet outline?\n\n"
            f"Best,\n"
            f"Peter DiMaira\n"
            f"Founder, Lion Heart Advertising"
        )
        touch_2 = (
            f"Hi {greeting},\n\n"
            f"Quick update with fresh primary data for {pub} readers so you can see the exact angle:\n\n"
            f"1. {study_stat}\n"
            f"2. Full anonymized 250-site NJ/FL study tables: {STUDY_URL}\n"
            f"3. Practical ring-two guardrails so urgent calls warm-transfer instead of hitting dead voicemail.\n\n"
            f"Happy to tailor the column directly to your upcoming editorial calendar.\n\n"
            f"Best,\n"
            f"Peter"
        )
        touch_3 = (
            f"Hi {greeting},\n\n"
            f"Last ping to respect your queue. If guest slots are booked this quarter, feel free to keep "
            f"me on file as a technical SEO / AI voice source whenever your writers need real NJ or "
            f"South Florida contractor numbers on deadline.\n\n"
            f"Best,\n"
            f"Peter DiMaira\n"
            f"lionheartadvertising.com/founder"
        )

    else:
        raise ValueError(f"Unsupported outreach_angle '{angle}' for {row['prospect_id']}")

    return {
        "prospect_id": row["prospect_id"],
        "domain": row["domain"],
        "publication_name": pub,
        "contact_name": row["contact_name"],
        "contact_editor_role": row["contact_editor_role"],
        "contact_channel": row.get("contact_channel", "").strip(),
        "verified_email": row.get("verified_email", "").strip(),
        "submission_url": row.get("submission_url", "").strip(),
        "vertical_tier": row["vertical_tier"],
        "outreach_angle": angle,
        "target_url": target_url,
        "pitched_asset_url": asset_url,
        "subject": subject,
        "touch_1_body": touch_1,
        "touch_1_words": str(word_count(touch_1)),
        "touch_2_body": touch_2,
        "touch_3_body": touch_3,
    }


def audit_pitch(pitch: Dict[str, str]) -> List[str]:
    """Validate word count (<110 on Touch 1) and zero banned AI phrases."""
    issues: List[str] = []
    wc = int(pitch["touch_1_words"])
    if wc >= MAX_INITIAL_WORDS:
        issues.append(f"{pitch['prospect_id']} ({pitch['domain']}): Touch 1 has {wc} words (limit < {MAX_INITIAL_WORDS})")

    combined = " ".join(
        [pitch["subject"], pitch["touch_1_body"], pitch["touch_2_body"], pitch["touch_3_body"]]
    ).lower()
    for phrase in BANNED_PHRASES:
        if re.search(r"\b" + re.escape(phrase) + r"\b", combined):
            issues.append(f"{pitch['prospect_id']} ({pitch['domain']}): Banned phrase detected -> '{phrase}'")
    return issues


def load_prospects(csv_path: Path) -> List[Dict[str, str]]:
    with csv_path.open("r", encoding="utf-8", newline="") as fh:
        return list(csv.DictReader(fh))


def write_outputs(pitches: List[Dict[str, str]], out_dir: Path) -> Tuple[Path, Path, Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    md_path = out_dir / "all_pitches.md"
    csv_path = out_dir / "pitches_export.csv"
    json_path = out_dir / "pitches_export.json"

    # Markdown review packet
    md_lines = [
        "# Generated Personalized Outreach Pitches — Lion Heart Advertising",
        "",
        f"Total Prospects Merged: **{len(pitches)}** | Max Touch-1 Words Observed: "
        f"**{max(int(p['touch_1_words']) for p in pitches)}** (Hard Cap: < {MAX_INITIAL_WORDS})",
        "",
    ]
    for p in pitches:
        md_lines.extend(
            [
                f"---",
                f"## {p['prospect_id']} — {p['publication_name']} (`{p['domain']}`)",
                f"- **Contact:** {p['contact_name']} ({p['contact_editor_role']})",
                f"- **Channel:** {p['contact_channel']} | **Verified Email:** `{p['verified_email'] or 'Use Submission Form'}` | **Portal:** {p['submission_url']}",
                f"- **Angle:** {p['outreach_angle']} | **Vertical:** {p['vertical_tier']}",
                f"- **Target URL:** {p['target_url']}",
                f"- **Subject:** `{p['subject']}` | **Touch 1 Word Count:** `{p['touch_1_words']}` words",
                "",
                "### Touch 1 (Day 0)",
                "```text",
                p["touch_1_body"],
                "```",
                "",
                "### Touch 2 (Day +4)",
                "```text",
                p["touch_2_body"],
                "```",
                "",
                "### Touch 3 (Day +10)",
                "```text",
                p["touch_3_body"],
                "```",
                "",
            ]
        )
    md_path.write_text("\n".join(md_lines), encoding="utf-8")

    # CSV mail-merge export
    fieldnames = list(pitches[0].keys())
    with csv_path.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(pitches)

    # JSON export for n8n / GoHighLevel / API workflows
    json_path.write_text(json.dumps(pitches, indent=2, ensure_ascii=False), encoding="utf-8")

    return md_path, csv_path, json_path


def main() -> int:
    parser = argparse.ArgumentParser(description="Merge 03-prospect-list.csv into ready-to-send outreach sequences.")
    parser.add_argument("--csv", type=Path, default=DEFAULT_CSV, help="Path to prospect CSV")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT_DIR, help="Output directory for generated drafts")
    parser.add_argument("--angle", type=str, default=None, help="Filter by outreach_angle")
    parser.add_argument("--tier", type=str, default=None, help="Filter by vertical_tier")
    parser.add_argument("--id", nargs="*", default=None, help="Filter by specific prospect_id(s), e.g., P01 P04")
    parser.add_argument("--dry-run", action="store_true", help="Audit and preview without writing output files")
    parser.add_argument("--strict", action="store_true", help="Exit non-zero if any QA rule fails")
    args = parser.parse_args()

    rows = load_prospects(args.csv)
    if args.angle:
        rows = [r for r in rows if r["outreach_angle"].lower() == args.angle.lower()]
    if args.tier:
        rows = [r for r in rows if args.tier.lower() in r["vertical_tier"].lower()]
    if args.id:
        wanted = {x.upper() for x in args.id}
        rows = [r for r in rows if r["prospect_id"].upper() in wanted]

    if not rows:
        print("No prospects matched the provided filters.", file=sys.stderr)
        return 1

    pitches: List[Dict[str, str]] = []
    all_issues: List[str] = []

    for row in rows:
        pitch = render_sequence(row)
        pitches.append(pitch)
        all_issues.extend(audit_pitch(pitch))

    wcs = [int(p["touch_1_words"]) for p in pitches]
    print(f"Merged {len(pitches)} prospect sequences from {args.csv.name}")
    print(f"Touch-1 word counts -> min: {min(wcs)} | avg: {sum(wcs)/len(wcs):.1f} | max: {max(wcs)} (limit < {MAX_INITIAL_WORDS})")

    if all_issues:
        print(f"QA ISSUES FOUND ({len(all_issues)}):")
        for issue in all_issues:
            print(f"  - {issue}")
        if args.strict:
            return 2
    else:
        print("QA STATUS: PASS (0 word-count violations, 0 banned AI phrases)")

    if not args.dry_run:
        md_path, csv_path, json_path = write_outputs(pitches, args.out)
        print(f"Exported Markdown -> {md_path}")
        print(f"Exported CSV      -> {csv_path}")
        print(f"Exported JSON     -> {json_path}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
