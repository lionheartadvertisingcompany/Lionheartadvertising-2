# Lion Heart Advertising — Search Ops Hub

Dedicated **SEO • AIO • AEO • GEO** optimization engine and **automated Google Search Console + Bing Webmaster Tools + IndexNow** management suite for `https://lionheartadvertising.com`.

Zero extra runtime dependencies — runs natively on Node.js 24+.

---

## Quick Credential Setup (2 Minutes)

> All secret files (`search-ops/.env`, `search-ops/credentials/*`) are strictly `.gitignore`d so credentials are never committed to Git.

1. **Create your local environment file:**
   ```powershell
   Copy-Item search-ops\.env.example search-ops\.env
   ```
2. **Connect Google Search Console:**
   - Place your Google Cloud Service Account JSON key file inside:
     `search-ops/credentials/gsc-service-account.json`
   - In Google Cloud Console, ensure **Google Search Console API** is enabled.
   - In Google Search Console → **Settings → Users and permissions → Add user**, add the `client_email` from your JSON key as a **Full** (or **Owner**) user on `lionheartadvertising.com`.
   - Optionally set `GSC_SITE_URL` in `search-ops/.env` (e.g. `sc-domain:lionheartadvertising.com` or `https://lionheartadvertising.com/`) — leave blank to auto-detect.
3. **Connect Bing Webmaster Tools:**
   - Open Bing Webmaster Tools → **Settings → API Access → API Key** and copy your key.
   - Paste it into `BING_WEBMASTER_API_KEY=` in `search-ops/.env`.
   - Confirm `BING_SITE_URL=https://lionheartadvertising.com/`.
4. **Verify all connections:**
   ```powershell
   npm run ops:check
   ```

---

## Command Reference

| Command | What It Does |
| --- | --- |
| `npm run ops:check` | Verifies IndexNow live key, Google Search Console OAuth/property access, Bing Webmaster API quota, and GSC HTML verification file. |
| `npm run ops:audit` | Crawls every route in live `sitemap.xml` and scores **SEO, AIO, AEO, GEO** (0–100), checking canonicals, titles/metas, duplicates, orphans, `robots.txt` AI crawlers, `llms.txt` parity, JSON-LD syntax, FAQ/question headings, and NJ/FL entity NAP signals. |
| `npm run ops:llms` | Verifies `public/llms.txt` & `public/llms-full.txt` coverage against live `sitemap.xml` and entity ground truth; writes a route appendix for any uncovered URLs. |
| `npm run ops:cwv` | Runs Google PageSpeed Insights (Mobile) for Core Web Vitals (LCP, CLS, TBT, FCP, Perf/SEO/A11y/BP scores). |
| `npm run ops:gsc` | Pulls Google Search Console sitemaps, 28-day search analytics (with period-over-period delta, brand vs non-brand split, Page-1/2 quick-win keywords, low-CTR pages), and priority URL inspection. |
| `npm run ops:gsc:sitemap` | Submits `https://lionheartadvertising.com/sitemap.xml` to Google Search Console. |
| `npm run ops:gsc:inspect` | Runs GSC URL Inspection API across all sitemap URLs to flag unindexed pages or canonical mismatches. |
| `npm run ops:bing` | Pulls Bing Webmaster quota, feeds, crawl stats, crawl issues, and Bing/Copilot search queries & top pages. |
| `npm run ops:indexnow` | Verifies live IndexNow key file and instantly notifies IndexNow (Bing, Copilot, Yandex, Naver, Seznam) of all sitemap URLs. |
| `npm run ops:sync` | Smart diff sync: detects new/changed sitemap URLs since last run and pushes them to IndexNow + Bing URL Submission API + GSC sitemap submission. Pass `-- --all` to force full push. |
| `npm run ops:daily` | Daily automated pulse: uptime check on core discovery endpoints + smart indexing sync. |
| `npm run ops:weekly` | Master Executive Workflow: full 4-pillar audit + `llms.txt` parity + GSC suite + Bing suite + consolidated executive dashboard. |
| `npm run ops:all` | Full executive run including Core Web Vitals (`--with-cwv`) and sitemap submissions (`--submit`). |

All reports are saved as both timestamped snapshots and `latest-*.md` / `latest-*.json` inside `search-ops/reports/`.

---

## Automated Scheduling Options

### Option A: Windows Task Scheduler (Local Machine)
Preview first:
```powershell
powershell -ExecutionPolicy Bypass -File search-ops/automation/register-windows-tasks.ps1 -DryRun
```
Install daily (7:00 AM) + weekly (Monday 8:00 AM) tasks:
```powershell
powershell -ExecutionPolicy Bypass -File search-ops/automation/register-windows-tasks.ps1
```

### Option B: GitHub Actions (Cloud, Zero-Maintenance)
Copy `search-ops/automation/github-actions-search-ops.yml` to `.github/workflows/search-ops.yml` and add `GSC_SERVICE_ACCOUNT_JSON` and `BING_WEBMASTER_API_KEY` under **GitHub Repo → Settings → Secrets and variables → Actions**.

### Option C: Antigravity Automated Schedules
Use `/schedule` in Antigravity chat to trigger weekly Semrush + Search Ops audits and receive interactive optimization summaries right in chat.
