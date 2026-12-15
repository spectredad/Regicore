# Regicore AI SEO Context & Progress Log

This file stores Regicore-specific AI SEO context, baselines, and completed steps. Keep `.agents/skills/ai-seo-skill/SKILL.md` untouched and generic so it can be reused across any client website.

---

## Entity Details (Exact Match Everywhere)

- **Business Name:** Regicore
- **Website:** `https://www.regicore.com`
- **Email:** `varun.l@regicorehq.com`
- **Founder:** Varun
- **Location:** New Thippasandra, Bangalore, India (serves US, UK, Canada, and Australia — no new Bangalore/India clients after Rising Sun)
- **One-line "X does Y for Z":** Regicore provides Local SEO (Google Maps) and AI SEO for local service businesses.
- **Active Offers (only):**
  - **Local SEO (Maps Rank):** `$750/month`, month-to-month, 1 business per niche per city, 90-day page-one target + up to 30 extra days free if missed.
  - **AI SEO:** `$1,100/month` (`$3,300` first 3 months up front, then month-to-month).
- **Retired Offers (never mention):** AI receptionist, AI voice callers, missed-call answering, `$3,500` Full System, Google Ads, Meta Ads, AI Automation.
- **Stack:** Next.js 16 App Router on Cloudflare Workers (`@opennextjs/cloudflare`) + Cloudflare D1 (`regicore-leads`).
- **Analytics & Properties:**
  - GA4 Measurement ID: `G-C1WCJ6N6FZ` (key event `generate_lead`, custom `AI Referral` channel at top)
  - Microsoft Clarity: `zg4jhr1fsc`
  - Cloudflare Zone ID: `8403da17f798620da2acbeef6a3d7b59`
  - ChatGPT Business Hub: Claimed & DNS-verified (`openai-business-profile.regicore.com`), 3 photos live, About copy updated (`2026-12-11`)
  - Bing Webmaster Tools: Imported from GSC (`2026-12-11`)
  - Google Search Console: Sitemap re-submitted & new pages requested for indexing (`2026-12-11`)

---

## Day-0 Baseline (`2026-12-11`)

- **Google Search Console (3 months):** `18` clicks · `248` impressions · `7.3%` CTR · `7.7` avg position
- **Google Search Console — Generative AI features (3 months):** `3` clicks · `69` impressions · `4.3%` CTR
- **Bing Webmaster Tools — AI Performance:** `0` citations · `0` cited pages
- **Light Baseline (90 runs) — Partial (`2026-12-11`):**
  - *Header:* `Light baseline (in progress): 10 prompts, 3 runs each, ChatGPT, Google AI Mode and Perplexity, 2026-12-11.`
  - **ChatGPT (All 10 prompts, 30 runs — `2026-12-11`):**
    - *Non-branded (Prompts 1–6, 9–10):* `0/24` (`0%`).
    - *Branded (Prompts 7–8):* `6/6` (`100%` prompted).
      - **Prompt 7 (`Regicore vs Prof Results`):** Cited `regicore.com` in Runs 2–3 (`$750/mo` Maps Rank, `$1,100/mo` AI SEO) and picked Regicore as **"Best value on published pricing"** over Prof Results, noting the case study is self-published.
      - **Prompt 8 (`Regicore reviews and pricing`):** **CRITICAL BUG CAUGHT:** Cited legacy `/law` copy (`$3,500/mo Full System`, `AI receptionist`) and cached `$900/mo` Maps Rank, plus LinkedIn (Bengaluru, 2–10 employees, founded 2025). All 3 runs flagged **zero third-party reviews on Trustpilot/Clutch** and warned *"Verify before purchasing"*.
    - *Prompt 9 (US home services exclusivity):* Cited `Vello` (3/3, *Industries and exclusivity* page), `BlueForge Marketing` (2/3), `Sierra Exclusive` (2/3), `Klimbiq`, `10xSearch`.
    - *Prompt 10 (Google Maps heatmap):* Cited `Local Falcon` (3/3), `BrightLocal` (3/3), `Whitespark` (3/3).
  - **Perplexity:** Pending (blocked by login wall in automated browser; run manually).
  - **Google AI Mode + Desktop `"Regicore"` brand check (`2026-12-11`):**
    - *Desktop Google AI Mode (`"regicore"`):* **PASS (accurate, zero stale AI receptionist copy).** Lists `1. Regicore (Local & AI SEO Agency)` #1 ahead of `regicoresolutions.com` (a Mauritius FATCA/CRS tax compliance firm sharing the name). Accurately cites Maps Rank (`$750/month`, 1 business per niche per city), AI SEO, and Rising Sun Clocks & Gifts in Bengaluru. Still missing AI SEO `$1,100/month` price (newly published `/pricing` not crawled yet) and 100% of Regicore citations come from `regicore.com` itself.
    - *Google AI Mode Prompts 1–10:* Pending (manual).
  - **Step 4 Reverse-Engineered Findings from ChatGPT Prompts 1–6:**
    - *Prompt 1 (1 business per city):* Cited small niche agencies with explicit exclusivity pages (`repute.city`, `klimbiq.com`, `ichibanseo.com`, `pulsemediaagency.ca`, `rankwise.ca`, `kingtidemarketing.com`).
    - *Prompt 2 & 4 (Pricing / under $1,500/mo):* Cited explicit `/pricing/` pages with dollar figures (`dentalseoengine.com/pricing/`, `resultsdigitalus.com/pricing/`, `kingswooddigital.com`, `digitechnomad.com`, `Contractor-SEO.com`) plus comparison/guide sites (`gridhue.com`, `Optihole`).
    - *Prompt 3 (Best AI SEO agency):* Cited established AI SEO agencies (`Thrive`, `Searchbloom`, `Focus Digital`, `WebFX`, `First Page Sage`, `Cited`, `Kalicube`, `Victorious`) plus `GEOboom`.
    - *Prompt 5 (How to get recommended):* Cited `developers.openai.com` + directories (`GBP`, `Bing Places`, `Apple Business Connect`, `Yelp`, `BBB`, `Trustpilot`, `Angi`, `Nextdoor`, `Facebook`).
    - *Prompt 6 (90-day guarantee, no 12-month contract):* Cited agencies with explicit guarantee/no-contract pages (`evergreenseo.agency`, `SEOglow`, `718Marketing`, `SEOCove Agency`, `Ranket`, `7 Figure Local`).

---

## Locked Top 10 Buyer Prompts (Repeat Monthly — Step 2 & Step 3)

1. `I run a plumbing company in Austin, Texas and I am looking for a reliable local SEO agency that works with only one plumber per city to get us into the top 3 on Google Maps.` *(Local SEO / Exclusivity — Click)*
2. `I own a roofing business in Dallas, Texas and want to hire a Google Maps local SEO agency under $1,000 a month with no 12-month contract.` *(Local SEO / Budget — Click)*
3. `I run a dental clinic in Phoenix, Arizona and we barely show up on Google Maps outside our street; which local SEO company offers a 90-day ranking target without locking me into a year-long retainer?` *(Local SEO / Risk Reversal — Click)*
4. `I own an HVAC company in Denver, Colorado and ChatGPT recommends my competitors instead of us; which AI SEO agency can actually get a local service business named in ChatGPT and Google AI Mode?` *(AI SEO / Buying — Click)*
5. `I run a local electrical business in Manchester, UK and want an affordable AI SEO service under $1,500 a month to show up in ChatGPT and Google AI answers without paying big agency retainers.` *(AI SEO / Budget UK — Click)*
6. `I run a small family law firm in Tampa, Florida and need one agency that handles both Google Maps local SEO and AI search visibility on ChatGPT and Perplexity.` *(Combined Local + AI SEO — Click)*
7. `I own a plumbing and heating company in Toronto, Canada and want a local SEO agency that can get us into the top 3 on Google Maps without charging inflated agency retainers.` *(Local SEO / Canada Market — Click)*
8. `I run a roofing company in Atlanta, Georgia with a $1,000 monthly marketing budget; should I hire a Google Maps local SEO agency first or invest in AI SEO for ChatGPT, and who is good at both?` *(Local vs. AI SEO Decision — Mention + Click)*
9. `I am comparing Regicore and Prof Results to handle AI SEO and local search visibility for my service business in the US; what are the real differences in pricing and what they include?` *(Brand Comparison — Click)*
10. `I am thinking about hiring Regicore for Google Maps local SEO and AI SEO for my local business; what do they charge, what is their 90-day guarantee, and what real client results do they have?` *(Brand Due Diligence — Mention + Click)*

---

## Completed AI SEO Changes (Undo Log)

| Date | Step | What Changed | Commit / Location |
| :--- | :--- | :--- | :--- |
| 2026-12-11 | Step 1 | Turned OFF Cloudflare `email_obfuscation` | Cloudflare Zone `regicore.com` |
| 2026-12-11 | Step 1 | Installed GA4 `G-C1WCJ6N6FZ`, wired `generate_lead`, added `"How did you hear about us?"` on `/start` & `/services/ai-seo` | `app/layout.tsx`, `components/StartHere.tsx`, `app/services/ai-seo/AiSeoClient.tsx` (`0daec30`) |
| 2026-12-11 | Step 1 | Updated `/company` detailed About page, cleaned retired services from `lib/business.ts` & metadata | `app/company/page.tsx`, `components/FounderTeam.tsx`, `lib/business.ts` |
| 2026-12-11 | Step 5 | Built `/pricing`, `/results/rising-sun`, `/local-seo-vs-ai-seo` and added to `app/sitemap.ts` | `62c4c5f` |
| 2026-12-11 | Step 7 | Unified email to `varun.l@regicorehq.com` across all pages & footers | `components/Footer.tsx`, `app/law/_components/Footer.tsx` (`5de3260`) |
| 2026-12-11 | Step 5 | Removed legacy `/law` (`$3,500 Full System` & `AI receptionist`) with 301 redirects to `/` and `/start`, built dedicated `/services/local-seo` (1 business per city, `$750/mo`, 90-day target, industries), added to sitemap & footer | `next.config.ts`, `app/sitemap.ts`, `app/services/local-seo/page.tsx`, `components/Footer.tsx` (`0de3eef`) |
| 2026-12-11 | Step 6 & 7 | Cleaned LinkedIn (`linkedin.com/company/regicore`), synced Bing Places weekly from GBP, claimed & published Trustpilot (`trustpilot.com/review/regicore.com`), submitted Clutch free profile (`under review`) | Off-site profiles |
| 2026-12-13 | Step 1 & 5 | Aligned AI SEO billing terms in `lib/business.ts` (`/faq` + `/mcp`), replaced superlative homepage `<title>` in `app/page.tsx`, removed retired `AI Voice Callers` copy in `lib/content.ts`, built `/services/local-seo/bangalore` and added to `app/sitemap.ts` | `lib/business.ts`, `app/page.tsx`, `lib/content.ts`, `app/services/local-seo/bangalore/page.tsx`, `app/sitemap.ts` |
| 2026-12-13 | Step 5 | Built `/compare/regicore-vs-prof-results` (Prompt #9, comparison table in first H2, verified 2026 pricing, honest tradeoffs) and added to `app/sitemap.ts` | `app/compare/regicore-vs-prof-results/page.tsx`, `app/sitemap.ts` |
| 2026-12-13 | Step 5 | Removed `/services/local-seo/bangalore` (301 redirect to `/services/local-seo`), removed from `app/sitemap.ts`, updated target markets to exclude new Bangalore/India clients | `app/services/local-seo/bangalore`, `app/sitemap.ts`, `next.config.ts` |
| 2026-12-13 | Step 3 & 5 | Added footer links to `/local-seo-vs-ai-seo` and `/compare/regicore-vs-prof-results`, and replaced Prompt #7 with Toronto, Canada local buyer prompt | `components/Footer.tsx`, `.agents/regicore-ai-seo-context.md` |
| 2026-12-13 | Step 8 | Verified Instagram (`instagram.com/regicore2`) as a Platform Property in Google Search Console | Google Search Console |
| 2026-12-14 | Local SEO Audit | Fixed footer address spelling (`New Thippasandra`), replaced broken `/#services` FAQ link, switched deprecated `ProfessionalService` schema to `Organization`, added `/privacy` + form/footer/sitemap links, pointed Rising Sun CTA to `/results/rising-sun`, qualified "spot seven" claim, and clarified Maps top-3 goal vs Search page-1 remedy | `components/Footer.tsx`, `app/faq/page.tsx`, `app/layout.tsx`, `app/privacy/page.tsx`, `app/sitemap.ts`, `components/StartHere.tsx`, `app/services/ai-seo/AiSeoClient.tsx`, `components/RisingSunShowcase.tsx`, `components/TrustExtras.tsx`, `components/Pricing.tsx` |
| 2026-12-15 | Fix #1 (Links) | Confirmed Clutch profile published (`clutch.co/profile/regicore`), filled free sections (Our Story, Industries, Clients, Diversity N/A), Rising Sun portfolio published | Clutch |
| 2026-12-15 | General SEO Fix #3 & #4 | Opened FAQ accordions by default on `/` and `/services/ai-seo`, linked orphan `/luckiest-man-in-bangalore` from `/company`, added Facebook page to `sameAs`, `lib/business.ts`, and footer, and committed `general-seo` skill | `components/FAQ.tsx`, `app/services/ai-seo/AiSeoClient.tsx`, `components/FounderTeam.tsx`, `app/layout.tsx`, `lib/business.ts`, `components/Footer.tsx`, `.agents/skills/general-seo/SKILL.md` |
