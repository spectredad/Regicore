import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Difference from "@/components/Difference";
import RisingSunShowcase from "@/components/RisingSunShowcase";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const title = "Local SEO & Google Maps Ranking Services | Regicore";
const description =
  "Regicore provides Local SEO (Google Maps) for local service businesses. $750/month, month to month, 1 business per niche per city, 90-day page-one target or up to 30 extra days free.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/local-seo" },
  openGraph: {
    title,
    description,
    url: "/services/local-seo",
    siteName: "Regicore",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Regicore Local SEO" }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary", title, description, images: ["/icon-512.png"] },
};

const industries = [
  {
    name: "Home Services & Trades",
    detail: "Plumbers, roofers, HVAC, electricians, garage doors, and pest control.",
  },
  {
    name: "Clinics & Dental",
    detail: "Dentists, orthodontists, physio clinics, dermatologists, and local medical practices.",
  },
  {
    name: "Law Firms",
    detail: "Personal injury, family law, criminal defense, and estate planning firms.",
  },
  {
    name: "Local Retail & Specialty Shops",
    detail: "Showrooms, repair shops, and neighborhood stores where buyers check Maps before driving over.",
  },
];

const deliverables = [
  {
    num: "01",
    title: "Google Business Profile overhaul",
    body: "We fix your primary and secondary categories, services, opening hours, Q&A, photos, and weekly job write-ups so Google sees an active business.",
  },
  {
    num: "02",
    title: "City-wide Google Maps heatmap tracking",
    body: "You see where you rank three miles, five miles, and ten miles from your office. Green pins for top 3, yellow for 4 to 10, red where you vanish.",
  },
  {
    num: "03",
    title: "Directory and citation cleanup",
    body: "We align your name, address, phone number, and service description across Bing Places, Apple Business Connect, and local directories.",
  },
  {
    num: "04",
    title: "On-site local SEO fixes",
    body: "We tighten your titles, service pages, internal links, and local signals in plain HTML so Google Search and Google Maps back each other up.",
  },
  {
    num: "05",
    title: "Basic AI visibility setup included",
    body: "We make sure AI crawlers can read your site and your entity facts stay consistent. Want full 50-prompt monthly AI SEO? Pair it with our AI SEO plan.",
  },
];

const faqs = [
  {
    q: "How does your one business per niche per city exclusivity work?",
    a: "Simple. Once you sign up for plumbing in Austin or dentistry in Phoenix, that slot locks. If your competitor down the road asks to hire us next week, we turn them away. We never pit two paying clients against each other on the same Google Maps pack.",
  },
  {
    q: "How much does Local SEO cost and is there a 12-month contract?",
    a: "$750 a month, month to month. Zero setup fee and zero 12-month lock-in. That covers one agreed keyword and one target city. Adding extra keywords or extra physical locations costs extra after we check the market.",
  },
  {
    q: "What is the 90-day page-one target?",
    a: "We work to put your business on page one of Google for your agreed keyword and city within 90 days. Nobody controls Google's algorithm, and anyone promising a guaranteed #1 spot is lying to your face. If you are not on page one at day 90, we keep doing the agreed work free for up to 30 extra days.",
  },
  {
    q: "Who owns the website changes and Google Business Profile?",
    a: "You do. Every page edit, profile fix, photo, and directory update stays on your accounts even if you cancel.",
  },
  {
    q: "Should I buy Local SEO ($750/mo) or AI SEO ($1,100/mo) first?",
    a: "Buy Local SEO first if you need urgent 'near me' phone calls from Google Maps right now. Add AI SEO once your Maps foundation is steady or if buyers already ask ChatGPT who to hire in your market.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Maps Rank Local SEO",
      provider: {
        "@type": "Organization",
        name: "Regicore",
        url: "https://www.regicore.com",
      },
      description,
      areaServed: ["US", "GB", "CA", "AU"],
      offers: {
        "@type": "Offer",
        price: "750",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "750",
          priceCurrency: "USD",
          unitCode: "MON",
        },
        url: "https://www.regicore.com/services/local-seo",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function LocalSeoPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Hero matching homepage editorial feel */}
      <section className="px-5 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="index-num text-[15px]">01</span>
            <p className="section-label">Maps Rank · Local SEO</p>
          </div>

          <h1 className="font-display text-balance text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
            Rank top 3 on Google Maps.{" "}
            <span className="text-teal">One business per niche per city.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Search your business from your office desk and you look like #1. Drive three miles down the road and you drop to spot 14. Google Maps shifts based on where your customer is standing. Maps Rank cleans up your Google Business Profile, local listings, and site pages for one agreed keyword and city, with a 90-day page-one target on Google Search.
          </p>

          {/* Short answer block for buyers & AI */}
          <div className="mt-8 rounded-2xl border border-teal/25 bg-surface-elevated p-6 sm:p-7">
            <p className="text-base leading-relaxed text-ink">
              <strong>The short answer:</strong> Regicore provides Local SEO (Google Maps) for local service businesses at <strong>$750 a month, month to month</strong>. We take <strong>one business per niche per city</strong>, target page one for your agreed keyword and city in <strong>90 days</strong>, and keep working free for up to <strong>30 extra days</strong> if we miss it.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/start"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-4 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-teal"
            >
              <span>Check if your city is open</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-xl border border-line bg-surface-elevated px-6 py-4 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-teal hover:text-teal"
            >
              See full pricing guide
            </Link>
          </div>
        </div>
      </section>

      {/* Reuse homepage before/after heatmap visual */}
      <Difference />

      {/* Industries & City Exclusivity */}
      <section className="border-t border-line-low bg-paper px-5 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="index-num text-[15px]">02</span>
            <p className="section-label">Industries &amp; City Exclusivity</p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                We only work with one business per niche in your city.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Most agencies take five plumbers in the same town and collect five retainers. We lock your niche and city the day you start. If your rival calls us the next morning, we say no.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                We work with local service businesses across the US, UK, Canada, and Australia.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {industries.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-line bg-surface-elevated p-6"
                >
                  <h3 className="font-display text-xl font-medium text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What you get every month */}
      <section className="border-t border-line-low bg-paper px-5 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="index-num text-[15px]">03</span>
            <p className="section-label">What Is Included ($750 / Month)</p>
          </div>

          <h2 className="font-display max-w-2xl text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
            Basic SEO, done properly every month.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {deliverables.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-line bg-surface-elevated p-6"
              >
                <span className="index-num text-sm">{item.num}</span>
                <h3 className="mt-2 font-display text-xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* 90-day target + terms strip */}
          <div className="mt-10 grid gap-6 rounded-2xl border border-teal/25 bg-surface-elevated p-6 sm:p-8 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">
                90-day target, zero 12-month lock-in
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                Month to month from day one.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                We agree on one target keyword and city before you pay a dollar. If your business is not on page one of Google at day 90, we keep doing the agreed SEO work free for up to 30 extra days. Cancel any time.
              </p>
            </div>
            <div className="border-t border-line-low pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Who this is not for
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                E-commerce stores, startups without customers yet, or anyone hunting for a guaranteed #1 spot in seven days. Nobody controls Google&apos;s algorithm, and anyone selling you secret tricks is taking your money.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                <Link href="/local-seo-vs-ai-seo" className="text-teal underline underline-offset-4">
                  Local SEO vs AI SEO →
                </Link>
                <Link href="/services/ai-seo" className="text-teal underline underline-offset-4">
                  See AI SEO ($1,100/mo) →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reuse Rising Sun real proof from homepage */}
      <RisingSunShowcase />

      {/* Local SEO FAQ */}
      <section className="border-t border-line-low bg-paper px-5 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="index-num text-[15px]">04</span>
            <p className="section-label">Local SEO Questions</p>
          </div>

          <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
            Straight answers before you pay a dollar.
          </h2>

          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((item) => (
              <div key={item.q} className="py-6">
                <h3 className="font-display text-xl font-medium text-ink">
                  {item.q}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-muted">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs text-muted">
            Written by Varun at{" "}
            <Link href="/company" className="text-teal underline underline-offset-4">
              Regicore
            </Link>{" "}
            · Full terms at{" "}
            <Link href="/terms" className="text-teal underline underline-offset-4">
              regicore.com/terms
            </Link>
            .
          </p>
        </div>
      </section>

      <CTABanner />
      <Footer tagline="Show up first." taglineAccent="Let your rivals fight over page two." />
    </main>
  );
}
