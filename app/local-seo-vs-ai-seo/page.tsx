import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const title = "Local SEO vs AI SEO: Which One Should You Buy First? | Regicore";
const description =
  "Plain-English comparison of Local SEO ($750/month) and AI SEO ($1,100/month) for local service businesses. Compare price, timeline, deliverables, and who needs which.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/local-seo-vs-ai-seo" },
  openGraph: {
    title,
    description,
    url: "/local-seo-vs-ai-seo",
    siteName: "Regicore",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Regicore" }],
    locale: "en_US",
    type: "article",
  },
};

const faqs = [
  {
    q: "Should I start with Local SEO or AI SEO?",
    a: "If your Google Business Profile is weak or you do not show up in the top 3 on Google Maps for your main service, start with Local SEO ($750/month). If you already rank well on Google Maps and want ChatGPT, Gemini, and Perplexity to recommend you too, add AI SEO ($1,100/month).",
  },
  {
    q: "Does Local SEO help with AI search at all?",
    a: "Yes, a little. Clean Google Business Profile details and accurate local listings help AI systems verify your business facts. Dedicated AI SEO goes much further by testing 50 real buyer prompts and publishing the exact pages AI quotes.",
  },
  {
    q: "Can I run both together?",
    a: "Yes. Many local service businesses run Maps Rank to capture near-me Google Maps callers while running AI SEO to get named when buyers research who to hire in ChatGPT and Google AI Mode.",
  },
];

export default function LocalSeoVsAiSeoPage() {
  return (
    <main id="main">
      <Navbar />
      <article className="px-5 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="index-num text-[15px]">01</span>
            <p className="section-label">Comparison · Local SEO vs AI SEO</p>
          </div>

          <h1 className="font-display text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            Local SEO vs AI SEO: which one brings you calls first?
          </h1>

          {/* Short answer in first screen */}
          <div className="mt-6 rounded-2xl border border-teal/25 bg-surface-elevated p-6">
            <p className="text-base leading-relaxed text-ink">
              <strong>The short answer:</strong> Buy <strong>Local SEO ($750/month)</strong> first if you need urgent &ldquo;near me&rdquo; callers from Google Maps. Buy <strong>AI SEO ($1,100/month)</strong> when you want ChatGPT, Gemini, Perplexity, Claude, and Google AI to recommend your business by name when buyers ask who to hire.
            </p>
          </div>

          {/* Comparison right in the FIRST H2 (per AI SEO SOP Step 5.3) */}
          <section className="mt-12">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              Local SEO vs AI SEO side by side
            </h2>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface-elevated">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-muted">
                    <th className="px-4 py-3.5">Factor</th>
                    <th className="px-4 py-3.5 text-ink">Local SEO (Maps Rank)</th>
                    <th className="px-4 py-3.5 text-teal">AI SEO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-low text-ink">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-muted">Monthly price</td>
                    <td className="px-4 py-3.5 font-semibold">$750 / month</td>
                    <td className="px-4 py-3.5 font-semibold">$1,100 / month</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-muted">Payment terms</td>
                    <td className="px-4 py-3.5">Month to month from day one</td>
                    <td className="px-4 py-3.5">First 3 months up front ($3,300), then month to month</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-muted">Where you show up</td>
                    <td className="px-4 py-3.5">Google Maps Top 3 &amp; Google Search page 1</td>
                    <td className="px-4 py-3.5">ChatGPT, Gemini, Perplexity, Claude &amp; Google AI Mode</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-muted">Core work shipped</td>
                    <td className="px-4 py-3.5">GBP optimization, local citations, 1 target keyword &amp; city, monthly heatmap</td>
                    <td className="px-4 py-3.5">50-question AI audit, 20 articles &amp; 10 comparison pages/mo, directory &amp; schema fixes</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-muted">Typical timeline</td>
                    <td className="px-4 py-3.5">90-day page-one target (+ up to 30 extra days free)</td>
                    <td className="px-4 py-3.5">First 15 pages live within 30 days; we ask for 3 months up front so the work has time to compound</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-muted">Exclusivity</td>
                    <td className="px-4 py-3.5">1 business per niche per city</td>
                    <td className="px-4 py-3.5">1 business per niche per city</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* When to pick each */}
          <section className="mt-12 grid gap-6 border-t border-line pt-10 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="font-display text-2xl font-medium text-ink">Pick Local SEO first if...</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                <li>Buyers search your service plus your city on Google Maps (&ldquo;emergency plumber near me&rdquo;, &ldquo;clocks in Bangalore&rdquo;).</li>
                <li>Your Google Business Profile has wrong hours, thin photos, or sits below position 5 on a heatmap.</li>
                <li>You want a lower $750/month entry point with zero upfront lock-in.</li>
              </ul>
              <Link href="/start" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 hover:text-teal">
                Check your Google Maps heatmap free →
              </Link>
            </div>

            <div className="rounded-2xl border border-teal/25 bg-surface p-6">
              <h2 className="font-display text-2xl font-medium text-ink">Pick AI SEO if...</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                <li>Your buyers ask ChatGPT, Gemini, or Perplexity who to call before ever clicking a website.</li>
                <li>AI currently recommends your competitor, or gets your prices and services wrong.</li>
                <li>You want 30 targeted pages shipped every month plus monthly 50-question AI tracking.</li>
              </ul>
              <Link href="/services/ai-seo" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal underline underline-offset-4 hover:text-ink">
                Explore the full AI SEO page →
              </Link>
            </div>
          </section>

          {/* Visible FAQ */}
          <section className="mt-12 border-t border-line pt-10">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">Common questions</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {faqs.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="font-display text-lg font-medium text-ink">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Author & links */}
          <footer className="mt-12 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
            <p>
              Written by <strong className="text-ink">Varun</strong>, founder of Regicore (New Thippasandra, Bangalore). Updated December 2026.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/pricing" className="text-teal hover:underline">
                Full pricing guide →
              </Link>
              <Link href="/results/rising-sun" className="text-teal hover:underline">
                Rising Sun case study →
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
