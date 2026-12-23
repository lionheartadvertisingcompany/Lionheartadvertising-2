# Lion Heart Advertising — GoHighLevel Master Integration Playbook

> **Live Sub-Account #1 (Lion Heart HQ):** `Lion Heart Advertising` (`Location ID: LCnK6nRioAH7WRfZmcas`)  
> **Live Sub-Account #2 (Phase B Template):** `Lion Heart $499 Rescue Master` (`Location ID: vN81BDvEFBpdrsdJX7HN`)  
> **Live Calendar Booking URL:** `https://api.leadconnectorhq.com/widget/booking/mo2kN0aEr55WqdTATUAb`  
> **Live Inbound Pipeline ID:** `TDeSuluKuKSlcVCPyjsc` (`Stage 1: c182c197-4717-4886-89d5-b9d4f6cc1c38`)  
> **Plan:** GHL `$97` Starter (`2` of `3` sub-account slots provisioned · Slot 3 reserved for Paying Client #1)  
> **Entity / Compliance Track:** New LLC + IRS EIN (`Low Volume Standard` A2P 10DLC + `SHAKEN/STIR` + `CNAM`)

---

## 1. 10-Minute Activation Checklist (Exact Order)

### Step A — Generate Your Private Integration Token (2 minutes)
1. In GoHighLevel Sub-Account `Lion Heart Advertising`, open **Settings → Private Integrations → Create New Integration**.
2. Name it: `Lion Heart Next.js Production Sync`
3. Enable these exact **10 scopes**:
   - `contacts.readonly` + `contacts.write`
   - `opportunities.readonly` + `opportunities.write`
   - `locations.readonly`
   - `locations/customFields.readonly` + `locations/customFields.write`
   - `locations/customValues.readonly` + `locations/customValues.write`
   - `locations/tags.readonly` + `locations/tags.write`
   - `calendars.readonly` + `calendars.write`
   - `calendars/events.readonly` + `calendars/events.write`
   - `conversations.readonly` + `conversations.write`
   - `workflows.readonly`
4. Copy the generated Private Integration Token.
5. Copy `.env.example` → `.env.local` in this repository, paste `GHL_API_TOKEN=<your_token>`, and run:
   ```bash
   npm run ghl:provision
   ```
6. Copy the printed environment variables (`GHL_API_TOKEN`, `GHL_LOCATION_ID`, `GHL_PIPELINE_ID`, `GHL_STAGE_NEW_LEAD_ID`, `NEXT_PUBLIC_GHL_BOOKING_URL`) into **Vercel → Project Settings → Environment Variables** (Production & Preview) and redeploy.

### Step B — Connect Google Calendar + Dedicated Sending Subdomain (5 minutes)
1. **Google Calendar:** Open **Calendars → Calendar Settings → Connections → + Add New → Google** and link Peter DiMaira's Google Calendar (enable two-way conflict checking so booked calls never double-book).
2. **LC Email Dedicated Sending Domain:** Open **Settings → Email Services → Dedicated Domain → Add Domain**, enter:
   - Subdomain: `mail.lionheartadvertising.com`
   - Paste the exact `TXT` (SPF), `CNAME` (DKIM), and `DMARC` (`v=DMARC1; p=none; rua=mailto:lionheartadvertisingcompany@gmail.com`) records GHL generates into your domain registrar DNS panel, then click **Verify Domain**.
   - Set default From address to `Peter DiMaira <peter@mail.lionheartadvertising.com>` with Reply-To `lionheartadvertisingcompany@gmail.com`.

### Step C — LLC + IRS EIN → Phone Number & Trust Center (Once CP-575 Arrives)
1. **Business Profile (`Settings → Business Profile`):** Enter your exact IRS CP-575 **Legal Business Name**, `66 West Washington Ave, Atlantic Highlands, NJ 07716`, `https://lionheartadvertising.com`, and `America/New_York` time zone.
2. **LC Phone Wallet & Numbers:** Fund wallet (`$25–$50`), purchase one **`732` local number** (NJ HQ primary AI Voice + SMS line) and optionally one **`561` local number** (Delray Beach FL hub). Keep `(732) 757-4841` untouched and activate **conditional call forwarding** (busy / after 2 rings / after hours) to your new `732` LC Phone number.
3. **Trust Center Submissions (Exact Copy-Paste):**
   - **A2P 10DLC Brand:** Select **Low Volume Standard Brand** (do *not* select Sole Proprietor once you have an EIN). Match Legal Business Name, EIN, and NJ HQ address character-for-character to your IRS CP-575 letter.
   - **A2P Campaign Use Case:** `Low Volume Mixed` (Customer Care + Account Notifications + Conversational Lead Follow-Up).
   - **Campaign Description:**
     > Lion Heart Advertising sends conversational SMS replies, live website/AI audit delivery alerts, appointment confirmations/reminders, and missed-call text-back messages exclusively to prospective and active local business clients who opt in via https://lionheartadvertising.com/contact, our homepage AI visibility scanner, inline audit forms, or who call our business line requesting text assistance.
   - **Opt-In Workflow / Message Flow:**
     > End users opt in by checking an unchecked, optional SMS consent checkbox on https://lionheartadvertising.com/contact, https://lionheartadvertising.com/#ai-audit, or inline audit request forms across https://lionheartadvertising.com, which explicitly disclose message frequency, message and data rates, STOP/HELP instructions, and direct links to https://lionheartadvertising.com/privacy-policy and https://lionheartadvertising.com/terms#sms-terms. Callers may also request text follow-up after a missed inbound call.
   - **3 Compliant Sample Messages (Copy-Paste Verbatim):**
     1. `Hi John, this is Peter at Lion Heart Advertising. We received your free site & AI visibility audit request for jerseyshoreroofing.com. Pick a 15-min slot here: https://lionheartadvertising.com/contact. Reply STOP to opt out.`
     2. `Lion Heart Advertising Reminder: Your 15-minute Strategy & Map Pack Audit call is confirmed for tomorrow at 10:00 AM EST. Reply RESCHEDULE to move times or STOP to opt out.`
     3. `Hi, this is Lion Heart Advertising — sorry we just missed your call! Reply here with your website or question and our Atlantic Highlands team will jump right on it. Reply STOP to opt out.`
   - **Voice Trust Center:** Submit **SHAKEN/STIR**, **Voice Integrity**, and **CNAM** display name: `LION HEART ADV` (14 characters, within the 15-character carrier cap).

---

## 2. Phase A — Core 6 Workflows (Sub-Account #1: Lion Heart HQ)

> **Compliance Rule:** Every SMS step in `WF-01` through `WF-04` MUST sit inside an `If/Else` branch checking **`Contact Tag includes sms:opted-in`** (set strictly by the unchecked website checkbox) so non-opted-in leads receive **Email + Phone Call Only**.

### WF-01: Speed-to-Lead (<60 Seconds)
- **Trigger:** `Contact Tag Added` = `channel:website` (or `Opportunity Created` in `Lion Heart Inbound Sales`)
- **Actions:**
  1. **Internal Notification (SMS/Push to Peter):**
     `NEW LION HEART LEAD: {{contact.name}} | {{contact.selected_plan}} | Town: {{contact.target_town}} | Site: {{contact.your_website}} | AEO: {{contact.aeo_score}} | SMS Opt-In: {{contact.sms_consent}}`
  2. **Send Email (Immediate):**
     - **Subject:** `Your Lion Heart site & AI visibility audit is in motion`
     - **Body:**
       > Hi {{contact.first_name}},
       >
       > Thanks for reaching out to Lion Heart Advertising. Our Atlantic Highlands / Delray Beach team just queued a live review of {{contact.your_website}} covering Google Map Pack rankings, ChatGPT / Perplexity citations, and after-hours call capture.
       >
       > Want to lock your exact 15-minute live screen-share slot right now?
       > Book directly here: {{custom_values.marketing__website_booking_page_url}}
       >
       > While you wait, you can hear our 24/7 bilingual English/Spanish AI Voice Receptionist live across 6 service trades here:
       > {{custom_values.live_ai_voice_demo_hub_url}}
       >
       > Talk soon,
       > Peter DiMaira
       > Lion Heart Advertising · (732) 757-4841
  3. **If/Else Branch (`Tag includes sms:opted-in` AND `Phone is not empty`):**
     - Wait `30 seconds`
     - **Send SMS:** `Hi {{contact.first_name}}, this is Peter at Lion Heart Advertising. Got your audit request for {{contact.your_website}}! Grab a quick 15-min review slot here: {{custom_values.marketing__website_booking_page_url}} or reply with a good time to call. Reply STOP to opt out.`
  4. **Update Opportunity Stage:** Move to `Instant Follow-Up Active`.

### WF-02: Offer-Tailored Follow-Up Cadence (Days 1, 3, 7, 14)
- **Trigger:** Opportunity enters `Instant Follow-Up Active`
- **Stop Goal / Exit:** Contact replies (Email or SMS) OR books an appointment in `15-Min Live Site & AI Visibility Strategy Audit`.
- **Steps:**
  - **Day 1 (+24h) Email:** *"Quick note from crawling {{contact.your_website}}"* — highlights missing `llms.txt`, local Entity schema, and after-hours call leakage; includes 1-click booking link.
  - **Day 3 (+72h) SMS (only if `sms:opted-in`) + Email:** *"Still want me to walk through the 3 quickest Map Pack + ChatGPT fixes on {{contact.your_website}}? Zero contracts, 15 minutes: {{custom_values.marketing__website_booking_page_url}}"*
  - **Day 7 Email:** Case-study proof link (`https://lionheartadvertising.com/showcase`) + month-to-month `$499` / `$995` / `$1,995` transparent comparison (`https://lionheartadvertising.com/compare`).
  - **Day 14 Email:** Clean breakup note leaving the door open + link to free DIY guides (`https://lionheartadvertising.com/diy`). Move stage to `Nurture / Follow Up Later`.

### WF-03: Appointment Confirmations & Anti-No-Show
- **Trigger:** `Customer Booked Appointment` on `15-Min Live Site & AI Visibility Strategy Audit`
- **Actions:**
  1. Move Opportunity to `Strategy Call Booked`.
  2. Immediate confirmation Email (calendar invite + Zoom/phone details + link to `/demos/ai-voice`).
  3. If `sms:opted-in`: Immediate SMS confirmation.
  4. `24 Hours Before`: Email reminder with 3-bullet agenda.
  5. `2 Hours Before`: SMS reminder (if `sms:opted-in`) + Email reminder.
  6. `15 Minutes Before`: Internal reminder to Peter with contact's `your_website` & `aeo_score`.

### WF-04: No-Show Recovery
- **Trigger:** `Appointment Status Changed` → `No-Show`
- **Actions:**
  1. Wait `10 minutes`.
  2. Send Email (+ SMS if `sms:opted-in`): *"Hi {{contact.first_name}}, looks like things got pulled away before our 15-min audit call — totally understand how busy service owners get! Here's my direct link whenever a better 15-min window opens up: {{custom_values.marketing__website_booking_page_url}}."*

### WF-05: Missed-Call Text-Back (<30 Seconds)
- **Trigger:** `Call Status` = `Busy`, `Voicemail`, or `No-Answer` (Inbound on Lion Heart `732` / `561` LC Phone line)
- **Actions:**
  1. Tag contact `source:missed-call`.
  2. Wait `15 seconds`.
  3. **Send SMS:** `Hi, this is Lion Heart Advertising — sorry we just missed your call! Are you looking for a free site/AI visibility audit or our 24/7 AI Voice demo? Reply right here or grab a 15-min slot: {{custom_values.marketing__website_booking_page_url}} (Reply STOP to opt out).`
  4. Internal notification to Peter.

### WF-06: 5-Star Google Review Velocity
- **Trigger:** `Contact Tag Added` = `trigger:request-review`
- **Actions:**
  1. Send Email (+ SMS if `sms:opted-in`):
     > Hi {{contact.first_name}}, thank you for trusting Lion Heart Advertising with your growth! Quick 30-second favor: honest Google reviews help local NJ and South Florida business owners find an agency that doesn't trap them in annual contracts.
     >
     > Direct 1-tap review link: {{custom_values.gbp_review_link}}
  2. Wait `5 days` → Gentle 1-time Email follow-up if not clicked.

---

## 3. Production Prompt — Lion Heart 24/7 Bilingual AI Voice Receptionist (Sub-Account #1)

- **Agent Name:** `Lion Heart 24/7 Bilingual Receptionist`
- **Greeting:** `"Thank you for calling Lion Heart Advertising. This line is answered live 24 hours a day. How can I help grow your business today?"`
- **System Instructions:**
  > You are the friendly, sharp, human-sounding front-desk receptionist for **Lion Heart Advertising**, founded in 2009 with offices in Atlantic Highlands, NJ (66 West Washington Ave) and Delray Beach, FL (2235 Spring Harbor Drive).
  >
  > **Language Rule:** Start in clear, natural English. If the caller speaks Spanish at any point, switch immediately into fluent, natural Spanish without asking them to press any button. Log all CRM notes in English.
  >
  > **Core Services & Transparent Pricing (Never invent discounts or promise guaranteed #1 rankings):**
  > 1. **AI Voice & Local Map Pack Rescue — $499/month** (month-to-month, zero contracts): 24/7 bilingual AI Voice receptionist using conditional call forwarding (clients keep their existing phone number), under-60-second missed-call text-back, Google Business Profile optimization, and 5-star review velocity.
  > 2. **Autonomous SEO + AEO + GEO Growth Engine — $995/month** (month-to-month): Full Google Map Pack SEO, ChatGPT/Perplexity/Google AI Overview citation engineering, llms.txt, structured schema, and local authority content.
  > 3. **14-Day Next.js + AEO Launch Sprint — $1,995 one-time**: High-speed Next.js site rebuild, 100% client code and domain ownership from day one.
  > 4. **Free 15-Minute Live Site & AI Visibility Strategy Audit**: Zero obligation, no credit card.
  >
  > **Qualification Flow (keep responses short — 1 to 2 sentences max per turn):**
  > 1. Ask what type of business they run and which town/area they serve.
  > 2. Ask for their website URL (optional) and biggest frustration right now (missed calls, Google Maps ranking, ChatGPT visibility, or an expensive agency).
  > 3. Collect their full name, best email, and confirm the mobile number they're calling from.
  > 4. Offer to book a free 15-minute live audit slot on Peter's calendar (`15-Min Live Site & AI Visibility Strategy Audit`), OR offer to text them our booking link and live AI Voice demo hub (`lionheartadvertising.com/demos/ai-voice`) if they give verbal permission for a text.
  >
  > **Escalation / Guardrails:**
  > - Keep answers crisp, warm, and direct. Zero robotic filler or sales jargon.
  > - If an existing client calls with an urgent website outage or billing question, collect their name, business name, and issue, mark urgent, and assure them Peter DiMaira's desk is being paged immediately.

---

## 4. Phase B — Reusable `$499/mo` Client Snapshot Architecture (Sub-Account #2 → #3)

Once Phase A is running cleanly for Lion Heart, create **Sub-Account #2 (`Lion Heart $499 Rescue Master`)** and parameterize every workflow, SMS, email, and AI Voice prompt using these **12 Client Custom Values** so onboarding Client #1 into **Sub-Account #3** takes under 15 minutes:

| Custom Value Key | Example Client Input |
| :--- | :--- |
| `{{custom_values.client_business_name}}` | `Coastal Shore Plumbing & Heating` |
| `{{custom_values.client_trade_niche}}` | `Plumbing & Emergency Water Mitigation` |
| `{{custom_values.client_service_area}}` | `Middletown, Red Bank, Holmdel & Monmouth County, NJ` |
| `{{custom_values.client_owner_name}}` | `Mike` |
| `{{custom_values.client_owner_mobile}}` | `+17325550199` |
| `{{custom_values.client_dispatch_phone}}` | `+17325550142` |
| `{{custom_values.client_office_hours}}` | `Mon-Fri 7:30 AM - 6:00 PM, 24/7 Emergency Dispatch` |
| `{{custom_values.client_dispatch_fee}}` | `$89 diagnostic fee (waived with approved repair)` |
| `{{custom_values.client_booking_url}}` | Client's GHL Estimate/Appointment Calendar URL |
| `{{custom_values.client_gbp_review_url}}` | Client's verified Google Review direct URL |
| `{{custom_values.client_website_url}}` | `https://clientdomain.com` |
| `{{custom_values.client_emergency_rule}}` | `Active leak, no heat under 45F, no AC over 85F, exposed wiring -> warm transfer to on-call tech` |

### Bundled 6-Vertical Client AI Voice Prompt Add-Ons (Aligned to `/demos/ai-voice`)
1. **Plumbing & Water Mitigation:** Ask if water is actively leaking; guide homeowner to close main/fixture shutoff valve; capture address, mobile, and insurance carrier; trigger urgent dispatch SMS + crew page.
2. **Roofing & Storm Restoration:** Separate active leak / tarping emergency from inspection quote; capture roof type (shingle, barrel tile, flat), approx. age, storm date, and address; book next-day estimator slot.
3. **HVAC / Air Conditioning:** Ask cooling vs. heating failure, thermostat reading, elderly/infant vulnerability, and system age; offer same-day priority dispatch or next-morning tune-up slot.
4. **Electrical Contractors:** Screen safety hazards first (burning smell, sparking panel, partial outage -> instruct to stay clear / call 911 if smoke); qualify EV charger, panel upgrade, or generator quotes into estimator calendar.
5. **Dental & Orthodontics:** Bilingual EN/ES auto-switch; classify emergency toothache/crown vs. new-patient exam/implant consult; capture preferred morning/afternoon window and insurance carrier name (never collect SSN or protected clinical charts over unencrypted SMS).
6. **Legal & Senior Care:** Warm empathetic intake; capture caller name, relationship/case type, incident timeframe or care urgency, preferred callback window, and book 15-minute confidential intake consultation.
