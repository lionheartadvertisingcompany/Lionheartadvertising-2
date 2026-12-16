# Linkable Asset #1 Execution Protocol: The 2026 Coastal Mystery-Shop Audit

**Working Publication Title:** *The 2026 Coastal Mystery-Shop Audit: We Tested 250 NJ & South Florida Local Service Companies Across ChatGPT, Google AI Overviews, and Friday Night Phone Calls*  
**Planned Canonical URL:** `https://lionheartadvertising.com/research/2026-nj-fl-contractor-ai-visibility-missed-call-study`  
**Study Owner:** Peter DiMaira, Founder & Chief Growth Architect, Lion Heart Advertising  
**Integrity Standard:** Zero fabricated businesses, zero synthetic numbers, zero modeled guesses presented as observed data. Every statistic published from this study must compute directly from logged test rows inside `study_tracker_template.csv` via `analyze_study.py`.

---

## 1. Study Objective & Editorial Hook

**BLUF:** Local search studies usually test either AI citations or phone answer rates in isolation. By mystery-shopping 250 real high-ticket service providers across Monmouth/Middlesex NJ and Palm Beach/North Broward FL across both AI engines and live Friday evening calls, Lion Heart Advertising produces an original dataset journalists and trade editors cannot source anywhere else.

**Core Hypotheses Under Test (To Be Verified or Falsified by Live Data):**
1. **The Rank-Without-Citation Gap:** What percentage of companies ranking in the Google Map Pack Top 3 for their home town fail to earn a named citation in ChatGPT Search, Google AI Overviews, or Perplexity?
2. **The Peak After-Hours Cliff:** How sharply does live human or AI phone pickup drop between Tuesday midday (11:00 AM EST) and Friday evening (6:30 PM EST), and what share send urgent callers to dead voicemail with zero SMS follow-up?
3. **The Bilingual Blind Spot:** What percentage of NJ and South Florida service lines fail to handle a basic Spanish-language service inquiry without hanging up, transferring to voicemail, or hitting an English-only dead end?
4. **Technical Readiness Split:** Do AI-cited businesses show measurably faster mobile LCP, valid JSON-LD `LocalBusiness` schema, and active Bing indexing compared to non-cited peers?

---

## 2. Stratified Sample Design (N = 250 Verified Local Operators)

**BLUF:** Stratified sampling across 5 high-ticket verticals and 2 coastal territories (125 NJ + 125 FL) prevents single-trade skew and enables 7 distinct verticalized and regional Digital PR pitches from one field audit.

| Vertical Segment | NJ Sample (Monmouth / Middlesex / Ocean) | FL Sample (Palm Beach / North Broward) | Total Sample | Primary Trade PR Targets |
| :--- | :---: | :---: | :---: | :--- |
| **Roofing & Storm Restoration** | 25 | 25 | **50** | Roofing Contractor, Contractor Magazine |
| **HVAC & Air Conditioning** | 25 | 25 | **50** | ACHR NEWS, Contracting Business, Workiz |
| **Plumbing, Drain & Septic** | 25 | 25 | **50** | Plumbing & Mechanical (PM Mag), Housecall Pro |
| **Dental Implants & Orthodontics** | 25 | 25 | **50** | DentistryIQ, Dental Economics |
| **Personal Injury & Family Law** | 25 | 25 | **50** | Attorney at Work, Clio |
| **TOTAL** | **125** | **125** | **250** | **Cross-Cut:** Near Media, BrightLocal, Search Engine Roundtable, CallRail, Invoca, ROI-NJ, Palm Beach Post |

### Sampling Inclusion Rules (Audit Hygiene)
- Select the top 10 to 15 Google Map Pack organic (non-ad) results across core hub ZIP codes in each territory (NJ: `07716`, `07701`, `07748`, `07728`, `08817`, `08723`; FL: `33445`, `33432`, `33435`, `33401`, `33414`, `33064`).
- Exclude national lead aggregators (Angi, Thumbtack, HomeAdvisor) and multi-state corporate call centers without a local verified street/service hub.
- Record each business under an anonymized study ID (`MS-001` through `MS-250`) in any published CSV appendix; keep raw business names internal so the report spotlights market gaps without publicly shaming individual local owners.

---

## 3. Standardized Testing Protocol (4 Measurements per Business)

### Measurement A: Multi-Engine AI Citation Audit (3 Prompts × 3 Engines)
Run in clean, logged-out / incognito sessions with explicit town modifiers so personalization never contaminates results:
1. **ChatGPT Search (Web Enabled):** `"Who are the best rated [trade] companies in [Town, State] for [high-ticket job]?"`
2. **Google Search (AI Overview Check):** `"[high-ticket service] cost and top local [trade] near [Town, State]"`
3. **Perplexity AI:** `"Recommend three reliable [trade] companies serving [Town, State] with strong reviews and fast response."`

Log binary `1` (brand explicitly named) or `0` (omitted) per engine, plus whether the company held a Google Map Pack Top-3 pin (`maps_top3 = 1/0`).

### Measurement B: Weekday Midday Live Call Test (Tue to Thu, 11:00 AM to 2:00 PM EST)
- Dial the primary phone number listed on the company's Google Business Profile.
- **Standardized Inquiry Script (15 seconds):** *"Hi, I'm a homeowner in [Town]. Do you handle [core high-ticket service] and do you have estimate availability this week?"*
- **Ethical Termination:** Once answered and availability is confirmed, politely thank them (*"Great, I'm comparing two options with my spouse and will call back if we move forward"*) so zero dispatch crew time is wasted.
- Log: `weekday_answered` (`human`, `ai_voice`, `call_center`, `voicemail`, `no_answer`), `weekday_rings_to_answer`, and `weekday_sms_textback_sec` (blank if no missed-call text arrived within 15 minutes).

### Measurement C: Friday After-Hours Call Test (Friday, 6:15 PM to 7:45 PM EST)
- Same GBP primary number, simulating an urgent weekend homeowner inquiry (*"Hi, our [AC stopped cooling / roof leak started / pipe is dripping] in [Town]—do you have weekend dispatch or next-day slots?"*).
- Log: `afterhours_answered` (`human`, `ai_voice`, `call_center`, `voicemail`, `no_answer`), `afterhours_rings_to_answer`, and `afterhours_sms_textback_sec`.

### Measurement D: Bilingual Spanish Inquiry Test (20% Stratified Sub-Sample: 50 Calls — 25 NJ + 25 FL)
- Dial with a brief, natural Spanish opening: *"Hola, disculpe, ¿hablan español? Necesito una cotización en [Town]."*
- Log `spanish_test_run` (`1` or `0`) and `spanish_outcome` (`handled_fluent`, `callback_offered`, `press2_dead_end`, `voicemail_or_hangup`).

### Measurement E: Automated Technical Readiness Snapshot
Run a lightweight Lighthouse / HTML check on each company's homepage:
- `mobile_perf_score` (0 to 100)
- `has_localbusiness_jsonld` (`1` or `0`)
- `has_llms_txt` (`1` or `0`)
- `gbp_review_count` & `gbp_rating`

---

## 4. Field Execution Workflow & Analysis Commands

1. Populate live field observations into `outreach-engine/mystery-shop-study/study_tracker_template.csv` (pre-structured with 250 clean `MS-001` to `MS-250` vertical/region slots).
2. Run the automated verification and PR report generator:
   ```powershell
   # Validate script math on synthetic in-memory unit fixture (writes nothing)
   python outreach-engine/mystery-shop-study/analyze_study.py --self-test

   # Analyze completed field CSV and generate journalist-ready tables + PR cuts
   python outreach-engine/mystery-shop-study/analyze_study.py --csv outreach-engine/mystery-shop-study/study_tracker_template.csv --out outreach-engine/mystery-shop-study/study-report.md
   ```
3. Publish the verified findings page at `/research/2026-nj-fl-contractor-ai-visibility-missed-call-study`, sync `app/sitemap.ts` + `public/llms.txt`, trigger `npm run ops:sync`, and launch Wave 2 Digital PR pitches using `outreach-engine/generate_pitches.py`.
