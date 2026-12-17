# 2026 Coastal NJ & South Florida Technical AI-Readiness Benchmark Study (N = 250 Real Businesses)

**Audit Date:** December 17, 2026 | **Methodology:** Live programmatic crawl of 250 real, independent local service websites (125 Monmouth/Middlesex/Ocean NJ + 125 Palm Beach/North Broward FL across 5 trades; 50 per vertical) conducted by Lion Heart Advertising.

> **Verification Note:** All statistics below are 100% live-observed HTTP/HTML/JSON-LD/`robots.txt`/`llms.txt` readings. Live weekday/Friday-evening phone call columns and manual AI prompt citation tests remain `pending` inside `study_tracker_template.csv` until field dialing is executed (zero fabricated observations).

## Headline Findings (Live Crawlable Sites: n = 221 of 250 tested)

- **`/llms.txt` Adoption Rate:** **44.3%** (98/221 local service sites publish a real `/llms.txt` file; **55.7%** missing)
- **Missing `LocalBusiness` / Trade JSON-LD Schema:** **31.2%** (69/221 omit valid local/trade schema)
- **Missing `FAQPage` AEO Schema:** **76.5%** (169/221 have zero `FAQPage` markup)
- **Sub-10% Text-to-HTML Ratio (Markup Bloat):** **73.8%** (163/221 fall below Lion Heart's 10% threshold; average ratio **8.2%**, average raw HTML **214 KB**)
- **WordPress Concentration:** **52.9%** (117/221) run WordPress (`Elementor`: 48, `Divi`: 5, `Other WP`: 64) vs. **7** (3.2%) on Next.js
- **Average Server TTFB:** **659 ms** (vs. Lion Heart Advertising's audited `12ms` local / sub-100ms Vercel edge TTFB)
- **Homepage Bilingual Spanish Signal:** Only **5.4%** (12/221) surface an explicit Spanish/bilingual indicator on their homepage
- **AI Crawlers Explicitly Disallowed in `robots.txt`:** **1.8%** (4/221)

## Breakdown by Vertical (Live Crawlable Sites)

| Vertical | Reachable | Missing Local Schema | Missing FAQ Schema | Real `/llms.txt` | Text/HTML < 10% | WordPress Share | Avg HTML KB | Spanish Signal |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Dental Implants & Orthodontics | 38/50 | 31.6% | 81.6% | 31.6% | 71.1% | 50.0% | 208 KB | 5.3% |
| HVAC & Air Conditioning | 46/50 | 28.3% | 69.6% | 45.7% | 82.6% | 58.7% | 255 KB | 6.5% |
| Personal Injury & Family Law | 43/50 | 23.3% | 81.4% | 48.8% | 62.8% | 74.4% | 195 KB | 14.0% |
| Plumbing, Drain & Septic | 46/50 | 47.8% | 82.6% | 41.3% | 80.4% | 45.7% | 187 KB | 0.0% |
| Roofing & Storm Restoration | 48/50 | 25.0% | 68.8% | 52.1% | 70.8% | 37.5% | 224 KB | 2.1% |

## Regional Split: Coastal NJ vs. South Florida

| Territory | Reachable | Missing Local Schema | Missing FAQ Schema | Real `/llms.txt` | Text/HTML < 10% | Avg TTFB | Spanish Signal |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| FL (Palm Beach/Broward) | 114/125 | 28.9% | 70.2% | 45.6% | 73.7% | 599 ms | 8.8% |
| NJ (Monmouth/Middlesex) | 107/125 | 33.6% | 83.2% | 43.0% | 73.8% | 723 ms | 1.9% |

## CMS Stack Distribution (Live Crawlable Sites)

| CMS / Framework | Count | Share |
| :--- | :---: | :---: |
| Custom/Other | 85 | 38.5% |
| WordPress | 64 | 29.0% |
| WordPress (Elementor) | 48 | 21.7% |
| Next.js | 7 | 3.2% |
| Webflow | 6 | 2.7% |
| WordPress (Divi) | 5 | 2.3% |
| Squarespace | 5 | 2.3% |
| Wix | 1 | 0.5% |

## Audited Sample Log (Anonymized by Study ID for Press; Domains Retained Internally)

| Study ID | Territory | Vertical | HTTP | TTFB | HTML KB | Text/HTML | CMS | Local Schema | FAQ Schema | `/llms.txt` | Spanish |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: |
| MS-001 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 508ms | 117KB | 8.0% | WordPress | 1 | 1 | 1 | 0 |
| MS-002 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-003 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 526ms | 17KB | 24.7% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-004 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 665ms | 127KB | 6.0% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-005 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 381ms | 548KB | 3.3% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-006 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 1103ms | 145KB | 2.6% | Next.js | 1 | 1 | 1 | 0 |
| MS-007 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 1084ms | 147KB | 9.9% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-008 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 671ms | 45KB | 5.7% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-009 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 2575ms | 127KB | 12.8% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-010 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 494ms | 65KB | 13.9% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-011 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 440ms | 308KB | 2.7% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-012 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 390ms | 27KB | 21.0% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-013 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 447ms | 149KB | 8.0% | WordPress (Elementor) | 1 | 1 | 1 | 0 |
| MS-014 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 873ms | 88KB | 4.7% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-015 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 582ms | 114KB | 12.8% | Next.js | 1 | 1 | 1 | 0 |
| MS-016 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 513ms | 329KB | 4.2% | WordPress (Elementor) | 1 | 1 | 1 | 0 |
| MS-017 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 418ms | 635KB | 2.3% | WordPress | 1 | 0 | 1 | 0 |
| MS-018 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 5762ms | 128KB | 12.3% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-019 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 173ms | 35KB | 28.7% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-020 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 434ms | 109KB | 2.9% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-021 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 693ms | 363KB | 5.8% | Webflow | 1 | 0 | 1 | 0 |
| MS-022 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 180ms | 217KB | 2.7% | Next.js | 1 | 0 | 0 | 0 |
| MS-023 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 425ms | 178KB | 3.8% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-024 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 550ms | 635KB | 0.8% | WordPress (Elementor) | 0 | 0 | 1 | 0 |
| MS-025 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 680ms | 315KB | 4.5% | WordPress | 1 | 0 | 0 | 0 |
| MS-026 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 191ms | 252KB | 5.1% | WordPress | 1 | 1 | 1 | 0 |
| MS-027 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 2172ms | 205KB | 2.1% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-028 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 261ms | 125KB | 6.0% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-029 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 307ms | 101KB | 8.6% | Webflow | 1 | 1 | 0 | 0 |
| MS-030 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 288ms | 455KB | 1.5% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-031 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 392ms | 550KB | 0.7% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-032 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 401ms | 87KB | 7.6% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-033 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 253ms | 177KB | 5.5% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-034 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 327ms | 46KB | 25.0% | Custom/Other | 1 | 1 | 0 | 1 |
| MS-035 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 634ms | 228KB | 2.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-036 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 548ms | 150KB | 1.8% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-037 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 502 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-038 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 453ms | 297KB | 5.7% | WordPress (Divi) | 1 | 0 | 1 | 0 |
| MS-039 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 436ms | 63KB | 14.5% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-040 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 612ms | 76KB | 10.1% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-041 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 841ms | 635KB | 71.0% | WordPress | 0 | 0 | 0 | 0 |
| MS-042 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 403ms | 255KB | 10.8% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-043 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 246ms | 374KB | 4.4% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-044 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 303ms | 539KB | 3.0% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-045 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 587ms | 95KB | 8.0% | Webflow | 0 | 0 | 0 | 0 |
| MS-046 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 3166ms | 99KB | 10.0% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-047 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 179ms | 330KB | 4.2% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-048 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 549ms | 184KB | 13.9% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-049 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 293ms | 296KB | 5.6% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-050 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 237ms | 141KB | 3.8% | WordPress | 1 | 0 | 1 | 0 |
| MS-051 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 164ms | 571KB | 2.0% | WordPress | 1 | 0 | 0 | 0 |
| MS-052 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 308ms | 163KB | 7.4% | WordPress | 1 | 0 | 0 | 0 |
| MS-053 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 523ms | 112KB | 9.3% | WordPress | 1 | 0 | 0 | 0 |
| MS-054 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 453ms | 19KB | 22.1% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-055 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 1027ms | 471KB | 6.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-056 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 339ms | 94KB | 2.5% | WordPress | 0 | 0 | 0 | 0 |
| MS-057 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 997ms | 210KB | 0.1% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-058 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 785ms | 192KB | 5.7% | WordPress (Divi) | 1 | 0 | 1 | 0 |
| MS-059 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 969ms | 290KB | 5.0% | WordPress | 1 | 1 | 1 | 0 |
| MS-060 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 2672ms | 90KB | 5.0% | WordPress | 1 | 1 | 1 | 0 |
| MS-061 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 404 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-062 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 469ms | 221KB | 5.8% | WordPress | 1 | 0 | 1 | 0 |
| MS-063 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 352ms | 148KB | 4.6% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-064 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 445ms | 177KB | 4.6% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-065 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 2036ms | 336KB | 1.5% | WordPress (Elementor) | 1 | 1 | 1 | 0 |
| MS-066 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 684ms | 60KB | 7.6% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-067 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 527ms | 294KB | 3.3% | Next.js | 1 | 0 | 0 | 0 |
| MS-068 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 505ms | 38KB | 13.4% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-069 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 452ms | 418KB | 1.7% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-070 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 884ms | 70KB | 4.5% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-071 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 941ms | 231KB | 3.7% | WordPress | 1 | 0 | 1 | 0 |
| MS-072 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 384ms | 83KB | 20.3% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-073 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 1474ms | 83KB | 3.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-074 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 2530ms | 248KB | 2.9% | WordPress | 1 | 0 | 0 | 0 |
| MS-075 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 480ms | 635KB | 0.9% | WordPress (Elementor) | 1 | 1 | 0 | 0 |
| MS-076 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 105ms | 635KB | 41.5% | WordPress | 0 | 0 | 1 | 0 |
| MS-077 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 983ms | 513KB | 1.8% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-078 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 355ms | 273KB | 3.2% | WordPress (Divi) | 1 | 1 | 1 | 0 |
| MS-079 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 206ms | 219KB | 2.3% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-080 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 779ms | 473KB | 3.6% | WordPress | 1 | 1 | 1 | 1 |
| MS-081 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 456ms | 178KB | 3.7% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-082 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 268ms | 27KB | 52.3% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-083 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 338ms | 199KB | 2.8% | WordPress | 1 | 0 | 0 | 0 |
| MS-084 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 1774ms | 109KB | 2.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-085 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 570ms | 173KB | 2.2% | Squarespace | 1 | 0 | 0 | 0 |
| MS-086 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 828ms | 191KB | 3.4% | WordPress | 0 | 0 | 1 | 0 |
| MS-087 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-088 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-089 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 462ms | 39KB | 21.4% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-090 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 904ms | 91KB | 6.8% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-091 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 953ms | 635KB | 1.2% | Squarespace | 0 | 0 | 0 | 0 |
| MS-092 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 391ms | 471KB | 2.4% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-093 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 677ms | 405KB | 0.6% | WordPress | 1 | 1 | 1 | 0 |
| MS-094 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 338ms | 635KB | 1.1% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-095 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 587ms | 33KB | 11.8% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-096 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 1391ms | 102KB | 14.3% | Wix | 1 | 1 | 1 | 0 |
| MS-097 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 648ms | 603KB | 2.5% | WordPress | 1 | 1 | 1 | 1 |
| MS-098 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 599ms | 358KB | 4.8% | WordPress | 1 | 0 | 1 | 1 |
| MS-099 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 279ms | 114KB | 4.6% | Next.js | 0 | 0 | 0 | 0 |
| MS-100 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 502 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-101 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 1610ms | 37KB | 7.8% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-102 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 292ms | 34KB | 17.9% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-103 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 506ms | 229KB | 4.0% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-104 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-105 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-106 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 268ms | 15KB | 0.4% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-107 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 570ms | 339KB | 3.8% | WordPress (Elementor) | 1 | 1 | 1 | 0 |
| MS-108 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-109 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 539ms | 106KB | 10.5% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-110 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 586ms | 491KB | 1.3% | Squarespace | 0 | 0 | 0 | 0 |
| MS-111 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 824ms | 380KB | 5.6% | WordPress (Elementor) | 0 | 0 | 1 | 0 |
| MS-112 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 297ms | 114KB | 9.6% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-113 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 524ms | 37KB | 12.8% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-114 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 498ms | 424KB | 1.7% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-115 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 301ms | 29KB | 12.7% | WordPress | 1 | 0 | 0 | 0 |
| MS-116 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 717ms | 107KB | 1.1% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-117 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 1211ms | 173KB | 5.1% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-118 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 110ms | 401KB | 2.9% | WordPress (Divi) | 0 | 0 | 0 | 0 |
| MS-119 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 509ms | 88KB | 2.7% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-120 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 765ms | 60KB | 2.7% | WordPress | 0 | 0 | 0 | 0 |
| MS-121 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 504ms | 89KB | 2.1% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-122 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 630ms | 218KB | 0.9% | Squarespace | 1 | 0 | 0 | 0 |
| MS-123 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 378ms | 86KB | 5.2% | Next.js | 1 | 0 | 0 | 0 |
| MS-124 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 723ms | 246KB | 4.5% | WordPress | 0 | 0 | 1 | 0 |
| MS-125 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-126 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 1139ms | 38KB | 16.8% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-127 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 304ms | 109KB | 3.4% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-128 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 507ms | 635KB | 36.8% | WordPress (Elementor) | 0 | 0 | 1 | 0 |
| MS-129 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 219ms | 207KB | 4.0% | Next.js | 1 | 1 | 1 | 0 |
| MS-130 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 609ms | 122KB | 8.5% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-131 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 600ms | 331KB | 2.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-132 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 1941ms | 192KB | 9.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-133 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 705ms | 191KB | 5.9% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-134 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 2092ms | 635KB | 0.2% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-135 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 496ms | 51KB | 7.9% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-136 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 146ms | 183KB | 3.2% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-137 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 500ms | 158KB | 1.2% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-138 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 235ms | 556KB | 1.1% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-139 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 716ms | 14KB | 20.3% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-140 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 371ms | 30KB | 8.6% | WordPress | 0 | 0 | 0 | 0 |
| MS-141 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 943ms | 3KB | 1.6% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-142 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 976ms | 42KB | 22.7% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-143 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 1654ms | 174KB | 3.4% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-144 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 665ms | 116KB | 4.3% | WordPress | 0 | 0 | 0 | 0 |
| MS-145 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 219ms | 512KB | 4.2% | WordPress | 1 | 0 | 1 | 0 |
| MS-146 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 2280ms | 116KB | 4.8% | WordPress | 0 | 0 | 0 | 0 |
| MS-147 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 1447ms | 161KB | 4.8% | WordPress | 1 | 0 | 1 | 0 |
| MS-148 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 156ms | 161KB | 4.0% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-149 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 322ms | 48KB | 15.6% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-150 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 271ms | 113KB | 9.8% | WordPress | 1 | 0 | 1 | 0 |
| MS-151 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 981ms | 95KB | 5.6% | WordPress | 0 | 0 | 0 | 0 |
| MS-152 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 447ms | 32KB | 8.5% | Webflow | 1 | 0 | 0 | 0 |
| MS-153 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 2340ms | 635KB | 1.5% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-154 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 1508ms | 79KB | 1.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-155 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-156 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 1567ms | 185KB | 7.2% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-157 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 352ms | 323KB | 1.3% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-158 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 381ms | 399KB | 0.8% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-159 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 192ms | 314KB | 4.6% | WordPress (Elementor) | 1 | 0 | 1 | 1 |
| MS-160 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 702ms | 68KB | 11.5% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-161 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 863ms | 240KB | 5.2% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-162 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 903ms | 33KB | 20.6% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-163 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 1035ms | 38KB | 14.9% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-164 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | 1 | N/A |
| MS-165 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-166 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 392ms | 275KB | 2.8% | WordPress (Elementor) | 0 | 0 | 1 | 0 |
| MS-167 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-168 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-169 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 581ms | 200KB | 4.6% | WordPress (Divi) | 1 | 0 | 1 | 0 |
| MS-170 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 747ms | 20KB | 14.5% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-171 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 267ms | 207KB | 12.9% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-172 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 849ms | 79KB | 6.8% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-173 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-174 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | 1 | N/A |
| MS-175 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 498ms | 19KB | 33.8% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-176 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 437ms | 39KB | 14.9% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-177 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 1129ms | 228KB | 2.4% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-178 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-179 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-180 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 1108ms | 123KB | 7.8% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-181 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | 1 | N/A |
| MS-182 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 261ms | 61KB | 12.3% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-183 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 270ms | 310KB | 1.7% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-184 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-185 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 797ms | 442KB | 1.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-186 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 680ms | 222KB | 2.4% | WordPress | 0 | 0 | 0 | 0 |
| MS-187 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 289ms | 635KB | 1.3% | Custom/Other | 1 | 1 | 0 | 1 |
| MS-188 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 221ms | 580KB | 2.1% | WordPress (Elementor) | 1 | 1 | 1 | 0 |
| MS-189 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 1003ms | 26KB | 13.4% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-190 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 387ms | 170KB | 3.5% | Squarespace | 1 | 0 | 0 | 0 |
| MS-191 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 472ms | 234KB | 4.3% | Webflow | 1 | 0 | 0 | 0 |
| MS-192 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 643ms | 78KB | 8.4% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-193 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 1042ms | 111KB | 4.0% | WordPress | 0 | 0 | 0 | 0 |
| MS-194 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 429ms | 407KB | 1.5% | WordPress | 1 | 0 | 0 | 0 |
| MS-195 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 200ms | 500KB | 6.4% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-196 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 265ms | 151KB | 5.8% | WordPress | 1 | 0 | 1 | 0 |
| MS-197 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 316ms | 175KB | 10.4% | WordPress | 1 | 0 | 1 | 0 |
| MS-198 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 190ms | 117KB | 10.0% | WordPress | 1 | 1 | 0 | 0 |
| MS-199 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 495ms | 35KB | 9.5% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-200 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-201 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 535ms | 123KB | 29.1% | WordPress | 1 | 1 | 1 | 0 |
| MS-202 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-203 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 247ms | 151KB | 5.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-204 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 640ms | 92KB | 7.3% | WordPress | 0 | 0 | 0 | 0 |
| MS-205 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 395ms | 138KB | 3.4% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-206 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 181ms | 159KB | 4.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-207 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 221ms | 198KB | 8.7% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-208 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 839ms | 108KB | 6.1% | WordPress | 1 | 0 | 0 | 0 |
| MS-209 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-210 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-211 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 417ms | 77KB | 16.4% | WordPress | 1 | 0 | 0 | 0 |
| MS-212 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 112ms | 159KB | 10.0% | WordPress | 1 | 0 | 1 | 0 |
| MS-213 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 179ms | 159KB | 10.8% | WordPress (Elementor) | 0 | 0 | 1 | 1 |
| MS-214 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 436ms | 234KB | 5.2% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-215 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 1022ms | 90KB | 12.2% | WordPress | 1 | 0 | 1 | 0 |
| MS-216 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 409ms | 265KB | 6.3% | Webflow | 1 | 0 | 0 | 0 |
| MS-217 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 289ms | 128KB | 4.1% | WordPress | 0 | 0 | 0 | 0 |
| MS-218 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 399ms | 72KB | 12.6% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-219 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-220 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 447ms | 105KB | 12.4% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-221 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 405ms | 80KB | 9.4% | WordPress | 1 | 0 | 1 | 0 |
| MS-222 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-223 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 994ms | 86KB | 10.2% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-224 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 673ms | 218KB | 5.0% | WordPress | 1 | 0 | 0 | 0 |
| MS-225 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 545ms | 122KB | 5.1% | WordPress | 1 | 0 | 0 | 0 |
| MS-226 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 576ms | 185KB | 6.3% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-227 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 861ms | 62KB | 7.3% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-228 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 201ms | 396KB | 3.9% | WordPress | 0 | 0 | 1 | 0 |
| MS-229 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 149ms | 85KB | 5.1% | WordPress | 0 | 0 | 0 | 0 |
| MS-230 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 904ms | 45KB | 27.5% | WordPress | 1 | 0 | 0 | 0 |
| MS-231 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 268ms | 539KB | 4.0% | WordPress (Elementor) | 1 | 0 | 1 | 1 |
| MS-232 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 298ms | 206KB | 4.3% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-233 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-234 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 228ms | 418KB | 4.0% | WordPress | 1 | 0 | 1 | 1 |
| MS-235 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-236 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 473ms | 316KB | 3.8% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-237 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 199ms | 150KB | 6.3% | WordPress | 0 | 0 | 1 | 0 |
| MS-238 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 778ms | 210KB | 9.3% | WordPress (Elementor) | 1 | 1 | 1 | 0 |
| MS-239 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 992ms | 451KB | 20.9% | WordPress | 1 | 1 | 0 | 0 |
| MS-240 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 347ms | 64KB | 15.4% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-241 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 245ms | 182KB | 6.6% | Custom/Other | 1 | 1 | 1 | 1 |
| MS-242 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 174ms | 122KB | 7.3% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-243 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 518ms | 125KB | 19.1% | WordPress | 1 | 0 | 1 | 1 |
| MS-244 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 484ms | 635KB | 24.1% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-245 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 492ms | 635KB | 0.8% | WordPress (Elementor) | 0 | 1 | 1 | 0 |
| MS-246 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 442ms | 109KB | 22.4% | WordPress | 1 | 1 | 1 | 1 |
| MS-247 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 183ms | 251KB | 5.6% | WordPress | 1 | 0 | 0 | 0 |
| MS-248 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 350ms | 234KB | 2.5% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-249 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 706ms | 106KB | 23.6% | WordPress | 1 | 1 | 1 | 0 |
| MS-250 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 329ms | 90KB | 21.8% | WordPress | 0 | 0 | 0 | 0 |
