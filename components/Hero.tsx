"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const QUERY_EXAMPLES = [
  "top best clocks in Austin, Texas",
  "best roofers in Austin, Texas",
  "emergency plumber near me",
  "best dentist in Dallas, Texas",
];

function GoogleMapsPin() {
  return (
    <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C7.86 2 4.5 5.36 4.5 9.5C4.5 14.75 12 22 12 22C12 22 19.5 14.75 19.5 9.5C19.5 5.36 16.14 2 12 2Z"
        fill="#EA4335"
      />
      <path
        d="M12 2C16.14 2 19.5 5.36 19.5 9.5C19.5 11.4 18.65 13.45 17.4 15.3L12 9.5V2Z"
        fill="#4285F4"
      />
      <path
        d="M12 22C12 22 16.1 17.95 17.9 14.55L12 9.5L7.8 14.9C9.6 18.2 12 22 12 22Z"
        fill="#34A853"
      />
      <path
        d="M4.5 9.5C4.5 11.6 5.6 13.9 7.8 16.2L12 9.5H4.5Z"
        fill="#FBBC04"
      />
      <circle cx="12" cy="9.5" r="3.2" fill="#FFFFFF" />
    </svg>
  );
}

export default function Hero() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [placeholder, setPlaceholder] = useState(QUERY_EXAMPLES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let exampleIndex = 0;
    let charIndex = QUERY_EXAMPLES[0].length;
    let deleting = true;
    let timer = 0;

    const tick = () => {
      const el = inputRef.current;
      if (el && (document.activeElement === el || el.value.length > 0)) {
        timer = window.setTimeout(tick, 900);
        return;
      }

      const current = QUERY_EXAMPLES[exampleIndex];
      if (deleting) {
        charIndex--;
        if (charIndex <= 0) {
          deleting = false;
          exampleIndex = (exampleIndex + 1) % QUERY_EXAMPLES.length;
        }
      } else {
        charIndex++;
        if (charIndex >= current.length) {
          deleting = true;
          setPlaceholder(current);
          timer = window.setTimeout(tick, 2200);
          return;
        }
      }

      setPlaceholder(current.slice(0, Math.max(charIndex, 0)));
      timer = window.setTimeout(tick, deleting ? 32 : 58);
    };

    timer = window.setTimeout(tick, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/start?q=${encodeURIComponent(trimmed)}` : "/start");
  };

  return (
    <section className="bg-midnight px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
      <div className="mx-auto max-w-[600px] text-center">
        <h1 className="font-display text-balance text-[34px] font-normal leading-[1.06] tracking-[-0.03em] text-ink sm:text-[44px] lg:text-[50px]">
          Are customers finding
          <br />
          you on Google?
        </h1>

        <p className="mx-auto mt-3.5 max-w-[440px] text-pretty text-[14.5px] leading-relaxed text-muted sm:mt-4 sm:text-[15.5px]">
          We help local businesses rank on Google Maps and get recommended in AI answers.
        </p>

        {/* Minimalist Google Maps search card */}
        <div className="mt-8 rounded-[20px] border border-ink/10 bg-surface-elevated p-5 text-left shadow-[0_24px_48px_-32px_rgba(15,23,42,0.16)] sm:mt-10 sm:p-6">
          <div className="flex items-center gap-2 text-[13px] font-medium text-ink">
            <GoogleMapsPin />
            <span>Google Maps</span>
          </div>

          <p className="my-7 text-center text-[18px] font-normal tracking-[-0.015em] text-ink sm:my-9 sm:text-[20px]">
            What should people find you for?
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col items-stretch gap-2.5 rounded-[14px] border border-ink/10 bg-paper p-2 transition-colors focus-within:border-ink/25 focus-within:bg-surface-elevated sm:flex-row sm:items-center sm:p-1.5 sm:pl-3.5"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5 px-1.5 py-1 sm:px-0 sm:py-0">
              <svg
                className="h-4 w-4 shrink-0 text-muted/70"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <label htmlFor="hero-maps-query" className="sr-only">
                What should people find you for on Google Maps?
              </label>
              <input
                ref={inputRef}
                id="hero-maps-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                className="w-full min-w-0 bg-transparent text-[14.5px] text-ink placeholder:text-muted outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-ink px-4.5 py-2.5 text-[13.5px] font-medium text-paper transition-opacity hover:opacity-85"
            >
              <span>Get started</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>

        <p className="mt-4.5 text-[12.5px] text-muted/75">
          One business per niche in each city. Free market check first.
        </p>
      </div>
    </section>
  );
}
