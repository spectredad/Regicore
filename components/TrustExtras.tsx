"use client";

import { useEffect, useRef, useState } from "react";

const leakCards = [
  {
    number: "01",
    title: "They call the top three.",
    body: "Someone types “emergency plumber near me.” Three businesses show up on Google Maps. Most callers never scroll down to spot seven.",
    // Warm Editorial Forest — Light Mint Teal
    gradientStyle: {
      backgroundColor: "#e7f2f0",
      backgroundImage: `
        radial-gradient(ellipse 85% 70% at 85% 15%, rgba(255, 255, 255, 0.85) 0%, transparent 60%),
        radial-gradient(circle 200px at 15% 85%, rgba(29, 99, 94, 0.16) 0%, transparent 70%),
        linear-gradient(135deg, #f1f8f6 0%, #dfeeea 55%, #cce3dd 100%)
      `,
    },
  },
  {
    number: "02",
    title: "Half-built profile.",
    body: "Wrong opening hours and 4 reviews from 2022. People skip straight to the business right above you.",
    // Warm Editorial Forest — Light Sage
    gradientStyle: {
      backgroundColor: "#eaf4f1",
      backgroundImage: `
        radial-gradient(ellipse 85% 70% at 85% 15%, rgba(255, 255, 255, 0.85) 0%, transparent 60%),
        radial-gradient(circle 200px at 15% 85%, rgba(29, 99, 94, 0.14) 0%, transparent 70%),
        linear-gradient(135deg, #f3f9f7 0%, #e3f1ed 55%, #d2e7e2 100%)
      `,
    },
  },
  {
    number: "03",
    title: "AI picks one name.",
    body: "“Best roofer in Austin?” ChatGPT gives them one name to call. If it names your rival, they get the job.",
    // Warm Editorial Forest — Pale Eucalyptus
    gradientStyle: {
      backgroundColor: "#e4f1ee",
      backgroundImage: `
        radial-gradient(ellipse 85% 70% at 85% 15%, rgba(255, 255, 255, 0.85) 0%, transparent 60%),
        radial-gradient(circle 200px at 15% 85%, rgba(29, 99, 94, 0.18) 0%, transparent 70%),
        linear-gradient(135deg, #eff7f5 0%, #dcece8 55%, #c7e0da 100%)
      `,
    },
  },
];

export default function TrustExtras() {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState<number | null>(null);

  // IntersectionObserver for mobile scroll activation
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (!isMobile) return;

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setMobileActiveIndex(index);
            }
          }
        });
      },
      {
        threshold: 0.55,
        rootMargin: "-10% 0px -10% 0px",
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) cardObserver.observe(el);
    });

    return () => cardObserver.disconnect();
  }, []);

  return (
    <section className="bg-navy text-ink px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label text-ink/55">Why they call your rival</p>
          <h2 className="mt-3 font-display text-balance text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Your buyers already searched. They called someone else.
          </h2>
          <p className="mx-auto mt-3.5 max-w-xl text-pretty text-sm leading-relaxed text-ink/65 sm:mt-4 sm:text-base">
            Here is where the calls actually go.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-midnight/10 bg-navy-elevated sm:mt-10 sm:rounded-3xl lg:mt-12 shadow-[0_4px_30px_rgba(15,23,42,0.04)]">
          <div className="grid md:grid-cols-3">
            {leakCards.map((card, index) => {
              const isActive =
                hoverIndex === index ||
                (hoverIndex === null && mobileActiveIndex === index);

              return (
                <article
                  key={card.number}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  data-index={index}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                  onClick={() => setMobileActiveIndex(index)}
                  className={`relative overflow-hidden flex min-h-[210px] flex-col justify-between gap-6 p-6 sm:min-h-[240px] sm:p-7 md:min-h-[270px] lg:min-h-[290px] lg:p-8 cursor-pointer transition-colors duration-500 ${
                    index > 0 ? "border-t border-midnight/10 md:border-l md:border-t-0" : ""
                  }`}
                >
                  {/* Light Mint Green Aura Overlay */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ease-out pointer-events-none ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={card.gradientStyle}
                    aria-hidden="true"
                  />

                  {/* Top Content: Number and Title */}
                  <div className="relative z-10">
                    <p
                      className={`font-display text-3xl font-medium tracking-[-0.04em] sm:text-4xl lg:text-5xl transition-colors duration-500 ${
                        isActive ? "text-teal" : "text-ink"
                      }`}
                    >
                      {card.number}
                    </p>
                    <h3 className="mt-4 sm:mt-5 max-w-[16rem] font-display text-xl font-medium leading-snug tracking-[-0.02em] sm:text-2xl text-ink">
                      {card.title}
                    </h3>
                  </div>

                  {/* Bottom Content: Body */}
                  <p
                    className={`relative z-10 max-w-sm text-sm leading-relaxed transition-colors duration-500 ${
                      isActive ? "text-ink/85" : "text-ink/65"
                    }`}
                  >
                    {card.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
