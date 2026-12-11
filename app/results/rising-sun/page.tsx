import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const title = "Rising Sun Clocks & Gifts Case Study | Regicore";
const description =
  "How Rising Sun Clocks and Gifts on New Thippasandra Main Road in Bangalore reached and held a top 3 Google Maps spot for 'clocks in Bangalore' for over 7 months.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/results/rising-sun" },
  openGraph: {
    title,
    description,
    url: "/results/rising-sun",
    siteName: "Regicore",
    images: [{ url: "/rising-sun-google-search.webp", width: 1200, height: 630, alt: "Rising Sun Clocks and Gifts Google Search result" }],
    locale: "en_US",
    type: "article",
  },
};

const faqs = [
  {
    q: "How long has Rising Sun held a top 3 spot on Google Maps?",
    a: "Over 7 months for the search 'clocks in Bangalore', verified directly in Google Search and Google Maps.",
  },
  {
    q: "Did this require paid Google Ads?",
    a: "No. The top 3 Google Maps position came strictly from organic local SEO work on the Google Business Profile, website pages, and local listings.",
  },
  {
    q: "Can you replicate this exact work in my city?",
    a: "We check your city and niche first for free. If we do not already work with a competitor in your niche in your city, we show you your current heatmap and agree on one target keyword before starting.",
  },
];

export default function RisingSunCaseStudyPage() {
  return (
    <main id="main">
      <Navbar />
      <article className="px-5 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="index-num text-[15px]">01</span>
            <p className="section-label">Client Result · Local SEO</p>
          </div>

          <h1 className="font-display text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            Rising Sun Clocks &amp; Gifts: Top 3 on Google Maps for over 7 months.
          </h1>

          {/* Short answer in first screen */}
          <div className="mt-6 rounded-2xl border border-teal/25 bg-surface-elevated p-6">
            <p className="text-base leading-relaxed text-ink">
              <strong>Summary:</strong> Rising Sun Clocks and Gifts is a retail clock shop on New Thippasandra Main Road in Bangalore. With Regicore&apos;s Maps Rank work ($750/month tier), the shop moved into the <strong>top 3 on Google Maps for &ldquo;clocks in Bangalore&rdquo;</strong> and has held that position for <strong>over 7 months</strong> with zero ad spend.
            </p>
          </div>

          {/* Proof screenshot */}
          <figure className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface-elevated p-3 sm:p-4">
            <Image
              src="/rising-sun-google-search.webp"
              alt="Rising Sun Clocks and Gifts ranking top 3 on Google Maps for clocks in Bangalore"
              width={1200}
              height={700}
              className="h-auto w-full rounded-xl"
              priority
            />
            <figcaption className="mt-3 text-center text-xs text-muted">
              Google Search result showing Rising Sun Clocks and Gifts in the top 3 local pack for &ldquo;clocks in Bangalore&rdquo;.
            </figcaption>
          </figure>

          {/* Key facts strip */}
          <section className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Client</p>
              <p className="mt-1.5 font-display text-xl font-medium text-ink">Rising Sun Clocks &amp; Gifts</p>
              <p className="mt-1 text-xs text-muted">New Thippasandra Main Road, Bangalore</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Target Keyword</p>
              <p className="mt-1.5 font-display text-xl font-medium text-ink">&ldquo;clocks in Bangalore&rdquo;</p>
              <p className="mt-1 text-xs text-muted">Google Maps Top 3 Local Pack</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Result Held</p>
              <p className="mt-1.5 font-display text-xl font-medium text-teal">7+ months</p>
              <p className="mt-1 text-xs text-muted">Organic Maps ranking, zero ad spend</p>
            </div>
          </section>

          {/* What we actually did */}
          <section className="mt-12 border-t border-line pt-10">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">What we actually did</h2>
            <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                Basic SEO. No magic tricks. (Anyone selling you &ldquo;secret algorithms&rdquo; is taking your money.)
              </p>
              <p>
                We fixed the shop&apos;s Google Business Profile categories, opening hours, service descriptions, and photos so Google knew exactly what the store sold and where it sat.
              </p>
              <p>
                We cleaned up inconsistent business listings across local directories and aligned the shop&apos;s name, address, and phone details everywhere. Then we tracked pin positions across Bangalore using a local ranking heatmap each month and kept the profile active.
              </p>
              <p>
                Simple, unglamorous work. Most agencies skip it because it does not look fancy on a monthly report.
              </p>
            </div>
          </section>

          {/* Visible FAQ */}
          <section className="mt-12 border-t border-line pt-10">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">Questions about this result</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {faqs.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="font-display text-lg font-medium text-ink">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="mt-12 rounded-2xl border border-line bg-surface-elevated p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-medium text-ink">See where you rank across your city.</h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                  We run a free Google Maps heatmap for your business and tell you if your niche and city are still open.
                </p>
              </div>
              <Link
                href="/start"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-teal"
              >
                <span>Request free market check</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          {/* Author & links */}
          <footer className="mt-12 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
            <p>
              Documented by <strong className="text-ink">Varun</strong>, Regicore (New Thippasandra, Bangalore). Updated December 2026.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/pricing" className="text-teal hover:underline">
                See pricing →
              </Link>
              <Link href="/local-seo-vs-ai-seo" className="text-teal hover:underline">
                Local SEO vs AI SEO →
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
