import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import RisingSunShowcase from "@/components/RisingSunShowcase";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const title = "Local SEO in Bangalore (Google Maps Top 3, $750/mo) | Regicore";
const description =
  "Regicore is based in New Thippasandra, Bangalore. We help Bangalore shops, clinics, and service businesses rank top 3 on Google Maps for $750/month, month to month, 1 business per niche.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/local-seo/bangalore" },
  openGraph: {
    title,
    description,
    url: "/services/local-seo/bangalore",
    siteName: "Regicore",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Regicore Local SEO Bangalore" }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary", title, description, images: ["/icon-512.png"] },
};

const neighborhoods = [
  "Indiranagar",
  "New Thippasandra",
  "Koramangala",
  "HSR Layout",
  "Whitefield",
  "Jayanagar",
  "MG Road",
  "Marathahalli",
];

const faqs = [
  {
    q: "How much does Local SEO in Bangalore cost with Regicore?",
    a: "$750 a month, month to month. Zero setup fee and zero 12-month lock-in. That covers one agreed keyword and your Bangalore target area, plus basic AI visibility setup.",
  },
  {
    q: "Why do I show up #1 inside my shop in Indiranagar and disappear 3 km away?",
    a: "Google Maps weighs distance heavily across Bangalore neighborhoods. A shop on New Thippasandra Main Road can sit at #1 on its own street and drop to spot 15 in Koramangala or Whitefield. We track a pin-by-pin heatmap across your target radius so you see what real buyers see.",
  },
  {
    q: "Do you work with my competitor in Bangalore at the same time?",
    a: "No. One business per niche in Bangalore. Once you claim a slot (say, clocks or dental clinics), we turn away your rivals for as long as you stay with us.",
  },
  {
    q: "What happens if we are not on page one after 90 days?",
    a: "We keep doing the agreed work free for up to 30 extra days, stopping sooner if you hit page one first. Nobody controls Google, and anyone promising a guaranteed #1 spot in 7 days is lying to your face.",
  },
  {
    q: "Do you also get Bangalore businesses named in ChatGPT and Google AI?",
    a: "Basic AI visibility setup is included in Maps Rank ($750/mo). If you want dedicated monthly AI SEO across ChatGPT, Gemini, Perplexity, Claude, and Google AI, that is $1,100 a month ($3,300 first 3 months up front, then month to month).",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Local SEO in Bangalore (Maps Rank)",
      provider: {
        "@type": "Organization",
        name: "Regicore",
        url: "https://www.regicore.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "3rd Cross, New Thippasandra",
          addressLocality: "Bangalore",
          postalCode: "560075",
          addressCountry: "IN",
        },
      },
      areaServed: {
        "@type": "City",
        name: "Bangalore",
      },
      description,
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
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
  ],
};

export default function BangaloreLocalSeoPage() {
  return (
    <main id="main">
      <Navbar />

      {/* Hero + direct answer in the first screen */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-baseline gap-4 border-b border-line pb-4 mb-10">
            <span className="index-num text-[15px]">01</span>
            <p className="section-label">Local SEO in Bangalore</p>
          </div>

          <h1 className="font-display text-[34px] sm:text-[52px] font-medium leading-[1.06] tracking-[-0.025em] text-ink max-w-4xl mb-6 text-balance">
            Google Maps Local SEO in Bangalore. Built from New Thippasandra.
          </h1>

          <p className="text-[17px] leading-[1.65] text-ink/90 max-w-3xl mb-4">
            Regicore provides Local SEO (Google Maps) for Bangalore retail shops, clinics, and local service businesses.
            $750 a month, month to month, 1 business per niche, with a 90-day page-one target (or up to 30 extra days free).
          </p>

          <p className="text-[15px] leading-[1.65] text-muted max-w-2xl mb-10">
            Open Google Maps from your shop in Indiranagar and you look like #1. Drive four kilometers to Koramangala or
            Whitefield and buyers only see your competitors. We fix the profile, the website, and the local listings that
            expand your Map Pack reach across Bangalore.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/start"
              className="inline-flex items-center justify-center bg-soft-white text-midnight font-semibold px-7 py-3.5 text-[13px] uppercase tracking-[0.08em] hover:bg-sand transition-colors"
            >
              Request your free Bangalore market check
            </Link>
            <Link
              href="/results/rising-sun"
              className="inline-flex items-center justify-center border border-line text-ink px-6 py-3.5 text-[13px] uppercase tracking-[0.08em] hover:border-ink transition-colors"
            >
              See Rising Sun Bangalore proof
            </Link>
          </div>
        </div>
      </section>

      {/* Why Bangalore Maps is different */}
      <section className="py-16 md:py-24 px-5 border-t border-line">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <p className="section-label mb-3">Why most Bangalore retainers fail</p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-ink mb-5">
              Most local agencies sell 12-month contracts and fake reviews.
            </h2>
            <p className="text-[15px] leading-[1.7] text-muted mb-4">
              Fake reviews get your Google Business Profile suspended. Generic blog posts written for "best services in
              India" do zero work when someone stands in HSR Layout searching on their phone.
            </p>
            <p className="text-[15px] leading-[1.7] text-muted">
              We sit in New Thippasandra, Bangalore. We do the plain, unglamorous work: fixing categories, writing real
              weekly job posts, cleaning up Justdial and Bing Places, tightening your service pages, and tracking your
              pin-by-pin heatmap across the city.
            </p>
          </div>

          <div className="editorial-card p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="section-label mb-3">Bangalore areas we track</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {neighborhoods.map((area) => (
                  <span
                    key={area}
                    className="border border-line px-3 py-1.5 text-[13px] text-ink bg-paper"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <p className="text-[14px] leading-[1.65] text-muted">
                Written and run by <strong className="text-ink">Varun</strong> (Founder, Regicore, 3rd Cross, New
                Thippasandra, Bangalore 560075). Read more on our{" "}
                <Link href="/company" className="text-teal underline">
                  About page
                </Link>
                .
              </p>
            </div>
            <div className="border-t border-line pt-4 text-[14px] text-ink">
              <strong>Pricing:</strong> $750/month · Month to month · 1 business per niche in Bangalore.
            </div>
          </div>
        </div>
      </section>

      {/* Real Bangalore Proof */}
      <RisingSunShowcase />

      {/* Who it is for / NOT for */}
      <section className="py-16 md:py-24 px-5 border-t border-line">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="editorial-card p-6 sm:p-8">
            <p className="section-label mb-3">Who this is for</p>
            <ul className="space-y-3 text-[15px] leading-[1.6] text-ink/90">
              <li>Bangalore retail shops and showrooms where buyers check Google Maps before visiting.</li>
              <li>Clinics, dentists, and local service businesses tired of paying for ads that stop the day you pause spend.</li>
              <li>Owners who want one clear keyword, real heatmap proof, and month-to-month terms.</li>
            </ul>
          </div>

          <div className="editorial-card p-6 sm:p-8">
            <p className="section-label mb-3">Who this is NOT for</p>
            <ul className="space-y-3 text-[15px] leading-[1.6] text-muted">
              <li>Anyone hunting for a "guaranteed #1 in 7 days" fairy tale. Nobody controls Google.</li>
              <li>Businesses that want to buy fake 5-star reviews or spammy directory blasts.</li>
              <li>Pre-customer startups without a real Bangalore location or paying buyers yet.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Visible FAQ */}
      <section className="py-16 md:py-24 px-5 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-baseline gap-4 border-b border-line pb-4 mb-10">
            <span className="index-num text-[15px]">02</span>
            <p className="section-label">Bangalore Local SEO FAQ</p>
          </div>
          <div className="space-y-8">
            {faqs.map((item) => (
              <div key={item.q} className="border-b border-line pb-6">
                <h2 className="font-display text-[20px] sm:text-[22px] font-medium text-ink mb-2">
                  {item.q}
                </h2>
                <p className="text-[15px] leading-[1.7] text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer tagline="Show up in Bangalore." taglineAccent="Let your rivals fight over page two." />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
