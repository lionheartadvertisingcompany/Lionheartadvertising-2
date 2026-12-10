import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";
import { BOARDS, ROWS } from "./data/calendar";

const sdk = createZapierSdk();

const SITE_URL = "https://lionheartadvertising.com";

const InputSchema = z
  .object({
    id: z.string().nullable().optional(),
    pretty_date: z.string().nullable().optional(),
    pretty_time: z.string().nullable().optional(),
    day_of_week: z.string().nullable().optional(),
    pretty_day_of_week: z.string().nullable().optional(),
    date_year: z.union([z.string(), z.number()]).nullable().optional(),
    date_month: z.union([z.string(), z.number()]).nullable().optional(),
    date_day: z.union([z.string(), z.number()]).nullable().optional(),
    time_hour: z.union([z.string(), z.number()]).nullable().optional(),
    time_minute: z.union([z.string(), z.number()]).nullable().optional(),
    time_second: z.union([z.string(), z.number()]).nullable().optional(),
    next_occurrence: z.string().nullable().optional(),
    pretty_next_occurrence: z.string().nullable().optional(),
    week_of_year: z.union([z.string(), z.number()]).nullable().optional(),
    dryRun: z.boolean().nullable().optional(),
  })
  .loose();

const AI_APP_KEY = "AICLIAPI";

const GBP_APP_KEY = "GoogleMyBusinessCLIAPI";
const GBP_CONNECTION = "lionheart_gbp";
const GBP_LOCATION = "locations/10898551994135387453";

const BLUESKY_APP_KEY = "App216613CLIAPI";
const BLUESKY_CONNECTION = "lionheart_bluesky";

const LINKEDIN_APP_KEY = "LinkedInCLIAPI";
const LINKEDIN_CONNECTION = "lionheart_linkedin";
const LINKEDIN_COMPANY_ID = "27248992";

const FACEBOOK_APP_KEY = "FacebookV2CLIAPI";
const FACEBOOK_CONNECTION = "lionheart_facebook";
const FACEBOOK_PAGE_ID = "843855625476857";

const TUMBLR_APP_KEY = "TumblrCLIAPI";
const TUMBLR_CONNECTION = "lionheart_tumblr";
const TUMBLR_BLOG_ID = "lionheartadvertising";

const PINTEREST_APP_KEY = "PinterestCLIAPI";
const PINTEREST_CONNECTION = "lionheart_pinterest";

const AI_INSTRUCTIONS = `You are the senior direct-response copywriter for Lion Heart Advertising (Est. July 18, 2009).
Verified Brand Facts (use accurately, never invent fake awards or stats):
- NJ HQ: 66 West Washington Ave, Atlantic Highlands, NJ 07716 (serving 20-mile Monmouth County: Red Bank, Middletown, Rumson, Holmdel, Colts Neck, Asbury Park, Long Branch)
- FL Hub: 2235 Spring Harbor Drive, Delray Beach, FL 33445 (serving 20-mile Palm Beach/Broward: Boca Raton, Boynton Beach, Deerfield Beach, West Palm Beach)
- Phone: (732) 757-4841 | Website: lionheartadvertising.com
- Core transparent month-to-month offers (zero lock-in, 100% client ownership):
  * $499/mo AI Voice & Local Map Pack Rescue (24/7 bilingual English/Spanish AI voice receptionist, <60s missed-call SMS text-back, GBP optimization, review velocity)
  * $995/mo Autonomous SEO + AEO + GEO Engine (100/100 Core Web Vitals Next.js build, connected Schema.org JSON-LD + llms.txt for ChatGPT/Perplexity/Gemini, plus full 24/7 AI Voice)
  * Verified client proof: +300% organic rank lift, >$50 CPA reductions.
- Style: Straight-talking, concrete numbers, zero generic AI fluff (never write "In today's fast-paced digital landscape").

Given today's locked topic, keyword, and headlines, write 5 DISTINCT, platform-native post bodies (do NOT copy-paste the same text across platforms):
1. gbpSummary: 400-650 chars. Local Monmouth County NJ & Delray Beach FL angle, crisp value prop, phone (732) 757-4841, plain text only (no hashtags, no raw URLs).
2. linkedinBody: 700-1200 chars. Sharp B2B ROI breakdown with 3-4 scannable bullet points (using •) and an engaging question at the end. Do NOT repeat the headline, URL, or hashtags (added automatically).
3. facebookBody: 320-580 chars. Conversational NJ & FL business owner hook, punchy takeaway, include (732) 757-4841. Do NOT repeat the headline or URL (added automatically).
4. tumblrHtml: Two concise editorial HTML paragraphs (<p>...</p><p>...</p>, total 300-550 chars) explaining the core insight clearly. Do NOT include an <a> link (added automatically).
5. pinterestDescription: 260-430 chars. High-search-volume SEO Pin description naturally weaving in the target keyword and ending with "By Lion Heart Advertising." Plain text only, strictly under 450 characters.`;

function resolveDateKey(input: z.infer<typeof InputSchema>): string {
  const y = input.date_year;
  const m = input.date_month;
  const d = input.date_day;
  if (y != null && m != null && d != null) {
    return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  const idStr = input.id ?? "";
  return idStr.length >= 10 ? idStr.slice(0, 10) : "";
}

function buildUtmUrl(path: string, platform: string, medium: string, day: number): string {
  const tag = `30day_day${String(day).padStart(2, "0")}`;
  if (path.includes("#")) {
    const [p, frag] = path.split("#", 2);
    const cleanP = p || "/";
    return `${SITE_URL}${cleanP}?utm_source=${platform}&utm_medium=${medium}&utm_campaign=${tag}#${frag}`;
  }
  return `${SITE_URL}${path}?utm_source=${platform}&utm_medium=${medium}&utm_campaign=${tag}`;
}

const workflow = defineDurable({
  name: "lion-heart-30-day-social-autopilot",
  inputSchema: InputSchema,
  run: async (ctx, rawInput) => {
    const input = InputSchema.parse(rawInput ?? {});
    const dateKey = resolveDateKey(input);
    const row = ROWS.find((r) => r[0] === dateKey);

    if (!row) {
      return {
        skipped: true,
        reason: "no-scheduled-post-for-date",
        dateKey,
      };
    }

    const [
      ,
      day,
      wkndFlag,
      service,
      keyword,
      path,
      image,
      boardIdx,
      gbpCta,
      liHeadline,
      liTags,
      fbHeadline,
      fbCta,
      pinTitle,
      tumblrTitle,
      tumblrTags,
      bskyPost,
    ] = row;

    const isWeekend = wkndFlag === 1;
    const imageUrl = `${SITE_URL}${image}`;
    const pinImageUrl = `${SITE_URL}/images/pinterest/pin-day-${String(day).padStart(2, "0")}.jpg`;
    const boardId = BOARDS[boardIdx] ?? BOARDS[1];

    const gbpUrl = buildUtmUrl(path, "gbp", "local", day);
    const bskyUrl = buildUtmUrl(path, "bluesky", "social", day);
    const liUrl = buildUtmUrl(path, "linkedin", "social", day);
    const fbUrl = buildUtmUrl(path, "facebook", "social", day);
    const tmUrl = buildUtmUrl(path, "tumblr", "social", day);
    const pinUrl = buildUtmUrl(path, "pinterest", "social", day);

    // Step 0: AI by Zapier creates tailored platform-native bodies for today's locked topic
    const aiRes = await ctx.step("generate-platform-copy", async () =>
      sdk.runAction({
        appKey: AI_APP_KEY,
        actionType: "write",
        actionKey: "get_completion",
        inputs: {
          model_id: "standard/auto",
          authentication_id: "0",
          instructions: AI_INSTRUCTIONS,
          includeWorkflowData: false,
          inputFields: {
            date: dateKey,
            dayNumber: String(day),
            servicePillar: service,
            highVolumeKeyword: keyword,
            linkedinHeadline: liHeadline,
            facebookHeadline: fbHeadline,
            pinterestTitle: pinTitle,
            tumblrTitle: tumblrTitle,
            canonicalUrl: `${SITE_URL}${path}`,
          },
          outputFields: [
            { name: "gbpSummary", type: "text", isRequired: true },
            { name: "linkedinBody", type: "text", isRequired: true },
            { name: "facebookBody", type: "text", isRequired: true },
            { name: "tumblrHtml", type: "text", isRequired: true },
            { name: "pinterestDescription", type: "text", isRequired: true },
          ],
        },
      }),
    );

    const copy = (aiRes.data[0] ?? {}) as Record<string, unknown>;
    const gbpSummary = String(copy.gbpSummary ?? `${liHeadline}. Call Lion Heart Advertising at (732) 757-4841.`).slice(0, 1450);
    const liBody = String(copy.linkedinBody ?? `${liHeadline} — explore our complete 2026 breakdown below.`);
    const fbBody = String(copy.facebookBody ?? `${fbHeadline} — read our practical NJ & FL guide or call (732) 757-4841.`);
    const tmBody = String(copy.tumblrHtml ?? `<p>${tumblrTitle}</p>`);
    const pinDesc = String(copy.pinterestDescription ?? `${pinTitle} — practical guide by Lion Heart Advertising.`).slice(0, 490);

    const liComment = `${liHeadline}\n\n${liBody}\n\nRead more: ${liUrl}\n\n${liTags}`.slice(0, 2950);
    const fbMessage = `${fbHeadline}\n\n${fbBody}\n\n👉 ${fbCta}: ${fbUrl}`;
    const tmDescription = `${tmBody}<p><a href="${tmUrl}">Read the full guide on Lion Heart Advertising →</a></p>`;

    if (input.dryRun === true) {
      return {
        dryRun: true,
        dateKey,
        day,
        isWeekend,
        service,
        keyword,
        boardId,
        gbpCta,
        lengths: {
          gbpSummary: gbpSummary.length,
          bluesky: bskyPost.length,
          linkedin: liComment.length,
          facebook: fbMessage.length,
          pinterestTitle: pinTitle.length,
          pinterestDescription: pinDesc.length,
        },
        preview: {
          gbpSummary,
          bluesky: bskyPost,
          linkedinHeadline: liHeadline,
          pinterestTitle: pinTitle,
          pinterestDescription: pinDesc,
        },
      };
    }

    // Wave 1: Google Business Profile (9:15 AM EST weekday / 10:00 AM EST weekend)
    if (isWeekend) {
      await ctx.wait("wait-for-weekend-gbp-peak", 2700);
    }

    const gbpInputs: Record<string, unknown> = {
      location: GBP_LOCATION,
      topic_type: "STANDARD",
      post_summary: gbpSummary,
      call_to_action_type: gbpCta,
      photo_source_url: imageUrl,
    };
    if (gbpCta !== "CALL") {
      gbpInputs.call_to_action_url = gbpUrl;
    }

    const gbpResult = await ctx.step("post-google-business-profile", async () =>
      sdk.runAction({
        appKey: GBP_APP_KEY,
        actionType: "write",
        actionKey: "create_post",
        connection: GBP_CONNECTION,
        inputs: gbpInputs,
      }),
    );

    // Wave 2: Bluesky (9:45 AM EST weekday / 10:30 AM EST weekend)
    await ctx.wait("wait-for-bluesky-peak", 1800);

    const blueskyResult = await ctx.step("post-bluesky", async () =>
      sdk.runAction({
        appKey: BLUESKY_APP_KEY,
        actionType: "write",
        actionKey: "post",
        connection: BLUESKY_CONNECTION,
        inputs: {
          text: bskyPost.slice(0, 298),
          reply: false,
          embedType: "external",
          uri: bskyUrl,
          title: tumblrTitle.slice(0, 120),
          description: pinDesc.slice(0, 200),
          thumb: imageUrl,
        },
      }),
    );

    // Wave 3: LinkedIn Company Page (11:00 AM EST)
    await ctx.wait("wait-for-linkedin-peak", isWeekend ? 1800 : 4500);

    const linkedinResult = await ctx.step("post-linkedin-company", async () =>
      sdk.runAction({
        appKey: LINKEDIN_APP_KEY,
        actionType: "write",
        actionKey: "create_company_update",
        connection: LINKEDIN_CONNECTION,
        inputs: {
          company_id: LINKEDIN_COMPANY_ID,
          comment: liComment,
          submitted_url: liUrl,
          title: liHeadline.slice(0, 200),
          description: pinDesc.slice(0, 240),
          image: imageUrl,
          image_type: "preview_thumbnail",
        },
      }),
    );

    // Wave 4: Facebook Page (1:00 PM EST weekday / 12:30 PM EST weekend)
    await ctx.wait("wait-for-facebook-peak", isWeekend ? 5400 : 7200);

    const facebookResult = await ctx.step("post-facebook-page", async () =>
      sdk.runAction({
        appKey: FACEBOOK_APP_KEY,
        actionType: "write",
        actionKey: "page_stream",
        connection: FACEBOOK_CONNECTION,
        inputs: {
          page: FACEBOOK_PAGE_ID,
          message: fbMessage,
          link_url: fbUrl,
          save_as_draft: false,
        },
      }),
    );

    // Wave 5: Tumblr (5:30 PM EST weekday / 6:30 PM EST weekend)
    await ctx.wait("wait-for-tumblr-peak", isWeekend ? 21600 : 16200);

    const tumblrResult = await ctx.step("post-tumblr", async () =>
      sdk.runAction({
        appKey: TUMBLR_APP_KEY,
        actionType: "write",
        actionKey: "create_link_post",
        connection: TUMBLR_CONNECTION,
        inputs: {
          blog_id: TUMBLR_BLOG_ID,
          url: tmUrl,
          title: tumblrTitle,
          description: tmDescription,
          thumbnail: imageUrl,
          tags: tumblrTags,
          state: "published",
        },
      }),
    );

    // Wave 6: Pinterest Business (8:30 PM EST weekday / 9:00 PM EST weekend)
    await ctx.wait("wait-for-pinterest-peak", isWeekend ? 9000 : 10800);

    const pinterestResult = await ctx.step("post-pinterest", async () =>
      sdk.runAction({
        appKey: PINTEREST_APP_KEY,
        actionType: "write",
        actionKey: "create_pin",
        connection: PINTEREST_CONNECTION,
        inputs: {
          board_id: boardId,
          title: pinTitle.slice(0, 100),
          description: pinDesc,
          image_url: pinImageUrl,
          source_url: pinUrl,
        },
      }),
    );

    return {
      published: true,
      dateKey,
      day,
      service,
      results: {
        gbp: gbpResult.data[0] ?? null,
        bluesky: blueskyResult.data[0] ?? null,
        linkedin: linkedinResult.data[0] ?? null,
        facebook: facebookResult.data[0] ?? null,
        tumblr: tumblrResult.data[0] ?? null,
        pinterest: pinterestResult.data[0] ?? null,
      },
    };
  },
});

export default workflow;
