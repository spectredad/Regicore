import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Service | Regicore",
  description: "Plain-English Terms of Service for Regicore's Local SEO ($750/month) and AI SEO ($1,100/month) services.",
};

export default function TermsPage() {
  return (
    <main id="main">
      <Navbar />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 text-ink">
        <p className="section-label text-teal">Legal</p>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl leading-tight tracking-tight text-ink">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-muted">Last updated: December 23, 2026</p>

        <div className="mt-10 space-y-10 text-[15.5px] leading-relaxed text-muted">
          <section className="space-y-3">
            <p>
              These terms cover how Regicore works with you when you use{" "}
              <a href="https://www.regicore.com" className="text-ink underline underline-offset-4 hover:text-teal">
                regicore.com
              </a>{" "}
              or hire us for Local SEO or AI SEO. We wrote them in plain English so you know exactly what you are paying for, what we promise, and what we do not promise.
            </p>
            <p>
              Regicore is based at 3rd Cross, New Thippasandra, Bangalore 560075, India. Questions go to{" "}
              <a href="mailto:varun.l@regicorehq.com" className="text-ink underline underline-offset-4 hover:text-teal">
                varun.l@regicorehq.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">1. Local SEO (Maps Rank)</h2>
            <p>
              Local SEO is $750 a month. Before we start, we agree in writing on one keyword and one city or service area. Extra keywords or locations cost extra.
            </p>
            <p>
              While your subscription is active, we only work with one business per niche in each city for Local SEO.
            </p>
            <p>
              We work to put your business on the first page of Google Search within 90 days for that agreed keyword and location. If you are not on page one at day 90, we keep doing the agreed SEO work free for up to 30 more days, stopping sooner if you hit page one. Free work ends after those 30 days even if page one has not been reached.
            </p>
            <p>
              Rankings vary by search location, conditions and keyword type. We also share a third-party Google Maps ranking heatmap so you can track movement; the heatmap is for tracking and is not the first-page measure.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">2. AI SEO</h2>
            <p>
              AI SEO is $1,100 a month. The first 3 months are paid up front ($3,300). After month three, it runs month to month and you can stop any time before your next billing date.
            </p>
            <p>
              While your subscription is active, we only work with one business per niche in each city for AI SEO.
            </p>
            <p>
              Each month we ship the work laid out on our{" "}
              <a href="/services/ai-seo" className="text-ink underline underline-offset-4 hover:text-teal">
                AI SEO page
              </a>
              : 50 buyer questions checked across 5 AI platforms (ChatGPT, Gemini, Perplexity, Claude and Google AI), 20 articles, 10 comparison or &ldquo;best in your city&rdquo; pages, site and schema fixes, directory listings, outside mentions, weekly rival notes and a one-page monthly re-check.
            </p>
            <p>
              AI SEO is built for local businesses, multi-location companies, B2B and B2C services with real customers. It is not for e-commerce stores or startups without customers yet.
            </p>
            <p>
              <strong className="font-semibold text-ink">Month-one refund guarantee:</strong> If you are not happy after month one, email us by day 37 from your start date and we refund your full $3,300 upfront payment.
            </p>
            <p>
              <strong className="font-semibold text-ink">30-day delivery guarantee:</strong> If your audit, technical fixes and first 15 pages are not live within 30 days of receiving your access, we add one extra month of AI SEO free to the end of your prepaid 3-month term (4 months of work for your $3,300 payment).
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">3. What we do not promise</h2>
            <p>
              Nobody controls Google&apos;s algorithm or what ChatGPT, Gemini, Perplexity, Claude or Google AI decides to recommend. Anyone promising you a guaranteed ranking or guaranteed AI mention is lying.
            </p>
            <p>
              We promise the work, shipped on schedule, plus the specific guarantees written in Sections 1 and 2 above.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">4. What we need from you</h2>
            <p>
              To hit our timelines, we need access to your website and Google Business Profile, accurate details about your business, and either timely sign-off on drafts or permission to publish directly.
            </p>
            <p>
              If access or approvals are delayed on your side, our 30-day and 90-day clocks pause until we have what we need. You are also responsible for making sure the facts, claims and media you give us are true and legal to publish.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">5. Who owns what</h2>
            <p>
              Once paid for, every page, article, schema fix and listing we build for your business stays yours, even if you stop working with us.
            </p>
            <p>
              Our internal playbooks, scripts and software stay ours.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">6. Billing, cancellation and refunds</h2>
            <p>
              Invoices are paid before work starts for each billing period. Month-to-month plans can be cancelled any time by emailing{" "}
              <a href="mailto:varun.l@regicorehq.com" className="text-ink underline underline-offset-4 hover:text-teal">
                varun.l@regicorehq.com
              </a>{" "}
              before the next billing date.
            </p>
            <p>
              Outside the 37-day AI SEO refund guarantee in Section 2, payments for completed or in-progress monthly work are non-refundable.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">7. Free checks</h2>
            <p>
              Our free market check and free AI check are one-time snapshots based on what Google and AI platforms show on the day we run them. They come with zero obligation to buy.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">8. Liability and governing law</h2>
            <p>
              Regicore is not liable for indirect losses, lost profits or changes made by third-party platforms like Google, OpenAI, Anthropic or Perplexity. Our total liability for any claim is capped at the fees you paid us in the three months before the claim arose.
            </p>
            <p>
              These terms are governed by the laws of India, and any dispute is handled by the courts in Bangalore, Karnataka.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">9. Updates to these terms</h2>
            <p>
              We may update this page when our services or pricing change. The date at the top always shows the latest version. Continuing to use our services after an update means you accept the updated terms.
            </p>
          </section>
        </div>
      </article>
      <Footer />
    </main>
  );
}
