"use client";

import { useEffect, useRef } from "react";

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" className="scroll-mt-20 bg-paper px-5 pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16 text-ink border-t border-line-low" ref={sectionRef}>
      <div className="mx-auto max-w-7xl">

        {/* Minimal Anthropic-style top sprout icon */}
        <div className="reveal flex justify-center mb-6">
          <svg className="w-9 h-9 text-ink/75" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 27V13M16 13C16 8.5 11 6.5 6.5 9.5C6.5 14.5 11.5 16.5 16 13ZM16 13C16 8.5 21 6.5 25.5 9.5C25.5 14.5 20.5 16.5 16 13Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 27H21" />
          </svg>
        </div>

        {/* Section Headline */}
        <div className="reveal text-center mb-4">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] text-ink leading-[1.08]">
            Local SEO or AI SEO?
          </h2>
        </div>

        {/* Intro line */}
        <div className="reveal text-center mb-8 sm:mb-10 max-w-2xl mx-auto">
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Start with Maps Rank to win Google Maps, or choose AI SEO to get recommended by ChatGPT, Gemini, and Perplexity.
          </p>
        </div>

        {/* Top Centered Action Button */}
        <div className="reveal flex items-center justify-center gap-3 mb-12 sm:mb-16">
          <a
            href="/start"
            className="rounded-xl bg-ink text-paper font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider py-3 px-6 shadow hover:bg-teal transition-colors duration-200"
          >
            Get your free market check
          </a>
        </div>



        {/* Two Side-by-Side Pricing Cards */}
        <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">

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
                  We work to make your business visible in Google Search within 90 days for one agreed keyword and location. If it is not on the first page of Google Search after 90 days, we continue the agreed SEO work free for up to 30 additional days, stopping if it reaches the first page sooner. Free work ends after those 30 days even if the first page has not been reached. Rankings vary by search location, conditions and keyword type. Additional keywords cost extra. We also provide a Google Maps ranking heatmap using a third-party service to show ranking positions; the heatmap is not the first-page measure.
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
            <div className="mt-8 pt-2">
              <a
                href="/start"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-ink text-paper font-sans text-sm font-semibold uppercase tracking-wider py-4 px-6 shadow hover:bg-teal transition-colors duration-200 text-center"
              >
                <span>Get your free market check</span>
                <span aria-hidden="true">→</span>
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
                  We audit 50 real buyer questions across ChatGPT, Gemini, Perplexity, Claude, and Google AI, then publish targeted articles and local comparison pages, fix your listings and schema, and re-check every AI platform each month so your business is the one recommended.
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
                  <span className="font-medium text-ink text-right">Month to month · Free AI check first</span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <span className="text-muted">Exclusivity</span>
                  <span className="font-medium text-ink text-right">One business per niche in each city</span>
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

      </div>
    </section>
  );
}
