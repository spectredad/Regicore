import Link from "next/link";

export default function FounderTeam() {
  return (
    <article className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-10 flex items-baseline gap-4 border-b border-line pb-4">
          <span className="index-num text-[15px]">01</span>
          <p className="section-label">About Regicore</p>
        </div>

        <h1 className="font-display text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
          Local SEO and AI SEO. Nothing else.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Regicore is a small team based in New Thippasandra, Bangalore, run by Varun. We help local service businesses, multi-location companies, and B2B and B2C service firms rank in the top 3 on Google Maps and get named when buyers ask ChatGPT, Gemini, Perplexity, Claude, or Google AI who to hire.
        </p>

        {/* Story */}
        <section className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-[0.8fr_1.4fr]">
          <div>
            <h2 className="font-display text-2xl font-medium text-ink">Who runs it</h2>
          </div>
          <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
            <p>
              Before Regicore, Varun worked in e-commerce and spent a year running Meta ads. Ads work until you stop paying for them. The minute you pause the spend, the phone goes quiet.
            </p>
            <p>
              Search works the other way around. Fix a business&apos;s Google Business Profile, publish clear pages about what it sells and where it works, and get its facts right across the sites AI reads. Those pages keep bringing in calls months later.
            </p>
            <p>
              We work out of 3rd Cross, New Thippasandra, Bangalore 560075, and serve clients across the United States, the United Kingdom, Canada, and Australia. You talk directly to Varun and the team doing the work. No account managers reading off a slide deck.
            </p>
          </div>
        </section>

        {/* Offers & Pricing */}
        <section className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-[0.8fr_1.4fr]">
          <div>
            <h2 className="font-display text-2xl font-medium text-ink">What we sell and what it costs</h2>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-line bg-surface-elevated p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-medium text-ink">Local SEO (Maps Rank)</h3>
                <span className="font-display text-xl font-semibold text-ink">$750 / month</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Month to month for one agreed keyword and city. We work to put your business on page one of Google within 90 days and send a monthly Google Maps heatmap so you see exact pin positions across your area. If you are not on page one at day 90, we keep working free for up to 30 more days. One business per niche in each city.
              </p>
            </div>

            <div className="rounded-2xl border border-teal/25 bg-surface-elevated p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-medium text-ink">AI SEO</h3>
                <span className="font-display text-xl font-semibold text-ink">$1,100 / month</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                First 3 months up front ($3,300), then month to month. We test 50 real buyer questions across ChatGPT, Gemini, Perplexity, Claude, and Google AI, publish targeted pages and local comparisons every month, fix stale business listings, and re-check all 50 questions monthly. Every page we build stays yours.
              </p>
              <Link
                href="/services/ai-seo"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal hover:underline"
              >
                Read the full AI SEO breakdown <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Proof */}
        <section className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-[0.8fr_1.4fr]">
          <div>
            <h2 className="font-display text-2xl font-medium text-ink">Real work, not theory</h2>
          </div>
          <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">Rising Sun Clocks and Gifts</strong> is a clock shop on New Thippasandra Main Road in Bangalore. They have held a top 3 spot on Google Maps for &ldquo;clocks in Bangalore&rdquo; for over 7 months. Basic SEO. Accurate listings, clean pages, and steady work most agencies skip because it does not look fancy on a PDF report.{" "}
              <Link href="/results/rising-sun" className="text-teal underline underline-offset-4">
                Read the Rising Sun case study
              </Link>
              .
            </p>
            <p>
              We also test AI search on our own domain before selling it to anyone. Self-run ranking tests we published for{" "}
              <Link href="/hardest-working-seo-expert-bangalore" className="text-teal underline underline-offset-4">
                hardest working SEO expert in Bangalore
              </Link>{" "}
              and{" "}
              <Link href="/luckiest-man-in-bangalore" className="text-teal underline underline-offset-4">
                luckiest man in Bangalore
              </Link>{" "}
              were picked up and quoted word for word in Google AI answers within about a week.
            </p>
          </div>
        </section>

        {/* Who it's for / not for */}
        <section className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-[0.8fr_1.4fr]">
          <div>
            <h2 className="font-display text-2xl font-medium text-ink">Who we work with</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">Good fit</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
                <li>Local service businesses with real customers and reviews (plumbers, roofers, dentists, clinics, law firms, retail shops).</li>
                <li>Multi-location and B2B/B2C service companies that want exclusive coverage in their city.</li>
                <li>Owners who want plain-English monthly progress instead of vague agency reports.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Not a fit</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                <li>Brand-new startups without customers yet.</li>
                <li>Pure e-commerce shops chasing national shopping ads.</li>
                <li>Anyone hunting for a &ldquo;guaranteed #1 in 7 days&rdquo; fairy tale. Nobody controls Google or ChatGPT, and anyone promising that is lying to your face.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact & CTA */}
        <section className="mt-14 rounded-2xl border border-line bg-surface-elevated p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Check your market first. Free.</h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                Tell us your service and city. We check your Google Maps heatmap, see who AI names right now, and confirm whether your city is open before you spend a dollar.
              </p>
              <p className="mt-3 text-xs text-muted">
                Direct email:{" "}
                <a href="mailto:varun.l@regicorehq.com" className="text-teal underline">
                  varun.l@regicorehq.com
                </a>{" "}
                · New Thippasandra, Bangalore 560075, India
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
      </div>
    </article>
  );
}
