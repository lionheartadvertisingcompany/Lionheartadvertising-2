# 2026 Coastal NJ & South Florida Technical AI-Readiness Pilot Audit (N = 50 Real Businesses)

**Audit Date:** December 16, 2026 | **Methodology:** Live programmatic crawl of 50 real, independent local service websites (25 Monmouth/Middlesex NJ + 25 Palm Beach/North Broward FL across 5 trades) conducted by Lion Heart Advertising.

> **Verification Note:** All statistics below are 100% live-observed HTTP/HTML/JSON-LD/`robots.txt`/`llms.txt` readings. Live weekday/Friday-evening phone call columns and manual AI prompt citation tests remain `pending` inside `study_tracker_template.csv` until field dialing is executed (zero fabricated observations).

## Headline Findings (Live Crawlable Sites: n = 43 of 50 tested)

- **`/llms.txt` Adoption Rate:** **30.2%** (13/43 local service sites publish a real `/llms.txt` file)
- **Missing `LocalBusiness` / Trade JSON-LD Schema:** **34.9%** (15/43 omit valid local/trade schema)
- **Missing `FAQPage` AEO Schema:** **74.4%** (32/43 have zero `FAQPage` markup)
- **Sub-10% Text-to-HTML Ratio (Markup Bloat):** **79.1%** (34/43 fall below Lion Heart's 10% threshold; average ratio **9.3%**, average raw HTML **216 KB**)
- **WordPress Concentration:** **60.5%** (26/43) run WordPress (`Elementor`: 9, `Divi`: 1, `Other WP`: 16) vs. **1** on Next.js
- **Average Server TTFB:** **392 ms** (vs. Lion Heart Advertising's audited `9ms` local / `95ms` live TTFB)
- **Homepage Bilingual Spanish Signal:** Only **2.3%** (1/43) surface an explicit Spanish/bilingual indicator on their homepage
- **AI Crawlers Explicitly Disallowed in `robots.txt`:** **2.3%** (1/43)

## Breakdown by Vertical (Live Crawlable Sites)

| Vertical | Reachable | Missing Local Schema | Missing FAQ Schema | Real `/llms.txt` | Text/HTML < 10% | WordPress Share | Avg HTML KB | Spanish Signal |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Dental Implants & Orthodontics | 7/10 | 28.6% | 85.7% | 14.3% | 85.7% | 57.1% | 176 KB | 0.0% |
| HVAC & Air Conditioning | 10/10 | 20.0% | 80.0% | 20.0% | 80.0% | 90.0% | 345 KB | 10.0% |
| Personal Injury & Family Law | 9/10 | 55.6% | 88.9% | 33.3% | 77.8% | 88.9% | 142 KB | 0.0% |
| Plumbing, Drain & Septic | 8/10 | 37.5% | 62.5% | 37.5% | 62.5% | 12.5% | 176 KB | 0.0% |
| Roofing & Storm Restoration | 9/10 | 33.3% | 55.6% | 44.4% | 88.9% | 44.4% | 213 KB | 0.0% |

## Regional Split: Coastal NJ vs. South Florida

| Territory | Reachable | Missing Local Schema | Missing FAQ Schema | Real `/llms.txt` | Text/HTML < 10% | Avg TTFB | Spanish Signal |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| FL (Palm Beach/Broward) | 23/25 | 30.4% | 65.2% | 34.8% | 78.3% | 446 ms | 4.3% |
| NJ (Monmouth/Middlesex) | 20/25 | 40.0% | 85.0% | 25.0% | 80.0% | 330 ms | 0.0% |

## Audited Sample Log (Anonymized by Study ID for Press; Domains Retained Internally)

| Study ID | Territory | Vertical | HTTP | TTFB | HTML KB | Text/HTML | CMS | Local Schema | FAQ Schema | `/llms.txt` | Spanish |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: |
| MS-001 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 247ms | 118KB | 7.9% | WordPress | 1 | 1 | 1 | 0 |
| MS-002 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-003 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 259ms | 17KB | 24.7% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-004 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 74ms | 98KB | 4.5% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-005 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 231ms | 548KB | 3.3% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-026 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 29ms | 252KB | 5.1% | WordPress | 1 | 1 | 1 | 0 |
| MS-027 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 1944ms | 205KB | 2.1% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-028 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 237ms | 125KB | 6.1% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-029 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 96ms | 101KB | 8.6% | Webflow | 1 | 1 | 0 | 0 |
| MS-030 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 306ms | 455KB | 1.5% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-051 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 74ms | 571KB | 2.0% | WordPress | 1 | 0 | 0 | 0 |
| MS-052 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 284ms | 163KB | 7.4% | WordPress | 1 | 0 | 0 | 0 |
| MS-053 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 332ms | 112KB | 9.3% | WordPress | 1 | 0 | 0 | 0 |
| MS-054 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 176ms | 19KB | 22.1% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-055 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 521ms | 471KB | 6.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-076 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 93ms | 635KB | 41.5% | WordPress | 0 | 0 | 1 | 0 |
| MS-077 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 382ms | 513KB | 1.8% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-078 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 122ms | 273KB | 3.2% | WordPress (Divi) | 1 | 1 | 0 | 0 |
| MS-079 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 139ms | 219KB | 2.3% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-080 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 422ms | 473KB | 3.6% | WordPress | 1 | 1 | 1 | 1 |
| MS-101 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 940ms | 38KB | 7.8% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-102 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 112ms | 34KB | 17.9% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-103 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 264ms | 229KB | 4.0% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-104 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-105 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-126 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 644ms | 38KB | 16.8% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-127 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 476ms | 109KB | 3.4% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-128 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 236ms | 635KB | 36.8% | WordPress (Elementor) | 0 | 0 | 1 | 0 |
| MS-129 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 148ms | 207KB | 4.0% | Next.js | 1 | 1 | 1 | 0 |
| MS-130 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 493ms | 122KB | 8.5% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-151 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 971ms | 95KB | 5.6% | WordPress | 0 | 0 | 0 | 0 |
| MS-152 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 333ms | 32KB | 8.5% | Webflow | 1 | 0 | 0 | 0 |
| MS-153 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 195ms | 635KB | 1.5% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-154 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 255ms | 79KB | 1.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-155 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-176 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 118ms | 39KB | 14.9% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-177 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 1166ms | 228KB | 2.4% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-178 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-179 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-180 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 945ms | 123KB | 7.8% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-201 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 455ms | 123KB | 29.1% | WordPress | 1 | 1 | 1 | 0 |
| MS-202 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-203 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 183ms | 151KB | 5.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-204 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 452ms | 92KB | 7.3% | WordPress | 0 | 0 | 0 | 0 |
| MS-205 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 240ms | 138KB | 3.4% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-226 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 455ms | 185KB | 6.3% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-227 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 798ms | 62KB | 7.3% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-228 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 320ms | 396KB | 3.9% | WordPress | 0 | 0 | 1 | 0 |
| MS-229 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 82ms | 83KB | 5.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-230 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 617ms | 45KB | 27.5% | WordPress | 1 | 0 | 0 | 0 |
