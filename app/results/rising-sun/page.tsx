import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const title = "Rising Sun Clocks & Gifts Case Study | Regicore";
const description =
  "How Rising Sun Clocks and Gifts on New Thippasandra Main Road in Bangalore held a top 3 Google Maps spot for over 7 months and ranked top 3 at 81 of 81 tested points across the city.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/results/rising-sun" },
  openGraph: {
    title,
    description,
    url: "/results/rising-sun",
    siteName: "Regicore",
    images: [{ url: "/rising-sun-heatmap-9x9.png", width: 1472, height: 641, alt: "Rising Sun Clocks and Gifts 9x9 Google Maps ranking heatmap" }],
    locale: "en_US",
    type: "article",
  },
};

const faqs = [
  {
    q: "How long has Rising Sun held a top 3 spot on Google Maps?",
    a: "Regicore tracks and reports over 7 months in the top 3 for 'clocks in Bangalore' on Google Search and Google Maps. Rankings vary by search location and date.",
  },
  {
    q: "What does 81 of 81 points with an average rank of 1.36 mean?",
    a: "We scanned 81 separate map locations spaced 1 km apart across Bangalore on Monday 21 December 2026 for 'Clock Shop In bangalore'. Rising Sun ranked in the top three at every single point, averaging position 1.36 across the grid, with 130 businesses appearing in the top 20 at one or more spots.",
  },
  {
    q: "Did this require paid Google Ads?",
    a: "As reported by Regicore and the client, no paid Google Ads were run during this period. The visibility and Google Business Profile activity shown here came alongside organic local SEO work on the profile, website pages, and local listings.",
  },
  {
    q: "Can you replicate this exact work in my city?",
    a: "We check your city and niche first for free. If we do not already work with a competitor in your niche in your city, we run your current heatmap and agree on one target keyword before starting.",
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
            Rising Sun Clocks &amp; Gifts: Top 3 at 81 of 81 tested points across Bangalore.
          </h1>

          {/* Short answer in first screen */}
          <div className="mt-6 rounded-2xl border border-teal/25 bg-surface-elevated p-6">
            <p className="text-base leading-relaxed text-ink">
              <strong>Summary:</strong> Rising Sun Clocks and Gifts is a retail clock shop on New Thippasandra Main Road in Bangalore. Regicore reports that with Maps Rank ($750/month tier) and no paid Google Ads, the shop held a <strong>top 3 spot on Google Maps for &ldquo;clocks in Bangalore&rdquo;</strong> for <strong>over 7 months</strong>. Separately, on Monday 21 December 2026, a 9 × 9 grid scan (1 km between points) for <strong>&ldquo;Clock Shop In bangalore&rdquo;</strong> showed Rising Sun in the top three at <strong>81 of 81 tested points</strong>, with an average rank of <strong>1.36</strong> and 130 businesses seen in the top 20.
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

          {/* Geographical ranking coverage */}
          <section className="mt-12 border-t border-line pt-10" aria-labelledby="geo-coverage-heading">
            <h2 id="geo-coverage-heading" className="font-display text-2xl font-medium text-ink sm:text-3xl">
              Geographical ranking coverage
            </h2>
            <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                Search your own business from your desk and you will almost always look like #1. Google knows you are standing inside your shop.
              </p>
              <p>
                A single Google Search screenshot only proves one spot. To test real coverage across the city, we scanned a 9 × 9 grid across Bangalore on Monday 21 December 2026, spaced 1 km between points, for the query &ldquo;Clock Shop In bangalore&rdquo;.
              </p>
              <p>
                Rising Sun ranked in the top three at <strong className="text-ink">81 of 81 tested points</strong> for &ldquo;Clock Shop In bangalore&rdquo; on the scan date. The dashboard reports an <strong className="text-ink">average rank of 1.36</strong> across the 81 tested points (ARP 1.36, ATRP 1.36). In total, 130 businesses appeared in the top 20 at one or more spots.
              </p>
              <p>
                Most local agencies hide this map because it exposes weak pockets two streets over. Green pins across all 81 points are hard to fake.
              </p>
            </div>

            {/* Clean heatmap - uncropped so map attribution stays fully visible */}
            <figure className="mt-8 rounded-2xl border border-line bg-surface-elevated p-2.5 sm:p-4">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/rising-sun-heatmap-9x9-720.webp 720w, /rising-sun-heatmap-9x9-1472.webp 1472w"
                  sizes="(max-width: 1024px) calc(100vw - 48px), 864px"
                />
                <img
                  src="/rising-sun-heatmap-9x9.png"
                  alt="Clean 9 by 9 local ranking heatmap for Rising Sun Clocks and Gifts showing top 3 pins across all 81 tested points in Bangalore"
                  width={1472}
                  height={641}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </picture>
              <figcaption className="mt-3 text-center text-xs text-muted sm:text-sm">
                &ldquo;Clock Shop In bangalore&rdquo; · 9 × 9 grid · 1 km between points · Scanned Monday 21 December 2026. Map attribution: Leaflet | © OpenStreetMap.{" "}
                <a
                  href="/rising-sun-heatmap-9x9.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal underline underline-offset-4"
                >
                  Open full-size heatmap (PNG)
                </a>
                .
              </figcaption>
            </figure>

            {/* Supporting evidence: full dashboard view behind a toggle so browsers defer the image until opened */}
            <details className="group mt-6 rounded-2xl border border-line bg-surface-elevated p-4 sm:p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-ink select-none [&::-webkit-details-marker]:hidden">
                <span>View full scan dashboard (supporting evidence)</span>
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center text-muted transition-transform duration-200 group-open:rotate-45 group-open:text-ink"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3.25V12.75M3.25 8H12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <figure className="mt-4">
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/rising-sun-heatmap-dashboard-720.webp 720w, /rising-sun-heatmap-dashboard-1905.webp 1905w"
                    sizes="(max-width: 1024px) calc(100vw - 48px), 864px"
                  />
                  <img
                    src="/rising-sun-heatmap-dashboard.png"
                    alt="Full heatmap scan dashboard for Risingsun Clocks and Gifts showing 9x9 grid, 1 km apart, zoom 13z, scanned 2026-12-21, top 3 at 81 of 81 points, ARP 1.36 and ATRP 1.36"
                    width={1905}
                    height={937}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </picture>
                <figcaption className="mt-3 text-center text-xs text-muted sm:text-sm">
                  Supporting scan dashboard (2026-12-21): 9 × 9 grid, 1 km apart, zoom 13z, top 3 at 81 of 81 points (100%), ARP 1.36, ATRP 1.36, and 130 businesses seen in the top 20.{" "}
                  <a
                    href="/rising-sun-heatmap-dashboard.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal underline underline-offset-4"
                  >
                    Open full PNG in new tab
                  </a>
                  .
                </figcaption>
              </figure>
            </details>
          </section>

          {/* Key facts strip - four separate, dated measurements */}
          <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Historical Ranking</p>
              <p className="mt-1.5 font-display text-xl font-medium text-ink">7+ months Top 3</p>
              <p className="mt-1 text-xs text-muted">&ldquo;clocks in Bangalore&rdquo; · Reported by Regicore</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Grid Scan (21 Dec 2026)</p>
              <p className="mt-1.5 font-display text-xl font-medium text-teal">81 of 81 Top 3</p>
              <p className="mt-1 text-xs text-muted">&ldquo;Clock Shop In bangalore&rdquo; · Avg rank 1.36</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Profile Views (Jun to Nov 2026)</p>
              <p className="mt-1.5 font-display text-xl font-medium text-ink">51,514</p>
              <p className="mt-1 text-xs text-muted">Google Business Profile Performance</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Searches (Jun to Nov 2026)</p>
              <p className="mt-1.5 font-display text-xl font-medium text-ink">25,031</p>
              <p className="mt-1 text-xs text-muted">Google Business Profile Performance</p>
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
                First, we fixed the shop&apos;s Google Business Profile categories, opening hours, service descriptions, and photos so Google knew what the store sold and where it sat. Most shops leave half of this blank and wonder why Google picks the competitor down the road.
              </p>
              <p>
                Next, we cleaned up inconsistent business listings across local directories and aligned the shop&apos;s name, address, and phone details everywhere. Then we tracked pin positions across Bangalore with our{" "}
                <Link href="/services/local-seo" className="text-teal underline underline-offset-4">
                  Local SEO
                </Link>{" "}
                heatmap each month, spotted weak edges early, and kept the profile active.
              </p>
              <p>
                Simple, unglamorous work. Most agencies skip it because it does not look fancy on a monthly report.
              </p>
            </div>
          </section>

          {/* Collapsible FAQ */}
          <section className="mt-12 border-t border-line pt-10">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">Questions about this result</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {faqs.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium text-ink select-none [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center text-muted transition-transform duration-200 group-open:rotate-45 group-open:text-ink"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 3.25V12.75M3.25 8H12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-2 pr-8 text-sm leading-relaxed text-muted">{item.a}</p>
                </details>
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
              <Link href="/services/local-seo" className="text-teal hover:underline">
                Local SEO service →
              </Link>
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
