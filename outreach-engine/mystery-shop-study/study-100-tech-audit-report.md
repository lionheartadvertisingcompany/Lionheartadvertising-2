# 2026 Coastal NJ & South Florida Technical AI-Readiness Benchmark Study (N = 100 Real Businesses)

**Audit Date:** December 17, 2026 | **Methodology:** Live programmatic crawl of 100 real, independent local service websites (50 Monmouth/Middlesex/Ocean NJ + 50 Palm Beach/North Broward FL across 5 trades) conducted by Lion Heart Advertising.

> **Verification Note:** All statistics below are 100% live-observed HTTP/HTML/JSON-LD/`robots.txt`/`llms.txt` readings. Live weekday/Friday-evening phone call columns and manual AI prompt citation tests remain `pending` inside `study_tracker_template.csv` until field dialing is executed (zero fabricated observations).

## Headline Findings (Live Crawlable Sites: n = 86 of 100 tested)

- **`/llms.txt` Adoption Rate:** **41.9%** (36/86 local service sites publish a real `/llms.txt` file)
- **Missing `LocalBusiness` / Trade JSON-LD Schema:** **27.9%** (24/86 omit valid local/trade schema)
- **Missing `FAQPage` AEO Schema:** **79.1%** (68/86 have zero `FAQPage` markup)
- **Sub-10% Text-to-HTML Ratio (Markup Bloat):** **81.4%** (70/86 fall below Lion Heart's 10% threshold; average ratio **7.9%**, average raw HTML **216 KB**)
- **WordPress Concentration:** **57.0%** (49/86) run WordPress (`Elementor`: 24, `Divi`: 2, `Other WP`: 23) vs. **2** on Next.js
- **Average Server TTFB:** **806 ms** (vs. Lion Heart Advertising's audited `9ms` local / `95ms` live TTFB)
- **Homepage Bilingual Spanish Signal:** Only **5.8%** (5/86) surface an explicit Spanish/bilingual indicator on their homepage
- **AI Crawlers Explicitly Disallowed in `robots.txt`:** **2.3%** (2/86)

## Breakdown by Vertical (Live Crawlable Sites)

| Vertical | Reachable | Missing Local Schema | Missing FAQ Schema | Real `/llms.txt` | Text/HTML < 10% | WordPress Share | Avg HTML KB | Spanish Signal |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Dental Implants & Orthodontics | 15/20 | 20.0% | 80.0% | 46.7% | 80.0% | 53.3% | 222 KB | 6.7% |
| HVAC & Air Conditioning | 20/20 | 25.0% | 85.0% | 35.0% | 85.0% | 75.0% | 250 KB | 5.0% |
| Personal Injury & Family Law | 15/20 | 33.3% | 93.3% | 40.0% | 86.7% | 93.3% | 193 KB | 13.3% |
| Plumbing, Drain & Septic | 17/20 | 35.3% | 70.6% | 47.1% | 76.5% | 29.4% | 221 KB | 0.0% |
| Roofing & Storm Restoration | 19/20 | 26.3% | 68.4% | 42.1% | 78.9% | 36.8% | 186 KB | 5.3% |

## Regional Split: Coastal NJ vs. South Florida

| Territory | Reachable | Missing Local Schema | Missing FAQ Schema | Real `/llms.txt` | Text/HTML < 10% | Avg TTFB | Spanish Signal |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| FL (Palm Beach/Broward) | 44/50 | 25.0% | 75.0% | 40.9% | 81.8% | 808 ms | 9.1% |
| NJ (Monmouth/Middlesex) | 42/50 | 31.0% | 83.3% | 42.9% | 81.0% | 804 ms | 2.4% |

## Audited Sample Log (Anonymized by Study ID for Press; Domains Retained Internally)

| Study ID | Territory | Vertical | HTTP | TTFB | HTML KB | Text/HTML | CMS | Local Schema | FAQ Schema | `/llms.txt` | Spanish |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: |
| MS-001 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 322ms | 117KB | 8.0% | WordPress | 1 | 1 | 1 | 0 |
| MS-002 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-003 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 385ms | 17KB | 24.7% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-004 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 453ms | 98KB | 4.5% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-005 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 170ms | 548KB | 3.3% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-006 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 696ms | 145KB | 2.6% | Next.js | 1 | 1 | 1 | 0 |
| MS-007 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 3297ms | 147KB | 9.9% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-008 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 466ms | 45KB | 5.7% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-009 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 366ms | 127KB | 12.8% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-010 | NJ (Monmouth/Middlesex) | Roofing & Storm Restoration | 200 | 442ms | 65KB | 13.9% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-026 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 275ms | 252KB | 5.1% | WordPress | 1 | 1 | 1 | 0 |
| MS-027 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 2381ms | 205KB | 2.1% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-028 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 351ms | 125KB | 6.0% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-029 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 340ms | 101KB | 8.6% | Webflow | 1 | 1 | 0 | 0 |
| MS-030 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 615ms | 455KB | 1.5% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-031 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 622ms | 550KB | 0.7% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-032 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 336ms | 87KB | 7.6% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-033 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 133ms | 177KB | 5.5% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-034 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 183ms | 46KB | 25.0% | Custom/Other | 1 | 1 | 0 | 1 |
| MS-035 | FL (Palm Beach/Broward) | Roofing & Storm Restoration | 200 | 534ms | 228KB | 2.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-051 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 113ms | 571KB | 2.0% | WordPress | 1 | 0 | 0 | 0 |
| MS-052 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 284ms | 163KB | 7.4% | WordPress | 1 | 0 | 0 | 0 |
| MS-053 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 629ms | 112KB | 9.3% | WordPress | 1 | 0 | 0 | 0 |
| MS-054 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 436ms | 19KB | 22.1% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-055 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 791ms | 471KB | 6.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-056 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 355ms | 94KB | 2.5% | WordPress | 0 | 0 | 0 | 0 |
| MS-057 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 974ms | 210KB | 0.1% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-058 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 506ms | 192KB | 5.7% | WordPress (Divi) | 1 | 0 | 1 | 0 |
| MS-059 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 1433ms | 290KB | 5.0% | WordPress | 1 | 1 | 1 | 0 |
| MS-060 | NJ (Monmouth/Middlesex) | HVAC & Air Conditioning | 200 | 2638ms | 88KB | 5.2% | WordPress | 1 | 0 | 1 | 0 |
| MS-076 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 2546ms | 635KB | 41.5% | WordPress | 0 | 0 | 1 | 0 |
| MS-077 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 1041ms | 513KB | 1.8% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-078 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 304ms | 273KB | 3.2% | WordPress (Divi) | 1 | 1 | 0 | 0 |
| MS-079 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 252ms | 219KB | 2.3% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-080 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 363ms | 473KB | 3.6% | WordPress | 1 | 1 | 1 | 1 |
| MS-081 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 637ms | 178KB | 3.7% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-082 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 369ms | 27KB | 52.3% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-083 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 592ms | 199KB | 2.8% | WordPress | 1 | 0 | 0 | 0 |
| MS-084 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 2278ms | 109KB | 2.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-085 | FL (Palm Beach/Broward) | HVAC & Air Conditioning | 200 | 709ms | 173KB | 2.2% | Squarespace | 1 | 0 | 0 | 0 |
| MS-101 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 1965ms | 37KB | 7.8% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-102 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 332ms | 34KB | 17.9% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-103 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 557ms | 229KB | 4.0% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-104 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-105 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-106 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 375ms | 15KB | 0.4% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-107 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 963ms | 339KB | 3.8% | WordPress (Elementor) | 1 | 1 | 1 | 0 |
| MS-108 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-109 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 734ms | 106KB | 10.5% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-110 | NJ (Monmouth/Middlesex) | Plumbing, Drain & Septic | 200 | 742ms | 491KB | 1.3% | Squarespace | 0 | 0 | 0 | 0 |
| MS-126 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 983ms | 38KB | 16.8% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-127 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 426ms | 109KB | 3.4% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-128 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 574ms | 635KB | 36.8% | WordPress (Elementor) | 0 | 0 | 1 | 0 |
| MS-129 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 268ms | 207KB | 4.0% | Next.js | 1 | 1 | 1 | 0 |
| MS-130 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 1679ms | 122KB | 8.5% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-131 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 843ms | 331KB | 2.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-132 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 2210ms | 192KB | 9.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-133 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 867ms | 191KB | 5.9% | Custom/Other | 0 | 0 | 0 | 0 |
| MS-134 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 2682ms | 635KB | 0.2% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-135 | FL (Palm Beach/Broward) | Plumbing, Drain & Septic | 200 | 730ms | 51KB | 7.9% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-151 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 1503ms | 95KB | 5.6% | WordPress | 0 | 0 | 0 | 0 |
| MS-152 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 505ms | 32KB | 8.5% | Webflow | 1 | 0 | 0 | 0 |
| MS-153 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 435ms | 635KB | 1.5% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-154 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 1554ms | 79KB | 1.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-155 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-156 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 1797ms | 185KB | 7.2% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-157 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 541ms | 323KB | 1.3% | Custom/Other | 1 | 0 | 1 | 0 |
| MS-158 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 646ms | 399KB | 0.8% | Custom/Other | 0 | 0 | 1 | 0 |
| MS-159 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 853ms | 314KB | 4.6% | WordPress (Elementor) | 1 | 0 | 1 | 1 |
| MS-160 | NJ (Monmouth/Middlesex) | Dental Implants & Orthodontics | 200 | 1281ms | 68KB | 11.5% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-176 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 523ms | 39KB | 14.9% | Custom/Other | 1 | 1 | 0 | 0 |
| MS-177 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 1293ms | 228KB | 2.4% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-178 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-179 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-180 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 1443ms | 123KB | 7.8% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-181 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | 1 | N/A |
| MS-182 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 408ms | 61KB | 12.3% | Custom/Other | 1 | 1 | 1 | 0 |
| MS-183 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 440ms | 310KB | 1.7% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-184 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-185 | FL (Palm Beach/Broward) | Dental Implants & Orthodontics | 200 | 647ms | 442KB | 1.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-201 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 873ms | 123KB | 29.1% | WordPress | 1 | 1 | 1 | 0 |
| MS-202 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-203 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 308ms | 151KB | 5.2% | WordPress | 0 | 0 | 0 | 0 |
| MS-204 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 818ms | 92KB | 7.3% | WordPress | 0 | 0 | 0 | 0 |
| MS-205 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 623ms | 138KB | 3.4% | WordPress (Elementor) | 0 | 0 | 0 | 0 |
| MS-206 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 310ms | 159KB | 4.6% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-207 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 355ms | 189KB | 9.1% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-208 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 200 | 942ms | 108KB | 6.1% | WordPress | 1 | 0 | 0 | 0 |
| MS-209 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-210 | NJ (Monmouth/Middlesex) | Personal Injury & Family Law | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-226 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 751ms | 185KB | 6.3% | WordPress (Elementor) | 1 | 0 | 1 | 0 |
| MS-227 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 1137ms | 62KB | 7.3% | Custom/Other | 1 | 0 | 0 | 0 |
| MS-228 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 186ms | 396KB | 3.9% | WordPress | 0 | 0 | 1 | 0 |
| MS-229 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 159ms | 85KB | 5.1% | WordPress | 0 | 0 | 0 | 0 |
| MS-230 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 1051ms | 45KB | 27.5% | WordPress | 1 | 0 | 0 | 0 |
| MS-231 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 458ms | 539KB | 4.0% | WordPress (Elementor) | 1 | 0 | 1 | 1 |
| MS-232 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 671ms | 208KB | 4.3% | WordPress (Elementor) | 1 | 0 | 0 | 0 |
| MS-233 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 0 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
| MS-234 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 200 | 264ms | 418KB | 4.0% | WordPress | 1 | 0 | 1 | 1 |
| MS-235 | FL (Palm Beach/Broward) | Personal Injury & Family Law | 403 | N/A | N/A | N/A | Blocked/Unreachable | N/A | N/A | N/A | N/A |
