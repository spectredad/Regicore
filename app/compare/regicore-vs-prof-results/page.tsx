import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const title = "Regicore vs Prof Results: Pricing, Scope & Who Each Fits (2026) | Regicore";
const description =
  "Honest comparison of Regicore ($750/mo Local SEO, $1,100/mo AI SEO) and Prof Results (EUR 1,000/mo AI SEO, EUR 2,000/mo coaching, EUR 4,000/mo done-for-you).";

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
    feature: "Base location",
    regicore: "New Thippasandra, Bangalore, India (serves US, UK, Canada, Australia, India)",
    profResults: "Amsterdam, Netherlands (serves Netherlands and English-speaking markets)",
  },
  {
    feature: "Local SEO (Google Maps) price",
    regicore: "$750/month, month to month, 1 agreed keyword and city",
    profResults: "Done-for-you from EUR 4,000/month or coaching from EUR 2,000/month (published on /work-with-us)",
  },
  {
    feature: "AI SEO price",
    regicore: "$1,100/month ($3,300 first 3 months up front, then month to month)",
    profResults: "EUR 1,000/month (published on /services/ai-seo)",
  },
  {
    feature: "Paid ads (Google Ads & Meta Ads)",
    regicore: "No. Local SEO and AI SEO only.",
    profResults: "Yes. Google Ads, Meta Ads, organic SEO, Local SEO, and AI SEO.",
  },
  {
    feature: "1 business per niche per city",
    regicore: "Yes. Locked the day you start.",
    profResults: "Not stated as a standard policy on public service pages.",
  },
  {
    feature: "90-day risk reversal",
    regicore: "Maps Rank: if not on page one at day 90, up to 30 extra days free.",
    profResults: "Month-to-month terms; no 90-day free-work clause listed publicly.",
  },
  {
    feature: "Coaching option",
    regicore: "No. Done-for-you execution only.",
    profResults: "Yes. Coaching from EUR 2,000/month.",
  },
];

const faqs = [
  {
    q: "Which one is cheaper for Google Maps Local SEO?",
    a: "Regicore. Maps Rank is $750 a month, month to month, for one agreed keyword and city. Prof Results lists done-for-you retainers starting from EUR 4,000 a month and coaching from EUR 2,000 a month on its Work With Us page.",
  },
  {
    q: "How do their AI SEO prices compare?",
    a: "They are close. Regicore AI SEO is $1,100 a month ($3,300 first 3 months up front, then month to month). Prof Results publishes EUR 1,000 a month on its AI SEO page.",
  },
  {
    q: "When should I hire Prof Results instead of Regicore?",
    a: "Hire Prof Results if you are based in Amsterdam, want Dutch and English campaigns, need Google Ads and Meta Ads managed alongside SEO, or prefer coaching for an in-house team.",
  },
  {
    q: "When should I hire Regicore instead of Prof Results?",
    a: "Hire Regicore if you want focused Google Maps Local SEO at $750 a month, strict one-business-per-city exclusivity, or done-for-you Local SEO and AI SEO without paying a EUR 4,000 full-agency retainer.",
  },
  {
    q: "Where did the Prof Results numbers on this page come from?",
    a: "Directly from profresults.com (/services/ai-seo and /work-with-us) checked on December 13, 2026. Pricing can change, so confirm current terms directly with Prof Results before signing.",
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
            Both Regicore and Prof Results do Local SEO and AI SEO for local businesses without 12-month lock-ins.
            Regicore focuses strictly on Google Maps ($750/month) and AI SEO ($1,100/month, $3,300 first 3 months up front)
            with one business per niche per city. Prof Results (run by Arno Wingen in Amsterdam) is a broader marketing
            bureau offering AI SEO (EUR 1,000/month), coaching (from EUR 2,000/month), and done-for-you SEO plus Google
            and Meta Ads (from EUR 4,000/month).
          </p>

          <p className="text-[14px] text-muted">
            Written by <strong className="text-ink">Varun</strong> (Founder, Regicore). Checked against public pages on{" "}
            <code className="text-ink">profresults.com</code> on December 13, 2026.
          </p>
        </div>
      </section>

      {/* First H2: Side-by-side comparison table (SOP Step 5 Rule 3) */}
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
                  <th className="p-4 font-semibold text-ink w-[37.5%]">Prof Results</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-line last:border-b-0">
                    <td className="p-4 font-medium text-ink align-top">{row.feature}</td>
                    <td className="p-4 text-ink/90 align-top">{row.regicore}</td>
                    <td className="p-4 text-muted align-top">{row.profResults}</td>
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
              You want focused Local SEO and AI SEO at a flat rate.
            </h3>
            <ul className="space-y-3 text-[15px] leading-[1.6] text-ink/90">
              <li>You want Google Maps ranking ($750/month) without paying EUR 4,000 a month for a full-service bureau.</li>
              <li>You want one-business-per-city exclusivity so your agency never works for your rival down the road.</li>
              <li>You want done-for-you execution and a 90-day page-one target (plus up to 30 extra days free if missed).</li>
            </ul>
            <div className="mt-6">
              <Link
                href="/start"
                className="inline-flex items-center justify-center bg-soft-white text-midnight font-semibold px-6 py-3 text-[13px] uppercase tracking-[0.08em] hover:bg-sand transition-colors"
              >
                Request a free Regicore market check
              </Link>
            </div>
          </div>

          <div className="editorial-card p-6 sm:p-8">
            <p className="section-label mb-3">Pick Prof Results if</p>
            <h3 className="font-display text-[24px] font-medium text-ink mb-4">
              You need Amsterdam bilingual ads or in-house SEO coaching.
            </h3>
            <ul className="space-y-3 text-[15px] leading-[1.6] text-muted">
              <li>You operate in Amsterdam or the Netherlands and need Dutch and English search campaigns together.</li>
              <li>You want Google Ads and Meta Ads managed under the same roof as your SEO.</li>
              <li>You already have an internal marketer and want direct coaching (from EUR 2,000/month) instead of pure execution.</li>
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
            <Link href="/results/rising-sun" className="text-teal underline">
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
