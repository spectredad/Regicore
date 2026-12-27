export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-paper px-5 pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16 text-ink border-t border-line-low">
      <div className="mx-auto max-w-7xl">

        {/* Minimal Anthropic-style top sprout icon */}
        <div className="flex justify-center mb-6">
          <svg className="w-9 h-9 text-ink/75" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 27V13M16 13C16 8.5 11 6.5 6.5 9.5C6.5 14.5 11.5 16.5 16 13ZM16 13C16 8.5 21 6.5 25.5 9.5C25.5 14.5 20.5 16.5 16 13Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 27H21" />
          </svg>
        </div>

        {/* Section Headline */}
        <div className="text-center mb-4">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] text-ink leading-[1.08]">
            What we do
          </h2>
        </div>

        {/* Intro line */}
        <div className="text-center mb-12 sm:mb-14 max-w-2xl mx-auto">
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            We help businesses rank top 3 on Google Maps and show up in AI searches.
          </p>
        </div>

        {/* Two Side-by-Side Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">

          {/* LEFT CARD — Maps Rank */}
          <div className="rounded-3xl border border-line-low bg-surface-elevated p-5 sm:p-7 lg:p-9 shadow-[0_4px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between h-full">
            <div>
              {/* Header & Price */}
              <div className="mb-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                    Visibility within 90 days
                  </h3>
                  <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                    $750 <span className="text-xs font-mono text-muted uppercase font-normal">/ MONTH</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted mb-3">
                  We work to push you into the top 3 on Google Maps. Our 90-day free-work guarantee is measured on page one of Google Search for one agreed keyword and city. Not there at day 90? We keep working free for up to 30 more days.
                </p>
              </div>

              {/* Spec Table Rows */}
              <div className="border-t border-line-low divide-y divide-line-low text-sm">
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <span className="text-muted">Includes</span>
                  <span className="font-medium text-ink text-right">Local SEO and basic AI visibility</span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <span className="text-muted">Keyword</span>
                  <span className="font-medium text-ink text-right">One agreed keyword per location; extra keywords cost extra</span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <span className="text-muted">Exclusivity</span>
                  <span className="font-medium text-ink text-right">One business per niche in each city</span>
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="mt-8 pt-2 space-y-3">
              <a
                href="/start"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-ink text-paper font-sans text-sm font-semibold uppercase tracking-wider py-4 px-6 shadow hover:bg-teal transition-colors duration-200 text-center"
              >
                <span>Get your free market check</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="/services/local-seo"
                className="block text-center text-xs font-medium text-muted underline underline-offset-4 hover:text-teal transition-colors"
              >
                See full Local SEO details →
              </a>
            </div>
          </div>

          {/* RIGHT CARD — AI SEO */}
          <div className="rounded-3xl border border-teal/25 bg-surface-elevated p-5 sm:p-7 lg:p-9 shadow-[0_4px_30px_rgba(15,29,28,0.05)] flex flex-col justify-between h-full">
            <div>
              {/* Header & Price */}
              <div className="mb-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                    AI SEO
                  </h3>
                  <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                    $1,100 <span className="text-xs font-mono text-muted uppercase font-normal">/ MONTH</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted mb-3">
                  We test 50 real buyer questions across ChatGPT, Gemini, Perplexity, Claude and Google AI. Then we ship the pages and fixes every month so AI names you.
                </p>
              </div>

              {/* Spec Table Rows */}
              <div className="border-t border-line-low divide-y divide-line-low text-sm">
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <span className="text-muted">Platforms</span>
                  <span className="font-medium text-ink text-right">ChatGPT, Gemini, Perplexity, Claude &amp; Google AI</span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <span className="text-muted">Deliverables</span>
                  <span className="font-medium text-ink text-right">20 articles, 10 comparison pages, schema &amp; mentions</span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <span className="text-muted">Terms</span>
                  <span className="font-medium text-ink text-right">First 3 months up front ($3,300), then month to month · Free AI check first</span>
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="mt-8 pt-2">
              <a
                href="/services/ai-seo"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-teal text-paper font-sans text-sm font-semibold uppercase tracking-wider py-4 px-6 shadow hover:bg-ink transition-colors duration-200 text-center"
              >
                <span>Explore AI SEO</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

        </div>

        <div className="mt-8 text-center">
          <a
            href="/pricing"
            className="inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            <span>See full pricing guide and terms</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
