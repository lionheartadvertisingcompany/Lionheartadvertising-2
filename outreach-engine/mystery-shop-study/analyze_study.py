#!/usr/bin/env python3
"""
Lion Heart Advertising — 250-Contractor Mystery-Shop Study Analyzer
====================================================================
Reads completed mystery-shop audit observations from CSV, computes verified
headline, vertical, regional (NJ vs FL), bilingual, and technical statistics,
and exports a journalist-ready Markdown report with trade-specific Digital PR
data cuts.

Strictly refuses to report fabricated data: incomplete rows (where
`audit_status != "completed"`) are excluded from calculations and reported
transparently as pending.

Usage:
    python analyze_study.py --self-test
    python analyze_study.py --csv study_tracker_template.csv --out study-report.md
"""

from __future__ import annotations

import argparse
import csv
import sys
from collections import defaultdict
from pathlib import Path
from typing import Dict, List

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_CSV = BASE_DIR / "study_tracker_template.csv"
DEFAULT_OUT = BASE_DIR / "study-report.md"

CSV_HEADERS = [
    "study_id",
    "region",
    "county_hub",
    "vertical",
    "audit_status",
    "maps_top3",
    "cited_chatgpt",
    "cited_google_aio",
    "cited_perplexity",
    "weekday_answered",
    "weekday_rings",
    "weekday_sms_sec",
    "afterhours_answered",
    "afterhours_rings",
    "afterhours_sms_sec",
    "spanish_test_run",
    "spanish_outcome",
    "mobile_perf_score",
    "has_localbusiness_jsonld",
    "has_llms_txt",
    "gbp_review_count",
    "gbp_rating",
    "notes",
]


def pct(num: int, den: int) -> str:
    if den == 0:
        return "N/A (0 tested)"
    return f"{(num / den) * 100:.1f}%"


def is_live_pickup(val: str) -> bool:
    return val.strip().lower() in {"human", "ai_voice", "call_center"}


def is_one(val: str) -> bool:
    return val.strip() in {"1", "true", "yes", "y"}


def summarize_group(rows: List[Dict[str, str]]) -> Dict[str, object]:
    n = len(rows)
    any_ai = sum(
        1 for r in rows if is_one(r["cited_chatgpt"]) or is_one(r["cited_google_aio"]) or is_one(r["cited_perplexity"])
    )
    chatgpt = sum(1 for r in rows if is_one(r["cited_chatgpt"]))
    aio = sum(1 for r in rows if is_one(r["cited_google_aio"]))
    perplexity = sum(1 for r in rows if is_one(r["cited_perplexity"]))

    maps_top3_rows = [r for r in rows if is_one(r["maps_top3"])]
    maps_top3_ai_invisible = sum(
        1
        for r in maps_top3_rows
        if not (is_one(r["cited_chatgpt"]) or is_one(r["cited_google_aio"]) or is_one(r["cited_perplexity"]))
    )

    wk_live = sum(1 for r in rows if is_live_pickup(r["weekday_answered"]))
    ah_live = sum(1 for r in rows if is_live_pickup(r["afterhours_answered"]))
    ah_ai = sum(1 for r in rows if r["afterhours_answered"].strip().lower() == "ai_voice")
    ah_missed = [r for r in rows if not is_live_pickup(r["afterhours_answered"])]
    ah_sms_rescue = sum(
        1 for r in ah_missed if r["afterhours_sms_sec"].strip().isdigit() and int(r["afterhours_sms_sec"]) <= 60
    )

    es_rows = [r for r in rows if is_one(r["spanish_test_run"])]
    es_handled = sum(1 for r in es_rows if r["spanish_outcome"].strip().lower() == "handled_fluent")

    perf_vals = [int(r["mobile_perf_score"]) for r in rows if r["mobile_perf_score"].strip().isdigit()]
    avg_perf = f"{sum(perf_vals) / len(perf_vals):.1f}" if perf_vals else "N/A"
    schema_ok = sum(1 for r in rows if is_one(r["has_localbusiness_jsonld"]))
    llms_ok = sum(1 for r in rows if is_one(r["has_llms_txt"]))

    return {
        "n": n,
        "any_ai_pct": pct(any_ai, n),
        "ai_invisible_pct": pct(n - any_ai, n),
        "chatgpt_pct": pct(chatgpt, n),
        "aio_pct": pct(aio, n),
        "perplexity_pct": pct(perplexity, n),
        "maps_top3_n": len(maps_top3_rows),
        "maps_top3_ai_invisible_pct": pct(maps_top3_ai_invisible, len(maps_top3_rows)),
        "wk_live_pct": pct(wk_live, n),
        "ah_live_pct": pct(ah_live, n),
        "ah_ai_pct": pct(ah_ai, n),
        "ah_sms_60s_pct": pct(ah_sms_rescue, len(ah_missed)),
        "es_n": len(es_rows),
        "es_handled_pct": pct(es_handled, len(es_rows)),
        "avg_perf": avg_perf,
        "schema_pct": pct(schema_ok, n),
        "llms_pct": pct(llms_ok, n),
    }


def render_report(rows: List[Dict[str, str]], total_slots: int, label: str = "LIVE FIELD DATA") -> str:
    overall = summarize_group(rows)
    by_vertical: Dict[str, List[Dict[str, str]]] = defaultdict(list)
    by_region: Dict[str, List[Dict[str, str]]] = defaultdict(list)
    for r in rows:
        by_vertical[r["vertical"]].append(r)
        by_region[r["region"]].append(r)

    lines = [
        f"# 2026 Coastal Mystery-Shop Audit Report ({label})",
        "",
        f"- **Completed Businesses Audited:** {overall['n']} of {total_slots} slots",
        f"- **AI Search Invisibility Rate (0 citations across ChatGPT, AIO & Perplexity):** **{overall['ai_invisible_pct']}**",
        f"- **Map Pack Top-3 Yet AI-Invisible Rate:** **{overall['maps_top3_ai_invisible_pct']}** (n={overall['maps_top3_n']})",
        f"- **Weekday Midday Live Answer Rate:** **{overall['wk_live_pct']}**",
        f"- **Friday Evening After-Hours Live Answer Rate:** **{overall['ah_live_pct']}** (AI Voice share: {overall['ah_ai_pct']})",
        f"- **Missed After-Hours Calls Rescued by <60s SMS:** **{overall['ah_sms_60s_pct']}**",
        f"- **Spanish-Language Fluent Handling Rate:** **{overall['es_handled_pct']}** (n={overall['es_n']})",
        f"- **Technical Readiness:** Avg Mobile Perf `{overall['avg_perf']}` | LocalBusiness Schema `{overall['schema_pct']}` | `/llms.txt` `{overall['llms_pct']}`",
        "",
        "## Vertical Breakdown (Trade Digital PR Cuts)",
        "",
        "| Vertical | n | AI Invisible | ChatGPT Cited | Google AIO Cited | Weekday Live | Fri 6:30 PM Live | <60s SMS Rescue | Avg Mobile Perf |",
        "| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |",
    ]
    for v in sorted(by_vertical):
        s = summarize_group(by_vertical[v])
        lines.append(
            f"| {v} | {s['n']} | {s['ai_invisible_pct']} | {s['chatgpt_pct']} | {s['aio_pct']} | "
            f"{s['wk_live_pct']} | {s['ah_live_pct']} | {s['ah_sms_60s_pct']} | {s['avg_perf']} |"
        )

    lines.extend(
        [
            "",
            "## Regional Comparison (NJ Coastal vs. South Florida)",
            "",
            "| Territory | n | AI Invisible | Map Pack Top-3 Invisible | Weekday Live | Fri 6:30 PM Live | Spanish Handled |",
            "| :--- | :---: | :---: | :---: | :---: | :---: | :---: |",
        ]
    )
    for reg in sorted(by_region):
        s = summarize_group(by_region[reg])
        lines.append(
            f"| {reg} | {s['n']} | {s['ai_invisible_pct']} | {s['maps_top3_ai_invisible_pct']} | "
            f"{s['wk_live_pct']} | {s['ah_live_pct']} | {s['es_handled_pct']} |"
        )

    return "\n".join(lines) + "\n"


def run_self_test() -> int:
    """Validate aggregation formulas on a tiny synthetic in-memory unit-test fixture."""
    fixture = [
        {
            "study_id": "TEST-01",
            "region": "NJ (Monmouth/Middlesex)",
            "county_hub": "Red Bank, NJ",
            "vertical": "HVAC",
            "audit_status": "completed",
            "maps_top3": "1",
            "cited_chatgpt": "0",
            "cited_google_aio": "0",
            "cited_perplexity": "0",
            "weekday_answered": "human",
            "weekday_rings": "3",
            "weekday_sms_sec": "",
            "afterhours_answered": "voicemail",
            "afterhours_rings": "6",
            "afterhours_sms_sec": "",
            "spanish_test_run": "1",
            "spanish_outcome": "voicemail_or_hangup",
            "mobile_perf_score": "54",
            "has_localbusiness_jsonld": "0",
            "has_llms_txt": "0",
            "gbp_review_count": "142",
            "gbp_rating": "4.8",
            "notes": "Synthetic unit test row",
        },
        {
            "study_id": "TEST-02",
            "region": "FL (Palm Beach/Broward)",
            "county_hub": "Delray Beach, FL",
            "vertical": "Roofing",
            "audit_status": "completed",
            "maps_top3": "1",
            "cited_chatgpt": "1",
            "cited_google_aio": "1",
            "cited_perplexity": "1",
            "weekday_answered": "human",
            "weekday_rings": "2",
            "weekday_sms_sec": "",
            "afterhours_answered": "ai_voice",
            "afterhours_rings": "2",
            "afterhours_sms_sec": "35",
            "spanish_test_run": "1",
            "spanish_outcome": "handled_fluent",
            "mobile_perf_score": "96",
            "has_localbusiness_jsonld": "1",
            "has_llms_txt": "1",
            "gbp_review_count": "210",
            "gbp_rating": "4.9",
            "notes": "Synthetic unit test row",
        },
    ]
    report = render_report(fixture, total_slots=2, label="SYNTHETIC UNIT SELF-TEST ONLY")
    assert "50.0%" in report, "Expected 50.0% AI invisibility on 1/2 fixture"
    assert "100.0%" in report, "Expected 100.0% weekday live pickup on 2/2 fixture"
    print("SELF-TEST PASS: Aggregation logic verified on 2-row synthetic unit fixture (no files written).")
    return 0


def generate_empty_template(csv_path: Path) -> None:
    """Create the 250-slot stratified tracking template with zero fabricated observations."""
    verticals = [
        "Roofing & Storm Restoration",
        "HVAC & Air Conditioning",
        "Plumbing, Drain & Septic",
        "Dental Implants & Orthodontics",
        "Personal Injury & Family Law",
    ]
    nj_hubs = [
        "Atlantic Highlands / Middletown, NJ",
        "Red Bank / Rumson, NJ",
        "Holmdel / Hazlet, NJ",
        "Freehold / Manalapan, NJ",
        "Woodbridge / Edison, NJ",
    ]
    fl_hubs = [
        "Delray Beach, FL",
        "Boca Raton, FL",
        "Boynton Beach, FL",
        "West Palm Beach, FL",
        "Coral Springs / Parkland, FL",
    ]
    rows = []
    idx = 1
    for vert in verticals:
        for i in range(25):
            rows.append(
                {
                    "study_id": f"MS-{idx:03d}",
                    "region": "NJ (Monmouth/Middlesex)",
                    "county_hub": nj_hubs[i % len(nj_hubs)],
                    "vertical": vert,
                    "audit_status": "pending",
                    "spanish_test_run": "1" if i < 5 else "0",
                }
            )
            idx += 1
        for i in range(25):
            rows.append(
                {
                    "study_id": f"MS-{idx:03d}",
                    "region": "FL (Palm Beach/Broward)",
                    "county_hub": fl_hubs[i % len(fl_hubs)],
                    "vertical": vert,
                    "audit_status": "pending",
                    "spanish_test_run": "1" if i < 5 else "0",
                }
            )
            idx += 1

    csv_path.parent.mkdir(parents=True, exist_ok=True)
    with csv_path.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=CSV_HEADERS, extrasaction="ignore")
        writer.writeheader()
        for r in rows:
            full_row = {h: r.get(h, "") for h in CSV_HEADERS}
            writer.writerow(full_row)


def main() -> int:
    parser = argparse.ArgumentParser(description="Analyze 250-contractor mystery-shop CSV.")
    parser.add_argument("--csv", type=Path, default=DEFAULT_CSV, help="Input mystery-shop CSV")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT, help="Output Markdown report path")
    parser.add_argument("--init-template", action="store_true", help="Generate clean 250-slot tracking CSV template")
    parser.add_argument("--self-test", action="store_true", help="Verify formulas on synthetic unit-test fixture")
    args = parser.parse_args()

    if args.self_test:
        return run_self_test()

    if args.init_template:
        generate_empty_template(args.csv)
        print(f"Initialized 250-slot study template (all rows pending) -> {args.csv}")
        return 0

    if not args.csv.exists():
        print(f"CSV not found: {args.csv}. Run --init-template first.", file=sys.stderr)
        return 1

    with args.csv.open("r", encoding="utf-8", newline="") as fh:
        all_rows = list(csv.DictReader(fh))

    completed = [r for r in all_rows if r.get("audit_status", "").strip().lower() == "completed"]
    if not completed:
        print(
            f"Found {len(all_rows)} template slots in {args.csv.name}, but 0 rows marked audit_status='completed'. "
            "Log live field tests before generating a publishable report."
        )
        return 0

    report = render_report(completed, total_slots=len(all_rows))
    args.out.write_text(report, encoding="utf-8")
    print(f"Wrote verified report ({len(completed)}/{len(all_rows)} completed) -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
