"use client";

import { useEffect, useRef, useState } from "react";

const leakCards = [
  {
    number: "01",
    title: "They call whoever shows up.",
    body: "Someone searches “emergency plumber near me.” Three businesses come up on the map. If the first one answers and has a slot today, how far down do you think that person scrolls?",
    // Warm Editorial Forest — Deep Signature Teal
    gradientStyle: {
      backgroundColor: "#1d635e",
      backgroundImage: `
        radial-gradient(ellipse 90% 70% at 85% 20%, rgba(231, 242, 240, 0.35) 0%, transparent 55%),
        radial-gradient(circle 190px at 15% 85%, rgba(15, 29, 28, 0.72) 0%, transparent 65%),
        linear-gradient(135deg, #1d635e 0%, #164e4a 55%, #0f1d1c 100%)
      `,
    },
  },
  {
    number: "02",
    title: "They hear the beep.",
    body: "It’s lunchtime. Your front desk is already on a call, and you’re with a customer. The person who wanted to book hangs up and tries the next number.",
    // Warm Editorial Forest — Deep Pine
    gradientStyle: {
      backgroundColor: "#144743",
      backgroundImage: `
        radial-gradient(ellipse 90% 70% at 85% 20%, rgba(196, 224, 219, 0.3) 0%, transparent 55%),
        radial-gradient(circle 190px at 15% 85%, rgba(12, 26, 25, 0.8) 0%, transparent 65%),
        linear-gradient(135deg, #18534e 0%, #123e3b 55%, #0f1d1c 100%)
      `,
    },
  },
  {
    number: "03",
    title: "AI gives them somebody else’s name.",
    body: "“Who installs heat pumps in Bristol?” That’s the whole question. If AI gives them another business to call, that business gets the shot.",
    // Warm Editorial Forest — Forest Charcoal
    gradientStyle: {
      backgroundColor: "#0f1d1c",
      backgroundImage: `
        radial-gradient(ellipse 90% 70% at 85% 20%, rgba(29, 99, 94, 0.55) 0%, transparent 55%),
        radial-gradient(circle 190px at 15% 85%, rgba(10, 20, 19, 0.9) 0%, transparent 65%),
        linear-gradient(135deg, #163331 0%, #112624 50%, #0f1d1c 100%)
      `,
    },
  },
];

export default function TrustExtras() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("in")),
      { threshold: 0.1 },
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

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
    <section ref={sectionRef} className="bg-navy text-ink px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center reveal">
          <p className="section-label text-ink/55">Where the calls go</p>
          <h2 className="mt-3 font-display text-balance text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Fix voicemail before you buy another click.
          </h2>
          <p className="mx-auto mt-3.5 max-w-xl text-pretty text-sm leading-relaxed text-ink/65 sm:mt-4 sm:text-base">
            You already paid to make the phone ring. What happens next?
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-midnight/10 bg-navy-elevated reveal sm:mt-10 sm:rounded-3xl lg:mt-12 shadow-[0_4px_30px_rgba(15,23,42,0.04)]">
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
                  {/* Dark Pastel Smoky Aura Overlay */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-600 ease-out pointer-events-none ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={card.gradientStyle}
                    aria-hidden="true"
                  />

                  {/* Top Content: Number and Title */}
                  <div className="relative z-10">
                    <p
                      className={`font-display text-3xl font-medium tracking-[-0.04em] sm:text-4xl lg:text-5xl transition-colors duration-500 ${
                        isActive ? "text-white" : "text-ink"
                      }`}
                    >
                      {card.number}
                    </p>
                    <h3
                      className={`mt-4 sm:mt-5 max-w-[16rem] font-display text-xl font-medium leading-snug tracking-[-0.02em] sm:text-2xl transition-colors duration-500 ${
                        isActive ? "text-white" : "text-ink"
                      }`}
                    >
                      {card.title}
                    </h3>
                  </div>

                  {/* Bottom Content: Body */}
                  <p
                    className={`relative z-10 max-w-sm text-sm leading-relaxed transition-colors duration-500 ${
                      isActive ? "text-white/90" : "text-ink/65"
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
