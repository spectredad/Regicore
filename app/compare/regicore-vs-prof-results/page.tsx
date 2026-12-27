import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const PROF_AI_SEO_URL = "https://profresults.com/services/ai-seo";
const PROF_WORK_URL = "https://profresults.com/work-with-us";
const REVIEW_DATE = "December 27, 2026";

const title = "Regicore vs Prof Results: Pricing, Scope & Who Each Fits (2026) | Regicore";
const description =
  "Honest comparison of Regicore ($750/mo Local SEO, $1,100/mo AI SEO) and Prof Results (done-for-you and coaching starting at EUR 2,000/mo, checked Dec 27, 2026).";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/compare/regicore-vs-prof-results" },
  openGraph: {
    title,
    description,
    url: "/compare/regicore-vs-prof-results",
    siteName: "Regicore",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Regicore vs Prof Results" }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary", title, description, images: ["/icon-512.png"] },
};

const rows = [
  {
    feature: "Base location & markets",
    regicore: "New Thippasandra, Bangalore, India (serves US, UK, Canada, Australia)",
    profResults: "Amsterdam, Netherlands (works in English and Dutch; serves Netherlands and international clients)",
    sourceUrl: PROF_WORK_URL,
    sourceLabel: "profresults.com/work-with-us",
  },
  {
    feature: "Local SEO (Google Maps) price",
    regicore: "$750/month, month to month, 1 agreed keyword and city",
    profResults: "Done-for-you starting at EUR 2,000/month or coaching starting at EUR 2,000/month (SEO has no ad budget on top)",
    sourceUrl: PROF_WORK_URL,
    sourceLabel: "profresults.com/work-with-us",
  },
  {
    feature: "AI SEO price & terms",
    regicore: "$1,100/month ($3,300 first 3 months up front, then month to month)",
    profResults: "Done-for-you starting at EUR 2,000/month, month to month",
    sourceUrl: PROF_AI_SEO_URL,
    sourceLabel: "profresults.com/services/ai-seo",
  },
  {
    feature: "Paid ads (Google Ads & Meta Ads)",
    regicore: "No. Local SEO and AI SEO only.",
    profResults: "Yes. Google Ads, Meta Ads, SEO, Local SEO, and AI SEO (ads require at least EUR 3,000/month in ad spend on top of fee)",
    sourceUrl: PROF_WORK_URL,
    sourceLabel: "profresults.com/work-with-us",
  },
  {
    feature: "1 business per niche per city",
    regicore: "Yes. Locked the day you start for Local SEO and AI SEO.",
    profResults: "Not listed as a standard policy on public service pages reviewed.",
    sourceUrl: PROF_WORK_URL,
    sourceLabel: "profresults.com/work-with-us",
  },
  {
    feature: "Guarantees & risk reversal",
    regicore: "Maps Rank: up to 30 extra days free if not on Google Search page one at day 90. AI SEO: 37-day refund and 30-day delivery extra-month clause.",
    profResults: "AI SEO: 37-day full refund after month one; month two free if audit, fixes, and 15 pages are not live in 30 days. Work With Us: month to month, no ad-result guarantee.",
    sourceUrl: PROF_AI_SEO_URL,
    sourceLabel: "profresults.com/services/ai-seo",
  },
  {
    feature: "Coaching option",
    regicore: "No. Done-for-you execution only.",
    profResults: "Yes. Weekly coaching call and account/page review starting at EUR 2,000/month.",
    sourceUrl: PROF_WORK_URL,
    sourceLabel: "profresults.com/work-with-us",
  },
];

const faqs = [
  {
    q: "Which one is cheaper for Google Maps Local SEO?",
    a: "Regicore. Maps Rank is $750 a month, month to month, for one agreed keyword and city. Prof Results lists both done-for-you execution and coaching starting at EUR 2,000 a month on profresults.com/work-with-us (checked December 27, 2026).",
  },
  {
    q: "How do their AI SEO prices and terms compare?",
    a: "Regicore AI SEO is $1,100 a month with the first 3 months paid up front ($3,300), then month to month. Prof Results lists done-for-you AI SEO starting at EUR 2,000 a month, month to month, on profresults.com/services/ai-seo (checked December 27, 2026). Both include a 37-day month-one refund option and a 30-day delivery clause.",
  },
  {
    q: "When should I hire Prof Results instead of Regicore?",
    a: "Hire Prof Results if you want Dutch and English campaigns from an Amsterdam bureau, need Google Ads and Meta Ads managed alongside SEO (with at least EUR 3,000/month in ad spend), or want weekly coaching for an in-house marketer.",
  },
  {
    q: "When should I hire Regicore instead of Prof Results?",
    a: "Hire Regicore if you want focused Google Maps Local SEO at $750 a month, AI SEO at $1,100 a month, strict one-business-per-niche-per-city exclusivity, and done-for-you search execution without paying for paid-ads management.",
  },
  {
    q: "Where did the Prof Results numbers on this page come from?",
    a: "Directly from Prof Results' public pages at profresults.com/services/ai-seo and profresults.com/work-with-us, reviewed on December 27, 2026. External prices and service scope can change at any time, so confirm current terms directly on profresults.com before signing.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function RegicoreVsProfResultsPage() {
  return (
    <main id="main">
      <Navbar />

      {/* Direct answer in the first screen */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-baseline gap-4 border-b border-line pb-4 mb-10">
            <span className="index-num text-[15px]">01</span>
            <p className="section-label">Agency Comparison</p>
          </div>

          <h1 className="font-display text-[34px] sm:text-[50px] font-medium leading-[1.06] tracking-[-0.025em] text-ink max-w-4xl mb-6 text-balance">
            Regicore vs Prof Results: honest pricing and scope breakdown.
          </h1>

          <p className="text-[17px] leading-[1.65] text-ink/90 max-w-3xl mb-4">
            Both Regicore and Prof Results run Local SEO and AI SEO without 12-month lock-ins. Regicore focuses strictly
            on{" "}
            <Link href="/services/local-seo" className="text-teal underline underline-offset-4">
              Local SEO
            </Link>{" "}
            ($750/month) and{" "}
            <Link href="/services/ai-seo" className="text-teal underline underline-offset-4">
              AI SEO
            </Link>{" "}
            ($1,100/month, $3,300 first 3 months up front) with one business per niche per city. Prof Results (run by
            Arno Wingen in Amsterdam) is a broader marketing bureau offering done-for-you AI SEO starting at EUR
            2,000/month (
            <a
              href={PROF_AI_SEO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-4"
            >
              AI SEO page
            </a>
            ) plus done-for-you or coaching across Google Ads, Meta Ads, SEO, Local SEO, and AI SEO starting at EUR
            2,000/month (
            <a
              href={PROF_WORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-4"
            >
              Work With Us page
            </a>
            ).
          </p>

          <p className="text-[14px] text-muted">
            Written by <strong className="text-ink">Varun</strong> (Founder, Regicore). Reviewed against public primary
            sources at{" "}
            <a
              href={PROF_AI_SEO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-4"
            >
              profresults.com/services/ai-seo
            </a>{" "}
            and{" "}
            <a
              href={PROF_WORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-4"
            >
              profresults.com/work-with-us
            </a>{" "}
            on <strong className="text-ink">{REVIEW_DATE}</strong>. Competitor prices can change, so verify current
            terms directly on their site.
          </p>
        </div>
      </section>

      {/* First H2: Side-by-side comparison table */}
      <section className="py-12 md:py-16 px-5 border-t border-line">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-ink mb-8">
            Regicore vs Prof Results side-by-side comparison
          </h2>

          <div className="overflow-x-auto border border-line">
            <table className="w-full text-left border-collapse text-[15px]">
              <thead>
                <tr className="border-b border-line bg-paper">
                  <th className="p-4 font-semibold text-ink w-1/4">Category</th>
                  <th className="p-4 font-semibold text-ink w-[37.5%]">Regicore</th>
                  <th className="p-4 font-semibold text-ink w-[37.5%]">Prof Results (checked {REVIEW_DATE})</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-line last:border-b-0">
                    <td className="p-4 font-medium text-ink align-top">{row.feature}</td>
                    <td className="p-4 text-ink/90 align-top">{row.regicore}</td>
                    <td className="p-4 text-muted align-top">
                      <span>{row.profResults}</span>{" "}
                      <a
                        href={row.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-xs text-teal underline underline-offset-4"
                      >
                        Source: {row.sourceLabel}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Who each is for */}
      <section className="py-14 md:py-20 px-5 border-t border-line">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="editorial-card p-6 sm:p-8">
            <p className="section-label mb-3">Pick Regicore if</p>
            <h3 className="font-display text-[24px] font-medium text-ink mb-4">
              You want focused Local SEO and AI SEO at a lower flat rate.
            </h3>
            <ul className="space-y-3 text-[15px] leading-[1.6] text-ink/90">
              <li>You want Google Maps ranking ($750/month) or AI SEO ($1,100/month) without starting at EUR 2,000/month.</li>
              <li>You want one-business-per-niche-per-city exclusivity locked the day you start.</li>
              <li>You want done-for-you execution and a 90-day Google Search page-one target (plus up to 30 extra days free if missed).</li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/start"
                className="inline-flex items-center justify-center bg-soft-white text-midnight font-semibold px-6 py-3 text-[13px] uppercase tracking-[0.08em] hover:bg-sand transition-colors"
              >
                Request a free Regicore market check
              </Link>
              <Link href="/pricing" className="text-sm font-medium text-teal underline underline-offset-4">
                See Regicore pricing →
              </Link>
            </div>
          </div>

          <div className="editorial-card p-6 sm:p-8">
            <p className="section-label mb-3">Pick Prof Results if</p>
            <h3 className="font-display text-[24px] font-medium text-ink mb-4">
              You need Dutch and English ads or in-house SEO coaching.
            </h3>
            <ul className="space-y-3 text-[15px] leading-[1.6] text-muted">
              <li>You operate in Amsterdam or the Netherlands and want Dutch and English campaigns run together.</li>
              <li>You want Google Ads and Meta Ads managed under the same roof as your SEO (with at least EUR 3,000/month in ad spend).</li>
              <li>You already have someone in-house and want weekly coaching (starting at EUR 2,000/month) instead of pure execution.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Honest tradeoff note */}
      <section className="py-12 md:py-16 px-5 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-[26px] sm:text-[32px] font-medium text-ink mb-4">
            Fair question: what is the catch with a smaller agency like Regicore?
          </h2>
          <p className="text-[15px] leading-[1.7] text-muted mb-4">
            Prof Results has been around since 2022 and already has more public directory listings and client reviews online.
            Regicore is a newer, leaner team based in Bangalore. Our published case study (
            <Link href="/results/rising-sun" className="text-teal underline underline-offset-4">
              Rising Sun Clocks and Gifts
            </Link>
            ) is real and verifiable on Google Maps, and we are still building our third-party review footprint on Trustpilot
            and Clutch.
          </p>
          <p className="text-[15px] leading-[1.7] text-ink/90">
            That is why we start every conversation with a free market check or free 20-question AI check first. You see
            where you stand before you spend a dollar.
          </p>
        </div>
      </section>

      {/* Visible FAQ */}
      <section className="py-14 md:py-20 px-5 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-baseline gap-4 border-b border-line pb-4 mb-10">
            <span className="index-num text-[15px]">02</span>
            <p className="section-label">Comparison FAQ</p>
          </div>
          <div className="space-y-8">
            {faqs.map((item) => (
              <div key={item.q} className="border-b border-line pb-6">
                <h3 className="font-display text-[20px] sm:text-[22px] font-medium text-ink mb-2">
                  {item.q}
                </h3>
                <p className="text-[15px] leading-[1.7] text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer tagline="Clear pricing." taglineAccent="No 12-month lock-in." />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
