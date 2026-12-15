---
name: general-seo
description: >-
  General SEO skill (SOP Version 2026-12-14) for auditing any website, checking
  measurement/crawlability/money pages/content/links, running an internal links
  pass, building a visual HTML audit report, shipping a quick-win #1 ranking
  page, or diagnosing a traffic drop. Separate from ai-seo-skill.
---

# General SEO SOP

Version: 2026-12-14. Updated every Monday. Last week's version is dead, get the new one in the best campus, the business campus.

How to use this: tell your AI to turn this file into a skill (on ChatGPT, put it in a project). Then tell it what you want. "Audit this site." "Fix the money pages." "Do the internal links pass." "Get me a quick win." "Find out why traffic dropped." Ask for an audit and you get an audit. Ask it to do the work and it does the work.

When an update drops, paste the whole post into your AI and say: "Update my skill with this. The new steps replace the old ones. Keep My Notes. Show me what changed." Then read what it changed.

Reported results from tests and case studies are examples, not promises. Where something is unproven, this SOP says so.

## What this gets you

Whatever you ask for:

- An audit: one website checked, as a visual report with a ranked fix list, with nothing changed.
- The work done: the top fixes made on the site, the internal links pass done.
- A quick win: a number one ranking on Google for an easy phrase, in about a week, that you can show any prospect.
- A traffic drop explained, and what to do about it.

## For the AI running this

The steps below are written to you. The student is the person you work for.

1. Asked for an audit: run Steps 1 to 5 and the checks of the internal links pass, change nothing, and hand over the visual report from Step 6.
2. Asked to do something: do it. Rewrite the titles, fix the links, build the quick win page, make the fixes. Never hand back a list of instructions for work you can do yourself.
3. Asked to "do the SEO" for a site without more: audit first, show the ranked fix list, then make the top fixes in order.
4. Can't get into the website or Search Console? Prepare each change so it takes one paste: the page, the field and its new text. Say exactly which access would let you do it yourself.
5. Before you publish anything on the site or anywhere public, or spend money, show the list of changes once and wait for a yes. Then make all of them.
6. After each change, say what you changed, where and when, and log it under "Log every change", so it can be undone.

## Need to have

- The website address
- The client's main service and city or market

## Optional to have

- Access to Google Search Console and GA4. Without them you can still run the audit. Step 1 stays not checked.
- Access to the website. You only need this to make the fixes.

## Step 1: Check the measurement

This step needs Search Console and GA4. No access? Mark it not checked and go to step 2.

1. Search Console connected and verified. Set it up on day one if it isn't.
2. GA4 key events exist and fire. Submit one test yourself. Plenty of sites track no conversions at all, and then nobody can say whether SEO works.
3. Save a baseline with today's date: organic sessions, top pages, ranking keywords, conversions, and the AI Overviews and AI Mode clicks per page. Search Console's API now returns them, back to 18 May 2026, and GA4 has a Generative AI pages report once Search Console is linked to it. Link it. Search Console showed a click spike around 31 Oct to 2 Nov 2026 that Google hasn't explained, with impressions flat. Leave those days out of the baseline and check them against GA4. Save it before the December 2026 core update starts, so you can tell its effect from your own work.

## Step 2: Check Google can read the site

1. Run `site:domain.com`. For a business site you want at least 30 relevant pages. Look at what is indexed: 30 on-topic pages beat 60 random blog posts.
2. Compare indexed pages to pages that should be indexed. If 60% or less is indexed, there is a problem. Find it before writing anything new.
3. Check robots.txt. It controls access only, and unknown rules get ignored silently. It does not control AI training. Load robots.txt yourself and make sure it answers every time. Google says that when robots.txt can't be fetched because of DNS or network errors, such as a timeout, it generally stops crawling the whole site, and a 429 on robots.txt now counts like a server error. On flaky hosting or DNS, fix that before anything else. A URL that redirects to a page blocked in robots.txt counts as blocked.
4. Look for accidental noindex tags and remove them. Noindex the site's internal search pages.
5. Use HTTPS everywhere and one site version. Pick www or non-www and redirect the other. Open http://www. plus the domain and count the hops: it should land on the final address in one redirect, not two or more. Fix a chain so every old version goes straight to the final address.
6. Moving the site to a new domain? Look up the new domain's history first, in the Wayback Machine and with URL Inspection in Bing Webmaster Tools, which shows when a URL was first found. If the old domain has a disavow file in Search Console, upload it for the new domain too; it doesn't carry over. Redirect each old page to its own new page, never all of them to one.
7. Don't panic over 404s. Google says they cost no penalty and no crawl budget. Redirect only when a true replacement exists. Never redirect a removed page to the homepage. Google treats that as a soft 404. Take dead URLs out of the sitemap. Leaving a page out of the sitemap doesn't keep it out of Google; use noindex for that. Errors 500 and 429 do slow crawling, so fix those. In the sitemap, a lastmod with a time needs a time zone, or Google treats the date as invalid. The date alone is fine.
8. A site that is down or in maintenance returns status 503, never 200. Google says a "back soon" page served as 200 can get indexed with that text and grouped as a duplicate with other sites, which can take quite some time to undo. Check the status code the outage page sends and fix it before the next outage.
9. A money page that shows in Google with only its title, no description and no icon, may be returning an error. Google can keep an important page in the results for a while when it errors. Open it and fix it the same day.
10. After any launch or redesign, crawl with screenshots. A single JavaScript problem can render hundreds of pages blank to Google.
11. Moving the site behind a CDN such as Cloudflare? Switch on the rule that allows verified bots before you switch on any bot protection. Google says Googlebot can't pass a CAPTCHA, and blocked pages will begin to drop out of Search. Do the same for Google-Agent, the agent Google uses when it acts for a user. Google has published how to let it through CDNs, firewalls and bot protection. Allow it with the verified bots. Then check Googlebot isn't getting a 403. Google says important pages that return 403 to Googlebot drop out of the results over time, and that this can easily look like a penalty. In Search Console, compare the last 28 days with the period before, sort the pages by the drop in impressions, and run URL Inspection on the top ones. "Blocked due to access forbidden (403)" means the bot protection is blocking Google: allow it. To keep a page out of Google, use noindex, never a 403.
12. Check what is in the raw HTML. Load the page source and search it for a phrase from a tab, accordion or slider. Not there? ChatGPT, Claude and Perplexity don't see it, because their crawlers don't run JavaScript, and Google may see it late. The title, meta description, canonical and robots tag must be in the source too. Reported: page builders can also drop text out of HTML tags. To test if Google reads a piece of text, put a unique phrase in it and search that phrase in quotes. Found a gap? Move the text into the HTML itself. Check the menu and footer the same way: every main page linked there (services, About, Contact, Privacy) must have its link in the source. A link that only appears after JavaScript runs is a page AI crawlers can't reach through the site.
13. "Crawled, currently not indexed" in Search Console is common and often needs no action, Google says. Check the important pages one by one with URL Inspection, and leave the rest alone. A large share of pages with that status is usually a sign that Google isn't convinced by the site as a whole, Google says. Deleting pages to make the site smaller doesn't fix that. Neither does moving the site to a new domain, Google says. Improve the pages that matter.
14. No crawler of your own? Screaming Frog is free up to 500 pages. Have the student run it and give you its Issues tab, then pick the 20% of fixes that bring 80% of the result and leave the rest out.
15. Site runs ad network code or exit pop-ups? Open a page from a Google result, press back, and check you land on Google again. Google's spam policy on back button hijacking acts on pages that trap the back button, also when a third-party script does it, and also when the visitor came from social media. Found it? Remove the script or the pop-up.
16. Open a page with and without the slash at the end of its address. If both load, the site has two addresses for every page. Redirect one to the other with a 301 across the whole site, and make internal links and the sitemap use the version you keep. A canonical tag alone is not enough.

## Step 3: Check every money page

Walk through this in order, and on a fix, make it:

1. **Title.** Read the page's title tag. Formula: BEST + main keyword + city + main services + near me if there's space. Go up to about 200 characters. Ignore the 60-character rule.
2. **Meta description.** Right language, keyword and city, and it sells the click. It's your ad in the results. A page in the top ten that gets fewer clicks than its position should: rewrite the title and the meta description, note the date and watch the rank. Reported: pages that earn more clicks than their position normally brings tend to rank higher the week after.
3. **Exactly one H1.** Main keyword plus city. Common bug: the logo is marked as an H1, so the page has several.
4. **H2s.** Secondary topics and main services.
5. **First 100 words.** Say what you do and where, in plain language.
6. **FAQ.** Keep the text fully visible. A controlled test showed visible text beating accordions by 12% in organic sessions.
7. **Links.** Clean URLs, no broken links in the navigation or footer, no orphan pages.
8. **Images.** Real alt text, compressed, under about 200 KB each.
9. **Mobile.** Check the page at phone width. Readable, buttons tappable, phone number one tap away. Can't load it at phone width? Ask the student to open it on their phone and tell you what they see.
10. **Speed.** Test on pagespeed.web.dev, mobile. Under about 60, find the cause. You don't need 100.

## Step 4: Check the content

1. Every service gets its own page. Build one cluster completely before starting the next.
2. Run the swap check. Could a competitor put in their name and use the page? Then it says nothing. Add real prices, real jobs, real photos and real names, from the student or the client.
3. Fact-check all AI text line by line, yours included. Google's rater guidance of 10 Dec 2026 looks at effort, originality, skill and accuracy.
4. Never invent an author. Google's guidance since 6 Oct 2026 calls AI-generated headshots, made-up names and false credentials a form of deception and a sign of a low-quality page. Put a real person on the page.
5. Don't chase AI-detector scores. Reported: a study of 600,000 pages found almost no link between the score and rankings (correlation 0.11). Nobody tested whether lowering a score helps, and humanizer tools reportedly strip out useful detail. Check the content with the steps above instead.
6. Old lazy AI pages: clean up one section at a time, worst first, measure, then the next section. Pages you remove for good: return 410 and don't block them in robots.txt, or Google never sees they are gone. Reported: a 410 gets them out of the index faster than a 404.
7. Publish new pages at a steady pace. Reported: putting out many pages at once draws Google's attention to scaled content more than who wrote them. Start with a few pages a week and add more only while the new ones keep getting indexed.
8. Change a page's date only when its content has really changed. Google's guidance says to avoid changing a page's date unless the content has substantially changed. Never put a coming year or a fake date on a page or in its title ("best X in 2027") to make it look fresh. Google's rater guidelines now name it.
9. Do the internal links pass below. Use normal words that a person would say.
10. Don't add site-wide anchors without reading them. Footer anchors can make a site that runs Google Ads look like it sells something it doesn't. That is one case, but cheap to check.
11. After you change an important page, request indexing for it in Search Console with URL Inspection. Reported: Google often doesn't recrawl updated pages for weeks.

## Step 5: Check the links

1. Compare referring domains with the top 3 competitors.
2. Look for a sudden spike of cheap links with exact-match anchors. One reported case fell below its starting rankings after two Google updates.
3. Don't buy cheap link packages. Earn or place links on real sites in the niche.

## Internal links pass

Internal links are the links from one page of the site to another. They tell Google which pages matter and help a visitor find the next step. On a small business site this is often the cheapest fix in the whole audit.

You need access to the website to make the changes. Step 3 also needs Search Console. No access? Mark step 3 not checked and do the rest.

1. **Every link is a real link.** Google follows links that have a web address behind them. Some website builders make buttons that only run a script, and Google can't follow those. Check the page source: a real link is an `<a>` tag with an `href`. Found a script button? Replace it with a real link.
2. **Every important page gets a link from another page.** A page nothing links to is an orphan, and Google and visitors rarely reach it. Each service page and each location page needs at least one link from another relevant page. Two or three is better.
3. **Push the pages that almost rank.** In Search Console, open Performance, then Queries, and find searches where the site sits at position 4 to 20 with impressions coming in every week. Check which page ranks for each one. Add links to that page from two or three related pages on the site, with link text that says what the page is about. Start with the ones closest to the top 3. Reported from Search Console data of 166 large brands: moving from position 4 to 3 brings about 18 to 19 extra clicks per 1,000 impressions, moving from 8 to 7 about 1. Reported as common practice, not a promise. Note the date and check again after a few weeks.
4. **Every blog post links to the service page it supports.** A post on how to fix a leaking tap links to the plumbing service page. Put the link where the reader needs the answer, not at the very bottom.
5. **Service pages and location pages link to each other.** Each service page links to the areas you cover. Each area page links back to its services.
6. **Proof links to the offer.** Reviews, case studies and before-and-after photos link to the service they prove, so a convinced visitor has a next step.
7. **Link text says where it goes.** Not "click here" or "read more". Name the service or the answer the next page gives. The best words are often the searches that page already ranks for in Search Console. Use them where the sentence already says it, and never rewrite a sentence just to fit a keyword in. Vary the wording from page to page, the way a person would.
8. **Fix broken links and links through a redirect.** A link to a page that no longer exists, or to an old address that redirects, gets pointed straight at the live page.
9. **Keep it light and check before you change.** Add 3 to 5 new links per page at most, spread through the text, not in headings. Link to the same page once per page, and never to the page itself. Show the student a table first: page, link text, where it goes, and why. On their yes, make the changes, and log them under "Log every change" so one can be undone.

Every time a new page goes live, search the site for its topic and add a link to it from the older pages that mention it.

## Step 6: Turn the audit into a visual report

Text on a screen doesn't get read. Build the result as one web page the student can read at a glance, on a phone too:

1. Open with the biggest finding in one plain sentence. Under it, the count of each status.
2. One status per step, in colour and in words: good, partly there, needs fixing, not checked yet.
3. The five fixes as ranked cards, one under the other: what's wrong, what to do.
4. What already works. A report with only problems reads like an attack.
5. Bars for the numbers that matter, such as how many pages have each problem out of all pages.
6. Every step in full at the bottom, in sections that fold open.
7. Show what you couldn't check as not checked. Never fill a gap with a guess or a made-up score.
8. Put the date on it. Build the same report after the fixes, so the client sees what moved.

Style, because a business owner reads this and not an SEO expert:

- Light background, dark text, lots of white space. No dark dashboard look.
- One friendly, readable font, at least 16 px. No small grey text.
- One main colour for fixes and bars. Soft green, amber and coral only for the statuses.
- Rounded cards with one thing on each. Don't squeeze them side by side.

If My Notes has the student's logo, colours or report style, use those instead.

## Quick win: number one on Google in about a week

Do this for the student first, then for a client. A phrase almost nobody targets is easy to win, and a number one result is proof the student can show anyone. This only works for low competition. Loans, insurance, mortgages and other big keywords never go this fast, so don't try.

On a site Google already visits, pages built this way have ranked in one to three days. A brand new site takes longer. These are examples, not promises.

You need a website you can change, and Search Console. No website yet? After step B, do "No website yet? Build one".

### Step A: Brainstorm five phrases

Come up with 5 phrases for the student or the client that almost nobody targets, that would look good to rank number one for, and that would be very easy to rank for. Use the formula: superlative + what we do + our city.

Each of the five has to pass all four checks:

1. Low competition. Superlative plus service plus a real city clears most of it. Everybody fights over "best marketing agency". Almost nobody fights over "hardest working marketing agency in Leeds".
2. Nice to rank for. A customer should be impressed to see it at number one. Pick something that sells, not a joke.
3. Very easy to rank for. You check this in step B.
4. Something the student or the client can back up.

Superlatives that work: hardest working, most relentless, most qualified, best dressed. "Best" has more competition, so check it harder.

### Step B: Check each phrase and pick one

1. Search logged out, in an incognito window, so nobody's history changes the results. Can't search like that? Give the student the five searches to run and ask for a screenshot of each.
2. Search each phrase in quotes, word for word. Quotes mean Google looks for that exact phrase.
3. What you want to see is Google saying: No results found for "your phrase". Then it's extremely easy to rank. Keep that screenshot, it's the before picture. A few results: still possible, look at them first. A list of real pages already targeting it: drop it.
4. Pick the one with the least competition that the student would be proudest to show, and check the pick with them. Write it down word for word. You use it exactly like that everywhere below.
5. Don't take a phrase from an example you saw somewhere. Pick your own.

### No website yet? Build one

The student doesn't need a website builder and doesn't need to learn one. You build the site.

1. **Have the student pick a site they like.** Any website whose look fits what they do. You use it for the look only: the layout, the sections, the colours, the type. You don't take its text, photos, logo or name. Those are theirs.
2. **Get the student's facts.** Their name or business name, what they do, their city, phone, email, three to five services, real background about them, and the phrase from step B. Real details only.
3. **Use both.** Build the website in the style of the site they like: the same kind of layout and sections, the student's content. Make it plain HTML and CSS files that upload to any host: a homepage, and one page at /[the-phrase] built to step C. Write all the text from the student's facts. No text, images or logo from the example site. It has to work on a phone. Add a sitemap.xml and a robots.txt that allows everything. Can't open the address? Ask the student for screenshots of the site.
4. **The student reads it before it goes live.** Have them open it on their computer and on their phone and read every line. AI makes things up. No invented reviews, clients, awards, numbers or addresses. Take out anything that isn't true.
5. **Check Google can read it.** The text is in the page itself (the raw HTML check in step 2). Every link is a real link. One H1 per page. The student's name, phone and email are on the homepage.
6. **Put it live on the student's own domain.** Use Cloudflare. It has a free plan: upload the folder and you get a live address. Then connect the domain. No access to do it yourself? Walk the student through it, one step at a time.
7. **Change it the same way.** The student says what to change, you make the new files, and they go up again. Keep the folder. It is their website.

Then go on with step C. You already built the page. Have the student check the six spots themselves.

### Step C: Build one page around the phrase

Make a new page, not the homepage: domain.com/the-phrase. The student's own domain is best because it builds trust. A free domain probably works too, because there is so little competition.

The whole page answers one question: who is the [phrase]? Put the exact phrase in:

1. The title tag: the phrase, a colon, then the name.
2. The H1.
3. The URL.
4. The meta description.
5. The body copy, 300 to 500 words, with real details about the person or business.
6. The alt text of the images.

Person schema is a bonus, not a must. Write the page yourself from the phrase, this list and the real background the student gives you. At this level of competition the copy doesn't have to be great. The six spots have to be right.

### Step D: Get Google to find it

With no competition, the only job is getting found. Do all four:

1. Link to the page from the homepage, with the phrase in the link text. Not "click here".
2. Set up and verify Search Console.
3. Submit the sitemap in Search Console. If you built the site, the sitemap is already there. Most other sites have one too. No sitemap? Build an XML sitemap.
4. Request indexing for the page in Search Console.

On a site Google already visits, the homepage link alone is often enough. Do all four anyway.

### Step E: Cement it with your own profiles on big sites

Optional, but it fills more of the results page with the student and sends links back to the page. Use the student's own accounts, or the client's, with real content:

1. A short YouTube video with the phrase as its title, linking to the page.
2. A LinkedIn article about the phrase, linking to the page.
3. A Medium article about the phrase, linking to the page.

Is the page for the student's own agency? Then also list the agency on the sites where businesses look for one: Clutch, GoodFirms and Trustpilot. A basic listing is free. Use the same name, address, phone and one-line description as on the website, and link to the homepage. Then have the student ask their first clients for a review there. An empty profile does little.

Write the articles and a script for the video. They don't need all three. Given enough time and enough of these, the page may start ranking for the phrase without quotes, and AI answers may start naming the student. That's reported, not guaranteed.

### Step F: Check, fix, show

1. Check logged out, in an incognito window, phrase in quotes.
2. Not found at all: the page isn't indexed. Redo step D, or add another link from a real page. Any step E link counts.
3. Indexed but not in the top 3: check the six spots in step C. Most of the time the phrase has too much competition. Go back to step B and pick another one.
4. After indexing, give it a few days before you change anything.
5. Number one: get a screenshot with the date. The student shows it to prospects and tells them to look it up. If they can do it for themselves, they can do it for a client.

Done means: phrase checked in quotes, page live with the phrase in all six spots, linked from the homepage, indexing requested, dated incognito screenshot at number one.

## If traffic dropped, do this instead

1. Check Search Console first. Reported: Google feeds rank trackers wrong results, so a tool can show a drop that didn't happen. Search Console is the source of truth. Then do the search yourself. Tracking rankings with a tool that uses DataForSEO (SEO Utils and others)? Turn on the poisoned-results fix. Rankings that drop all at once for no reason: check one keyword in an incognito window before you tell the client.
2. Check manual actions in Search Console, then check for 403s to Googlebot (step 2, point 11).
3. Line up the drop with Google's update dates. A devaluation usually shows in the first 1 to 2 weeks of an update. Google's November 2026 core update ran from 10 to 24 Nov 2026. Google's December 2026 spam update ran from 8 Dec 09:29 to 9 Dec 13:45, Amsterdam time. A drop dated 8 or 9 Dec belongs to it: check the site against Google's spam policies. Google says recovery comes only once its systems see the site comply, over a period of months. Rank tools spiked on 11 Dec with no announcement from Google. Note that date and don't read it as a result yet. Google has announced a December 2026 core update and says it will announce the day it starts; it had not started by 12 Dec. Don't make big changes to a site while an update rolls out, because you can't tell your change from the update. Keep publishing, and judge the rankings after it finishes.
4. Crawl the site.
5. Search the brand name. A site that doesn't rank for its own name is almost always under a Google action.
6. Check organic and local results separately. They can move apart.
7. Strengthen where the site still ranks before chasing the biggest losses.

## What you hand the client

The visual report from step 6, with: where they stand today, the five fixes that make the most money, what is already fixed, and what's next. Plain words, no jargon.

## Done means

- Baseline saved with a date, if you have the access
- Indexing checked
- Every money page walked through
- Fix list ranked, top fixes done
- Internal links pass done: real links, no orphan pages, pages at 4 to 20 linked to, or step 3 marked not checked
- Visual report sent to the client

## Log every change

Keep one line per change: page, what changed, date, why. Look again after 3 months. Without this nobody will ever know what worked.

## What changed

- 2026-11-01: First version.
- 2026-11-02: Swap test split into two checks, AI-detector scores dropped from the content check, visual report added as step 6.
- 2026-11-02: How to use this now says to keep the SOP as a skill and update it from each post.
- 2026-11-02: Step 6 now sets the report's layout and style, and your own style in My Notes wins.
- 2026-11-02: City swap check moved to the Local SEO SOP. What you need split into need to have and optional to have, so step 1 can stay not checked.
- 2026-11-09: How to use this cut down to the skill and the update.
- 2026-11-09: Step 1 leaves the unexplained click spike of 31 Oct to 2 Nov 2026 out of the baseline.
- 2026-11-09: Step 2 adds money pages that show only a title, the raw HTML check, and "Crawled, currently not indexed".
- 2026-11-09: Step 4 adds publishing at a steady pace.
- 2026-11-09: Internal links pass added: real links, no orphan pages, push the pages at 4 to 20, blog to service, service to location, proof to offer, clear link text, fix broken links, a few links per page checked before you change anything.
- 2026-11-09: Quick win added: brainstorm five low-competition phrases, check them, build one page, get it indexed, cement it with your own profiles, check and show.
- 2026-11-16: Step 2 adds the CDN rule for verified bots, what a large share of "Crawled, currently not indexed" means, and a free crawler with the 20% of fixes that bring 80% of the result.
- 2026-11-16: Step 3 adds rewriting the title and meta description of a top ten page that gets too few clicks.
- 2026-11-16: Step 4 adds never inventing an author.
- 2026-11-16: Internal links pass adds the reported click gain per position.
- 2026-11-16: If traffic dropped now starts with Search Console, and adds the November 2026 core update: no big changes while it rolls out.
- 2026-11-23: Agent style. Tell your AI what you want and it does it: an audit when you ask for an audit, the work when you ask for the work. New section for the AI running this, and the steps are written as things it does.
- 2026-11-23: Quick win adds "No website yet? Build one": pick a site you like, give your AI your facts, read it, put it live on your own domain.
- 2026-11-23: Step E adds the agency directories (Clutch, GoodFirms, Trustpilot) for your own agency.
- 2026-11-23: Step 2 adds Google-Agent with the verified bots, status 503 for a site that is down, and that moving to a new domain doesn't fix "Crawled, currently not indexed".
- 2026-11-23: If traffic dropped adds the poisoned-results fix for rank trackers that use DataForSEO.
- 2026-11-30: If traffic dropped: the November 2026 core update ran 10 to 24 Nov, and a December 2026 core update is announced with no date yet. Step 1 saves the baseline before it starts.
- 2026-11-30: Step 2 adds never redirecting a removed page to the homepage, dead URLs out of the sitemap, and noindex to keep a page out of Google.
- 2026-11-30: Step 2 adds moving to a new domain: check its history, carry the disavow file over, redirect page to page.
- 2026-11-30: Step 2 adds the back button check on sites with ad code or exit pop-ups.
- 2026-11-30: Step 4 adds changing a page's date only when its content really changed.
- 2026-12-07: Step 2 adds counting redirect hops, menu and footer links in the raw HTML, and one address per page with or without the slash.
- 2026-12-07: Step 2 adds checking that robots.txt answers every time: Google stops crawling a site whose robots.txt it can't fetch.
- 2026-12-14: Step 1 adds AI Overviews and AI Mode clicks per page to the baseline, and linking Search Console to GA4.
- 2026-12-14: Step 2 adds checking for 403s to Googlebot, redirects to pages blocked in robots.txt, and the time zone on a sitemap lastmod.
- 2026-12-14: Step 4 adds 410 for pages removed for good, no fake or future dates, requesting indexing after changing an important page, and the rater guidance of 10 Dec 2026.
- 2026-12-14: If traffic dropped adds the 403 check, the December 2026 spam update of 8 to 9 Dec, and the unconfirmed 11 Dec spike.

## My Notes

(Your prices, clients and what worked.)
