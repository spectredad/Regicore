import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const title = "Local SEO & AI SEO Pricing (2026) | Regicore";
const description =
  "Plain-English pricing for Regicore. Local SEO (Maps Rank) is $750/month and AI SEO is $1,100/month. See what is included, what changes the price, and how terms work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title,
    description,
    url: "/pricing",
    siteName: "Regicore",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Regicore" }],
    locale: "en_US",
    type: "website",
  },
};

const faqs = [
  {
    q: "Why is Maps Rank $750 a month while AI SEO is $1,100 a month?",
    a: "Maps Rank focuses on one agreed keyword and one city on Google Maps and Google Search. AI SEO covers 50 buyer questions across ChatGPT, Gemini, Perplexity, Claude, and Google AI, plus 20 articles and 10 local comparison pages shipped every month.",
  },
  {
    q: "Are there long-term 12-month contracts?",
    a: "No. Maps Rank is month to month from day one. AI SEO requires the first 3 months up front ($3,300) so the pages and citations have time to compound, then moves month to month. Stop whenever you want.",
  },
  {
    q: "What happens if we want more than one keyword or city?",
    a: "Maps Rank covers one agreed keyword and location at $750 a month. Extra keywords or extra cities are priced separately after we check your market.",
  },
  {
    q: "Who owns the pages and listings you build?",
    a: "You do. Every page, business profile fix, and directory update stays on your website and accounts even if you stop working with us.",
  },
  {
    q: "Do you guarantee a #1 ranking or a ChatGPT mention?",
    a: "No. Nobody controls Google or ChatGPT. For Maps Rank, if your agreed keyword is not on page one of Google Search after 90 days, we continue the agreed SEO work free for up to 30 additional days. For AI SEO, we guarantee the agreed work shipped on schedule.",
  },
];

export default function PricingGuidePage() {
  return (
    <main id="main">
      <Navbar />
      <article className="px-5 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="index-num text-[15px]">01</span>
            <p className="section-label">Pricing Guide · 2026</p>
          </div>

          <h1 className="font-display text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            Local SEO and AI SEO pricing. No hidden retainers.
          </h1>

          {/* Short answer in first screen */}
          <div className="mt-6 rounded-2xl border border-teal/25 bg-surface-elevated p-6">
            <p className="text-base leading-relaxed text-ink">
              <strong>The short answer:</strong> Regicore charges <strong>$750 a month</strong> for Local SEO (Maps Rank) and <strong>$1,100 a month</strong> for AI SEO (first 3 months up front at $3,300, then month to month). Both start with a free market check before you pay anything.
            </p>
          </div>

          {/* Side-by-side cards */}
          <section className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface-elevated p-6 sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Google Maps &amp; Search</p>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-medium text-ink">Maps Rank</h2>
                  <span className="font-display text-2xl font-semibold text-ink">$750/mo</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  For local businesses that want to show up in the top 3 on Google Maps and page one of Google for one core service and city.
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-line-low pt-4 text-sm text-ink">
                  <li>Google Business Profile cleanup and ongoing updates</li>
                  <li>One agreed keyword and target city (extra keywords cost extra)</li>
                  <li>Monthly Google Maps ranking heatmap report</li>
                  <li>Basic AI visibility setup included</li>
                  <li>90-day page-one target, plus up to 30 extra days free if missed</li>
                  <li>One business per niche in each city</li>
                </ul>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/start"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-teal"
                >
                  <span>Get your free market check</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/services/local-seo"
                  className="text-center text-xs font-medium text-teal underline underline-offset-4 hover:text-ink"
                >
                  See full Local SEO details →
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-teal/30 bg-surface-elevated p-6 sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">ChatGPT, Gemini &amp; Perplexity</p>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-medium text-ink">AI SEO</h2>
                  <span className="font-display text-2xl font-semibold text-ink">$1,100/mo</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  For businesses that want ChatGPT, Gemini, Perplexity, Claude, and Google AI to name them when buyers ask who to hire. First 3 months up front ($3,300), then month to month.
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-line-low pt-4 text-sm text-ink">
                  <li>50 real buyer questions tested across 5 AI assistants</li>
                  <li>20 articles and 10 local comparison pages every month</li>
                  <li>Bing Places, Apple Maps, and directory fixes at the source</li>
                  <li>Structured data and technical fixes shipped monthly</li>
                  <li>Weekly competitor checks and monthly 50-question re-check</li>
                  <li>One business per niche in each city</li>
                </ul>
              </div>
              <Link
                href="/services/ai-seo"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-ink"
              >
                <span>See full AI SEO details</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          {/* What changes the price */}
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">What changes the price</h2>
            <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                In Ahrefs&apos;{" "}
                <a
                  href="https://ahrefs.com/blog/seo-pricing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal underline underline-offset-4"
                >
                  SEO pricing survey
                </a>{" "}
                (439 SEO professionals polled, updated August 2024), local SEO averaged $1,557 a month overall and $1,819 a month for agencies. We keep Regicore lean in New Thippasandra, Bangalore, so Maps Rank stays flat at $750 a month with no 12-month lock-in.
              </p>
              <p>
                Only three things increase the monthly fee: adding extra target keywords on Maps Rank, adding extra physical locations or cities, or running both Maps Rank and AI SEO at the same time. Every extra cost is agreed in writing before work starts.
              </p>
            </div>
          </section>

          {/* Who it's for / not for */}
          <section className="mt-12 border-t border-line pt-10">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">Who should pay for this (and who should skip it)</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">Worth paying for</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink">
                  Established local businesses (plumbers, roofers, dentists, clinics, law firms, local shops) where one or two extra jobs a month easily pay for the $750 or $1,100 fee.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Save your money</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Brand-new businesses with zero customers yet, or anyone expecting page one by next Friday. Search takes months of steady work to compound.
                </p>
              </div>
            </div>
          </section>

          {/* Visible FAQ */}
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">Pricing questions</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {faqs.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="font-display text-lg font-medium text-ink">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Author & internal links */}
          <footer className="mt-12 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
            <p>
              Written by <strong className="text-ink">Varun</strong>, founder of Regicore (New Thippasandra, Bangalore). Updated December 2026.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/local-seo-vs-ai-seo" className="text-teal hover:underline">
                Local SEO vs AI SEO →
              </Link>
              <Link href="/results/rising-sun" className="text-teal hover:underline">
                Rising Sun case study →
              </Link>
              <Link href="/terms" className="text-teal hover:underline">
                Terms of Service →
              </Link>
              <Link href="/company" className="text-teal hover:underline">
                About Regicore →
              </Link>
            </div>
          </footer>
        </div>
      </article>
      <Footer />
    </main>
  );
}
