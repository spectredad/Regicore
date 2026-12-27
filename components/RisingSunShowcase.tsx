export default function RisingSunShowcase() {
  return (
    <section aria-labelledby="rising-sun-heading" className="border-t border-line-low bg-paper px-5 py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label text-ink/55">Client result</p>
          <h2 id="rising-sun-heading" className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            Rising Sun Clocks &amp; Gifts
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            A clock shop on New Thippasandra Main Road in Bangalore. Regicore reports a top 3 Google Maps spot for &ldquo;clocks in Bangalore&rdquo; for over 7 months.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-6 border-y border-line py-6 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
          <div className="px-2 sm:px-6">
            <p className="font-display text-2xl font-medium tracking-tight text-ink sm:text-4xl">7+ months</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">Top 3 for &ldquo;clocks in Bangalore&rdquo; (reported by Regicore)</p>
          </div>
          <div className="px-2 sm:px-6">
            <p className="font-display text-2xl font-medium tracking-tight text-ink sm:text-4xl">81 of 81</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">Top 3 on 21 Dec 2026 scan (&ldquo;Clock Shop In bangalore&rdquo;, avg 1.36)</p>
          </div>
          <div className="px-2 sm:px-6">
            <p className="font-display text-2xl font-medium tracking-tight text-ink sm:text-4xl">25,031</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">GBP searches (Jun to Nov 2026)</p>
          </div>
        </div>

        <figure className="mt-10">
          <div className="rounded-2xl border border-line-low bg-surface-elevated p-2 sm:p-3">
            {/* Full uncropped 9x9 heatmap preserving Leaflet and OpenStreetMap attribution in the bottom-right corner. */}
            <picture>
              <source
                type="image/webp"
                srcSet="/rising-sun-heatmap-9x9-720.webp 720w, /rising-sun-heatmap-9x9-1472.webp 1472w"
                sizes="(max-width: 1024px) calc(100vw - 48px), 864px"
              />
              <img
                src="/rising-sun-heatmap-9x9.png"
                alt="9 by 9 Google Maps ranking heatmap for Rising Sun Clocks and Gifts showing top 3 rankings at all 81 tested locations across Bangalore for Clock Shop In bangalore."
                className="block h-auto w-full"
                width={1472}
                height={641}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <figcaption className="mt-3 text-center text-xs text-muted sm:text-sm">
            &ldquo;Clock Shop In bangalore&rdquo; · 9 × 9 grid · 1 km between points · Scanned Monday 21 December 2026. Map attribution: Leaflet | © OpenStreetMap.{" "}
            <a
              href="/rising-sun-heatmap-9x9.png"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal underline underline-offset-4"
            >
              Open full-size heatmap (PNG)
            </a>
            .
          </figcaption>
        </figure>

        <div className="mt-8 text-center">
          <a
            href="/results/rising-sun"
            className="inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            <span>Read the case study</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
