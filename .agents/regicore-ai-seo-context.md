# Regicore AI SEO Context & Progress Log

This file stores Regicore-specific AI SEO context, baselines, and completed steps. Keep `.agents/skills/ai-seo-skill/SKILL.md` untouched and generic so it can be reused across any client website.

---

## Entity Details (Exact Match Everywhere)

- **Business Name:** Regicore
- **Website:** `https://www.regicore.com`
- **Email:** `varun.l@regicorehq.com`
- **Founder:** Varun
- **Location:** New Thippasandra, Bangalore, India (serves US, UK, Canada, Australia, and India)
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
- **Light Baseline (90 runs):** Pending (10 buyer prompts × 3 runs × ChatGPT, Google AI Mode, Perplexity)

---

## Completed AI SEO Changes (Undo Log)

| Date | Step | What Changed | Commit / Location |
| :--- | :--- | :--- | :--- |
| 2026-12-11 | Step 1 | Turned OFF Cloudflare `email_obfuscation` | Cloudflare Zone `regicore.com` |
| 2026-12-11 | Step 1 | Installed GA4 `G-C1WCJ6N6FZ`, wired `generate_lead`, added `"How did you hear about us?"` on `/start` & `/services/ai-seo` | `app/layout.tsx`, `components/StartHere.tsx`, `app/services/ai-seo/AiSeoClient.tsx` (`0daec30`) |
| 2026-12-11 | Step 1 | Updated `/company` detailed About page, cleaned retired services from `lib/business.ts` & metadata | `app/company/page.tsx`, `components/FounderTeam.tsx`, `lib/business.ts` |
| 2026-12-11 | Step 5 | Built `/pricing`, `/results/rising-sun`, `/local-seo-vs-ai-seo` and added to `app/sitemap.ts` | `62c4c5f` |
| 2026-12-11 | Step 7 | Unified email to `varun.l@regicorehq.com` across all pages & footers | `components/Footer.tsx`, `app/law/_components/Footer.tsx` (`5de3260`) |
