"use client";

import { useState } from "react";

interface FAQItem {
  q: string;
  a: string;
}

const faqList: FAQItem[] = [
  {
    q: "How is this different from Google Ads?",
    a: "Stop paying for ads and you vanish overnight. Local SEO and AI SEO build real assets on your own site that keep bringing in buyers after the work is done.",
  },
  {
    q: "What kinds of businesses do you work with?",
    a: "Local businesses, multi-location companies, B2B and B2C services with real customers. Not e-commerce shops or brand-new startups without customers yet. For Local SEO, we take one business per niche in each city.",
  },
  {
    q: "Should I start with Maps Rank or AI SEO?",
    a: "Want more local calls from Google Maps? Start with Maps Rank ($750/month). Want ChatGPT, Gemini and Google AI recommending your name? Go with AI SEO ($1,100/month). Both run side by side without getting in each other's way.",
  },
  {
    q: "How soon will I see results?",
    a: "For Maps Rank, we work to get you on the first page of Google Search within 90 days for one agreed keyword and location. If you aren't there at day 90, we work free for up to 30 more days (stopping sooner if you hit page one). Rankings vary by search location, conditions and keyword type; extra keywords cost extra, and the third-party Maps heatmap is for tracking, not the first-page measure. For AI SEO, pages and fixes ship in month one; in a real local market, give it three months.",
  },
  {
    q: "What are the pricing and contract terms?",
    a: "Maps Rank is $750 a month. AI SEO is $1,100 a month, first 3 months up front ($3,300), then month to month. Not happy with AI SEO after month one? Full refund if you tell us by day 37. Every page and fix we build stays yours.",
  },
  {
    q: "How much of my time does this take?",
    a: "Two minutes for the form, plus access to your website and Google Business Profile. Approve what we publish, or tell us to ship without waiting on you.",
  },
  {
    q: "We already have an SEO agency.",
    a: "Keep them if they're getting results. If you want dedicated Google Maps work or AI search visibility, we handle our lane without stepping on theirs.",
  },
  {
    q: "How do I get started?",
    a: "Send us your business name, what you sell and where your customers are. If your market is open, your free check lands within 2 working days.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default like screenshot

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-paper px-5 py-20 sm:py-28 lg:py-36 text-ink border-t border-line-low">
      <div className="mx-auto max-w-6xl">
        
        {/* Section Eyebrow */}
        <div className="mb-6">
          <p className="section-label text-ink/55">FREQUENTLY ASKED QUESTIONS</p>
        </div>

        {/* 2-Column Layout matching reference screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column (Sticky Title & Support link) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-ink leading-[1.08] mb-6">
              A few things <br className="hidden sm:block" />
              you’ll want to know
            </h2>
            <div className="text-sm text-muted">
              <p className="mb-1">Still have a question?</p>
              <a
                href="/start"
                className="font-medium text-ink underline underline-offset-4 hover:text-teal transition-colors"
              >
                Get your free market check
              </a>
            </div>
          </div>

          {/* Right Column (Accordion List) */}
          <div className="lg:col-span-8 border-t border-line-low divide-y divide-line-low">
            {faqList.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={item.q} className="py-5 sm:py-6 transition-colors">
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="w-full flex items-center justify-between gap-4 text-left group focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                  >
                    <span className="font-sans text-base sm:text-lg font-semibold text-ink group-hover:text-teal transition-colors duration-200 pr-2">
                      {item.q}
                    </span>
                    <div
                      className={`flex size-7 shrink-0 items-center justify-center rounded-lg border border-line-low bg-surface transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-surface-elevated text-teal" : "text-muted"
                      }`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  <div
                    id={`faq-answer-${i}`}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-muted font-body">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
