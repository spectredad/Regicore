---
name: ai-seo-sop
description: >-
  AI SEO SOP (Version 2026-12-09) for getting a business named and cited by
  ChatGPT, Google AI Mode, Perplexity, Gemini, Claude, and Grok. Use whenever
  asked to audit AI SEO foundations, take a light/full AI baseline, pick buyer
  targets, reverse-engineer cited sources, build AI SEO pages, write placement
  pitches, or produce a monthly AI SEO report.
---

# AI SEO SOP

Version: 2026-12-09. Updated every Wednesday. Last week's version is dead, get the new one in the best campus, the business campus.

How to use this: tell your AI to turn this file into a skill (on ChatGPT, put it in a project). Then tell it what you want. "Check the foundations." "Take the baseline for this client." "Find the pages to build and the sites to get onto." "Build the first page." "Do this month's report." Ask for an audit and you get an audit. Ask it to do the work and it does the work.

When an update drops, paste the whole post into your AI and say: "Update my skill with this. The new steps replace the old ones. Keep My Notes. Show me what changed." Then read what it changed.

Goal: get a business named and cited by ChatGPT, Google AI Mode, Perplexity, Gemini, Claude and Grok.

Be honest with the client. AI search is small for traffic and bigger for decisions. Measurement is weak. Sell being recommended, not a traffic promise.

## What this gets you

A dated baseline of where the client appears in AI answers, a list of pages to build, a list of sites to get onto, and the first fixes done.

Whatever you ask for:

- An audit: the foundations checked, the baseline taken, the targets picked and the cited sources mapped, with nothing changed.
- The work done: crawler blocks removed, the AI referral channel and "How did you hear about us?" set up, pages built, listings fixed, pitches written.
- The monthly report from step 8.

## For the AI running this

The steps below are written to you. The student is the person you work for.

1. Asked for an audit: run Steps 1 to 4, change nothing, and hand over what is listed under "What you hand the client".
2. Asked to do something: do it. Fix the blocks, set up the channel and the form field, run the baseline, build the pages, write the pitches. Never hand back a list of instructions for work you can do yourself.
3. Asked to "do the AI SEO" for a client without more: audit first, show what you found, then do Steps 1, 5, 6 and 7 in that order.
4. Can't get into the website, GA4 or the client's listings? Prepare each change so it takes one paste: the page or field and its new text. Say exactly which access would let you do it yourself.
5. Before you publish anything on the site or anywhere public, send a pitch, or spend money, show the list once and wait for a yes. Then do all of it.
6. After each change, say what you changed, where and when, so it can be undone.

## What you need first

- The website, and access to it
- Search Console and GA4
- The client's services and their real money terms
- Sales calls, support tickets or customer questions if they have them

## Step 1: Do the foundations first

Skip this and nothing else works.

1. Open `domain.com/robots.txt`. Look for blocks on GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot and Bingbot. Remove any block the client didn't choose on purpose.
2. Check the CDN or firewall separately. Cloudflare can block AI bots without touching robots.txt, and is reported to do so by default on many plans. When a site moves to a CDN or Cloudflare, allow verified bots before switching on bot protection. Google says Googlebot can't pass a CAPTCHA and pages start to drop out of Search. Allow Google-Agent the same way. It is Google's agent acting for a user, and Google has published how to let it through CDNs, firewalls and bot detection. In Search Console, look for pages marked "Blocked due to access forbidden (403)". Google says pages that return a 403 to Googlebot drop out of results over time, and that from the outside it can look like a penalty. To keep a page out of Google use noindex, never a 403.
3. Check that the content is in the raw HTML. The crawlers behind ChatGPT, Claude and Perplexity don't run JavaScript. Open view-source and search for a phrase from a tab, an accordion or a lower section. If it isn't there, they don't see it. The title, description, canonical and robots tag must be in the server response too. This matters most on Framer, Wix and other JavaScript-heavy builders.
4. Check that no service page carries nosnippet or a small max-snippet by mistake, and remove it unless the client chose it. Google says a page needs nothing extra for AI Overviews and AI Mode beyond being indexed and eligible for a snippet. While you are in robots.txt, check for security plugins that write blocks on their own; this is reported to happen.
5. Create an AI referral channel in GA4 with your own rule listing the AI sites, not only GA4's built-in AI assistants channel. The built-in one is reported to miss smaller AI tools and some ChatGPT traffic, which lands in Direct or Unassigned. Clicks from Google's AI Mode count as Organic Search in GA4, not as AI. For UK clients, add googsrc=ai-uk to the rule. In the UK, clicks from Google's AI features carry that URL parameter, so they can be split out of Organic Search.
6. Add "How did you hear about us?" to the enquiry form. This is the most valuable item on this page.
7. Check that GA4 key events fire.
8. Claim the client's business in ChatGPT (Businesses in ChatGPT, in Business Hub, beta), where it is open. Verify by a text or call to the main business number, or by DNS. It shows how often ChatGPT mentions the business, clicks to the site, and the topics of conversations that cite the site. Claiming is reported to help ChatGPT get the facts right, not to earn recommendations on its own. To edit the profile, OpenAI may ask for an ID upload and a face scan. Fill every field, the location and hours, and add at least three photos. The code from the text or call, the ID and the face scan are the client's to do. Prepare everything else.

## Step 2: Take the baseline

Start with the light baseline. It fits free plans and finishes in a day or two without hitting the daily limits.

1. Take 10 prompts a real buyer would ask, in full sentences. Write each prompt as a buyer would: service, town and situation together ("reliable roofer near Greenwood, Indiana for a full roof replacement"), not People Also Ask questions. Reported, not proven. Keep a longer list of 20 to 30 for later.
2. Run each one 3 times in incognito on ChatGPT, Google AI Mode and Perplexity. That's 90 runs. Use each assistant on its normal setting, the one a buyer uses, not a thinking or high reasoning mode.
3. Run the prompts and log the answers yourself.
4. Hit a daily limit? Stop and carry on tomorrow. One assistant a day is fine.
5. For each prompt, log the brands named, the sources cited, the source type, and how the client is described.
6. Log the gaps: mentioned but not cited, competitor named and not us, topic owned by someone else.
7. Record the share of runs that name the client, not one answer. Date it and save it. Repeat monthly with the same prompts.
8. Search the client's brand name on Google on a desktop. Where the Knowledge Panel used to be, Google is reported to now show an AI summary for many brands. Log what it says about the client and what it gets wrong. It is built from the site, the Business Profile, reviews and mentions on other sites.
9. Put this line at the top of the baseline: "Light baseline: 10 prompts, 3 runs each, ChatGPT, Google AI Mode and Perplexity, <date>." Say the same when you hand over the result, and say what the full baseline would add.

Full baseline, for a paying client or once the light one is done: 20 to 30 prompts, 5 to 10 runs each, and add Gemini, Claude and Grok. Spread it over a week.

## Step 3: Pick the right targets

1. Get from the owner, through the student, what they think buyers ask. Write it down before you open any tool.
2. Mine real questions from sales calls, support tickets, chat, Reddit, Search Console and People Also Ask.
3. For each topic ask: can an assistant answer this fully without a click?
   - Yes: go for the mention.
   - No (tools, calculators, near me, buying): go for the click.
4. Group prompts by intent. Pick the top 10.

Note: Google's internal AI fan-out searches do not show in Search Console. Use Perplexity's visible follow-up questions to see what AI goes looking for.

## Step 4: Reverse-engineer the answer

For each top prompt:

1. Open every cited source. Classify it: listicle, comparison, review, Reddit, YouTube, directory, homepage, forum.
2. The most common type is the asset to build.
3. Build a list of cited pages where the client could be added.
4. Build a list of content the client must publish.

## Step 5: Build the pages AI goes looking for

1. Run the client's main question through Perplexity. Note repeated follow-ups like "[brand] price", "[brand] reviews", "[competitor] alternative".
2. Build those pages first. Bottom-of-funnel pages before informational posts.
3. On X vs Y pages, put the comparison in the first H2.
4. Put prices on the page. Build pricing guides ("[service] cost in [city]": what's included, what changes the price).
5. Add the specifics: who it's for and who it isn't for, materials, specs, limits, certifications.

Every page gets: a short answer in the first screen, sections that make sense alone, one idea per sentence, real named products and places, a visible FAQ, an author with real credentials, sources for factual claims, and no filler.

If the client publishes news or a blog, add Google's "Add to Favorites" button in place of any old preferred-source button. Favorites now applies across Top Stories, AI features and Discover. It is built for publishers; a service business with no blog gains little. Check afterwards that the button didn't add a duplicate URL.

Make the About page detailed: history, the people, what the business does and for whom. Reported: on one large site the About page was cited five times more than the homepage in AI Overviews and AI Mode.

## Step 6: Get mentioned on other sites

1. Work through the list from step 4. Getting onto pages AI already cites is reported to work without links.
2. Write the pitches to third-party lists, press and podcasts.
3. Don't rank your own "best X" list with yourself at number 1. Data suggests Google cites those about half as often, and often drops your brand from the answer.
4. Use real, identified accounts on Reddit and forums. No sockpuppets, no fake reviews, no automation.
5. Publish YouTube videos. Write the script with the keyword said out loud, and add chapters. Write a full description for every video: what it covers, for whom, where, and the chapters. Rewrite old one-line descriptions. Reported from one test: rewriting descriptions alone raised how often AI tools pulled those videos by 359%.

## Step 7: Reviews and directories

1. Reviews: roughly 80% on Google, 20% on the few other sites AI cites for that industry. These numbers are a rule of thumb.
2. Yelp reportedly matters for ChatGPT.
3. Write the review request so it names the job and the outcome: "Could you share what we helped you with and what the outcome was?"
4. Fix wrong listings. AI repeats stale prices and old descriptions.
5. Use one plain sentence, "X does Y for Z", identically everywhere.
6. Write the Google Business Profile posts as job write-ups: the job, the town, the materials, what was hard. Reported to get quoted in Google's AI answer and in ChatGPT within a week, where offers and slogans were not.

## Step 8: Report honestly

1. Report the trend of AI referral traffic in GA4 and know that it undercounts.
2. Where the client is claimed in ChatGPT's Business Hub, report its mentions and clicks every month. It is OpenAI's own data, the first that shows from the source whether this work moves anything. A mention there counts only when ChatGPT links the site or shows the location, not every time it names the business. Read it as linked mentions, and use the step 2 baseline for how often the client is named.
3. Report the prompt tracking from step 2, and direction rather than exact numbers.
4. Report what people say in "How did you hear about us?". This is the number that matters.
5. Search Console now shows clicks, impressions and CTR from Google's AI features (since 1 Dec 2026). They are already inside the normal Performance report; this is a filtered view, not extra traffic. AI Overview and AI Mode clicks are counted together. An impression counts only when the link was on screen, which can need the searcher to expand a section. The report appears only once a site has enough AI impressions. Under Insights, the Generative AI card shows query groups (never single queries) and the share of AI answers that linked to the client, in 20% bands, for groups over 100 impressions. Put AI clicks and that share in the monthly report.
6. If the site runs Microsoft Clarity, open Agent Activity. It shows which AI agents visit the site and whether they reach the contact and booking forms.
7. AI rank trackers are unreliable. Their API answers can differ from the app.
8. Add the client's site to Bing Webmaster Tools (import it from Search Console). Its AI Performance report is free and shows citations in Copilot and Bing's AI answers: which pages, and the exact questions. Service pages that never show up there are the ones to fix.
9. Verify the client's YouTube, Instagram, TikTok and X as platform properties in Search Console. They now carry AI features data too, and properties sharing the brand name group into one overview with an AI features view. Google forms the group itself; it rolls out over about a month.

## Still unproven

- Schema for AI citations: sources disagree. Add it for normal SEO reasons, don't promise AI results.
- `llms.txt`: low priority, cheap, unproven.

## Stay away from

Fake press releases about made-up awards, hacks on LinkedIn hashtags and instant indexers, self-made Wikipedia entries. They can work for a day and then vanish, and they can burn a real client's name.

## What you hand the client

The dated baseline, saying whether it is light or full, the top 10 prompts, the pages you're building, the sites you're getting onto, and what you've already fixed, with the date of each fix.

## Done means

- Crawlers confirmed open
- "How did you hear about us?" live
- Baseline saved with a date
- First page built or first placement requested
- Every change done, or prepared for one paste, with its date

## What changed

- 2026-11-01: First version.
- 2026-11-02: How to use this now says to keep the SOP as a skill and update it from each post.
- 2026-11-04: Step 2 now runs each prompt 5 to 10 times and reports the share of runs, and adds a check of the AI summary Google shows for the brand name. Step 7 adds Business Profile posts written as job write-ups.
- 2026-11-11: Header cut to the short Version block. Step 1 adds the raw HTML check (AI crawlers don't run JavaScript) and claiming the business in ChatGPT's Business Hub. Step 5 adds a detailed About page. Step 8 adds the Business Hub mentions and clicks, and Microsoft Clarity's Agent Activity.
- 2026-11-18: Step 2 now starts with a light baseline (10 prompts, 3 runs, 3 assistants, on normal settings), run by your AI, and says so in the output. The full baseline is for later. Step 1 adds the Cloudflare default and allowing verified bots on a CDN move, and what OpenAI asks for to edit a ChatGPT business profile. Step 8 reads Business Hub mentions as linked mentions and adds Bing Webmaster Tools' AI Performance report.
- 2026-11-25: Agent style. Tell your AI what you want and it does it: an audit when you ask for an audit, the work when you ask for the work. New section for the AI running this, and the steps are written as things it does. Step 1 adds allowing Google-Agent through the CDN or firewall, and builds the GA4 AI referral channel on your own rule, because the built-in one is reported to undercount and AI Mode clicks land in Organic Search.
- 2026-12-02: Step 8 reads Search Console's new AI features report and Generative AI insights, and adds verifying the client's social profiles in Search Console. Step 1 checks for nosnippet and plugin blocks, and adds the UK AI parameter to the GA4 channel. Step 2 writes prompts the way a buyer asks, with service, town and situation. Step 5 adds Google's Favorites button for clients with a blog. Step 6 adds full YouTube descriptions.
- 2026-12-09: Step 1 adds a Search Console check for pages blocked with a 403. Google says those drop out of results over time. Use noindex to keep a page out, never a 403.

## My Notes

- Workspace: Regicore (`regicore.com`), Next.js App Router on Cloudflare Workers (`@opennextjs/cloudflare`) + D1.
- First AI SEO SOP audit completed: 2026-12-11.
